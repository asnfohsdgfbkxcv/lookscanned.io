<template>
  <div class="scan-settings">
    <h2 class="scan-settings-title">{{ t('settings.settings') }}</h2>
    <section class="scan-setting-group" aria-labelledby="scan-page-group">
      <h3 id="scan-page-group">{{ t('settings.groupPage') }}</h3>
      <div class="scan-switch-grid">
        <div class="scan-switch-row">
          <label id="scan-colorspace-label">{{ t('settings.colorspace.label') }}</label>
          <div class="scan-switch-control">
            <n-switch v-model:value="colorful" aria-labelledby="scan-colorspace-label" />
            <span class="scan-switch-state">{{
              t(colorful ? 'settings.colorspace.colorful' : 'settings.colorspace.grayscale')
            }}</span>
          </div>
        </div>
        <div class="scan-switch-row">
          <label id="scan-border-label">{{ t('settings.border.label') }}</label>
          <div class="scan-switch-control">
            <n-switch v-model:value="config.border" aria-labelledby="scan-border-label" />
            <span class="scan-switch-state">{{
              t(config.border ? 'settings.border.true' : 'settings.border.false')
            }}</span>
          </div>
        </div>
      </div>
      <ScanSliderControl
        control-id="scan-rotate"
        v-model:value="config.rotate"
        :label="t('settings.rotate')"
        :min="-10"
        :max="10"
        :step="0.1"
        suffix="°"
      />
      <ScanSliderControl
        control-id="scan-rotate-var"
        v-model:value="config.rotate_var"
        :label="t('settings.rotateVariance')"
        :min="0"
        :max="10"
        :step="0.1"
        prefix="±"
        suffix="°"
      />
    </section>
    <section class="scan-setting-group" aria-labelledby="scan-tone-group">
      <h3 id="scan-tone-group">{{ t('settings.groupTone') }}</h3>
      <ScanSliderControl
        control-id="scan-brightness"
        v-model:value="config.brightness"
        :label="t('settings.brightness')"
        :min="0"
        :max="2"
        :step="0.01"
      />
      <ScanSliderControl
        control-id="scan-contrast"
        v-model:value="config.contrast"
        :label="t('settings.contrast')"
        :min="0"
        :max="2"
        :step="0.01"
      />
      <ScanSliderControl
        control-id="scan-yellowish"
        v-model:value="config.yellowish"
        :label="t('settings.yellowish')"
        :min="0"
        :max="2"
        :step="0.01"
      />
    </section>
    <section class="scan-setting-group" aria-labelledby="scan-texture-group">
      <h3 id="scan-texture-group">{{ t('settings.groupTexture') }}</h3>
      <ScanSliderControl
        control-id="scan-blur"
        v-model:value="config.blur"
        :label="t('settings.blur')"
        :min="0"
        :max="1"
        :step="0.01"
      />
      <ScanSliderControl
        control-id="scan-noise"
        v-model:value="config.noise"
        :label="t('settings.noise')"
        :min="0"
        :max="1"
        :step="0.01"
      />
      <ScanSliderControl
        control-id="scan-scale"
        v-model:value="config.scale"
        :label="t('settings.scale')"
        :min="1"
        :max="3"
        :step="0.5"
        suffix="×"
      />
    </section>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { NSwitch } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import { useVModel } from '@vueuse/core'
import type { ScanConfig } from '@/utils/scan-renderer'
import ScanSliderControl from './ScanSliderControl.vue'

const { t } = useI18n()
const props = defineProps<{ config: ScanConfig }>()
const emit = defineEmits<{ (e: 'update:config', config: ScanConfig): void }>()
const config = useVModel(props, 'config', emit)
const colorful = computed({
  get: () => config.value.colorspace !== 'gray',
  set: (value: boolean) => {
    config.value.colorspace = value ? 'sRGB' : 'gray'
  }
})
</script>
