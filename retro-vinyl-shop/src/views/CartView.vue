<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import CartItemRow from '../components/CartItemRow.vue'
import PriceTag from '../components/PriceTag.vue'

const cartStore = useCartStore()
</script>

<template>
  <section>
    <h1>Košík</h1>

    <p v-if="cartStore.items.length === 0">
      Košík je prázdny. <RouterLink to="/catalog">Prejsť do katalógu</RouterLink>
    </p>

    <template v-else>
      <div class="list">
        <CartItemRow
          v-for="item in cartStore.items"
          :key="item.album.id"
          :item="item"
          @remove="cartStore.removeFromCart"
          @update-quantity="cartStore.changeQuantity"
        />
      </div>

      <p class="total">Spolu: <PriceTag :price="cartStore.totalPrice" /></p>
      <RouterLink to="/order" class="order-link">Pokračovať k objednávke</RouterLink>
    </template>
  </section>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.total {
  font-size: 1.2rem;
}

.order-link {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  background: #222;
  color: #f5b301;
  text-decoration: none;
}
</style>