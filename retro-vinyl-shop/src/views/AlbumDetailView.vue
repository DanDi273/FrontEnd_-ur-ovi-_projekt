<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAlbumsStore } from '../stores/albums'
import { useCartStore } from '../stores/cart'
import AlbumCover from '../components/AlbumCover.vue'
import PriceTag from '../components/PriceTag.vue'

const route = useRoute()
const albumsStore = useAlbumsStore()
const cartStore = useCartStore()

const album = computed(() => albumsStore.getAlbumById(Number(route.params.id)))
</script>

<template>
  <section>
    <RouterLink to="/catalog">&larr; Späť do katalógu</RouterLink>

    <p v-if="!album">Album sa nenašlo.</p>

    <div v-else class="detail">
      <div class="cover-wrap">
        <AlbumCover :color="album.color" :title="album.title" />
      </div>

      <div class="info">
        <h1>{{ album.title }}</h1>
        <p class="artist">{{ album.artist }} · {{ album.year }}</p>
        <p>Žáner: {{ album.genre }}</p>
        <p>{{ album.description }}</p>
        <p>Na sklade: {{ album.stock }} ks</p>
        <p><PriceTag :price="album.price" /></p>

        <button type="button" :disabled="album.stock === 0" @click="cartStore.addToCart(album)">
          Pridať do košíka
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.detail {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 1.5rem;
}

.cover-wrap {
  width: 300px;
  max-width: 100%;
}

.info {
  flex: 1;
  min-width: 250px;
}

.artist {
  color: #666;
}

button {
  padding: 0.6rem 1.2rem;
  border: none;
  background: #222;
  color: #f5b301;
  cursor: pointer;
}

button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>