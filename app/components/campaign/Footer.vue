<script setup lang="ts">
import { AVYRO_LEGAL_INFO, LEGAL_ROUTES } from '~/constants/legal/company'
import { websiteSolutions } from '~/constants/websiteSolutions'

const year: number = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 bg-white px-5 py-8 md:px-8">
    <nav aria-label="Serviços da Avyro" class="mx-auto mb-8 grid max-w-[1176px] gap-2 border-b border-slate-200 pb-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
      <NuxtLink to="/criacao-de-sites" class="py-3 hover:text-[#255bef]">Criação de sites por segmento</NuxtLink>
      <NuxtLink v-for="solution in websiteSolutions" :key="solution.path" :to="solution.path" class="py-3 hover:text-[#255bef]">{{ solution.label }}</NuxtLink>
    </nav>
    <div class="mx-auto flex max-w-[1176px] flex-col justify-between gap-6 text-sm text-slate-500 md:flex-row md:items-end">
      <div>
        <NuxtLink to="/" class="font-heading text-2xl font-extrabold tracking-[-0.06em] text-[#101c35]">avyro.</NuxtLink>
        <p class="mt-2 text-xs">
          © {{ year }} {{ AVYRO_LEGAL_INFO.commercialName }} · {{ AVYRO_LEGAL_INFO.legalName }} · CNPJ {{ AVYRO_LEGAL_INFO.cnpj }} · {{ AVYRO_LEGAL_INFO.cityState }}
        </p>
      </div>
      <div class="space-y-2 md:text-right">
        <p class="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Legal</p>
        <nav aria-label="Legal" class="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
          <NuxtLink
            v-for="item in LEGAL_ROUTES"
            :key="item.to"
            :to="item.to"
            class="underline decoration-slate-300 underline-offset-4 hover:text-[#255bef]"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>
