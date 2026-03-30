export interface ContactForm {
  name: string
  company: string
  email: string
  tel: string
  inquiryType: string
  message: string
}

export type InquiryType =
  | '買取・回収について'
  | '場内販売について'
  | '採用について'
  | 'その他'
