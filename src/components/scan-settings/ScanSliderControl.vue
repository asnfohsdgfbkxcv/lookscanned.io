<template>
  <div class="scan-slider-control">
    <div class="scan-slider-heading">
      <label :for="controlId">{{ label }}</label>
      <output :for="controlId">{{ formattedValue }}</output>
    </div>
    <input
      :id="controlId"
      class="scan-slider-input"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="value"
      :aria-valuetext="formattedValue"
      :style="{ '--scan-progress': progress + '%' }"
      @input="emit('update:value', Number(($event.target as HTMLInputElement).value))"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
const props = withDefaults(
  defineProps<{
    controlId: string
    label: string
    value: number
    min: number
    max: number
    step: number
    prefix?: string
    suffix?: string
  }>(),
  { prefix: '', suffix: '' }
)
const emit = defineEmits<{ (event: 'update:value', value: number): void }>()
const progress = computed(() => ((props.value - props.min) / (props.max - props.min)) * 100)
const formattedValue = computed(
  () => props.prefix + Number(props.value.toFixed(2)).toString() + props.suffix
)
</script>
