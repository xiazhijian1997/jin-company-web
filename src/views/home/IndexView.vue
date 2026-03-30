<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Timer, Money, Van, Aim, Message } from '@element-plus/icons-vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import PriceTicker from '@/components/common/PriceTicker.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getCategoryList } from '@/api/category'
import { mockCategories } from '@/mock/categories'
import type { Category } from '@/types/product'

const router = useRouter()

// ── Categories ────────────────────────────────────────────────
const { data: categories, loading: catLoading, fetch: fetchCategories } = useMockFallback<Category[]>({
  apiFn: async () => (await getCategoryList()).data,
  mockFn: () => mockCategories,
})

// ── Counter animation ─────────────────────────────────────────
interface Stat { value: number; suffix: string; label: string; prefix?: string }
const statsConfig: Stat[] = [
  { value: 40, suffix: '年+', label: '創業からの実績', prefix: '' },
  { value: 5000, suffix: '+', label: 'トン/年の処理量', prefix: '' },
  { value: 9, suffix: '種類', label: '取扱金属カテゴリ', prefix: '' },
  { value: 3, suffix: '都県', label: '対応エリア', prefix: '' },
]
const animatedStats = ref(statsConfig.map(() => 0))
let statsObserver: IntersectionObserver | null = null

function animateCount(index: number, target: number, duration = 1800) {
  const start = performance.now()
  const step = (now: number) => {
    const progress = Math.min((now - start) / duration, 1)
    const ease = 1 - Math.pow(1 - progress, 3) // ease-out cubic
    animatedStats.value[index] = Math.floor(ease * target)
    if (progress < 1) requestAnimationFrame(step)
    else animatedStats.value[index] = target
  }
  requestAnimationFrame(step)
}

// ── Hero showcase prices ──────────────────────────────────────
const showcasePrices = [
  { metal: '上銅（ピカ銅）', price: '¥1,050', unit: '/kg', color: '#ff7e33', trend: '▲' },
  { metal: '超硬合金', price: '¥2,200', unit: '/kg', color: '#94a3b8', trend: '―' },
  { metal: '銀メッキ品', price: '¥85', unit: '/kg', color: '#fbbf24', trend: '▲' },
]

// ── Hero image carousel ────────────────────────────────────────
const heroImages = [
  '/images/banner/hero1.jpg',
  '/images/banner/hero2.jpg',
  '/images/banner/hero3.jpg',
  '/images/banner/hero4.jpg',
  '/images/banner/hero5.jpg',
]
const heroIndex = ref(0)
let heroTimer: ReturnType<typeof setInterval>

function startHeroSlide() {
  heroTimer = setInterval(() => {
    heroIndex.value = (heroIndex.value + 1) % heroImages.length
  }, 6000)
}

function goToHeroSlide(i: number) {
  clearInterval(heroTimer)
  heroIndex.value = i
  startHeroSlide()
}

// ── Services ──────────────────────────────────────────────────
const services = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>`,
    title: '精密成分分析',
    description: '蛍光X線分析装置（XRF）による精密な成分分析。現場でその場で査定結果を提示します。',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>`,
    title: '希少金属専門買取',
    description: 'メッキ品・超硬合金・パラジウム・プラチナなど、他社対応困難な貴重金属を専門に扱います。',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>`,
    title: '集荷・引取対応',
    description: '大量スクラップはお伺いして引取ります。愛知・岐阜・三重を中心に広域対応。',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>`,
    title: 'ISO14001取得',
    description: '環境マネジメントシステムISO14001認証。金属資源の循環利用で持続可能な社会を目指します。',
  },
]

// ── FAQ ───────────────────────────────────────────────────────
const faqs = [
  { q: '持込む際、事前連絡は必要ですか？', a: '可能であれば事前にお電話いただくとスムーズです。当日の在庫状況や混雑状況をご案内できます。もちろん飛び込みでのご来場も歓迎しています。' },
  { q: '少量でも買取できますか？', a: 'はい、少量でも対応しています。ただし重量が非常に少ない場合は買取単価が変わる場合がありますので、事前にご相談ください。' },
  { q: '汚れたままのスクラップでも大丈夫ですか？', a: '基本的にそのままでも構いません。ただし汚染の程度によっては査定額に影響する場合があります。事前にお電話でご相談いただけると確実です。' },
  { q: '買取金額の支払いはいつですか？', a: '持込の場合はその場で現金払いが基本です。集荷対応の場合は、計量・確認後に銀行振込にて対応しています。' },
  { q: '希少金属の含有量が分からない場合は？', a: '当社にて蛍光X線分析装置（XRF）で成分を計測します。メーカー・品番などの情報があればより精確な査定が可能です。' },
]

onMounted(() => {
  fetchCategories()
  startHeroSlide()

  // Stats counter animation
  const statsEl = document.getElementById('stats-section')
  if (statsEl) {
    statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          statsConfig.forEach((s, i) => animateCount(i, s.value))
          statsObserver?.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    statsObserver.observe(statsEl)
  }
})

onBeforeUnmount(() => {
  statsObserver?.disconnect()
  clearInterval(heroTimer)
})
</script>

<template>
  <div class="home-view">
    <!-- ══ Hero (Asymmetric & Industrial) ══════════════════════════ -->
    <section class="hero">
      <!-- Background Text Overlay -->
      <div class="hero-bg-text" aria-hidden="true">INDUSTRIAL METALS</div>
      
      <!-- Crossfade Background Images -->
      <div class="hero-bg-wrapper">
        <div
          v-for="(img, i) in heroImages"
          :key="img"
          class="hero-bg-slide"
          :class="{ active: i === heroIndex }"
          :style="{ backgroundImage: `url(${img})` }"
        ></div>
        <div class="hero-bg-overlay"></div>
      </div>

      <div class="hero-content container">
        <!-- Main Content -->
        <div class="hero-main">
          <div class="hero-badge-row">
            <span class="hero-est">EST. 1985</span>
            <span class="hero-badge">希少金属・一般金属 高価買取</span>
          </div>
          
          <h1 class="hero-title">
            <span class="title-line">金属スクラップの</span>
            <span class="title-line accent">
              <span class="accent-text">価値を最大限</span>に
              <svg class="title-underline" viewBox="0 0 400 20" preserveAspectRatio="none">
                <path d="M0,10 Q100,20 200,10 T400,10" fill="none" stroke="currentColor" stroke-width="4" />
              </svg>
            </span>
          </h1>

          <p class="hero-subtitle">
            創業40年の専門知識と最新の分析機器で、<br class="pc-br">
            銅・鉄・アルミから超硬合金・メッキ品まで、<br class="pc-br">
            確かな目で適正査定し、業界最高水準で買取します。
          </p>

          <div class="hero-actions">
            <button class="cta-primary" @click="router.push('/contact')">
              <span class="btn-inner">
                <span class="btn-text">無料査定・お問い合わせ</span>
                <el-icon class="btn-icon"><ArrowRight /></el-icon>
              </span>
            </button>
            <button class="cta-secondary" @click="router.push('/products')">
              取扱品目を見る
            </button>
          </div>
        </div>

        <!-- Floating Price Showcase (Glassmorphism) -->
        <div class="hero-side">
          <div class="price-panel-glass">
            <div class="panel-header">
              <span class="live-status">
                <span class="pulse-dot"></span> LIVE MARKET
              </span>
              <h3>本日参考買取価格</h3>
            </div>
            <div class="price-items">
              <div
                v-for="(item, i) in showcasePrices"
                :key="item.metal"
                class="price-card-mini"
                :style="{ animationDelay: `${i * 0.1}s` }"
              >
                <div class="item-head">
                  <span class="item-name">{{ item.metal }}</span>
                  <span class="item-trend" :class="{ up: item.trend === '▲' }">{{ item.trend }}</span>
                </div>
                <div class="item-price-row">
                  <span class="item-val" :style="{ color: item.color }">{{ item.price }}</span>
                  <span class="item-unit">{{ item.unit }}</span>
                </div>
              </div>
            </div>
            <button class="panel-more" @click="router.push('/products')">
              すべての価格を確認する →
            </button>
          </div>
        </div>
      </div>

      <!-- Hero Trust Bar -->
      <div class="hero-trust-bar">
        <div class="container">
          <div class="trust-scroller">
            <div class="trust-item"><el-icon><Timer /></el-icon> 即日査定対応</div>
            <div class="trust-item"><el-icon><Money /></el-icon> その場で現金支払い</div>
            <div class="trust-item"><el-icon><Van /></el-icon> 関東全域・集荷対応</div>
            <div class="trust-item"><el-icon><Aim /></el-icon> XRF成分分析機完備</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ Price Ticker ══════════════════════════════════════════ -->
    <PriceTicker />

    <!-- ══ Stats (Visual Overlap) ════════════════════════════════ -->
    <section id="stats-section" class="stats-section">
      <div class="container">
        <div class="stats-grid-modern">
          <div v-for="(stat, i) in statsConfig" :key="stat.label" class="stat-box">
            <div class="stat-num-wrap">
              <span class="stat-val">{{ animatedStats[i].toLocaleString('ja-JP') }}</span>
              <span class="stat-unit">{{ stat.suffix }}</span>
            </div>
            <div class="stat-info">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ Services (Grid with Depth) ════════════════════════════ -->
    <section class="section services-section">
      <div class="container">
        <div class="section-header-left">
          <h2 class="title-modern">
            <span class="sub">WHY CHOOSE US</span>
            選ばれる理由
          </h2>
          <div class="header-line"></div>
        </div>
        <div class="services-grid-asym">
          <div v-for="service in services" :key="service.title" class="service-block">
            <div class="service-icon-wrap" v-html="service.icon"></div>
            <div class="service-text">
              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ Categories (Bento Grid Layout) ════════════════════════ -->
    <section class="section bento-categories">
      <div class="container">
        <div class="bento-header-row">
          <div class="header-main">
            <span class="surtitle">OUR CAPABILITIES</span>
            <h2 class="section-title-large">取扱品目</h2>
          </div>
          <p class="header-side-text">
            希少金属から一般金属まで、専門の分析機器に基づき、<br>
            あらゆる金属スクラップの価値を正確に評価します。
          </p>
        </div>

        <div class="bento-grid">
          <!-- Big Featured: Rare Metals -->
          <div class="bento-item rare-metals">
            <div class="bento-inner">
              <div class="bento-content">
                <span class="bento-label">SPECIALTY</span>
                <h3>希少金属</h3>
                <p>メッキ品、超硬合金、パラジウムなど精密査定します。</p>
                <div class="bento-badges">
                  <span>銀メッキ</span><span>超硬チップ</span><span>ニッケル</span>
                </div>
                <el-button type="primary" link @click="router.push('/products/category/rare')">詳細を見る →</el-button>
              </div>
              <div class="bento-img" style="background-image: url('/images/categories/platinum.jpg')"></div>
            </div>
          </div>

          <!-- Tall Featured: Copper -->
          <div class="bento-item copper">
            <div class="bento-inner">
              <div class="bento-content">
                <span class="bento-label">CORE</span>
                <h3>銅・電線</h3>
                <p>業界最高水準で買取。</p>
              </div>
              <div class="bento-img" style="background-image: url('/images/categories/copper.jpg')"></div>
            </div>
          </div>

          <!-- Small: Aluminum -->
          <div class="bento-item aluminum">
            <div class="bento-inner">
              <div class="bento-content"><h3>アルミ</h3></div>
              <div class="bento-img" style="background-image: url('/images/categories/aluminum.jpg')"></div>
            </div>
          </div>

          <!-- Small: Iron -->
          <div class="bento-item iron">
            <div class="bento-inner">
              <div class="bento-content"><h3>鉄屑・スクラップ</h3></div>
              <div class="bento-img" style="background-image: url('/images/categories/iron.jpg')"></div>
            </div>
          </div>

          <!-- Wide: Stainless -->
          <div class="bento-item stainless">
            <div class="bento-inner">
              <div class="bento-content">
                <h3>ステンレス・特殊鋼</h3>
                <p>成分に応じた適正査定。</p>
              </div>
              <div class="bento-img" style="background-image: url('/images/categories/stainless.jpg')"></div>
            </div>
          </div>
        </div>

        <div class="bento-cta">
          <button class="btn-outline-large" @click="router.push('/products')">
            取扱品目一覧をすべて見る
          </button>
        </div>
      </div>
    </section>

    <!-- ══ Process Flow (Vertical/Staggered) ══════════════════════ -->
    <section class="section process-modern">
      <div class="container">
        <SectionTitle title="ご利用の流れ" subtitle="お問い合わせから現金受取まで、最短当日対応。" />
        <div class="process-timeline">
          <div class="timeline-line"></div>
          <div class="process-node left">
            <div class="node-num">01</div>
            <div class="node-box">
              <h3>お電話・メール相談</h3>
              <p>品目・数量をご連絡ください。概算価格をご案内します。</p>
            </div>
          </div>
          <div class="process-node right">
            <div class="node-num">02</div>
            <div class="node-box">
              <h3>持込 or 集荷対応</h3>
              <p>ヤードへのお持込み、または弊社より引取りにお伺いします。</p>
            </div>
          </div>
          <div class="process-node left">
            <div class="node-num">03</div>
            <div class="node-box">
              <h3>精密計量・成分分析</h3>
              <p>最新装置で成分を確認し、正確な買取価格を算出します。</p>
            </div>
          </div>
          <div class="process-node right">
            <div class="node-num">04</div>
            <div class="node-box">
              <h3>即日現金お支払い</h3>
              <p>その場で現金にてお支払い。銀行振込にも対応可能です。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ FAQ ═══════════════════════════════════════════════════ -->
    <section class="section faq-section">
      <div class="container">
        <SectionTitle title="よくある質問" subtitle="お客様からよくいただくご質問をまとめました。" />
        <div class="faq-list-custom">
          <el-collapse accordion>
            <el-collapse-item v-for="(faq, i) in faqs" :key="i" :name="i">
              <template #title>
                <div class="faq-q">
                  <span class="q-label">Q</span>
                  <span class="q-text">{{ faq.q }}</span>
                </div>
              </template>
              <div class="faq-a">
                <span class="a-label">A</span>
                <p>{{ faq.a }}</p>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>
    </section>

    <!-- ══ CTA (Industrial Dark) ═════════════════════════════════ -->
    <section class="cta-industrial">
      <div class="cta-noise"></div>
      <div class="container">
        <div class="cta-inner">
          <div class="cta-left">
            <h2 class="cta-heading">金属の価値、<br>正しく査定します</h2>
            <p>
              少量のお持込みから、工場の大規模な撤去まで幅広く対応。<br>
              <strong>月〜土 8:00〜17:00</strong> 営業中
            </p>
          </div>
          <div class="cta-right">
            <button class="cta-btn-main" @click="router.push('/contact')">
              無料査定の依頼はこちら
            </button>
            <div class="cta-phone">
              <span class="label">お電話でのご相談</span>
              <span class="number">052-700-0373</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
// ────────────────────────────────────────────────
// HERO (Asymmetric & Layered)
// ────────────────────────────────────────────────
.hero {
  position: relative;
  min-height: 720px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #050a14;

  @media (max-width: $breakpoint-md) {
    min-height: auto;
    padding-bottom: 80px;
  }
}

.hero-bg-text {
  position: absolute;
  top: 10%;
  left: -5%;
  font-size: 15vw;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.03);
  white-space: nowrap;
  pointer-events: none;
  z-index: 0;
  font-family: $font-family-display;
}

.hero-bg-wrapper {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.hero-bg-slide {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transition: opacity 2s ease-in-out;
  transform: scale(1.05);

  &.active {
    opacity: 1;
    animation: hero-zoom-slow 10s linear forwards;
  }
}

@keyframes hero-zoom-slow {
  from { transform: scale(1.05); }
  to   { transform: scale(1.0); }
}

.hero-bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    rgba(5, 13, 26, 0.92) 0%,
    rgba(5, 13, 26, 0.80) 40%,
    rgba(0, 0, 0, 0.40) 100%
  );
  @include texture-grid(rgba(255, 255, 255, 0.03), 60px);
}

.hero-content {
  position: relative;
  z-index: 10;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: $spacing-3xl;
  align-items: center;
  padding-top: 60px;
  padding-bottom: 120px;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
    padding-bottom: 60px;
  }
}

.hero-badge-row {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
}

.hero-est {
  font-family: $font-family-display;
  font-weight: 700;
  color: $color-accent-gold;
  letter-spacing: 0.15em;
  font-size: $font-size-xs;
  border-right: 1px solid rgba(255,255,255,0.2);
  padding-right: $spacing-md;
}

.hero-badge {
  color: rgba(255,255,255,0.7);
  font-size: $font-size-xs;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.hero-title {
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 900;
  color: #fff;
  line-height: 1.15;
  margin-bottom: $spacing-xl;

  .title-line { display: block; }
  
  .accent {
    position: relative;
    display: inline-block;
    color: $color-accent-gold;

    .title-underline {
      position: absolute;
      bottom: -10px;
      left: 0;
      width: 100%;
      height: 12px;
      color: rgba($color-accent-gold, 0.4);
    }
  }
}

.hero-subtitle {
  font-size: $font-size-lg;
  color: rgba(255,255,255,0.7);
  line-height: 1.8;
  margin-bottom: $spacing-2xl;
  max-width: 600px;
}

.hero-actions {
  display: flex;
  gap: $spacing-lg;
  flex-wrap: wrap;
}

.cta-primary {
  background: $color-accent-gold;
  color: #fff;
  border: none;
  padding: 0 $spacing-xl;
  height: 56px;
  border-radius: 4px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  .btn-inner {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &:hover {
    background: #fff;
    color: $color-primary;
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba($color-accent-gold, 0.3);
  }
}

.cta-secondary {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 0 $spacing-xl;
  height: 56px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    border-color: #fff;
    background: rgba(255,255,255,0.05);
  }
}

// Glass Price Panel
.price-panel-glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: $spacing-xl;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);

  .panel-header {
    margin-bottom: $spacing-lg;
    
    .live-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 10px;
      font-weight: 800;
      color: $color-success;
      letter-spacing: 0.1em;
      margin-bottom: 4px;
    }

    h3 {
      color: #fff;
      font-size: $font-size-md;
      font-weight: 700;
    }
  }
}

.pulse-dot {
  width: 6px;
  height: 6px;
  background: $color-success;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

.price-card-mini {
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  padding: $spacing-md;
  margin-bottom: $spacing-sm;
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 0.3s;

  &:hover {
    transform: translateX(5px);
    background: rgba(255,255,255,0.08);
  }

  .item-head {
    display: flex;
    justify-content: space-between;
    font-size: $font-size-xs;
    color: rgba(255,255,255,0.5);
    margin-bottom: 4px;
  }

  .item-trend {
    color: #94a3b8;
    &.up { color: $color-success; }
  }

  .item-price-row {
    display: flex;
    align-items: baseline;
    gap: 4px;
    
    .item-val {
      font-family: $font-family-display;
      font-size: $font-size-xl;
      font-weight: 700;
    }
    .item-unit {
      font-size: 10px;
      color: rgba(255,255,255,0.4);
    }
  }
}

.panel-more {
  width: 100%;
  margin-top: $spacing-md;
  background: transparent;
  border: none;
  color: $color-accent-gold;
  font-size: $font-size-sm;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  
  &:hover { text-decoration: underline; }
}

.hero-trust-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(255,255,255,0.02);
  border-top: 1px solid rgba(255,255,255,0.05);
  backdrop-filter: blur(5px);
  padding: $spacing-md 0;
}

.trust-scroller {
  display: flex;
  justify-content: space-between;
  
  @media (max-width: $breakpoint-md) {
    flex-wrap: wrap;
    gap: $spacing-md;
    justify-content: center;
  }
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255,255,255,0.5);
  font-size: $font-size-xs;
  font-weight: 600;

  .el-icon { color: $color-accent-gold; font-size: 16px; }
}

// ────────────────────────────────────────────────
// STATS (Modern Layout)
// ────────────────────────────────────────────────
.stats-section {
  background: #0a0f1a;
  padding: 0;
  margin-top: -40px;
  position: relative;
  z-index: 20;
}

.stats-grid-modern {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #fff;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;

  @media (max-width: $breakpoint-md) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-box {
  padding: $spacing-2xl $spacing-md;
  text-align: center;
  border-right: 1px solid #f1f5f9;

  &:last-child { border-right: none; }
  @media (max-width: $breakpoint-md) {
    &:nth-child(2) { border-right: none; }
    border-bottom: 1px solid #f1f5f9;
  }

  .stat-num-wrap {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 2px;
    margin-bottom: 4px;
    color: $color-primary;

    .stat-val {
      font-family: $font-family-display;
      font-size: clamp(32px, 3vw, 48px);
      font-weight: 800;
      line-height: 1;
    }
    .stat-unit {
      font-size: $font-size-sm;
      font-weight: 700;
    }
  }

  .stat-info {
    font-size: $font-size-xs;
    color: #64748b;
    font-weight: 600;
    letter-spacing: 0.05em;
  }
}

// ────────────────────────────────────────────────
// SERVICES (Asymmetric Grid)
// ────────────────────────────────────────────────
.section-header-left {
  margin-bottom: $spacing-3xl;
  
  .title-modern {
    font-size: $font-size-3xl;
    font-weight: 800;
    display: flex;
    flex-direction: column;
    
    .sub {
      font-family: $font-family-display;
      font-size: $font-size-xs;
      color: $color-accent-gold;
      letter-spacing: 0.2em;
      margin-bottom: 8px;
    }
  }

  .header-line {
    width: 60px;
    height: 4px;
    background: $color-accent-gold;
    margin-top: $spacing-md;
  }
}

.services-grid-asym {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-2xl;

  @media (max-width: $breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.service-block {
  display: flex;
  gap: $spacing-xl;
  padding: $spacing-xl;
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.3s;

  &:hover {
    background: #fff;
    box-shadow: 0 15px 30px rgba(0,0,0,0.05);
    transform: translateY(-5px);
  }

  .service-icon-wrap {
    width: 56px;
    height: 56px;
    flex-shrink: 0;
    color: $color-primary;
    :deep(svg) { width: 100%; height: 100%; }
  }

  h3 {
    font-size: $font-size-lg;
    font-weight: 700;
    margin-bottom: $spacing-sm;
  }

  p {
    font-size: $font-size-sm;
    color: #64748b;
    line-height: 1.7;
  }
}

// ────────────────────────────────────────────────
// BENTO CATEGORIES
// ────────────────────────────────────────────────
.bento-categories {
  background: #f1f5f9;
}

.bento-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: $spacing-3xl;

  @media (max-width: $breakpoint-md) {
    flex-direction: column;
    align-items: flex-start;
    gap: $spacing-md;
  }

  .section-title-large {
    font-size: $font-size-3xl;
    font-weight: 900;
  }
  .surtitle {
    font-family: $font-family-display;
    font-size: $font-size-xs;
    color: #94a3b8;
    letter-spacing: 0.1em;
  }
  .header-side-text {
    font-size: $font-size-sm;
    color: #64748b;
    max-width: 400px;
    text-align: right;
    @media (max-width: $breakpoint-md) { text-align: left; }
  }
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 240px);
  gap: $spacing-lg;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: auto;
  }

  @media (max-width: $breakpoint-sm) {
    display: flex;
    flex-direction: column;
  }
}

.bento-item {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  transition: transform 0.4s cubic-bezier(0.2, 1, 0.3, 1);

  &:hover {
    transform: translateY(-8px);
    .bento-img { transform: scale(1.1); }
  }

  .bento-inner {
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .bento-content {
    position: relative;
    z-index: 2;
    padding: $spacing-xl;
    flex: 1;
  }

  .bento-img {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    z-index: 1;
    transition: transform 0.6s ease;
    
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.4), transparent);
    }
  }

  h3 { font-weight: 800; color: $color-text-primary; margin-bottom: 8px; position: relative; z-index: 3; }
  p { font-size: $font-size-sm; color: #64748b; position: relative; z-index: 3; }

  // Specific grid areas
  &.rare-metals {
    grid-column: span 2;
    background: #0f172a;
    h3, p { color: #fff; }
    .bento-badges {
      display: flex;
      gap: 8px;
      margin: $spacing-md 0;
      span {
        background: rgba(255,255,255,0.1);
        padding: 4px 10px;
        border-radius: 4px;
        font-size: 10px;
        color: rgba(255,255,255,0.7);
      }
    }
  }

  &.copper {
    grid-row: span 2;
    .bento-content { color: #fff; h3, p { color: #fff; } }
  }

  &.aluminum, &.iron {
    .bento-img { opacity: 0.8; }
  }

  &.stainless {
    grid-column: span 2;
    .bento-inner { flex-direction: row; }
    .bento-content { flex: 0 0 50%; }
    .bento-img { position: relative; flex: 1; }
  }

  .bento-label {
    font-family: $font-family-display;
    font-size: 10px;
    font-weight: 800;
    color: $color-accent-gold;
    margin-bottom: 8px;
    display: block;
  }
}

.bento-cta {
  margin-top: $spacing-3xl;
  text-align: center;
}

.btn-outline-large {
  padding: $spacing-lg $spacing-3xl;
  background: transparent;
  border: 2px solid $color-primary;
  color: $color-primary;
  font-weight: 700;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: $color-primary;
    color: #fff;
  }
}

// ────────────────────────────────────────────────
// PROCESS timeline
// ────────────────────────────────────────────────
.process-timeline {
  position: relative;
  max-width: 900px;
  margin: $spacing-3xl auto 0;
  padding: $spacing-xl 0;
}

.timeline-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  background: #e2e8f0;
  transform: translateX(-50%);
  @media (max-width: $breakpoint-md) { left: 20px; transform: none; }
}

.process-node {
  position: relative;
  width: 50%;
  margin-bottom: $spacing-3xl;
  
  @media (max-width: $breakpoint-md) { width: 100%; padding-left: 60px; }

  &.left {
    padding-right: $spacing-3xl;
    text-align: right;
    @media (max-width: $breakpoint-md) { text-align: left; padding-right: 0; }
  }
  &.right {
    margin-left: 50%;
    padding-left: $spacing-3xl;
    @media (max-width: $breakpoint-md) { margin-left: 0; padding-left: 60px; }
  }

  .node-num {
    position: absolute;
    top: 0;
    width: 40px;
    height: 40px;
    background: $color-primary;
    color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: $font-family-display;
    font-weight: 800;
    z-index: 5;
    box-shadow: 0 0 0 8px #fff;
    
    @media (min-width: $breakpoint-md) {
      left: 100%;
      transform: translateX(-50%);
      .left & { left: 100%; }
      .right & { left: 0; }
    }
    @media (max-width: $breakpoint-md) { left: 0; }
  }

  .node-box {
    background: #fff;
    padding: $spacing-xl;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.05);

    h3 { font-size: $font-size-md; font-weight: 700; margin-bottom: 8px; }
    p { font-size: $font-size-sm; color: #64748b; line-height: 1.6; }
  }
}

// ────────────────────────────────────────────────
// FAQ (Custom styling)
// ────────────────────────────────────────────────
.faq-list-custom {
  max-width: 800px;
  margin: 0 auto;
  :deep(.el-collapse) { border: none; }
  :deep(.el-collapse-item__header) {
    height: auto;
    padding: $spacing-lg 0;
    border-bottom: 1px solid #f1f5f9;
  }
  :deep(.el-collapse-item__wrap) { border-bottom: none; }
}

.faq-q {
  display: flex;
  gap: $spacing-md;
  align-items: center;
  .q-label {
    width: 32px; height: 32px;
    background: $color-primary;
    color: #fff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-weight: 800; flex-shrink: 0;
  }
  .q-text { font-weight: 700; color: $color-text-primary; }
}

.faq-a {
  display: flex;
  gap: $spacing-md;
  padding: $spacing-md 0 $spacing-lg;
  .a-label {
    width: 32px; height: 32px;
    background: $color-accent-gold;
    color: #fff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-weight: 800; flex-shrink: 0;
  }
  p { font-size: $font-size-sm; color: #64748b; line-height: 1.8; margin: 0; padding-top: 4px; }
}

// ────────────────────────────────────────────────
// CTA (Industrial)
// ────────────────────────────────────────────────
.cta-industrial {
  position: relative;
  background: #0f172a;
  padding: 100px 0;
  color: #fff;
  overflow: hidden;

  .cta-noise {
    position: absolute;
    inset: 0;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  }
}

.cta-inner {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: $breakpoint-md) {
    flex-direction: column;
    text-align: center;
    gap: $spacing-3xl;
  }
}

.cta-heading {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: $spacing-lg;
}

.cta-btn-main {
  background: $color-accent-gold;
  color: #fff;
  border: none;
  padding: 18px 40px;
  font-size: $font-size-md;
  font-weight: 800;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);

  &:hover {
    background: #fff;
    color: $color-primary;
    transform: translateY(-5px);
  }
}

.cta-phone {
  margin-top: $spacing-xl;
  display: flex;
  flex-direction: column;
  .label { font-size: 10px; color: rgba(255,255,255,0.4); letter-spacing: 0.1em; }
  .number { font-family: $font-family-display; font-size: $font-size-3xl; font-weight: 800; color: $color-accent-gold; }
}
</style>
