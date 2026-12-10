export interface Album {
  id: number
  title: string
  artist: string
  year: number
  genre: string
  price: number
  color: string
  stock: number
  description: string
}

export interface CartItem {
  album: Album
  quantity: number
}