import type { CompanyInfo, HistoryItem, Facility } from '@/types/company'

const base = import.meta.env.BASE_URL || '/'

export const mockCompanyInfo: CompanyInfo = {
  id: 1,
  name: '金城産業',
  nameEn: 'Kinjo Sangyo',
  foundedYear: 1985,
  capital: '5,000万円',
  employees: 45,
  address: '〒452-0822 愛知県名古屋市西区中小田井4丁目',
  tel: '052-700-0373',
  fax: '052-700-0373',
  email: 'info@kinjo-sangyo.co.jp',
  businessHours: '月〜金 8:00〜17:00 / 土 8:00〜12:00',
  closedDays: '日曜日・祝日・年末年始',
  description: '当社は1985年の創業以来、金属スクラップのリサイクル事業を通じて資源の有効活用と環境保全に取り組んでいます。一般金属から希少金属まで幅広く対応し、適正な価格での買取と迅速な対応をお約束します。',
  mission: '金属資源の循環を通じて、持続可能な社会の実現に貢献する。',
  certifications: [
    '古物商許可証',
    'ISO 14001認証',
    '産業廃棄物収集運搬業許可',
    '金属くず商許可',
  ],
  imageUrls: [
    `${base}images/company/facility-overview.jpg`,
    `${base}images/company/yard-1.jpg`,
    `${base}images/company/processing-1.jpg`,
  ],
}

export const mockHistory: HistoryItem[] = [
  { year: 1985, month: 4, event: '愛知県にて個人商店として創業' },
  { year: 1990, month: 6, event: '株式会社に改組、資本金1,000万円' },
  { year: 1995, month: 3, event: '現在地に移転。ヤード面積3,000㎡に拡張' },
  { year: 2000, month: 9, event: 'ISO 14001環境マネジメントシステム取得' },
  { year: 2005, month: 4, event: '希少金属専門部門を新設。超硬・メッキ品の取扱開始' },
  { year: 2010, month: 7, event: '分析設備を導入。蛍光X線分析装置の本格稼働' },
  { year: 2015, month: 10, event: '創業30周年。年間取扱量5,000トン突破' },
  { year: 2020, month: 1, event: 'デジタル化推進。オンライン査定・電子請求書対応開始' },
  { year: 2024, month: 4, event: '第2ヤードを開設。総面積8,000㎡体制へ' },
]

export const mockFacilities: Facility[] = [
  {
    id: 1,
    name: 'メインヤード',
    description: '約5,000㎡の広大なヤード。大型トラックの直接乗り入れ可能。スクラップの分別・保管エリアを完備。',
    imageUrl: `${base}images/company/main-yard.jpg`,
    area: '5,000㎡',
  },
  {
    id: 2,
    name: '分析・選別室',
    description: '蛍光X線分析装置（XRF）を完備。持込品をその場で成分分析し、適正価格を提示します。',
    imageUrl: `${base}images/company/analysis-room.jpg`,
    area: '200㎡',
  },
  {
    id: 3,
    name: '希少金属保管庫',
    description: '温度・湿度管理された専用保管庫。メッキ品・超硬合金などの貴重品を安全に管理。',
    imageUrl: `${base}images/company/rare-vault.jpg`,
    area: '150㎡',
  },
  {
    id: 4,
    name: '場内販売コーナー',
    description: '整備済みスクラップ・二次原料の直売エリア。個人・業者問わずご来場いただけます。',
    imageUrl: `${base}images/company/sales-corner.jpg`,
    area: '500㎡',
  },
]
