// src/types/product.ts
export interface Product {
  id: number
  name: string
  price: string
  originalPrice?: string // optional
  image: string
  rating: number
  reviews: number
  isNew: boolean
  category: 'Women' | 'Men' | 'Unisex' // narrow type instead of plain string
}
