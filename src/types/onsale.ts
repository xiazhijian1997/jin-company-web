import type { PriceUnit } from './product'

export interface OnSaleItem {
  id: number
  name: string
  description: string
  categoryName: string
  imageUrls: string[]
  price: number
  priceUnit: PriceUnit
  quantity: number
  quantityUnit: string
  isAvailable: boolean
  updatedAt: string
}
