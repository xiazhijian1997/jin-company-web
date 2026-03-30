export interface CompanyInfo {
  id: number
  name: string
  nameEn: string
  foundedYear: number
  capital: string
  employees: number
  address: string
  tel: string
  fax: string
  email: string
  businessHours: string
  closedDays: string
  description: string
  mission: string
  certifications: string[]
  imageUrls: string[]
}

export interface HistoryItem {
  year: number
  month?: number
  event: string
}

export interface Facility {
  id: number
  name: string
  description: string
  imageUrl: string
  area?: string
}
