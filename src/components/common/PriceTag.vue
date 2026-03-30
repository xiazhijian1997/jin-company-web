<script setup lang="ts">
import type { PriceUnit } from '@/types/product'
import { formatPriceRange } from '@/utils/format'

defineProps<{
  priceMin: number
  priceMax: number
  unit?: PriceUnit
  size?: 'small' | 'medium' | 'large'
}>()
</script>

<template>
  <div class="price-tag" :class="`size-${size || 'medium'}`">
    <span class="price-label">買取価格</span>
    <span class="price-value">{{ formatPriceRange(priceMin, priceMax, unit || 'kg') }}</span>
  </div>
</template>

<style lang="scss" scoped>
.price-tag {
  display: inline-flex;
  align-items: baseline;
  gap: $spacing-sm;
  background: linear-gradient(135deg, $color-primary, $color-primary-light);
  color: $color-text-white;
  border-radius: $radius-md;
  padding: $spacing-sm $spacing-md;

  .price-label {
    font-size: $font-size-xs;
    opacity: 0.8;
    white-space: nowrap;
  }

  .price-value {
    font-weight: 700;
    letter-spacing: 0.03em;
  }

  &.size-small {
    padding: $spacing-xs $spacing-sm;
    .price-value { font-size: $font-size-sm; }
  }

  &.size-medium {
    padding: $spacing-sm $spacing-md;
    .price-value { font-size: $font-size-lg; }
  }

  &.size-large {
    padding: $spacing-md $spacing-lg;
    .price-value { font-size: $font-size-2xl; }
  }
}
</style>
