<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const drawerOpen = ref(false)

const activeMenu = computed(() => {
  const path = route.path
  if (path.startsWith('/products')) return '/products'
  if (path.startsWith('/company')) return '/company'
  if (path.startsWith('/onsale')) return '/onsale'
  if (path.startsWith('/recruitment')) return '/recruitment'
  if (path.startsWith('/contact')) return '/contact'
  return '/'
})

const navItems = [
  { path: '/', label: 'トップ', icon: '🏠' },
  { path: '/company', label: '会社概要', icon: '🏢' },
  { path: '/products', label: '取扱品目', icon: '⚙' },
  { path: '/onsale', label: '場内販売', icon: '🏪' },
  { path: '/recruitment', label: '採用情報', icon: '👷' },
  { path: '/contact', label: 'お問い合わせ', icon: '✉️' },
]

function navigate(path: string) {
  router.push(path)
  drawerOpen.value = false
}
</script>

<template>
  <header class="app-header">
    <!-- Industrial Noise Overlay -->
    <div class="header-noise"></div>

    <!-- Top Info Bar (Metallic Accent) -->
    <div class="header-top-bar">
      <div class="container top-bar-inner">
        <div class="top-info">
          <span class="info-label">RECYCLING SOLUTIONS</span>
          <span class="info-separator">|</span>
          <span class="info-value">月〜土 8:00〜17:00</span>
        </div>
        <div class="top-contact">
          <a href="tel:052-700-0373" class="top-tel">
            <span class="tel-icon">📞</span>
            <span class="tel-num">052-700-0373</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main Navigation Area -->
    <div class="header-main">
      <div class="container header-inner">
        <!-- Logo Section -->
        <router-link to="/" class="header-logo">
          <div class="logo-box">
            <span class="logo-emblem">⚙</span>
          </div>
          <div class="logo-text">
            <h1 class="logo-main">金城産業</h1>
            <span class="logo-sub">KINJO SANGYO CO., LTD.</span>
          </div>
        </router-link>

        <!-- Desktop Navigation (Grid/Bento Style) -->
        <nav class="desktop-nav" aria-label="メインナビゲーション">
          <div class="nav-grid">
            <router-link
              v-for="item in navItems.filter(n => n.path !== '/contact')"
              :key="item.path"
              :to="item.path"
              class="nav-cell"
              :class="{ active: activeMenu === item.path }"
            >
              <span class="nav-label">{{ item.label }}</span>
              <span class="nav-indicator"></span>
            </router-link>
          </div>
        </nav>

        <!-- CTA Action -->
        <div class="header-actions desktop-only">
          <button class="inquiry-btn" @click="navigate('/contact')">
            <span class="btn-text">INQUIRY</span>
            <span class="btn-icon">→</span>
          </button>
        </div>

        <!-- Mobile Toggle -->
        <button
          class="hamburger-btn"
          :class="{ open: drawerOpen }"
          @click="drawerOpen = !drawerOpen"
          aria-label="Menu"
        >
          <div class="hamburger-box">
            <div class="hamburger-inner"></div>
          </div>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <transition name="drawer">
      <div v-if="drawerOpen" class="mobile-drawer">
        <div class="drawer-noise"></div>
        <div class="drawer-content">
          <div class="drawer-header">
            <span class="drawer-logo-text">金城産業</span>
            <button class="drawer-close" @click="drawerOpen = false">×</button>
          </div>
          <nav class="drawer-nav">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              class="drawer-link"
              :class="{ active: activeMenu === item.path }"
              @click="drawerOpen = false"
            >
              <span class="link-icon">{{ item.icon }}</span>
              <span class="link-text">{{ item.label }}</span>
            </router-link>
          </nav>
          <div class="drawer-footer">
            <a href="tel:052-700-0373" class="drawer-tel">052-700-0373</a>
            <p class="drawer-hours">Operating Hours: 8:00 - 17:00</p>
          </div>
        </div>
        <div class="drawer-backdrop" @click="drawerOpen = false"></div>
      </div>
    </transition>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: $color-bg-darkest;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  overflow: hidden;
}

// Noise Texture Overlay
.header-noise {
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0.15;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

// ── Top Bar ──────────────────────────────────────────────────
.header-top-bar {
  background: rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid rgba($color-accent-gold, 0.2);
  padding: 6px 0;
  font-family: $font-family-display;
  letter-spacing: 0.1em;

  @media (max-width: $breakpoint-md) {
    display: none;
  }
}

.top-bar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.top-info {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  gap: $spacing-md;

  .info-label {
    color: $color-accent-gold;
    font-weight: 700;
  }
}

.top-tel {
  text-decoration: none;
  color: $color-text-white;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color $transition-fast;

  &:hover {
    color: $color-accent-gold;
  }

  .tel-icon {
    font-size: 11px;
    opacity: 0.7;
  }
}

// ── Main Header ──────────────────────────────────────────────
.header-main {
  height: 80px;
  display: flex;
  align-items: center;

  @media (max-width: $breakpoint-lg) {
    height: 70px;
  }
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-xl;
}

// Logo
.header-logo {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-box {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, $color-bg-dark, #000);
  border: 1px solid rgba($color-accent-gold, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  box-shadow: 0 0 15px rgba(0,0,0,0.5);

  .logo-emblem {
    font-size: 24px;
    color: $color-accent-gold;
    text-shadow: 0 0 10px rgba($color-accent-gold, 0.5);
  }
}

.logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.logo-main {
  font-size: 20px;
  font-weight: 900;
  color: $color-text-white;
  letter-spacing: 0.05em;
  margin: 0;

  @media (max-width: $breakpoint-sm) {
    font-size: 18px;
  }
}

.logo-sub {
  font-family: $font-family-display;
  font-size: 9px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.4);
  letter-spacing: 0.15em;
}

// Desktop Nav
.desktop-nav {
  flex: 1;
  display: flex;
  justify-content: center;

  @media (max-width: $breakpoint-lg) {
    display: none;
  }
}

.nav-grid {
  display: flex;
  gap: 4px;
}

.nav-cell {
  padding: 10px 20px;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 600;
  position: relative;
  transition: all $transition-fast;
  border-radius: 4px;

  &:hover {
    color: $color-text-white;
    background: rgba(255, 255, 255, 0.03);
  }

  &.active {
    color: $color-accent-gold;
    background: rgba($color-accent-gold, 0.05);

    .nav-indicator {
      width: 100%;
    }
  }
}

.nav-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: $color-accent-gold;
  transition: width $transition-base;
}

// CTA Button
.inquiry-btn {
  background: transparent;
  border: 1px solid $color-accent-gold;
  color: $color-accent-gold;
  padding: 10px 24px;
  border-radius: 4px;
  font-family: $font-family-display;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.1em;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all $transition-base;

  &:hover {
    background: $color-accent-gold;
    color: #000;
    box-shadow: 0 0 20px rgba($color-accent-gold, 0.3);
    transform: translateY(-2px);
  }

  .btn-icon {
    font-size: 18px;
  }

  @media (max-width: $breakpoint-lg) {
    display: none;
  }
}

// Hamburger
.hamburger-btn {
  display: none;
  background: none;
  border: none;
  padding: 10px;
  cursor: pointer;

  @media (max-width: $breakpoint-lg) {
    display: block;
  }
}

.hamburger-box {
  width: 24px;
  height: 18px;
  position: relative;
}

.hamburger-inner {
  width: 100%;
  height: 2px;
  background: $color-text-white;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  transition: all $transition-base;

  &::before, &::after {
    content: '';
    width: 100%;
    height: 2px;
    background: $color-text-white;
    position: absolute;
    left: 0;
    transition: all $transition-base;
  }

  &::before { top: -8px; }
  &::after { bottom: -8px; }
}

.hamburger-btn.open .hamburger-inner {
  background: transparent;
  &::before { transform: translateY(8px) rotate(45deg); }
  &::after { transform: translateY(-8px) rotate(-45deg); }
}

// ── Mobile Drawer ────────────────────────────────────────────
.mobile-drawer {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  justify-content: flex-end;
}

.drawer-noise {
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0.1;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

.drawer-content {
  width: 300px;
  background: #0a0f1a;
  height: 100%;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 10;
  box-shadow: -10px 0 30px rgba(0,0,0,0.5);
  border-left: 1px solid rgba($color-accent-gold, 0.2);
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 60px;
}

.drawer-logo-text {
  font-size: 20px;
  font-weight: 900;
  color: $color-text-white;
}

.drawer-close {
  background: none;
  border: none;
  color: $color-text-white;
  font-size: 32px;
  cursor: pointer;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}

.drawer-link {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 15px;
  transition: color $transition-fast;

  &.active {
    color: $color-accent-gold;
  }
}

.drawer-footer {
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 30px;
}

.drawer-tel {
  display: block;
  font-size: 22px;
  font-weight: 900;
  color: $color-accent-gold;
  text-decoration: none;
  margin-bottom: 10px;
}

.drawer-hours {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.drawer-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
}

// Transitions
.drawer-enter-active, .drawer-leave-active {
  transition: opacity 0.3s ease;
  .drawer-content { transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
}
.drawer-enter-from, .drawer-leave-to {
  opacity: 0;
  .drawer-content { transform: translateX(100%); }
}
</style>
