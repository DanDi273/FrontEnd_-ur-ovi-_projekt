<script setup lang="ts">
defineProps<{
  color: string
  title: string
}>()
</script>

<template>
  <div class="cover" :style="{ backgroundColor: color }">
    <div class="vinyl"></div>
    <span class="cover-title">{{ title }}</span>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 4px;
  display: flex;
  align-items: flex-end;
  padding: 0.75rem;
  color: #fff;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.vinyl {
  position: absolute;
  top: 50%;
  right: -25%;
  width: 70%;
  aspect-ratio: 1 / 1;
  transform: translateY(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, #f5b301 0 12%, #111 13% 100%);
  opacity: 0.85;
}

.cover-title {
  position: relative;
  font-weight: bold;
  font-size: 0.9rem;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
}
</style>