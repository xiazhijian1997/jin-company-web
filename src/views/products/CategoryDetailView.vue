<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import PriceTag from '@/components/common/PriceTag.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getCategoryDetail } from '@/api/category'
import { getProductList } from '@/api/product'
import { mockCategories } from '@/mock/categories'
import { mockProducts } from '@/mock/products'
import type { Category } from '@/types/product'
import type { Product } from '@/types/product'

const route = useRoute()
const router = useRouter()
const categoryId = computed(() => Number(route.params.id))

const { data: category, loading: catLoading, fetch: fetchCategory } = useMockFallback<Category | null>({
  apiFn: async () => (await getCategoryDetail(categoryId.value)).data,
  mockFn: () => mockCategories.find(c => c.id === categoryId.value) ?? null,
})

const { data: products, loading: prodLoading, fetch: fetchProducts } = useMockFallback<Product[]>({
  apiFn: async () => {
    const res = await getProductList({ categoryId: categoryId.value })
    return res.data.rows ?? []
  },
  mockFn: () => mockProducts.filter(p => p.categoryId === categoryId.value),
})

onMounted(() => {
  fetchCategory()
  fetchProducts()
})
</script>

<template>
  <div class="category-detail-view">
    <BreadcrumbNav
      :items="[
        { label: '取扱品目', path: '/products' },
        { label: category?.name || '...' },
      ]"
    />

    <section class="section">
      <div class="container">
        <!-- Header -->
        <div v-if="catLoading" class="header-skeleton">
          <el-skeleton :rows="3" animated />
        </div>
        <div v-else-if="category" class="category-header">
          <div class="header-meta">
            <span v-if="category.type === 'rare'" class="rare-badge">希少金属</span>
            <span class="category-en">{{ category.nameEn }}</span>
          </div>
          <h1 class="category-title">{{ category.name }}</h1>
          <p class="category-desc">{{ category.description }}</p>
        </div>

        <!-- Products Table -->
        <div class="products-section">
          <h2 class="products-title">買取品目・価格一覧</h2>
          <p class="price-note">
            ※ 価格は市況により変動します。最新価格はお問い合わせください。<br>
            ※ 品質・状態・純度により査定価格が異なる場合があります。
          </p>

          <!-- Desktop table -->
          <el-table
            v-if="!prodLoading"
            :data="products || []"
            class="products-table desktop-table"
            border
            stripe
          >
            <el-table-column prop="name" label="品名" min-width="200" />
            <el-table-column label="主な仕様" min-width="200">
              <template #default="{ row }">
                <div class="spec-list">
                  <span v-for="spec in row.specs.slice(0, 2)" :key="spec.label" class="spec-item">
                    <span class="spec-label">{{ spec.label }}：</span>{{ spec.value }}
                  </span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="買取価格（目安）" min-width="180" align="center">
              <template #default="{ row }">
                <PriceTag :price-min="row.priceMin" :price-max="row.priceMax" :unit="row.priceUnit" size="small" />
              </template>
            </el-table-column>
            <el-table-column label="状態" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.isAvailable ? 'success' : 'info'" size="small">
                  {{ row.isAvailable ? '買取中' : '要相談' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="詳細" width="100" align="center">
              <template #default="{ row }">
                <el-button size="small" type="primary" plain @click="router.push(`/products/${row.id}`)">
                  詳細
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- Mobile card list -->
          <div v-if="!prodLoading" class="product-cards mobile-cards">
            <div
              v-for="row in (products || [])"
              :key="row.id"
              class="product-card"
              @click="router.push(`/products/${row.id}`)"
            >
              <div class="pc-header">
                <span class="pc-name">{{ row.name }}</span>
                <el-tag :type="row.isAvailable ? 'success' : 'info'" size="small">
                  {{ row.isAvailable ? '買取中' : '要相談' }}
                </el-tag>
              </div>
              <div class="pc-specs">
                <span v-for="spec in row.specs.slice(0, 2)" :key="spec.label" class="pc-spec">
                  <span class="pc-spec-label">{{ spec.label }}</span>{{ spec.value }}
                </span>
              </div>
              <div class="pc-footer">
                <PriceTag :price-min="row.priceMin" :price-max="row.priceMax" :unit="row.priceUnit" size="small" />
                <span class="pc-detail">詳細 →</span>
              </div>
            </div>
          </div>

          <div v-else class="loading-table">
            <el-skeleton :rows="5" animated />
          </div>
        </div>

        <!-- CTA -->
        <div class="category-cta">
          <div class="cta-card">
            <div class="cta-text">
              <h3>査定・お問い合わせ</h3>
              <p>掲載品目以外もお気軽にご相談ください。まずはお電話またはメールにてお問い合わせ下さい。</p>
            </div>
            <div class="cta-actions">
              <el-button type="primary" size="large" @click="router.push('/contact')">
                お問い合わせ
              </el-button>
              <el-button size="large" plain @click="router.push('/products')">
                他の品目を見る
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.category-header {
  margin-bottom: $spacing-2xl;
}

.header-meta {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;
}

.rare-badge {
  background: linear-gradient(135deg, $color-accent-gold, $color-accent-gold-light);
  color: $color-text-white;
  font-size: $font-size-xs;
  font-weight: 700;
  padding: 2px $spacing-sm;
  border-radius: $radius-full;
}

.category-en {
  font-size: $font-size-sm;
  color: $color-text-muted;
  letter-spacing: 0.1em;
}

.category-title {
  font-size: $font-size-4xl;
  font-weight: 800;
  color: $color-text-primary;
  margin-bottom: $spacing-md;

  @media (max-width: $breakpoint-md) {
    font-size: $font-size-3xl;
  }
}

.category-desc {
  font-size: $font-size-md;
  color: $color-text-secondary;
  line-height: 1.8;
  max-width: 700px;
}

.products-section {
  margin-bottom: $spacing-2xl;
}

.products-title {
  font-size: $font-size-xl;
  font-weight: 700;
  color: $color-text-primary;
  margin-bottom: $spacing-sm;
  padding-left: $spacing-md;
  border-left: 4px solid $color-primary;
}

.price-note {
  font-size: $font-size-xs;
  color: $color-text-muted;
  margin-bottom: $spacing-lg;
  line-height: 1.7;
}

.spec-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.spec-item {
  font-size: $font-size-xs;
  color: $color-text-secondary;
  line-height: 1.5;
}

.spec-label {
  font-weight: 600;
  color: $color-text-primary;
}

.category-cta {
  margin-top: $spacing-2xl;
}

.cta-card {
  background: $color-bg-base;
  border-radius: $radius-xl;
  padding: $spacing-2xl;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: $spacing-xl;
  border: 1px solid $color-border-light;

  @media (max-width: $breakpoint-md) {
    flex-direction: column;
    text-align: center;
  }
}

.cta-text {
  h3 {
    font-size: $font-size-xl;
    font-weight: 700;
    margin-bottom: $spacing-xs;
  }

  p {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.7;
  }
}

.cta-actions {
  display: flex;
  gap: $spacing-md;
  flex-shrink: 0;

  @media (max-width: $breakpoint-sm) {
    flex-direction: column;
  }
}

// ── Responsive table / cards ─────────────────────────────────
.desktop-table {
  @media (max-width: $breakpoint-md) {
    display: none;
  }
}

.mobile-cards {
  display: none;

  @media (max-width: $breakpoint-md) {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;
  }
}

.product-card {
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-lg;
  padding: $spacing-md;
  cursor: pointer;
  transition: all $transition-fast;
  border-left: 3px solid $color-primary;

  &:hover {
    box-shadow: $shadow-md;
    transform: translateX(3px);
  }
}

.pc-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;
}

.pc-name {
  font-size: $font-size-md;
  font-weight: 700;
  color: $color-text-primary;
  flex: 1;
  line-height: 1.4;
}

.pc-specs {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: $spacing-md;
}

.pc-spec {
  font-size: $font-size-xs;
  color: $color-text-secondary;
}

.pc-spec-label {
  font-weight: 700;
  color: $color-text-primary;
  margin-right: 4px;
}

.pc-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: $spacing-sm;
  border-top: 1px solid $color-border-light;
}

.pc-detail {
  font-size: $font-size-sm;
  font-weight: 700;
  color: $color-primary;
}
</style>
