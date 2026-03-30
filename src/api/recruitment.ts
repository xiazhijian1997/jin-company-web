import { get } from './request'
import type { JobPosting } from '@/types/recruitment'
import type { ApiResponse } from './types'

export function getJobList(): Promise<ApiResponse<JobPosting[]>> {
  return get<JobPosting[]>('/recruitment/list')
}

export function getJobDetail(id: number): Promise<ApiResponse<JobPosting>> {
  return get<JobPosting>(`/recruitment/${id}`)
}
