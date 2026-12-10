import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { albums as albumData } from '../data/albums'
import type { Album } from '../types'

export const useAlbumsStore = defineStore('albums', () => {
  const albums = ref<Album[]>(albumData)
  const selectedGenre = ref('Všetky')
  const searchQuery = ref('')

  const genres = computed(() => {
    const unique = new Set(albums.value.map((album) => album.genre))
    return ['Všetky', ...unique]
  })

  const filteredAlbums = computed(() => {
    return albums.value.filter((album) => {
      const matchesGenre =
        selectedGenre.value === 'Všetky' || album.genre === selectedGenre.value
      const query = searchQuery.value.toLowerCase()
      const matchesSearch =
        album.title.toLowerCase().includes(query) ||
        album.artist.toLowerCase().includes(query)
      return matchesGenre && matchesSearch
    })
  })

  function getAlbumById(id: number): Album | undefined {
    return albums.value.find((album) => album.id === id)
  }

  return { albums, selectedGenre, searchQuery, genres, filteredAlbums, getAlbumById }
})