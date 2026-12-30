<template>
  <div class="scan-file-info" role="status">
    <n-icon :component="Attach16Regular" aria-hidden="true" />
    <span class="scan-file-name" :title="pdf.name">{{ pdf.name }}</span>
    <span class="scan-file-size">{{ filesize(pdf.size) }}</span>
  </div>
</template>

<script lang="ts" setup>
import { NIcon } from 'naive-ui'
import { Attach16Regular } from '@vicons/fluent'
import { filesize } from 'filesize'
defineProps<{ pdf: File }>()
</script>
