<script setup lang="ts">
import type { CartItem } from '../types'
import AlbumCover from './AlbumCover.vue'
import PriceTag from './PriceTag.vue'
import QuantityInput from './QuantityInput.vue'

const props = defineProps<{
  item: CartItem
}>()

const emit = defineEmits<{
  remove: [albumId: number]
  'update-quantity': [albumId: number, quantity: number]
}>()

function onQuantityChange(quantity: number) {
  emit('update-quantity', props.item.album.id, quantity)
}
</script>

<template>
  <div class="row">
    <div class="cover-wrap">
      <AlbumCover :color="item.album.color" :title="item.album.title" />
    </div>
    <div class="info">
      <strong>{{ item.album.title }}</strong>
      <span>{{ item.album.artist }}</span>
    </div>
    <QuantityInput
      :model-value="item.quantity"
      :max="item.album.stock"
      @update:model-value="onQuantityChange"
    />
    <PriceTag :price="item.album.price * item.quantity" />
    <button type="button" class="remove" @click="emit('remove', item.album.id)">Odstrániť</button>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.cover-wrap {
  width: 70px;
  flex-shrink: 0;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.remove {
  border: none;
  background: none;
  color: #8b1e3f;
  cursor: pointer;
  text-decoration: underline;
}
</style>