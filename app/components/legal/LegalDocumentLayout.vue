<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { AVYRO_LEGAL_INFO, LEGAL_ROUTES } from '~/constants/legal/company'
import type { LegalDocument } from '~/types/legal'
import LegalContactCard from './LegalContactCard.vue'
import LegalSectionCard from './LegalSectionCard.vue'
import LegalTableOfContents from './LegalTableOfContents.vue'

const props = defineProps<{
  document: LegalDocument
}>()

const activeId = ref<string>(props.document.sections[0]?.id || '')
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return
  const ids = props.document.sections.map(s => s.id)
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find(entry => entry.isIntersecting)
      if (visible?.target?.id) activeId.value = visible.target.id
    },
    { rootMargin: '-18% 0px -68% 0px', threshold: 0.05 }
  )
  for (const id of ids) {
    const el = globalThis.document?.getElementById(id)
    if (el) observer.observe(el)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <div class="bg-[#f8fafc] text-slate-800">
    <!-- Cabeçalho institucional do documento -->
    <section class="border-b border-slate-200/80 bg-[#101c35] px-5 py-12 text-white md:px-8 md:py-16">
      <div class="mx-auto max-w-[1176px] space-y-5">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-white"
        >
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>
          Voltar para a página inicial
        </NuxtLink>

        <div class="space-y-3">
          <span class="inline-block rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
            {{ document.badge }}
          </span>
          <h1 class="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {{ document.title }}
          </h1>
          <p class="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {{ document.summary }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
          <span>
            {{ AVYRO_LEGAL_INFO.commercialName }} · {{ AVYRO_LEGAL_INFO.legalName }} · CNPJ {{ AVYRO_LEGAL_INFO.cnpj }} · {{ AVYRO_LEGAL_INFO.cityState }}
          </span>
          <span>Última atualização: <strong class="text-white">{{ document.updatedAt }}</strong></span>
        </div>

        <nav aria-label="Documentos jurídicos da Avyro" class="flex flex-wrap gap-2 pt-2">
          <NuxtLink
            v-for="item in LEGAL_ROUTES"
            :key="item.to"
            :to="item.to"
            :aria-current="item.to === document.path ? 'page' : undefined"
            :class="[
              'rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
              item.to === document.path
                ? 'bg-white text-[#101c35]'
                : 'border border-white/20 bg-white/10 text-slate-100 hover:bg-white/20'
            ]"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </section>

    <!-- Conteúdo principal com índice lateral -->
    <div class="mx-auto grid max-w-[1176px] gap-8 px-5 py-10 md:px-8 lg:grid-cols-[276px_minmax(0,1fr)] lg:py-14">
      <LegalTableOfContents :sections="document.sections" :active-id="activeId" />

      <article class="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <div class="space-y-8">
          <LegalSectionCard
            v-for="section in document.sections"
            :key="section.id"
            :section="section"
          />
        </div>

        <LegalContactCard
          :mailto-subject="document.mailtoSubject"
          :current-path="document.path"
        />
      </article>
    </div>
  </div>
</template>
