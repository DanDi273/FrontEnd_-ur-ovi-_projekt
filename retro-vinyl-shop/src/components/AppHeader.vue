<script setup lang="ts">
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="logo">Retro Vinyl Shop</RouterLink>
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
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #222;
  color: #fff;
}

.logo {
  font-size: 1.4rem;
  font-weight: bold;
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