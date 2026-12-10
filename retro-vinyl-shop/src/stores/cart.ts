import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Album, CartItem } from '../types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.album.price * item.quantity, 0),
  )

  function addToCart(album: Album) {
    const existing = items.value.find((item) => item.album.id === album.id)
    if (existing) {
      if (existing.quantity < album.stock) {
        existing.quantity++
      }
    } else {
      items.value.push({ album, quantity: 1 })
    }
  }

  function removeFromCart(albumId: number) {
    items.value = items.value.filter((item) => item.album.id !== albumId)
  }

  function changeQuantity(albumId: number, quantity: number) {
    const item = items.value.find((item) => item.album.id === albumId)
    if (!item) return
    if (quantity <= 0) {
      removeFromCart(albumId)
    } else {
      item.quantity = Math.min(quantity, item.album.stock)
    }
  }

  function clearCart() {
    items.value = []
  }

  return { items, totalItems, totalPrice, addToCart, removeFromCart, changeQuantity, clearCart }
})