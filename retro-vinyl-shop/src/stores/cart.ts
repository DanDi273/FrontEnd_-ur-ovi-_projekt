import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { albums } from '../data/albums'
import type { Album, CartItem } from '../types'

const STORAGE_KEY = 'retro-vinyl-shop-cart'

interface SavedItem {
  albumId: number
  quantity: number
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const saved: SavedItem[] = JSON.parse(raw)
    if (!Array.isArray(saved)) return []

    const result: CartItem[] = []
    for (const entry of saved) {
      const album = albums.find((a) => a.id === entry.albumId)
      if (album && entry.quantity > 0) {
        result.push({ album, quantity: Math.min(entry.quantity, album.stock) })
      }
    }
    return result
  } catch {
    return []
  }
}

function saveCart(items: CartItem[]) {
  try {
    const toSave: SavedItem[] = items.map((item) => ({
      albumId: item.album.id,
      quantity: item.quantity,
    }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch {
    // localStorage nemusí byť dostupný, košík potom funguje len v pamäti
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(loadCart())

  watch(items, (newItems) => saveCart(newItems), { deep: true })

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