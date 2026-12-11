<script setup lang="ts">
defineProps<{
  price: number
}>()
</script>

<template>
  <span class="price">{{ price.toFixed(2) }} €</span>
</template>

<style scoped>
.price {
  font-weight: bold;
  color: #8b1e3f;
}
</style>