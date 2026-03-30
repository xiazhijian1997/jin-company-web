import axios, { type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import type { ApiResponse } from './types'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - unwrap RuoYi envelope
request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const res = response.data
    if (res.code !== 200) {
      ElMessage.error(res.msg || 'サーバーエラーが発生しました')
      return Promise.reject(new Error(res.msg || 'Error'))
    }
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      ElMessage.error('認証が必要です。ログインしてください。')
    } else if (error.response?.status === 403) {
      ElMessage.error('アクセス権限がありません。')
    } else if (error.response?.status >= 500) {
      ElMessage.error('サーバーエラーが発生しました。しばらくしてからお試しください。')
    }
    return Promise.reject(error)
  }
)

export function get<T>(url: string, params?: Record<string, unknown>): Promise<ApiResponse<T>> {
  return request.get<ApiResponse<T>>(url, { params }).then(r => r.data)
}

export function post<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
  return request.post<ApiResponse<T>>(url, data).then(r => r.data)
}

export default request
