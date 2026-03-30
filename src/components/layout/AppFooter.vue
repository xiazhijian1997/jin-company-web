<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const navLinks = [
  { path: '/', label: 'トップページ' },
  { path: '/company', label: '会社概要' },
  { path: '/products', label: '取扱品目' },
  { path: '/onsale', label: '場内販売' },
  { path: '/recruitment', label: '採用情報' },
  { path: '/contact', label: 'お問い合わせ' },
]

const certifications = [
  { label: '古物商許可', icon: '📜' },
  { label: 'ISO 14001', icon: '🌿' },
  { label: '産廃収集運搬許可', icon: '♻️' },
  { label: '金属くず商許可', icon: '🔩' },
]
</script>

<template>
  <footer class="app-footer">
    <!-- Noise Overlay -->
    <div class="footer-noise"></div>

    <!-- Top Certification Ribbon (Staggered/Asymmetric) -->
    <div class="footer-top">
      <div class="container">
        <div class="cert-ticker">
          <div v-for="cert in certifications" :key="cert.label" class="cert-badge">
            <span class="cert-dot"></span>
            <span class="cert-text">{{ cert.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Bento Grid Layout -->
    <div class="footer-main">
      <div class="container">
        <div class="bento-grid">
          <!-- Brand Block (Large Typography) -->
          <div class="bento-item brand-block">
            <div class="brand-content">
              <h2 class="brand-name">金城産業</h2>
              <p class="brand-en">KINJO SANGYO</p>
              <p class="brand-tagline">
                Turning metal resources into a sustainable future.<br>
                金属資源の循環で次世代の礎を。
              </p>
            </div>
            <div class="brand-bg-text">KINJO</div>
          </div>

          <!-- Contact Block -->
          <div class="bento-item contact-block">
            <h3 class="block-title">CONNECT</h3>
            <div class="contact-details">
              <a href="tel:052-700-0373" class="tel-link">
                <span class="label">TEL</span>
                <span class="value">052-700-0373</span>
              </a>
              <div class="detail-row">
                <span class="label">MAIL</span>
                <span class="value">info@kinjo-sangyo.co.jp</span>
              </div>
              <div class="detail-row">
                <span class="label">LOC</span>
                <span class="value">〒452-0822 愛知県名古屋市西区中小田井4丁目</span>
              </div>
            </div>
          </div>

          <!-- Navigation Block -->
          <div class="bento-item nav-block">
            <h3 class="block-title">EXPLORE</h3>
            <ul class="nav-list">
              <li v-for="link in navLinks" :key="link.path">
                <router-link :to="link.path" class="nav-link">
                  <span class="nav-num">{{ (navLinks.indexOf(link) + 1).toString().padStart(2, '0') }}</span>
                  <span class="nav-label">{{ link.label }}</span>
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Hours Block -->
          <div class="bento-item hours-block">
            <h3 class="block-title">HOURS</h3>
            <div class="hours-content">
              <div class="hours-row">
                <span class="day">Mon-Fri</span>
                <span class="time">8:00 - 17:00</span>
              </div>
              <div class="hours-row">
                <span class="day">Saturday</span>
                <span class="time">8:00 - 12:00</span>
              </div>
              <div class="hours-row closed">
                <span class="day">Sun / Hol</span>
                <span class="time">CLOSED</span>
              </div>
            </div>
            <button class="footer-cta" @click="router.push('/contact')">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="footer-bottom">
      <div class="container bottom-inner">
        <p class="copyright">
          &copy; {{ new Date().getFullYear() }} KINJO SANGYO CO., LTD. ALL RIGHTS RESERVED.
        </p>
        <div class="bottom-links">
          <span>PRIVACY POLICY</span>
          <span>TERMS OF SERVICE</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.app-footer {
  background: $color-bg-darkest;
  color: $color-text-white;
  position: relative;
  overflow: hidden;
  padding-top: $spacing-2xl;
}

// Noise Texture
.footer-noise {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0.1;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

.footer-top {
  position: relative;
  z-index: 2;
  margin-bottom: $spacing-xl;
}

.cert-ticker {
  display: flex;
  gap: $spacing-lg;
  flex-wrap: wrap;
  padding-bottom: $spacing-md;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.cert-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.03);
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.05);

  .cert-dot {
    width: 4px;
    height: 4px;
    background: $color-accent-gold;
    border-radius: 50%;
  }
}

// Bento Grid
.footer-main {
  position: relative;
  z-index: 2;
  padding-bottom: $spacing-3xl;
}

.bento-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: auto auto;
  gap: $spacing-md;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: $breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.bento-item {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: $spacing-xl;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
  transition: border-color $transition-fast;

  &:hover {
    border-color: rgba($color-accent-gold, 0.3);
  }
}

.block-title {
  font-family: $font-family-display;
  font-size: 14px;
  font-weight: 800;
  color: $color-accent-gold;
  letter-spacing: 0.2em;
  margin-bottom: $spacing-xl;
  display: flex;
  align-items: center;
  gap: 10px;

  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba($color-accent-gold, 0.2);
  }
}

// Brand Block
.brand-block {
  grid-row: span 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 320px;
  background: linear-gradient(135deg, rgba(255,255,255,0.03), rgba(0,0,0,0));

  @media (max-width: $breakpoint-lg) {
    grid-row: auto;
    grid-column: span 2;
  }

  @media (max-width: $breakpoint-md) {
    grid-column: auto;
  }
}

.brand-name {
  font-size: 64px;
  font-weight: 900;
  line-height: 1;
  margin: 0;
  letter-spacing: -0.02em;
  background: linear-gradient(to bottom, #fff, rgba(255,255,255,0.7));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: $breakpoint-sm) {
    font-size: 48px;
  }
}

.brand-en {
  font-family: $font-family-display;
  font-size: 18px;
  font-weight: 700;
  color: $color-accent-gold;
  margin-top: 10px;
  letter-spacing: 0.3em;
}

.brand-tagline {
  margin-top: $spacing-xl;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.4);
  line-height: 1.8;
}

.brand-bg-text {
  position: absolute;
  bottom: -20px;
  right: -10px;
  font-size: 120px;
  font-weight: 900;
  font-family: $font-family-display;
  color: rgba(255, 255, 255, 0.02);
  user-select: none;
  pointer-events: none;
}

// Contact Block
.contact-details {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.tel-link {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  
  .value {
    font-size: 28px;
    font-weight: 900;
    color: $color-text-white;
    transition: color $transition-fast;
  }

  &:hover .value {
    color: $color-accent-gold;
  }
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.label {
  font-family: $font-family-display;
  font-size: 10px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.3);
  letter-spacing: 0.1em;
}

.value {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

// Nav Block
.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.nav-link {
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  font-weight: 600;
  transition: all $transition-fast;

  .nav-num {
    font-family: $font-family-display;
    font-size: 10px;
    color: $color-accent-gold;
    opacity: 0.5;
  }

  &:hover {
    color: $color-text-white;
    transform: translateX(5px);
  }
}

// Hours Block
.hours-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: $spacing-xl;
}

.hours-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  .day { color: rgba(255, 255, 255, 0.4); }
  .time { font-weight: 700; }

  &.closed .time { color: $color-accent-orange; }
}

.footer-cta {
  width: 100%;
  background: transparent;
  border: 1px solid rgba($color-accent-gold, 0.5);
  color: $color-accent-gold;
  padding: 12px;
  font-family: $font-family-display;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.2em;
  cursor: pointer;
  transition: all $transition-base;

  &:hover {
    background: $color-accent-gold;
    color: #000;
  }
}

// Bottom Bar
.footer-bottom {
  position: relative;
  z-index: 2;
  padding: $spacing-xl 0;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: $spacing-md;

  @media (max-width: $breakpoint-sm) {
    flex-direction: column;
    text-align: center;
  }
}

.copyright {
  font-family: $font-family-display;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.2);
  letter-spacing: 0.1em;
  margin: 0;
}

.bottom-links {
  display: flex;
  gap: $spacing-lg;
  font-family: $font-family-display;
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.2);
  letter-spacing: 0.1em;
}
</style>
