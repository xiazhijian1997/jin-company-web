import { get } from './request'
import type { Category } from '@/types/product'
import type { ApiResponse } from './types'

export function getCategoryList(): Promise<ApiResponse<Category[]>> {
  return get<Category[]>('/category/list')
}

export function getCategoryDetail(id: number): Promise<ApiResponse<Category>> {
  return get<Category>(`/category/${id}`)
}
