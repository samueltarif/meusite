<script setup lang="ts">
import LegalDocumentLayout from '~/components/legal/LegalDocumentLayout.vue'
import { privacyDocument } from '~/constants/legal/privacy'

definePageMeta({ layout: 'marketing' })
useLegalSeo(privacyDocument)
</script>

<template>
  <LegalDocumentLayout :document="privacyDocument" />
</template>
