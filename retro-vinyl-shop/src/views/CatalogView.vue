<script setup lang="ts">
import { useAlbumsStore } from '../stores/albums'
import { useCartStore } from '../stores/cart'
import GenreFilter from '../components/GenreFilter.vue'
import AlbumGrid from '../components/AlbumGrid.vue'

const albumsStore = useAlbumsStore()
const cartStore = useCartStore()
</script>

<template>
  <section>
    <h1>Katalóg</h1>

    <div class="filters">
      <input v-model="albumsStore.searchQuery" placeholder="Hľadať album alebo interpreta..." />
      <GenreFilter v-model="albumsStore.selectedGenre" :genres="albumsStore.genres" />
    </div>

    <AlbumGrid :albums="albumsStore.filteredAlbums" @add-to-cart="cartStore.addToCart" />
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

input {
  padding: 0.6rem;
  max-width: 400px;
  border: 1px solid #222;
}
</style>