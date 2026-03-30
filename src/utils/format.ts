import type { PriceUnit } from '@/types/product'

export function formatPrice(amount: number, unit: PriceUnit = 'kg'): string {
  const formatted = new Intl.NumberFormat('ja-JP').format(amount)
  return `¥${formatted}/${unit}`
}

export function formatPriceRange(min: number, max: number, unit: PriceUnit = 'kg'): string {
  if (min === max) return formatPrice(min, unit)
  const fMin = new Intl.NumberFormat('ja-JP').format(min)
  const fMax = new Intl.NumberFormat('ja-JP').format(max)
  return `¥${fMin}〜¥${fMax}/${unit}`
}

export function formatWeight(kg: number): string {
  if (kg >= 1000) {
    return `${(kg / 1000).toFixed(1)}トン`
  }
  return `${new Intl.NumberFormat('ja-JP').format(kg)}kg`
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}
