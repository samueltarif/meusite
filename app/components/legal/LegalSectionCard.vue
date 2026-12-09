<script setup lang="ts">
import type { LegalCalloutTone, LegalSection } from '~/types/legal'

defineProps<{
  section: LegalSection
}>()

const toneClasses: Record<LegalCalloutTone, { box: string; title: string; icon: string }> = {
  info: {
    box: 'border-slate-200 bg-slate-50 text-slate-700',
    title: 'text-[#101c35]',
    icon: 'info',
  },
  meta: {
    box: 'border-blue-200 bg-[#eff4ff] text-slate-800',
    title: 'text-[#101c35]',
    icon: 'verified_user',
  },
  future: {
    box: 'border-indigo-200 bg-indigo-50/70 text-indigo-950',
    title: 'text-indigo-950',
    icon: 'schedule',
  },
  warning: {
    box: 'border-amber-200 bg-amber-50/80 text-amber-950',
    title: 'text-amber-950',
    icon: 'warning',
  },
}
</script>

<template>
  <section
    :id="section.id"
    class="scroll-mt-28 border-b border-slate-100 pb-8 last:border-b-0 last:pb-0"
  >
    <div class="group flex items-start justify-between gap-3">
      <h2 class="font-heading text-xl font-bold tracking-tight text-[#101c35] sm:text-2xl">
        {{ section.title }}
      </h2>
      <a
        :href="`#${section.id}`"
        :aria-label="`Link direto para ${section.title}`"
        class="mt-1 shrink-0 rounded px-2 py-0.5 text-xs font-semibold text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#255bef]"
      >
        #
      </a>
    </div>

    <div class="mt-4 space-y-4 text-[15px] leading-7 text-slate-700">
      <p v-for="(paragraph, pIdx) in section.paragraphs" :key="`p-${pIdx}`">
        {{ paragraph }}
      </p>

      <ul v-if="section.bullets?.length" class="list-disc space-y-2 pl-5">
        <li v-for="(item, bIdx) in section.bullets" :key="`b-${bIdx}`">
          {{ item }}
        </li>
      </ul>

      <ol v-if="section.ordered?.length" class="list-decimal space-y-2 pl-5">
        <li v-for="(item, oIdx) in section.ordered" :key="`o-${oIdx}`">
          {{ item }}
        </li>
      </ol>

      <div v-if="section.subsections?.length" class="space-y-5 pt-1">
        <div
          v-for="(sub, sIdx) in section.subsections"
          :key="`sub-${sIdx}`"
          class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5"
        >
          <h3 class="font-heading text-base font-bold text-[#101c35]">
            {{ sub.title }}
          </h3>
          <div class="mt-2.5 space-y-2 text-sm leading-6 text-slate-700">
            <p v-for="(sp, spIdx) in sub.paragraphs" :key="`sp-${spIdx}`">
              {{ sp }}
            </p>
            <ul v-if="sub.bullets?.length" class="list-disc space-y-1.5 pl-5">
              <li v-for="(sb, sbIdx) in sub.bullets" :key="`sb-${sbIdx}`">
                {{ sb }}
              </li>
            </ul>
            <ol v-if="sub.ordered?.length" class="list-decimal space-y-1.5 pl-5">
              <li v-for="(so, soIdx) in sub.ordered" :key="`so-${soIdx}`">
                {{ so }}
              </li>
            </ol>
          </div>
        </div>
      </div>

      <div v-if="section.table" class="overflow-x-auto rounded-xl border border-slate-200">
        <table class="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead class="bg-slate-50 text-xs font-bold uppercase tracking-wider text-[#101c35]">
            <tr>
              <th
                v-for="(header, hIdx) in section.table.headers"
                :key="`th-${hIdx}`"
                scope="col"
                class="border-b border-slate-200 px-4 py-3"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 bg-white">
            <tr v-for="(row, rIdx) in section.table.rows" :key="`tr-${rIdx}`">
              <td
                v-for="(cell, cIdx) in row"
                :key="`td-${rIdx}-${cIdx}`"
                :class="cIdx === 0 ? 'px-4 py-3 font-semibold text-[#101c35]' : 'px-4 py-3 text-slate-700'"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="section.callout"
        :class="['rounded-2xl border p-4 sm:p-5', toneClasses[section.callout.tone].box]"
      >
        <p :class="['flex items-center gap-2 text-sm font-bold', toneClasses[section.callout.tone].title]">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
            {{ toneClasses[section.callout.tone].icon }}
          </span>
          {{ section.callout.title }}
        </p>
        <p v-if="section.callout.text" class="mt-2 text-sm leading-6">
          {{ section.callout.text }}
        </p>
        <ul v-if="section.callout.items?.length" class="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6">
          <li v-for="(cItem, cIdx) in section.callout.items" :key="`c-${cIdx}`">
            {{ cItem }}
          </li>
        </ul>
      </div>

      <div v-if="section.links?.length" class="flex flex-wrap gap-3 pt-1">
        <template v-for="(item, lIdx) in section.links" :key="`lnk-${lIdx}`">
          <NuxtLink
            v-if="item.to"
            :to="item.to"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#255bef] transition-colors hover:border-[#255bef]/40 hover:bg-[#eff4ff]"
          >
            {{ item.label }}
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <a
            v-else-if="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#255bef] transition-colors hover:border-[#255bef]/40 hover:bg-[#eff4ff]"
          >
            {{ item.label }}
            <span aria-hidden="true">↗</span>
          </a>
        </template>
      </div>
    </div>
  </section>
</template>
