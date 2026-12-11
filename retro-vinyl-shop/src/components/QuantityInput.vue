<script setup lang="ts">
const props = defineProps<{
  modelValue: number
  max?: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease() {
  emit('update:modelValue', props.modelValue - 1)
}

function increase() {
  if (props.max !== undefined && props.modelValue >= props.max) return
  emit('update:modelValue', props.modelValue + 1)
}
</script>

<template>
  <div class="quantity">
    <button type="button" @click="decrease">-</button>
    <span>{{ modelValue }}</span>
    <button type="button" :disabled="max !== undefined && modelValue >= max" @click="increase">
      +
    </button>
  </div>
</template>

<style scoped>
.quantity {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity button {
  width: 2rem;
  height: 2rem;
  border: 1px solid #222;
  background: #fff;
  cursor: pointer;
}

.quantity button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>