<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

interface TickerItem {
  label: string
  price: string
  unit: string
  trend: 'up' | 'down' | 'flat'
  change: string
}

const items = ref<TickerItem[]>([
  { label: '上銅（ピカ銅）', price: '¥1,050', unit: '/kg', trend: 'up', change: '+12' },
  { label: '超硬合金', price: '¥2,200', unit: '/kg', trend: 'flat', change: '±0' },
  { label: '銀メッキ品', price: '¥85', unit: '/kg', trend: 'up', change: '+5' },
  { label: 'SUS304', price: '¥98', unit: '/kg', trend: 'down', change: '-3' },
  { label: 'アルミ押出材', price: '¥162', unit: '/kg', trend: 'up', change: '+4' },
  { label: '真鍮', price: '¥630', unit: '/kg', trend: 'flat', change: '±0' },
  { label: 'VVFケーブル', price: '¥445', unit: '/kg', trend: 'down', change: '-8' },
  { label: '込銅', price: '¥820', unit: '/kg', trend: 'up', change: '+10' },
  { label: '鉄スクラップ', price: '¥42', unit: '/kg', trend: 'down', change: '-1' },
  { label: 'パラジウム含有品', price: '要相談', unit: '', trend: 'flat', change: '' },
])

// Updated timestamp
const now = ref('')
let interval: ReturnType<typeof setInterval>

function updateTime() {
  const d = new Date()
  now.value = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} 現在`
}

onMounted(() => {
  updateTime()
  interval = setInterval(updateTime, 60000)
})

onBeforeUnmount(() => {
  clearInterval(interval)
})
</script>

<template>
  <div class="price-ticker">
    <div class="ticker-header">
      <span class="ticker-label">本日買取参考価格</span>
      <span class="ticker-time">{{ now }}</span>
    </div>
    <div class="ticker-track-wrapper">
      <div class="ticker-track">
        <div class="ticker-list">
          <div
            v-for="(item, i) in [...items, ...items]"
            :key="`${item.label}-${i}`"
            class="ticker-item"
          >
            <span class="item-label">{{ item.label }}</span>
            <span class="item-price">{{ item.price }}<span class="item-unit">{{ item.unit }}</span></span>
            <span
              v-if="item.change"
              class="item-change"
              :class="`trend-${item.trend}`"
            >
              {{ item.trend === 'up' ? '▲' : item.trend === 'down' ? '▼' : '―' }}{{ item.change }}
            </span>
            <span class="ticker-divider">｜</span>
          </div>
        </div>
      </div>
    </div>
    <div class="ticker-note">※ 参考価格です。市況により変動します。詳細はお問い合わせください。</div>
  </div>
</template>

<style lang="scss" scoped>
.price-ticker {
  background: $color-bg-darkest;
  border-top: 2px solid $color-accent-gold;
  border-bottom: 2px solid rgba($color-accent-gold, 0.3);
  overflow: hidden;
}

.ticker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px $spacing-lg;
  background: rgba($color-accent-gold, 0.1);
  border-bottom: 1px solid rgba($color-accent-gold, 0.2);

  @media (max-width: $breakpoint-sm) {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
}

.ticker-label {
  font-size: $font-size-xs;
  font-weight: 700;
  color: $color-accent-gold;
  letter-spacing: 0.04em; // reduced — Japanese label text
}

.ticker-time {
  font-size: $font-size-xs;
  color: rgba(255, 255, 255, 0.45);
  font-variant-numeric: tabular-nums;
}

.ticker-track-wrapper {
  position: relative;
  overflow: hidden;
  padding: 10px 0;

  // Fade edges
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 60px;
    z-index: 2;
    pointer-events: none;
  }

  &::before {
    left: 0;
    background: linear-gradient(to right, $color-bg-darkest, transparent);
  }

  &::after {
    right: 0;
    background: linear-gradient(to left, $color-bg-darkest, transparent);
  }
}

.ticker-track {
  overflow: hidden;
}

.ticker-list {
  display: flex;
  align-items: center;
  gap: 0;
  white-space: nowrap;
  animation: ticker-scroll 50s linear infinite;

  &:hover {
    animation-play-state: paused;
  }
}

.ticker-item {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: 0 $spacing-lg;
}

.item-label {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 0.03em;
}

.item-price {
  font-size: $font-size-md;
  font-family: $font-family-display; // Barlow Condensed for numeric prices
  font-weight: 600;
  color: $color-text-white;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;

  .item-unit {
    font-size: $font-size-xs;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.5);
  }
}

.item-change {
  font-size: $font-size-xs;
  font-weight: 600;

  &.trend-up { color: $color-success; }
  &.trend-down { color: $color-danger; }
  &.trend-flat { color: rgba(255, 255, 255, 0.45); }
}

.ticker-divider {
  color: rgba(255, 255, 255, 0.15);
  margin-left: $spacing-sm;
}

.ticker-note {
  text-align: center;
  font-size: $font-size-xs; // 0.75rem = 12px — increased from 10px
  color: rgba(255, 255, 255, 0.3);
  padding: 4px $spacing-lg;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

@keyframes ticker-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>
