<script setup lang="ts">
defineProps<{
  genres: string[]
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="genre-filter">
    <button
      v-for="genre in genres"
      :key="genre"
      type="button"
      :class="{ active: genre === modelValue }"
      @click="emit('update:modelValue', genre)"
    >
      {{ genre }}
    </button>
  </div>
</template>

<style scoped>
.genre-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.genre-filter button {
  padding: 0.4rem 0.9rem;
  border: 1px solid #222;
  border-radius: 999px;
  background: #fff;
  cursor: pointer;
}

.genre-filter button.active {
  background: #222;
  color: #f5b301;
}
</style>