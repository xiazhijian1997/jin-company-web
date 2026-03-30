import { get } from './request'
import type { OnSaleItem } from '@/types/onsale'
import type { ApiResponse, PageResult } from './types'

export function getOnsaleList(params?: { pageNum?: number; pageSize?: number }): Promise<ApiResponse<PageResult<OnSaleItem>>> {
  return get<PageResult<OnSaleItem>>('/onsale/list', params as Record<string, unknown>)
}

export function getOnsaleDetail(id: number): Promise<ApiResponse<OnSaleItem>> {
  return get<OnSaleItem>(`/onsale/${id}`)
}
