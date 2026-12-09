<script setup lang="ts">
import { AVYRO_LEGAL_INFO, LEGAL_ROUTES } from '~/constants/legal/company'

const props = defineProps<{
  mailtoSubject: string
  currentPath: string
}>()

const mailtoHref = computed(() =>
  `mailto:${AVYRO_LEGAL_INFO.email}?subject=${encodeURIComponent(props.mailtoSubject)}`
)

const relatedRoutes = computed(() =>
  LEGAL_ROUTES.filter(item => item.to !== props.currentPath)
)
</script>

<template>
  <section
    aria-label="Canais oficiais e documentos relacionados"
    class="mt-10 rounded-2xl bg-[#101c35] p-6 text-white sm:p-8"
  >
    <div class="grid gap-6 md:grid-cols-2 md:items-center">
      <div class="space-y-2.5">
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
          Canal Oficial · LGPD & Atendimento
        </p>
        <h2 class="font-heading text-xl font-bold text-white">
          {{ AVYRO_LEGAL_INFO.commercialName }}
        </h2>
        <p class="text-xs text-slate-200">
          {{ AVYRO_LEGAL_INFO.legalName }} · {{ AVYRO_LEGAL_INFO.legalNature }} ({{ AVYRO_LEGAL_INFO.companySize }})
        </p>
        <p class="font-mono text-xs text-slate-300">
          CNPJ: {{ AVYRO_LEGAL_INFO.cnpj }} · {{ AVYRO_LEGAL_INFO.cityState }}
        </p>
        <p class="text-sm text-slate-200">
          Site oficial:
          <a :href="AVYRO_LEGAL_INFO.siteUrl" class="font-semibold text-sky-300 underline underline-offset-4 hover:text-white">
            {{ AVYRO_LEGAL_INFO.domain }}
          </a>
        </p>
      </div>

      <div class="flex flex-col gap-3">
        <a
          :href="mailtoHref"
          class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#255bef] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1949d1]"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">mail</span>
          {{ AVYRO_LEGAL_INFO.email }}
        </a>
        <a
          :href="AVYRO_LEGAL_INFO.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
          WhatsApp {{ AVYRO_LEGAL_INFO.whatsappDisplay }}
        </a>
      </div>
    </div>

    <div class="mt-6 border-t border-white/15 pt-5">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-300">
        Documentos legais relacionados
      </p>
      <div class="mt-3 grid gap-3 sm:grid-cols-2">
        <NuxtLink
          v-for="item in relatedRoutes"
          :key="item.to"
          :to="item.to"
          class="rounded-xl border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-sky-300/50 hover:bg-white/10"
        >
          <p class="text-sm font-semibold text-white">{{ item.label }} →</p>
          <p class="mt-1 text-xs leading-5 text-slate-300">{{ item.description }}</p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
