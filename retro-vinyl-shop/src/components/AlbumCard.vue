<script setup lang="ts">
import type { Album } from '../types'
import AlbumCover from './AlbumCover.vue'
import PriceTag from './PriceTag.vue'

defineProps<{
  album: Album
}>()

const emit = defineEmits<{
  'add-to-cart': [album: Album]
}>()
</script>

<template>
  <article class="card">
    <RouterLink :to="`/album/${album.id}`" class="card-link">
      <AlbumCover :color="album.color" :title="album.title" />
      <h3>{{ album.title }}</h3>
      <p class="artist">{{ album.artist }} · {{ album.year }}</p>
    </RouterLink>
    <div class="card-footer">
      <PriceTag :price="album.price" />
      <button type="button" :disabled="album.stock === 0" @click="emit('add-to-cart', album)">
        Do košíka
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: #fff;
  padding: 1rem;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-link {
  color: inherit;
  text-decoration: none;
}

h3 {
  margin: 0.75rem 0 0.25rem;
  font-size: 1rem;
}

.artist {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-footer button {
  padding: 0.4rem 0.8rem;
  border: none;
  background: #222;
  color: #f5b301;
  cursor: pointer;
}

.card-footer button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>