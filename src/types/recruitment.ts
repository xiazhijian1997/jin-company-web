export type EmploymentType = '正社員' | 'パート・アルバイト' | '契約社員' | '派遣社員'

export interface JobPosting {
  id: number
  title: string
  employmentType: EmploymentType
  department: string
  location: string
  salary: string
  workHours: string
  holidays: string
  requirements: string
  description: string
  benefits: string[]
  isActive: boolean
  postedAt: string
}

export interface Benefit {
  icon: string
  title: string
  description: string
}
