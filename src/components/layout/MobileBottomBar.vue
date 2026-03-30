<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="mobile-bottom-bar" role="navigation" aria-label="クイックアクション">
    <a href="tel:052-700-0373" class="bar-btn bar-btn--call">
      <span class="bar-icon" aria-hidden="true">📞</span>
      <span class="bar-label">電話する</span>
    </a>
    <a href="mailto:info@kinjo-sangyo.co.jp" class="bar-btn bar-btn--mail">
      <span class="bar-icon" aria-hidden="true">✉</span>
      <span class="bar-label">メール</span>
    </a>
    <button class="bar-btn bar-btn--inquiry" @click="router.push('/contact')">
      <span class="bar-icon" aria-hidden="true">📋</span>
      <span class="bar-label">見積依頼</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.mobile-bottom-bar {
  display: none;

  @media (max-width: $breakpoint-lg) {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 999;
    height: 58px;
    box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.2);
  }
}

.bar-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-family: $font-family-japanese;
  font-size: $font-size-xs;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  border: none;
  text-decoration: none;
  transition: filter $transition-fast;

  &:active {
    filter: brightness(1.15);
  }

  .bar-icon {
    font-size: $font-size-lg;
    line-height: 1;
  }

  &--call {
    background: $color-accent-gold;
    color: $color-text-white;
  }

  &--mail {
    background: $color-primary;
    color: $color-text-white;
  }

  &--inquiry {
    background: $color-accent-orange;
    color: $color-text-white;
  }
}
</style>
