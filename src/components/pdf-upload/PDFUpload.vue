<template>
  <n-button block secondary @click="onClick">
    <template #icon
      ><n-icon><FolderOpen16Regular /></n-icon
    ></template>
    {{ t('settings.pdfSelectLabel') }}
  </n-button>
</template>

<script lang="ts" setup>
import { NButton, NIcon } from 'naive-ui'
import { FolderOpen16Regular } from '@vicons/fluent'
import { fileOpen } from 'browser-fs-access'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const emit = defineEmits<{ (e: 'update:pdf', info: File | undefined): void }>()
async function onClick() {
  const file = await fileOpen({
    description: 'PDF Files',
    mimeTypes: ['application/pdf'],
    extensions: ['.pdf']
  })
  emit('update:pdf', file)
}
</script>
