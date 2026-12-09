<script setup lang="ts">
import LegalDocumentLayout from '~/components/legal/LegalDocumentLayout.vue'
import { termsDocument } from '~/constants/legal/terms'

definePageMeta({ layout: 'marketing' })
useLegalSeo(termsDocument)
</script>

<template>
  <LegalDocumentLayout :document="termsDocument" />
</template>
