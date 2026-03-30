<script setup lang="ts">
import { computed } from 'vue'
import type { Category } from '@/types/product'

const props = defineProps<{
  category: Category
}>()

// Metal-specific gradient colors for CSS placeholder images
const metalColors: Record<string, { from: string; to: string; text: string }> = {
  platedmetals:   { from: '#b8860b', to: '#daa520', text: 'Ag/Au' },
  cementedcarbide:{ from: '#3a3a5c', to: '#5a5a7a', text: 'WC' },
  palladium:      { from: '#6a6a8a', to: '#9a9ab0', text: 'Pd/Pt' },
  rarearth:       { from: '#2a5a2a', to: '#4a8a4a', text: 'RE' },
  copper:         { from: '#8b3a0f', to: '#c87533', text: 'Cu' },
  iron:           { from: '#3a3a3a', to: '#606060', text: 'Fe' },
  aluminum:       { from: '#4a6a7a', to: '#7a9aaa', text: 'Al' },
  stainlesssteel: { from: '#5a6a7a', to: '#8a9aaa', text: 'SUS' },
  insulatedwire:  { from: '#5a3010', to: '#8a5020', text: 'Cu/PVC' },
}

const colorKey = computed(() =>
  props.category.nameEn.toLowerCase().replace(/[^a-z]/g, '')
)
const colors = computed(() => metalColors[colorKey.value] || { from: '#4a5a6a', to: '#6a7a8a', text: '金属' })
</script>

<template>
  <router-link :to="`/products/category/${category.id}`" class="metal-card">
    <!-- CSS-generated metal image -->
    <div
      class="card-image"
      :style="{
        '--metal-from': colors.from,
        '--metal-to': colors.to,
      }"
    >
      <div class="metal-bg">
        <span class="metal-symbol">{{ colors.text }}</span>
        <div class="metal-lines"></div>
      </div>
      <span v-if="category.type === 'rare'" class="rare-badge">★ 希少金属</span>
      <span v-else class="common-badge">一般金属</span>
    </div>

    <div class="card-body">
      <div class="card-name-row">
        <h3 class="card-name">{{ category.name }}</h3>
        <span class="card-name-en">{{ category.nameEn }}</span>
      </div>
      <p class="card-desc">{{ category.description }}</p>
      <div class="card-footer">
        <span v-if="category.productCount" class="product-count">
          {{ category.productCount }}種類
        </span>
        <span class="view-more">詳細を見る <span class="arrow" aria-hidden="true">→</span></span>
      </div>
    </div>
  </router-link>
</template>

<style lang="scss" scoped>
.metal-card {
  background: $color-bg-white;
  border-radius: $radius-lg;
  overflow: hidden;
  cursor: pointer;
  transition: all $transition-base;
  border: 1px solid $color-border-light;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;

  &:hover {
    transform: translateY(-5px);
    box-shadow: $shadow-lg;

    .metal-bg { opacity: 1; }
    .metal-symbol { transform: scale(1.05); }
    .view-more .arrow { transform: translateX(4px); }
  }

  &:focus-visible {
    outline: 2px solid $color-primary;
    outline-offset: 2px;
  }
}

// ── CSS Metal Image ──────────────────────────────────────────
.card-image {
  position: relative;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}

.metal-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--metal-from) 0%, var(--metal-to) 100%);
  opacity: 0.9;
  transition: opacity $transition-base;
  display: flex;
  align-items: center;
  justify-content: center;

  // Diagonal brush texture
  @include texture-brushed(75deg);

  // Vignette
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.3) 100%);
  }
}

.metal-symbol {
  position: relative;
  z-index: 1;
  font-size: 3rem; // 48px — Barlow Condensed chemical symbols
  font-family: $font-family-display;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.18);
  letter-spacing: 0.05em;
  transition: transform $transition-base;
  user-select: none;
  line-height: 1;

  @media (max-width: $breakpoint-sm) {
    font-size: 2.25rem; // 36px
  }
}

.metal-lines {
  position: absolute;
  inset: 0;
  @include texture-diagonal(rgba(255,255,255,0.06), 6px);
}

.rare-badge, .common-badge {
  position: absolute;
  top: $spacing-sm;
  right: $spacing-sm;
  font-size: 0.625rem; // 10px — intentionally tiny badge label
  font-weight: 700;
  padding: 3px $spacing-sm;
  border-radius: $radius-full;
  letter-spacing: 0.06em;
  z-index: 2;
}

.rare-badge {
  background: linear-gradient(135deg, $color-accent-gold, $color-accent-gold-light);
  color: $color-text-white;
  @include glow-gold(0.3);
}

.common-badge {
  background: rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255,255,255,0.3);
}

// ── Card body ────────────────────────────────────────────────
.card-body {
  padding: $spacing-md;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-name-row {
  margin-bottom: $spacing-xs;
}

.card-name {
  font-size: $font-size-md;
  font-weight: 700;
  color: $color-text-primary;
  line-height: 1.3;
}

.card-name-en {
  display: block;
  font-size: 0.6875rem; // 11px — English category name (Cu, Fe, Al…)
  font-family: $font-family-display;
  font-weight: 500;
  color: $color-text-muted;
  letter-spacing: 0.08em;
  margin-top: 2px;
}

.card-desc {
  font-size: $font-size-xs;
  color: $color-text-secondary;
  line-height: 1.6;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: $spacing-sm;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: $spacing-sm;
  border-top: 1px solid $color-border-light;
}

.product-count {
  font-size: 0.625rem; // 10px — compact count badge
  color: $color-text-muted;
  background: $color-bg-base;
  padding: 2px $spacing-sm;
  border-radius: $radius-full;
}

.view-more {
  font-size: $font-size-xs;
  font-weight: 700;
  color: $color-primary;
  display: flex;
  align-items: center;
  gap: 2px;

  .arrow {
    display: inline-block;
    transition: transform $transition-fast;
  }
}
</style>
