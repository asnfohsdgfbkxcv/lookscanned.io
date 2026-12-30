<template>
  <div class="scan-workspace">
    <div class="scan-sidebar-track">
      <aside class="scan-sidebar" :aria-label="t('settings.settings')">
        <div class="scan-document"><slot name="document" /></div>
        <div class="scan-controls"><slot name="settings" /></div>
        <div class="scan-actions"><slot name="actions" /></div>
      </aside>
    </div>
    <section class="scan-preview" :aria-label="t('settings.preview')">
      <slot name="preview" />
    </section>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
