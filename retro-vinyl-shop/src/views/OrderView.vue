<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import OrderTable from '../components/OrderTable.vue'

const cartStore = useCartStore()
</script>

<template>
  <section>
    <h1>Objednávka</h1>
    <p v-if="cartStore.items.length === 0">
      Košík je prázdny. <RouterLink to="/catalog">Prejsť do katalógu</RouterLink>
    </p>
    <OrderTable v-else :items="cartStore.items" :total="cartStore.totalPrice" />
  </section>
</template>