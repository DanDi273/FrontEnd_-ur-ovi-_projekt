<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <section>
    <h1>Košík</h1>
    <p v-if="cartStore.items.length === 0">Košík je prázdny.</p>
    <ul>
      <li v-for="item in cartStore.items" :key="item.album.id">
        {{ item.album.title }} × {{ item.quantity }}
        <button @click="cartStore.removeFromCart(item.album.id)">Odstrániť</button>
      </li>
    </ul>
    <p>Spolu: {{ cartStore.totalPrice.toFixed(2) }} € ({{ cartStore.totalItems }} ks)</p>
  </section>
</template>