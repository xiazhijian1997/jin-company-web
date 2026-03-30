import { get } from './request'
import type { Product, ProductListParams } from '@/types/product'
import type { ApiResponse, PageResult } from './types'

export function getProductList(params?: ProductListParams): Promise<ApiResponse<PageResult<Product>>> {
  return get<PageResult<Product>>('/product/list', params as Record<string, unknown>)
}

export function getProductDetail(id: number): Promise<ApiResponse<Product>> {
  return get<Product>(`/product/${id}`)
}
