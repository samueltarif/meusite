import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const stripeKey = process.env.STRIPE_SECRET_KEY || ''
  const supabaseUrl = process.env.SUPABASE_URL || 'https://mwrtluebbiyrmjrqwhut.supabase.co'
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

  const signature = getRequestHeader(event, 'stripe-signature')
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''

  if (!signature) {
    throw createError({ statusCode: 400, statusMessage: 'Header stripe-signature ausente.' })
  }

  if (!stripeKey || !supabaseServiceKey || !webhookSecret) {
    throw createError({ statusCode: 500, statusMessage: 'Configuração do Stripe Webhook incompleta.' })
  }

  const stripe = new Stripe(stripeKey, {
    apiVersion: '2025-01-27.acacia' as any,
  })

  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)
  const body = await readRawBody(event)

  let stripeEvent: Stripe.Event

  try {
    stripeEvent = stripe.webhooks.constructEvent(
      body || '',
      signature,
      webhookSecret
    )
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message)
    throw createError({ statusCode: 400, statusMessage: `Webhook Error: ${err.message}` })
  }

  // Handle Event
  switch (stripeEvent.type) {
    case 'checkout.session.completed': {
      const session = stripeEvent.data.object as Stripe.Checkout.Session
      const userId = session.client_reference_id
      const customerId = session.customer as string
      const subscriptionId = session.subscription as string

      if (userId) {
        await supabaseAdmin
          .from('profiles')
          .update({
            stripe_customer_id: customerId,
            stripe_subscription_id: subscriptionId,
            subscription_status: 'active',
            plan_type: 'pro',
            updated_at: new Date().toISOString(),
          })
          .eq('id', userId)
      }
      break
    }
    case 'customer.subscription.deleted': {
      const subscription = stripeEvent.data.object as Stripe.Subscription
      const customerId = subscription.customer as string

      await supabaseAdmin
        .from('profiles')
        .update({
          subscription_status: 'canceled',
          plan_type: 'free',
          updated_at: new Date().toISOString(),
        })
        .eq('stripe_customer_id', customerId)
      break
    }
  }

  return { received: true }
})
