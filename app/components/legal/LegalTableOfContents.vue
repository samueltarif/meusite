<script setup lang="ts">
import type { LegalSection } from '~/types/legal'

defineProps<{
  sections: LegalSection[]
  activeId?: string
}>()
</script>

<template>
  <aside class="lg:w-full">
    <!-- Índice colapsável para mobile e tablet -->
    <details class="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:hidden">
      <summary class="flex cursor-pointer items-center justify-between text-sm font-semibold text-[#101c35]">
        <span class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px] text-[#255bef]" aria-hidden="true">toc</span>
          Índice das seções
        </span>
        <span class="text-xs font-medium text-slate-500">{{ sections.length }} tópicos</span>
      </summary>
      <nav aria-label="Índice do documento (mobile)" class="mt-3 border-t border-slate-100 pt-3">
        <ul class="space-y-1.5 text-sm">
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              class="block rounded-lg px-2.5 py-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#255bef]"
            >
              {{ section.title }}
            </a>
          </li>
        </ul>
      </nav>
    </details>

    <!-- Índice fixo para desktop -->
    <nav
      aria-label="Índice do documento"
      class="sticky top-28 hidden max-h-[calc(100vh-8.5rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:block"
    >
      <p class="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
        <span class="material-symbols-outlined text-[16px] text-[#255bef]" aria-hidden="true">toc</span>
        Neste documento
      </p>
      <ul class="space-y-1 text-[13px]">
        <li v-for="section in sections" :key="section.id">
          <a
            :href="`#${section.id}`"
            :aria-current="activeId === section.id ? 'location' : undefined"
            :class="[
              'block rounded-lg px-3 py-2 leading-snug transition-colors',
              activeId === section.id
                ? 'bg-[#eff4ff] font-semibold text-[#255bef]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-[#101c35]'
            ]"
          >
            {{ section.title }}
          </a>
        </li>
      </ul>
    </nav>
  </aside>
</template>
