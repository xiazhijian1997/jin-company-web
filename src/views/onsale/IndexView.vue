<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import LazyImage from '@/components/common/LazyImage.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getOnsaleList } from '@/api/onsale'
import { mockOnSaleItems } from '@/mock/onsale'
import type { OnSaleItem } from '@/types/onsale'
import { formatPrice, formatWeight } from '@/utils/format'

const router = useRouter()

const { data: rawItems, loading, fetch } = useMockFallback<{ rows: OnSaleItem[]; total: number }>({
  apiFn: async () => (await getOnsaleList()).data,
  mockFn: () => ({ rows: mockOnSaleItems, total: mockOnSaleItems.length }),
})

const items = computed(() => rawItems.value?.rows ?? [])
const availableItems = computed(() => items.value.filter(i => i.isAvailable))
const soldOutItems = computed(() => items.value.filter(i => !i.isAvailable))

onMounted(() => fetch())
</script>

<template>
  <div class="onsale-view">
    <BreadcrumbNav :items="[{ label: '場内販売' }]" />

    <!-- Hero with background image -->
    <div class="page-hero">
      <div class="page-hero-bg"></div>
      <div class="page-hero-overlay"></div>
      <div class="container page-hero-content">
        <h1 class="page-hero-title">場内販売</h1>
        <p class="page-hero-sub">整備済みスクラップ・二次原料を直接販売しています。個人・業者問わずご来場いただけます。</p>
      </div>
    </div>

    <!-- Info -->
    <section class="onsale-info">
      <div class="container">
        <div class="info-cards">
          <div class="info-card">
            <div class="info-icon">🕐</div>
            <h3>販売時間</h3>
            <p>月〜金 8:00〜16:30<br>土 8:00〜11:30</p>
          </div>
          <div class="info-card">
            <div class="info-icon">💰</div>
            <h3>お支払い</h3>
            <p>現金・銀行振込<br>（法人のみ掛払い応相談）</p>
          </div>
          <div class="info-card">
            <div class="info-icon">🚛</div>
            <h3>配送・運搬</h3>
            <p>お引取りが基本ですが、<br>大口のご注文は配送相談可</p>
          </div>
          <div class="info-card">
            <div class="info-icon">📞</div>
            <h3>事前連絡</h3>
            <p>在庫確認のため、<br>来場前にお電話ください</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Items -->
    <section class="section">
      <div class="container">
        <SectionTitle
          title="販売品目"
          subtitle="在庫状況は随時更新しています。最新情報はお電話にてご確認ください。"
        />

        <div v-if="loading" class="items-grid">
          <el-skeleton v-for="i in 4" :key="i" :rows="4" animated />
        </div>

        <!-- Available -->
        <div v-else>
          <div v-if="availableItems.length" class="items-grid">
            <div
              v-for="item in availableItems"
              :key="item.id"
              class="sale-card"
            >
              <div class="card-image">
                <LazyImage :src="item.imageUrls[0] || ''" :alt="item.name" aspect-ratio="4/3" />
                <span class="available-badge">販売中</span>
              </div>
              <div class="card-body">
                <div class="card-category">{{ item.categoryName }}</div>
                <h3 class="card-name">{{ item.name }}</h3>
                <p class="card-desc">{{ item.description }}</p>
                <div class="card-footer">
                  <div class="card-price">{{ formatPrice(item.price, item.priceUnit) }}</div>
                  <div class="card-stock">
                    在庫: {{ formatWeight(item.quantity) }}
                  </div>
                </div>
                <el-button
                  type="primary"
                  size="small"
                  class="card-btn"
                  @click="router.push('/contact')"
                >
                  問い合わせる
                </el-button>
              </div>
            </div>
          </div>

          <!-- Sold Out -->
          <div v-if="soldOutItems.length">
            <h3 class="soldout-title">売切れ・準備中</h3>
            <div class="items-grid soldout-grid">
              <div
                v-for="item in soldOutItems"
                :key="item.id"
                class="sale-card sale-card--soldout"
              >
                <div class="card-image">
                  <LazyImage :src="item.imageUrls[0] || ''" :alt="item.name" aspect-ratio="4/3" />
                  <span class="soldout-badge">売切れ</span>
                </div>
                <div class="card-body">
                  <div class="card-category">{{ item.categoryName }}</div>
                  <h3 class="card-name">{{ item.name }}</h3>
                  <p class="card-desc">{{ item.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
// ── Page Hero with background image ──────────────────────────
.page-hero {
  position: relative;
  height: 220px;
  overflow: hidden;
  display: flex;
  align-items: center;

  @media (max-width: $breakpoint-md) {
    height: 160px;
  }
}

.page-hero-bg {
  position: absolute;
  inset: 0;
  /* Using a relative path to public assuming we can't easily inject vite base into scss URL here. 
     A better solution for Vite is omitting the leading slash so it resolves correctly, or importing it.
     Let's use an absolute path with the expected github pages base: /jin-company-web/images/... 
     Alternatively, I can just use a relative approach or keep it without a slash. */
  background-image: url('../../assets/hero.png'); /* Let's use the local hero.png inside src/assets to be safe */
  background-size: cover;
  background-position: center 50%;
  transform: scale(1.03);
}

.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    rgba(5, 13, 26, 0.80) 0%,
    rgba(10, 25, 50, 0.65) 100%
  );
  @include texture-diagonal(rgba(255,255,255,0.03), 8px);
}

.page-hero-content {
  position: relative;
  z-index: 1;
}

.page-hero-title {
  font-size: $font-size-3xl;
  font-weight: 800;
  color: $color-text-white;
  margin-bottom: $spacing-sm;
  letter-spacing: 0.05em;

  @media (max-width: $breakpoint-md) {
    font-size: $font-size-2xl;
  }
}

.page-hero-sub {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.6;
  max-width: 600px;

  @media (max-width: $breakpoint-sm) {
    display: none;
  }
}

.onsale-info {
  background: $color-bg-base;
  padding: $spacing-xl 0;
  border-bottom: 1px solid $color-border-light;
}

.info-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-lg;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: $breakpoint-sm) {
    grid-template-columns: 1fr;
  }
}

.info-card {
  text-align: center;
  padding: $spacing-lg;
  background: $color-bg-white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;

  .info-icon {
    font-size: 2rem; // 32px
    margin-bottom: $spacing-sm;
  }

  h3 {
    font-size: $font-size-md;
    font-weight: 700;
    margin-bottom: $spacing-xs;
    color: $color-text-primary;
  }

  p {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.6;
  }
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-lg;
  margin-bottom: $spacing-2xl;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: repeat(2, 1fr);
  }

  // Mobile: always 2 columns
  @media (max-width: $breakpoint-sm) {
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-sm;
  }
}

.sale-card {
  background: $color-bg-white;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  border: 1px solid $color-border-light;
  transition: all $transition-base;

  &:hover:not(.sale-card--soldout) {
    transform: translateY(-4px);
    box-shadow: $shadow-lg;
  }

  &--soldout {
    opacity: 0.6;
  }
}

.card-image {
  position: relative;
}

.available-badge {
  position: absolute;
  top: $spacing-sm;
  left: $spacing-sm;
  background: $color-success;
  color: $color-text-white;
  font-size: $font-size-xs;
  font-weight: 700;
  padding: 2px $spacing-sm;
  border-radius: $radius-full;
}

.soldout-badge {
  position: absolute;
  top: $spacing-sm;
  left: $spacing-sm;
  background: $color-text-muted;
  color: $color-text-white;
  font-size: $font-size-xs;
  font-weight: 700;
  padding: 2px $spacing-sm;
  border-radius: $radius-full;
}

.card-body {
  padding: $spacing-md;
}

.card-category {
  font-size: $font-size-xs;
  color: $color-primary;
  font-weight: 600;
  margin-bottom: $spacing-xs;
  letter-spacing: 0.05em;
}

.card-name {
  font-size: $font-size-md;
  font-weight: 700;
  color: $color-text-primary;
  margin-bottom: $spacing-xs;
}

.card-desc {
  font-size: $font-size-sm;
  color: $color-text-secondary;
  line-height: 1.6;
  margin-bottom: $spacing-md;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-sm;
  padding-top: $spacing-sm;
  border-top: 1px solid $color-border-light;
}

.card-price {
  font-size: $font-size-md;
  font-weight: 700;
  color: $color-primary;
}

.card-stock {
  font-size: $font-size-xs;
  color: $color-text-muted;
}

.card-btn {
  width: 100%;
}

.soldout-title {
  font-size: $font-size-xl;
  font-weight: 700;
  color: $color-text-secondary;
  margin-bottom: $spacing-lg;
  padding-top: $spacing-lg;
  border-top: 1px solid $color-border-light;
}
</style>
