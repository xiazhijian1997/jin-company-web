<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface BannerSlide {
  image: string
  tag: string
  title: string
  subtitle: string
  cta: { label: string; path: string }
  ctaSecondary?: { label: string; path: string }
}

const base = import.meta.env.BASE_URL || '/'

const slides: BannerSlide[] = [
  {
    image: `${base}images/banner/hero1.jpg`,
    tag: '創業40年の専門技術',
    title: '金属スクラップを\n適正価格で買取',
    subtitle: '銅・鉄・アルミから超硬合金・メッキ品まで\n蛍光X線分析装置による精密査定',
    cta: { label: '無料査定・お問い合わせ', path: '/contact' },
    ctaSecondary: { label: '取扱品目を見る', path: '/products' },
  },
  {
    image: `${base}images/banner/hero2.jpg`,
    tag: '希少金属 高価買取',
    title: 'メッキ品・超硬合金\n専門買取',
    subtitle: '銀メッキ・金メッキ・パラジウム・タングステン\n他社では難しい希少金属を専門査定',
    cta: { label: '希少金属の詳細を見る', path: '/products' },
    ctaSecondary: { label: 'お問い合わせ', path: '/contact' },
  },
  {
    image: `${base}images/banner/hero3.jpg`,
    tag: '集荷・引取対応',
    title: '愛知・岐阜・三重\n広域集荷対応',
    subtitle: '大量スクラップはお伺いして引取ります\nまずはお電話でご相談ください',
    cta: { label: '集荷・引取の相談', path: '/contact' },
    ctaSecondary: { label: 'ご利用の流れ', path: '/company' },
  },
  {
    image: `${base}images/banner/hero4.jpg`,
    tag: '場内販売も実施中',
    title: '整備済みスクラップ\n直接販売',
    subtitle: '銅・アルミ・ステンレスなど整備済み素材を直売\n個人・業者問わずご来場歓迎',
    cta: { label: '場内販売の商品を見る', path: '/onsale' },
    ctaSecondary: { label: 'お問い合わせ', path: '/contact' },
  },
  {
    image: `${base}images/banner/hero5.jpg`,
    tag: '採用情報',
    title: '一緒に働く仲間を\n募集しています',
    subtitle: '未経験歓迎・正社員登用あり\n安定した環境でキャリアを築きましょう',
    cta: { label: '採用情報を見る', path: '/recruitment' },
    ctaSecondary: { label: 'お問い合わせ', path: '/contact' },
  },
]

const currentIndex = ref(0)
const isTransitioning = ref(false)
let autoplayTimer: ReturnType<typeof setInterval>

function goTo(index: number) {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (index + slides.length) % slides.length
  setTimeout(() => { isTransitioning.value = false }, 600)
}

function next() { goTo(currentIndex.value + 1) }
function prev() { goTo(currentIndex.value - 1) }

function startAutoplay() {
  autoplayTimer = setInterval(next, 5000)
}

function stopAutoplay() {
  clearInterval(autoplayTimer)
}

onMounted(() => startAutoplay())
onBeforeUnmount(() => stopAutoplay())
</script>

<template>
  <div
    class="hero-banner"
    role="region"
    aria-label="メインビジュアル"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
    @touchstart.passive="stopAutoplay"
  >
    <!-- Screen reader live announcement -->
    <div class="sr-only" aria-live="polite" aria-atomic="true">
      スライド {{ currentIndex + 1 }} / {{ slides.length }}: {{ slides[currentIndex].tag }}
    </div>

    <!-- Slides -->
    <div class="slides-container">
      <transition-group name="banner-fade">
        <div
          v-for="(slide, i) in slides"
          v-show="i === currentIndex"
          :key="slide.image"
          class="slide"
          role="group"
          :aria-label="`スライド ${i + 1} / ${slides.length}: ${slide.tag}`"
          :aria-hidden="i !== currentIndex"
        >
          <!-- Background image -->
          <div
            class="slide-bg"
            :style="{ backgroundImage: `url(${slide.image})` }"
            role="img"
            :aria-label="slide.tag"
          ></div>
          <!-- Dark overlay with gradient -->
          <div class="slide-overlay" aria-hidden="true"></div>

          <!-- Content -->
          <div class="slide-content container">
            <div class="content-inner">
              <span class="slide-tag">{{ slide.tag }}</span>
              <h2 class="slide-title">{{ slide.title }}</h2>
              <p class="slide-subtitle">{{ slide.subtitle }}</p>
              <div class="slide-actions">
                <button class="btn-primary" @click="router.push(slide.cta.path)">
                  {{ slide.cta.label }}
                </button>
                <button
                  v-if="slide.ctaSecondary"
                  class="btn-secondary"
                  @click="router.push(slide.ctaSecondary.path)"
                >
                  {{ slide.ctaSecondary.label }} <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- Navigation arrows -->
    <button class="arrow arrow--prev" aria-label="前のスライド" @click="prev">
      <span aria-hidden="true">‹</span>
    </button>
    <button class="arrow arrow--next" aria-label="次のスライド" @click="next">
      <span aria-hidden="true">›</span>
    </button>

    <!-- Dots -->
    <div class="dots" role="tablist" aria-label="スライドを選択">
      <button
        v-for="(_, i) in slides"
        :key="i"
        role="tab"
        class="dot"
        :class="{ active: i === currentIndex }"
        :aria-label="`スライド ${i + 1}`"
        :aria-selected="i === currentIndex"
        @click="goTo(i)"
      ></button>
    </div>

    <!-- Progress bar -->
    <div class="progress-bar" aria-hidden="true">
      <div
        class="progress-fill"
        :key="currentIndex"
      ></div>
    </div>

    <!-- Slide counter -->
    <div class="slide-counter" aria-hidden="true">
      <span class="current">{{ String(currentIndex + 1).padStart(2, '0') }}</span>
      <span class="separator">/</span>
      <span class="total">{{ String(slides.length).padStart(2, '0') }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hero-banner {
  position: relative;
  width: 100%;
  height: 520px;
  overflow: hidden;
  background: $color-primary-dark;
  user-select: none;

  @media (max-width: $breakpoint-lg) {
    height: 420px;
  }

  @media (max-width: $breakpoint-md) {
    height: 340px;
  }

  @media (max-width: $breakpoint-sm) {
    height: 300px;
  }
}

// ── Slides ────────────────────────────────────────────────────
.slides-container {
  position: absolute;
  inset: 0;
}

.slide {
  position: absolute;
  inset: 0;
}

.slide-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.05);
  transition: transform 8s ease;
  animation: slow-zoom 8s ease forwards;
}

@keyframes slow-zoom {
  from { transform: scale(1.08); }
  to   { transform: scale(1.0); }
}

.slide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    rgba(5, 15, 30, 0.78) 0%,
    rgba(10, 25, 50, 0.55) 50%,
    rgba(0, 0, 0, 0.35) 100%
  );
}

// ── Content ───────────────────────────────────────────────────
.slide-content {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
}

.content-inner {
  max-width: 620px;
  animation: content-in 0.7s ease both;
}

@keyframes content-in {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.slide-tag {
  display: inline-block;
  font-size: $font-size-xs;
  font-weight: 700;
  color: $color-accent-gold;
  border: 1px solid $color-accent-gold;
  background: rgba($color-accent-gold, 0.12);
  padding: 4px $spacing-md;
  border-radius: $radius-full;
  letter-spacing: 0.04em; // reduced — Japanese text needs minimal tracking
  margin-bottom: $spacing-md;

  @media (max-width: $breakpoint-sm) {
    font-size: $font-size-xs;
    padding: 3px $spacing-sm;
    margin-bottom: $spacing-sm;
  }
}

.slide-title {
  font-size: clamp(20px, 2vw + 12px, 42px);
  font-weight: 900;
  color: $color-text-white;
  line-height: 1.25;
  letter-spacing: 0.02em;
  margin-bottom: $spacing-md;
  white-space: pre-line;

  @media (max-width: $breakpoint-sm) {
    margin-bottom: $spacing-sm;
  }
}

.slide-subtitle {
  font-size: $font-size-md;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
  margin-bottom: $spacing-xl;
  white-space: pre-line;

  @media (max-width: $breakpoint-md) {
    font-size: $font-size-sm;
    margin-bottom: $spacing-lg;
  }

  @media (max-width: $breakpoint-sm) {
    font-size: $font-size-xs;
    line-height: 1.6;
    margin-bottom: $spacing-md;
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    color: rgba(255, 255, 255, 0.7);
  }
}

.slide-actions {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;

  @media (max-width: $breakpoint-sm) {
    gap: $spacing-sm;
  }
}

.btn-primary {
  background: $color-accent-gold;
  color: $color-text-white;
  border: none;
  border-radius: $radius-md;
  padding: 12px $spacing-xl;
  font-size: $font-size-md;
  font-weight: 700;
  font-family: $font-family-japanese;
  cursor: pointer;
  transition: all $transition-fast;
  letter-spacing: 0.03em;

  &:hover {
    background: $color-accent-gold-light;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba($color-accent-gold, 0.4);
  }

  @media (max-width: $breakpoint-sm) {
    padding: 10px $spacing-lg;
    font-size: $font-size-sm;
  }
}

.btn-secondary {
  background: transparent;
  color: rgba(255, 255, 255, 0.85);
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  border-radius: $radius-md;
  padding: 12px $spacing-xl;
  font-size: $font-size-md;
  font-weight: 500;
  font-family: $font-family-japanese;
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    border-color: rgba(255, 255, 255, 0.8);
    color: $color-text-white;
    background: rgba(255, 255, 255, 0.08);
  }

  @media (max-width: $breakpoint-sm) {
    padding: 10px $spacing-lg;
    font-size: $font-size-sm;
  }
}

// ── Navigation arrows ─────────────────────────────────────────
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: $color-text-white;
  font-size: 1.75rem; // 28px
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all $transition-fast;
  z-index: 10;
  line-height: 1;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.5);
  }

  &:focus-visible {
    outline: 2px solid $color-accent-gold;
    outline-offset: 2px;
  }

  &--prev { left: $spacing-lg; }
  &--next { right: $spacing-lg; }

  @media (max-width: $breakpoint-sm) {
    width: 44px;
    height: 44px;
    font-size: 1.25rem; // 20px
    &--prev { left: $spacing-sm; }
    &--next { right: $spacing-sm; }
  }
}

// ── Dots ──────────────────────────────────────────────────────
.dots {
  position: absolute;
  bottom: $spacing-xl;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: $spacing-sm;
  z-index: 10;

  @media (max-width: $breakpoint-sm) {
    bottom: $spacing-md;
  }
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
  border: none;
  cursor: pointer;
  transition: all $transition-base;
  padding: 10px;
  box-sizing: content-box;
  background-clip: content-box;

  &.active {
    width: 28px;
    border-radius: 4px;
    background: $color-accent-gold;
    background-clip: content-box;
  }

  &:focus-visible {
    outline: 2px solid $color-accent-gold;
    outline-offset: 2px;
    border-radius: 4px;
  }
}

// ── Progress bar ──────────────────────────────────────────────
.progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.12);
  z-index: 10;
}

.progress-fill {
  height: 100%;
  background: $color-accent-gold;
  animation: progress-run 5s linear forwards;
}

@keyframes progress-run {
  from { width: 0; }
  to   { width: 100%; }
}

// ── Slide counter ─────────────────────────────────────────────
.slide-counter {
  position: absolute;
  right: $spacing-xl;
  bottom: $spacing-xl;
  display: flex;
  align-items: baseline;
  gap: 4px;
  z-index: 10;

  @media (max-width: $breakpoint-sm) {
    display: none;
  }

  .current {
    font-size: $font-size-xl;
    font-family: $font-family-display;
    font-weight: 700;
    color: $color-text-white;
    line-height: 1;
    letter-spacing: 0.02em;
  }

  .separator {
    font-size: $font-size-sm;
    font-family: $font-family-display;
    color: rgba(255, 255, 255, 0.4);
  }

  .total {
    font-size: $font-size-sm;
    font-family: $font-family-display;
    color: rgba(255, 255, 255, 0.4);
  }
}

// ── Transition ────────────────────────────────────────────────
.banner-fade-enter-active,
.banner-fade-leave-active {
  transition: opacity 0.6s ease;
  position: absolute;
  inset: 0;
}

.banner-fade-enter-from,
.banner-fade-leave-to {
  opacity: 0;
}
</style>
