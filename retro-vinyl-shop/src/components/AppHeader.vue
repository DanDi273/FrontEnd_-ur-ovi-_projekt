<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/cart">Košík ({{ cartStore.totalItems }})</RouterLink>
    <nav class="nav">
      <RouterLink to="/">Domov</RouterLink>
      <RouterLink to="/catalog">Katalóg</RouterLink>
      <RouterLink to="/cart">Košík</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: #222;
  color: #fff;
  border-bottom: 4px solid #f5b301;
}

.logo {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  color: #fff;
  text-decoration: none;
}

.nav {
  display: flex;
  gap: 1.5rem;
}

.nav a {
  color: #ddd;
  text-decoration: none;
}

.nav a.router-link-exact-active {
  color: #f5b301;
  font-weight: bold;
}
</style>