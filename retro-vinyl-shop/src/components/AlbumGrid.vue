<script setup lang="ts">
import type { Album } from '../types'
import AlbumCard from './AlbumCard.vue'

defineProps<{
  albums: Album[]
}>()

const emit = defineEmits<{
  'add-to-cart': [album: Album]
}>()
</script>

<template>
  <p v-if="albums.length === 0">Nenašli sa žiadne albumy.</p>
  <div v-else class="grid">
    <AlbumCard
      v-for="album in albums"
      :key="album.id"
      :album="album"
      @add-to-cart="emit('add-to-cart', $event)"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}
</style>