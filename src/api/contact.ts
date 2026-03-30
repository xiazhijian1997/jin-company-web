import { post } from './request'
import type { ContactForm } from '@/types/contact'
import type { ApiResponse } from './types'

export function submitContact(data: ContactForm): Promise<ApiResponse<null>> {
  return post<null>('/contact/submit', data)
}
