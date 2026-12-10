<script setup lang="ts">
import { useAlbumsStore } from '../stores/albums'
import { useCartStore } from '../stores/cart'

const albumsStore = useAlbumsStore()
const cartStore = useCartStore()
</script>

<template>
  <section>
    <h1>Katalóg</h1>

    <input v-model="albumsStore.searchQuery" placeholder="Hľadať..." />
    <select v-model="albumsStore.selectedGenre">
      <option v-for="genre in albumsStore.genres" :key="genre" :value="genre">
        {{ genre }}
      </option>
    </select>

    <ul>
      <li v-for="album in albumsStore.filteredAlbums" :key="album.id">
        {{ album.artist }} – {{ album.title }} ({{ album.price }} €)
        <button @click="cartStore.addToCart(album)">Do košíka</button>
      </li>
    </ul>
  </section>
</template>