// RuoYi standard response envelope
export interface ApiResponse<T = unknown> {
  code: number      // 200 = success
  msg: string
  data: T
  total?: number
  rows?: T[]
}

export interface PageResult<T> {
  rows: T[]
  total: number
}
