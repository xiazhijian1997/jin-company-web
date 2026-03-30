export type PriceUnit = 'kg' | 'ton' | '個' | 'set' | 'lot'

export type MetalType = 'rare' | 'common'

export interface Category {
  id: number
  name: string
  nameEn: string
  description: string
  type: MetalType
  imageUrl: string
  sortOrder: number
  productCount?: number
}

export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: number
  categoryId: number
  categoryName: string
  name: string
  description: string
  imageUrls: string[]
  priceMin: number
  priceMax: number
  priceUnit: PriceUnit
  specs: ProductSpec[]
  isAvailable: boolean
  sortOrder: number
  updatedAt: string
}

export interface ProductListParams {
  categoryId?: number
  type?: MetalType
  pageNum?: number
  pageSize?: number
}
