<script setup lang="ts">
import { computed } from 'vue'
import { useAlbumsStore } from '../stores/albums'
import { useCartStore } from '../stores/cart'
import AlbumGrid from '../components/AlbumGrid.vue'

const albumsStore = useAlbumsStore()
const cartStore = useCartStore()

const featuredAlbums = computed(() => albumsStore.albums.slice(0, 4))
</script>

<template>
  <section>
    <div class="hero">
      <h1>Retro Vinyl Shop</h1>
      <p>Legendárne albumy na vinyle. Vypočuj si hudbu tak, ako sa má.</p>
      <RouterLink to="/catalog" class="hero-link">Prejsť do katalógu</RouterLink>
    </div>

    <h2>Odporúčané albumy</h2>
    <AlbumGrid :albums="featuredAlbums" @add-to-cart="cartStore.addToCart" />
  </section>
</template>

<style scoped>
.hero {
  padding: 3rem 2rem;
  margin-bottom: 2rem;
  background: #222;
  color: #fff;
  border-radius: 6px;
  text-align: center;
}

.hero h1 {
  margin-top: 0;
  color: #f5b301;
}

.hero-link {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.6rem 1.2rem;
  background: #f5b301;
  color: #222;
  text-decoration: none;
  font-weight: bold;
}
</style>