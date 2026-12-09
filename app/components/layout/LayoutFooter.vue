<script setup lang="ts">
import { AVYRO_LEGAL_INFO, LEGAL_ROUTES } from '~/constants/legal/company'
import { brandIcons } from '~/utils/brandIcons'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    id="contact"
    class="bg-primary w-full"
  >
    <div class="max-w-container-max mx-auto flex flex-col items-center text-center px-margin-mobile lg:px-gutter pt-16 pb-6 gap-4">
      <!-- Logo -->
      <span class="font-heading text-headline-sm text-on-primary mb-2">
        {{ AVYRO_LEGAL_INFO.commercialName }}
      </span>

      <!-- Single Support Button with Registered WhatsApp Number -->
      <div class="my-4">
        <a
          :href="`${AVYRO_LEGAL_INFO.whatsappUrl}?text=Olá!%20Vim%20pelo%20site%20e%20preciso%20de%20suporte.`"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-emerald-500 to-green-600 border border-emerald-400/30 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_45px_rgba(16,185,129,0.7)] hover:scale-105 transition-all duration-300"
        >
          <span class="w-5 h-5 fill-current shrink-0" v-html="brandIcons.whatsapp"></span>
          Suporte via WhatsApp {{ AVYRO_LEGAL_INFO.whatsappDisplay }}
        </a>
      </div>

      <!-- Seção Legal -->
      <div class="my-2 space-y-2">
        <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary/60">Legal</p>
        <nav aria-label="Legal" class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-on-primary/75">
          <NuxtLink
            v-for="item in LEGAL_ROUTES"
            :key="item.to"
            :to="item.to"
            class="hover:text-white underline underline-offset-4 transition-colors"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>

      <!-- Divider + Copyright -->
      <p class="font-body text-body-md text-on-primary/60 text-sm pt-4 border-t border-on-primary/10 w-full">
        © {{ currentYear }} {{ AVYRO_LEGAL_INFO.commercialName }} · {{ AVYRO_LEGAL_INFO.legalName }} · CNPJ {{ AVYRO_LEGAL_INFO.cnpj }} · {{ AVYRO_LEGAL_INFO.cityState }}
      </p>
    </div>
  </footer>
</template>
