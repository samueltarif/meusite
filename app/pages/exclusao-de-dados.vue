<script setup lang="ts">
import LegalDocumentLayout from '~/components/legal/LegalDocumentLayout.vue'
import { dataDeletionDocument } from '~/constants/legal/dataDeletion'

definePageMeta({ layout: 'marketing' })
useLegalSeo(dataDeletionDocument)
</script>

<template>
  <LegalDocumentLayout :document="dataDeletionDocument" />
</template>
