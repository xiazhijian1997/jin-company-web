import { get } from './request'
import type { CompanyInfo, HistoryItem, Facility } from '@/types/company'
import type { ApiResponse } from './types'

export function getCompanyInfo(): Promise<ApiResponse<CompanyInfo>> {
  return get<CompanyInfo>('/company/info')
}

export function getCompanyHistory(): Promise<ApiResponse<HistoryItem[]>> {
  return get<HistoryItem[]>('/company/history')
}

export function getFacilities(): Promise<ApiResponse<Facility[]>> {
  return get<Facility[]>('/company/facilities')
}
