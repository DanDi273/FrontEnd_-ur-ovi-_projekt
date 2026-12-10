<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section>
    <h1>Detail albumu</h1>
    <p>ID albumu: {{ route.params.id }}</p>
  </section>
</template>