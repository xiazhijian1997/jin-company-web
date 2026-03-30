<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import MetalCategoryCard from '@/components/common/MetalCategoryCard.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getCategoryList } from '@/api/category'
import { mockCategories } from '@/mock/categories'
import type { Category, MetalType } from '@/types/product'

const activeTab = ref<MetalType | 'all'>('all')

const { data: categories, loading, fetch } = useMockFallback<Category[]>({
  apiFn: async () => (await getCategoryList()).data,
  mockFn: () => mockCategories,
})

const filteredCategories = computed(() => {
  if (!categories.value) return []
  if (activeTab.value === 'all') return categories.value
  return categories.value.filter(c => c.type === activeTab.value)
})

onMounted(() => fetch())
</script>

<template>
  <div class="category-list-view">
    <BreadcrumbNav :items="[{ label: '取扱品目' }]" />

    <!-- ══ Hero (Industrial & Asymmetric) ══════════════════════════ -->
    <section class="page-hero">
      <div class="hero-bg-text" aria-hidden="true">METAL CATEGORIES</div>
      <div class="hero-grid-lines"></div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge-row">
            <span class="hero-dot"></span>
            <span class="hero-tag">OUR CAPABILITIES</span>
          </div>
          <h1 class="hero-title">
            <span class="title-main">取扱品目</span>
            <span class="title-sub">EXPERTISE IN EVERY METAL</span>
          </h1>
          <div class="hero-lead-box">
            <p class="hero-lead">
              金城産業は、希少金属から一般金属まで、<br>
              最新の分析機器と確かな技術で、あらゆる金属の価値を最大限に引き出します。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ Main Content ════════════════════════════════════════════ -->
    <section class="section categories-section">
      <div class="container">
        <!-- Filter Navigation -->
        <div class="filter-nav">
          <div class="filter-label">FILTER BY TYPE</div>
          <div class="filter-tabs">
            <button
              v-for="tab in [
                { key: 'all', label: 'ALL METALS' },
                { key: 'rare', label: 'RARE METALS' },
                { key: 'common', label: 'COMMON METALS' },
              ]"
              :key="tab.key"
              class="filter-tab"
              :class="{ active: activeTab === tab.key }"
              @click="activeTab = tab.key as typeof activeTab"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="categories-bento">
          <div v-for="i in 6" :key="i" class="bento-skeleton">
            <el-skeleton :rows="4" animated />
          </div>
        </div>

        <!-- Bento Grid -->
        <div v-else class="categories-bento" :class="`filter-${activeTab}`">
          <MetalCategoryCard
            v-for="(cat, i) in filteredCategories"
            :key="cat.id"
            :category="cat"
            :class="[
              'bento-item',
              i % 5 === 0 ? 'bento-wide' : '',
              i % 7 === 0 ? 'bento-tall' : ''
            ]"
          />
        </div>

        <!-- Empty -->
        <div v-if="!loading && filteredCategories.length === 0" class="empty-state">
          <el-empty description="該当する品目が見つかりませんでした" />
        </div>
      </div>
    </section>

    <!-- ══ Industrial Info Cards ══════════════════════════════════ -->
    <section class="info-section">
      <div class="container">
        <div class="info-bento">
          <div class="info-card industrial-dark">
            <div class="info-num">01</div>
            <div class="info-content">
              <h3>持込査定・即日対応</h3>
              <p>ヤードへ直接お持込みください。成分分析後、その場で査定・現金お支払いいたします。</p>
            </div>
            <div class="info-bg-icon">📋</div>
          </div>
          
          <div class="info-card industrial-gold">
            <div class="info-num">02</div>
            <div class="info-content">
              <h3>集荷・引取サービス</h3>
              <p>大量のスクラップや重量物は弊社車両にて引取りに伺います。関東全域・東海エリア対応。</p>
            </div>
            <div class="info-bg-icon">🚛</div>
          </div>

          <div class="info-card industrial-glass">
            <div class="info-num">03</div>
            <div class="info-content">
              <h3>XRF精密成分分析</h3>
              <p>最新の蛍光X線分析装置（XRF）を完備。見た目では判断できない成分も正確に計測します。</p>
            </div>
            <div class="info-bg-icon">🔬</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
// ────────────────────────────────────────────────
// HERO (Industrial & Asymmetric)
// ────────────────────────────────────────────────
.page-hero {
  position: relative;
  background: #0a0f1a;
  padding: 100px 0 60px;
  overflow: hidden;
  color: #fff;

  .hero-bg-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 15vw;
    font-weight: 900;
    color: rgba(255, 255, 255, 0.02);
    white-space: nowrap;
    z-index: 0;
    font-family: $font-family-display;
    pointer-events: none;
  }

  .hero-grid-lines {
    position: absolute;
    inset: 0;
    @include texture-grid(rgba(255, 255, 255, 0.03), 40px);
    z-index: 1;
  }

  .container { position: relative; z-index: 2; }
}

.hero-badge-row {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  .hero-dot { width: 8px; height: 8px; background: $color-accent-gold; border-radius: 50%; }
  .hero-tag { font-family: $font-family-display; font-size: $font-size-xs; font-weight: 800; color: rgba(255,255,255,0.5); letter-spacing: 0.2em; }
}

.hero-title {
  margin-bottom: $spacing-xl;
  .title-main { display: block; font-size: clamp(40px, 8vw, 72px); font-weight: 900; line-height: 1; margin-bottom: 8px; }
  .title-sub { display: block; font-family: $font-family-display; font-size: $font-size-sm; color: $color-accent-gold; font-weight: 800; letter-spacing: 0.3em; }
}

.hero-lead-box {
  max-width: 600px;
  padding-left: $spacing-lg;
  border-left: 2px solid rgba(255,255,255,0.1);
  .hero-lead { font-size: $font-size-md; font-weight: 500; line-height: 1.8; color: rgba(255,255,255,0.7); }
}

// ────────────────────────────────────────────────
// FILTER NAV
// ────────────────────────────────────────────────
.filter-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 60px;
  
  .filter-label {
    font-family: $font-family-display;
    font-size: 10px;
    font-weight: 800;
    color: #94a3b8;
    letter-spacing: 0.2em;
    margin-bottom: $spacing-md;
  }
}

.filter-tabs {
  display: inline-flex;
  background: #f1f5f9;
  padding: 6px;
  border-radius: 100px;
  gap: 4px;
}

.filter-tab {
  padding: 10px 24px;
  border: none;
  background: transparent;
  border-radius: 100px;
  font-family: $font-family-display;
  font-size: 12px;
  font-weight: 800;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s;
  letter-spacing: 0.05em;

  &:hover { color: $color-primary; }
  &.active {
    background: #fff;
    color: $color-primary;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }
}

// ────────────────────────────────────────────────
// BENTO GRID
// ────────────────────────────────────────────────
.categories-bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-lg;
  
  @media (max-width: $breakpoint-lg) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: $breakpoint-sm) { display: flex; flex-direction: column; }
}

.bento-item {
  &.bento-wide { grid-column: span 2; }
  &.bento-tall { grid-row: span 2; }
  
  @media (max-width: $breakpoint-lg) {
    &.bento-wide, &.bento-tall { grid-column: auto; grid-row: auto; }
  }
}

.bento-skeleton {
  background: #fff;
  padding: $spacing-xl;
  border-radius: 12px;
  border: 1px solid #f1f5f9;
}

// ────────────────────────────────────────────────
// INFO BENTO
// ────────────────────────────────────────────────
.info-section {
  background: #f8fafc;
  padding: 80px 0;
  margin-top: 80px;
}

.info-bento {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-xl;
  
  @media (max-width: $breakpoint-md) { grid-template-columns: 1fr; }
}

.info-card {
  position: relative;
  padding: 40px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 240px;
  
  .info-num {
    font-family: $font-family-display;
    font-size: 48px;
    font-weight: 900;
    line-height: 1;
    margin-bottom: 20px;
    opacity: 0.2;
  }

  .info-content {
    position: relative;
    z-index: 2;
    h3 { font-size: $font-size-lg; font-weight: 800; margin-bottom: 12px; }
    p { font-size: $font-size-sm; line-height: 1.7; opacity: 0.8; }
  }

  .info-bg-icon {
    position: absolute;
    bottom: -20px;
    right: -10px;
    font-size: 120px;
    opacity: 0.05;
    transform: rotate(-15deg);
  }

  &.industrial-dark {
    background: #0f172a;
    color: #fff;
    .info-num { color: $color-accent-gold; opacity: 0.4; }
  }

  &.industrial-gold {
    background: $color-accent-gold;
    color: #fff;
    .info-num { color: #fff; opacity: 0.4; }
  }

  &.industrial-glass {
    background: #fff;
    border: 1px solid #e2e8f0;
    .info-num { color: $color-primary; opacity: 0.1; }
    h3 { color: $color-text-primary; }
    p { color: #64748b; }
  }
}
</style>

