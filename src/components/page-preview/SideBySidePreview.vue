<template>
  <n-grid cols="1 m:2" x-gap="25px" y-gap="25px" responsive="screen">
    <n-grid-item>
      <n-card class="scan-preview-card">
        <template #cover>
          <h2 class="scan-preview-heading">{{ t('settings.originalDocument') }}</h2>
          <div class="scan-preview-image"><slot name="pdf" /></div>
        </template>
      </n-card>
    </n-grid-item>
    <n-grid-item>
      <n-card class="scan-preview-card scan-preview-card-result">
        <template #cover>
          <h2 class="scan-preview-heading">{{ t('settings.scannedResult') }}</h2>
          <div class="scan-preview-image"><slot name="scan" /></div>
        </template>
      </n-card>
    </n-grid-item>
  </n-grid>
</template>

<script lang="ts" setup>
import { NGrid, NGridItem, NCard } from 'naive-ui'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
