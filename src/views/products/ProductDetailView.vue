<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import PriceTag from '@/components/common/PriceTag.vue'
import LazyImage from '@/components/common/LazyImage.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getProductDetail } from '@/api/product'
import { mockProducts } from '@/mock/products'
import type { Product } from '@/types/product'
import { formatDate } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const productId = computed(() => Number(route.params.id))

const { data: product, loading, fetch } = useMockFallback<Product | null>({
  apiFn: async () => (await getProductDetail(productId.value)).data,
  mockFn: () => mockProducts.find(p => p.id === productId.value) ?? null,
})

onMounted(() => fetch())
</script>

<template>
  <div class="product-detail-view">
    <BreadcrumbNav
      :items="[
        { label: '取扱品目', path: '/products' },
        { label: product?.categoryName || '...', path: product ? `/products/category/${product.categoryId}` : undefined },
        { label: product?.name || '...' },
      ]"
    />

    <section class="section">
      <div class="container">
        <div v-if="loading" class="loading-state">
          <el-skeleton :rows="8" animated />
        </div>

        <div v-else-if="product" class="product-layout">
          <!-- Images -->
          <div class="product-images">
            <el-carousel v-if="product.imageUrls.length > 1" height="380px" indicator-position="outside">
              <el-carousel-item v-for="url in product.imageUrls" :key="url">
                <LazyImage :src="url" :alt="product.name" aspect-ratio="4/3" />
              </el-carousel-item>
            </el-carousel>
            <LazyImage v-else :src="product.imageUrls[0] || ''" :alt="product.name" aspect-ratio="4/3" />
          </div>

          <!-- Info -->
          <div class="product-info">
            <div class="product-meta">
              <el-tag size="small" type="info">{{ product.categoryName }}</el-tag>
              <el-tag size="small" :type="product.isAvailable ? 'success' : 'warning'">
                {{ product.isAvailable ? '買取中' : '要相談' }}
              </el-tag>
            </div>

            <h1 class="product-name">{{ product.name }}</h1>
            <p class="product-desc">{{ product.description }}</p>

            <div class="product-price">
              <PriceTag
                :price-min="product.priceMin"
                :price-max="product.priceMax"
                :unit="product.priceUnit"
                size="large"
              />
              <p class="price-note">※ 価格は市況により変動します</p>
            </div>

            <!-- Specs -->
            <div class="product-specs">
              <h3 class="specs-title">仕様・詳細</h3>
              <el-descriptions :column="1" border>
                <el-descriptions-item
                  v-for="spec in product.specs"
                  :key="spec.label"
                  :label="spec.label"
                >
                  {{ spec.value }}
                </el-descriptions-item>
                <el-descriptions-item label="最終更新">
                  {{ formatDate(product.updatedAt) }}
                </el-descriptions-item>
              </el-descriptions>
            </div>

            <!-- Actions -->
            <div class="product-actions">
              <el-button type="primary" size="large" @click="router.push('/contact')">
                <el-icon><Message /></el-icon>
                この品目を問い合わせる
              </el-button>
              <el-button size="large" plain @click="router.push(`/products/category/${product.categoryId}`)">
                同カテゴリを見る
              </el-button>
            </div>
          </div>
        </div>

        <!-- Not Found -->
        <div v-else class="not-found">
          <el-empty description="商品が見つかりませんでした">
            <el-button type="primary" @click="router.push('/products')">取扱品目一覧へ</el-button>
          </el-empty>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-2xl;
  align-items: start;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
  }
}

.product-meta {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}

.product-name {
  font-size: $font-size-3xl;
  font-weight: 800;
  color: $color-text-primary;
  line-height: 1.3;
  margin-bottom: $spacing-md;

  @media (max-width: $breakpoint-md) {
    font-size: $font-size-2xl;
  }
}

.product-desc {
  font-size: $font-size-md;
  color: $color-text-secondary;
  line-height: 1.8;
  margin-bottom: $spacing-xl;
}

.product-price {
  margin-bottom: $spacing-xl;
}

.price-note {
  font-size: $font-size-xs;
  color: $color-text-muted;
  margin-top: $spacing-xs;
}

.product-specs {
  margin-bottom: $spacing-xl;
}

.specs-title {
  font-size: $font-size-lg;
  font-weight: 700;
  color: $color-text-primary;
  margin-bottom: $spacing-md;
  padding-left: $spacing-sm;
  border-left: 3px solid $color-primary;
}

.product-actions {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;
}
</style>
