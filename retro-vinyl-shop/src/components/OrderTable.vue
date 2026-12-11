<script setup lang="ts">
import type { CartItem } from '../types'
import PriceTag from './PriceTag.vue'

defineProps<{
  items: CartItem[]
  total: number
}>()
</script>

<template>
  <table class="order-table">
    <thead>
      <tr>
        <th>Album</th>
        <th>Množstvo</th>
        <th>Cena</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items" :key="item.album.id">
        <td>{{ item.album.artist }} – {{ item.album.title }}</td>
        <td>{{ item.quantity }}</td>
        <td><PriceTag :price="item.album.price * item.quantity" /></td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="2"><strong>Spolu</strong></td>
        <td><PriceTag :price="total" /></td>
      </tr>
    </tfoot>
  </table>
</template>

<style scoped>
.order-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

th,
td {
  padding: 0.6rem;
  border-bottom: 1px solid #ddd;
  text-align: left;
}
</style>