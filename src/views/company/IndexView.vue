<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import LazyImage from '@/components/common/LazyImage.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getCompanyInfo, getCompanyHistory, getFacilities } from '@/api/company'
import { mockCompanyInfo, mockHistory, mockFacilities } from '@/mock/company'

const router = useRouter()

const { data: company, loading: compLoading, fetch: fetchCompany } = useMockFallback({
  apiFn: async () => (await getCompanyInfo()).data,
  mockFn: () => mockCompanyInfo,
})

const { data: history, fetch: fetchHistory } = useMockFallback({
  apiFn: async () => (await getCompanyHistory()).data,
  mockFn: () => mockHistory,
})

const { data: facilities, fetch: fetchFacilities } = useMockFallback({
  apiFn: async () => (await getFacilities()).data,
  mockFn: () => mockFacilities,
})

onMounted(() => {
  fetchCompany()
  fetchHistory()
  fetchFacilities()
})
</script>

<template>
  <div class="company-view">
    <BreadcrumbNav :items="[{ label: '会社概要' }]" />

    <!-- ══ Hero (Industrial & Asymmetric) ══════════════════════════ -->
    <section class="company-hero">
      <div class="hero-bg-text" aria-hidden="true">COMPANY PROFILE</div>
      <div class="hero-grid-lines"></div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge-row">
            <span class="hero-est">EST. {{ company?.foundedYear || 1985 }}</span>
            <span class="hero-dot"></span>
            <span class="hero-tag">ABOUT US</span>
          </div>
          <h1 class="hero-title">
            <span class="title-main">会社概要</span>
            <span class="title-sub">RECYCLING FOR THE FUTURE</span>
          </h1>
          <div class="hero-lead-box">
            <p class="hero-lead">
              金属資源の循環を通じて、持続可能な社会の実現に貢献する。<br>
              私たちは{{ company?.name || '金城産業' }}です。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ Bento Grid Info ══════════════════════════════════════════ -->
    <section class="section company-bento-section">
      <div class="container">
        <div class="bento-grid">
          <!-- Mission Card (Featured) -->
          <div class="bento-item mission-card">
            <div class="bento-inner">
              <span class="bento-label">OUR MISSION</span>
              <h3>企業理念</h3>
              <p class="mission-text">{{ company?.mission }}</p>
              <div class="mission-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
              </div>
            </div>
          </div>

          <!-- Description Card (Tall) -->
          <div class="bento-item desc-card">
            <div class="bento-inner">
              <span class="bento-label">PHILOSOPHY</span>
              <p>{{ company?.description }}</p>
            </div>
          </div>

          <!-- Basic Info Grid (Small cards) -->
          <div class="bento-item info-card name">
            <div class="bento-inner">
              <span class="info-label">会社名</span>
              <div class="info-val">{{ company?.name }}</div>
              <div class="info-sub">{{ company?.nameEn }}</div>
            </div>
          </div>

          <div class="bento-item info-card address">
            <div class="bento-inner">
              <span class="info-label">所在地</span>
              <div class="info-val address-text">{{ company?.address }}</div>
            </div>
          </div>

          <div class="bento-item info-card stats">
            <div class="bento-inner">
              <div class="stat-row">
                <div class="stat-item">
                  <span class="stat-label">設立</span>
                  <span class="stat-val">{{ company?.foundedYear }}<small>年</small></span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">従業員</span>
                  <span class="stat-val">{{ company?.employees }}<small>名</small></span>
                </div>
              </div>
              <div class="stat-row">
                <div class="stat-item">
                  <span class="stat-label">資本金</span>
                  <span class="stat-val">{{ company?.capital }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bento-item info-card contact">
            <div class="bento-inner">
              <div class="contact-row">
                <el-icon><Phone /></el-icon>
                <span>{{ company?.tel }}</span>
              </div>
              <div class="contact-row">
                <el-icon><Message /></el-icon>
                <span>{{ company?.email }}</span>
              </div>
            </div>
          </div>

          <div class="bento-item info-card certs">
            <div class="bento-inner">
              <span class="info-label">許認可・認証</span>
              <div class="cert-chips">
                <span v-for="cert in company?.certifications" :key="cert" class="cert-chip">
                  {{ cert }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ History (Modern Timeline) ═══════════════════════════════ -->
    <section class="section history-section">
      <div class="container">
        <div class="section-header-centered">
          <h2 class="title-industrial">
            <span class="num">02</span>
            沿革
            <span class="en">HISTORY</span>
          </h2>
        </div>

        <div class="timeline-modern">
          <div v-for="(item, i) in history" :key="i" class="timeline-item-modern" :class="{ alt: i % 2 !== 0 }">
            <div class="item-year">
              <span class="year-num">{{ item.year }}</span>
              <span class="year-month">{{ item.month ? item.month + '月' : '' }}</span>
            </div>
            <div class="item-content">
              <p>{{ item.event }}</p>
            </div>
            <div class="item-dot"></div>
          </div>
          <div class="timeline-bar"></div>
        </div>
      </div>
    </section>

    <!-- ══ Facilities (Editorial Layout) ══════════════════════════ -->
    <section class="section facilities-editorial">
      <div class="container">
        <div class="section-header-centered">
          <h2 class="title-industrial">
            <span class="num">03</span>
            施設・設備
            <span class="en">FACILITIES</span>
          </h2>
        </div>

        <div class="facility-strip-grid">
          <div v-for="(facility, i) in facilities" :key="facility.id" class="facility-strip" :class="{ reverse: i % 2 !== 0 }">
            <div class="strip-img-box">
              <LazyImage :src="facility.imageUrl" :alt="facility.name" />
              <div class="strip-num">#0{{ i + 1 }}</div>
            </div>
            <div class="strip-content">
              <div class="strip-head">
                <h3>{{ facility.name }}</h3>
                <span class="strip-area">{{ facility.area }}</span>
              </div>
              <p>{{ facility.description }}</p>
              <div class="strip-line"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ Access (High Impact) ═══════════════════════════════════ -->
    <section class="section access-modern">
      <div class="container">
        <div class="access-grid-asym">
          <div class="access-map-side">
            <div class="map-frame">
              <div class="map-placeholder-industrial">
                <el-icon class="map-icon"><Location /></el-icon>
                <div class="map-text">MAP AREA</div>
                <div class="map-note">Google Maps API integration</div>
              </div>
              <div class="map-corner tr"></div>
              <div class="map-corner bl"></div>
            </div>
          </div>
          
          <div class="access-info-side">
            <div class="access-header">
              <h2 class="title-industrial">
                <span class="num">04</span>
                アクセス
                <span class="en">ACCESS</span>
              </h2>
            </div>

            <div class="access-details">
              <div class="access-card-modern">
                <div class="card-icon"><LocationFilled /></div>
                <div class="card-body">
                  <h4>所在地</h4>
                  <p>{{ company?.address }}</p>
                </div>
              </div>
              
              <div class="access-card-modern">
                <div class="card-icon"><Van /></div>
                <div class="card-body">
                  <h4>お車でお越しの方</h4>
                  <p>名古屋高速「清里」出口より約10分。大型トラックの乗り入れも可能な広大なヤードを完備しております。</p>
                </div>
              </div>

              <div class="access-card-modern">
                <div class="card-icon"><Tickets /></div>
                <div class="card-body">
                  <h4>電車でお越しの方</h4>
                  <p>JR東海道本線「中小田井駅」より徒歩約15分。</p>
                </div>
              </div>
            </div>

            <div class="access-cta">
              <button class="btn-industrial-gold" @click="router.push('/contact')">
                <span>お問い合わせフォームへ</span>
                <el-icon><ArrowRight /></el-icon>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
// ────────────────────────────────────────────────
// HERO (Company)
// ────────────────────────────────────────────────
.company-hero {
  position: relative;
  background: #0a0f1a;
  padding: 120px 0 80px;
  overflow: hidden;
  color: #fff;

  .hero-bg-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 18vw;
    font-weight: 900;
    color: rgba(255, 255, 255, 0.02);
    white-space: nowrap;
    z-index: 0;
    font-family: $font-family-display;
    pointer-events: none;
  }

  .hero-grid-lines {
    position: absolute;
    inset: 0;
    @include texture-grid(rgba(255, 255, 255, 0.03), 40px);
    z-index: 1;
  }

  .container { position: relative; z-index: 2; }
}

.hero-badge-row {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  
  .hero-est { font-family: $font-family-display; font-weight: 700; color: $color-accent-gold; font-size: $font-size-xs; letter-spacing: 0.1em; }
  .hero-dot { width: 4px; height: 4px; background: rgba(255,255,255,0.3); border-radius: 50%; }
  .hero-tag { font-size: $font-size-xs; font-weight: 800; color: rgba(255,255,255,0.5); letter-spacing: 0.1em; }
}

.hero-title {
  margin-bottom: $spacing-2xl;
  .title-main { display: block; font-size: clamp(40px, 8vw, 80px); font-weight: 900; line-height: 1; margin-bottom: 8px; }
  .title-sub { display: block; font-family: $font-family-display; font-size: $font-size-sm; color: $color-accent-gold; font-weight: 800; letter-spacing: 0.3em; }
}

.hero-lead-box {
  max-width: 600px;
  padding-left: $spacing-lg;
  border-left: 3px solid $color-accent-gold;
  .hero-lead { font-size: $font-size-lg; font-weight: 600; line-height: 1.8; color: rgba(255,255,255,0.8); }
}

// ────────────────────────────────────────────────
// BENTO GRID
// ────────────────────────────────────────────────
.company-bento-section {
  background: #f8fafc;
  padding-top: 0;
  margin-top: -40px;
  position: relative;
  z-index: 10;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto;
  gap: $spacing-lg;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: $breakpoint-sm) {
    display: flex;
    flex-direction: column;
  }
}

.bento-item {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  overflow: hidden;
  padding: $spacing-xl;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s;

  &:hover { transform: translateY(-5px); }
  
  .bento-inner { height: 100%; display: flex; flex-direction: column; }
  .bento-label { font-family: $font-family-display; font-size: 10px; font-weight: 800; color: $color-accent-gold; letter-spacing: 0.1em; margin-bottom: $spacing-md; display: block; }
}

// Mission: Large Featured
.mission-card {
  grid-column: span 2;
  background: #0f172a;
  color: #fff;
  position: relative;

  h3 { font-size: $font-size-xl; font-weight: 800; margin-bottom: $spacing-lg; color: $color-accent-gold; }
  .mission-text { font-size: $font-size-md; line-height: 1.8; font-weight: 500; position: relative; z-index: 2; }
  .mission-icon {
    position: absolute; bottom: -20px; right: -20px; width: 140px; height: 140px; opacity: 0.05; color: #fff;
    svg { width: 100%; height: 100%; }
  }
}

// Description: Tall
.desc-card {
  grid-row: span 2;
  border: 1px solid #e2e8f0;
  p { font-size: $font-size-sm; line-height: 2; color: #64748b; font-weight: 500; }
}

// Info Cards
.info-card {
  .info-label { font-size: 11px; font-weight: 800; color: #94a3b8; display: block; margin-bottom: 8px; }
  .info-val { font-size: $font-size-md; font-weight: 700; color: $color-text-primary; line-height: 1.4; }
  .info-sub { font-family: $font-family-display; font-size: 10px; color: #94a3b8; margin-top: 4px; }
  
  &.name { grid-column: span 1; }
  &.address {
    grid-column: span 2;
    .address-text { font-size: $font-size-md; }
  }
  
  &.stats {
    .stat-row { display: flex; gap: $spacing-lg; &:not(:last-child) { margin-bottom: $spacing-lg; } }
    .stat-item { display: flex; flex-direction: column; }
    .stat-label { font-size: 10px; font-weight: 800; color: #94a3b8; margin-bottom: 2px; }
    .stat-val { font-family: $font-family-display; font-size: $font-size-md; font-weight: 700; color: $color-primary; small { font-size: 10px; margin-left: 2px; } }
  }

  &.contact {
    background: linear-gradient(135deg, $color-primary, $color-primary-dark);
    color: #fff;
    .contact-row {
      display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: $font-size-sm;
      &:not(:last-child) { margin-bottom: $spacing-md; }
      .el-icon { color: $color-accent-gold; }
    }
  }

  &.certs {
    grid-column: span 1;
    .cert-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .cert-chip { font-size: 10px; font-weight: 700; background: #f1f5f9; color: #64748b; padding: 4px 8px; border-radius: 4px; }
  }
}

// ────────────────────────────────────────────────
// HISTORY
// ────────────────────────────────────────────────
.section-header-centered {
  text-align: center;
  margin-bottom: 60px;
}

.title-industrial {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  font-size: $font-size-3xl;
  font-weight: 900;
  
  .num { font-family: $font-family-display; font-size: $font-size-sm; color: $color-accent-gold; margin-bottom: 4px; }
  .en { font-family: $font-family-display; font-size: 10px; color: #94a3b8; letter-spacing: 0.4em; margin-top: 4px; }
}

.timeline-modern {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 0;
}

.timeline-bar {
  position: absolute;
  top: 0; bottom: 0; left: 50%; width: 2px;
  background: linear-gradient(to bottom, transparent, #e2e8f0 10%, #e2e8f0 90%, transparent);
  transform: translateX(-50%);
  @media (max-width: $breakpoint-md) { left: 30px; transform: none; }
}

.timeline-item-modern {
  position: relative;
  width: 50%;
  margin-bottom: 60px;
  
  @media (max-width: $breakpoint-md) { width: 100%; padding-left: 70px; margin-bottom: 40px; }

  &.alt {
    margin-left: 50%;
    padding-left: 50px;
    @media (max-width: $breakpoint-md) { margin-left: 0; padding-left: 70px; }
    
    .item-year { right: 100%; left: auto; transform: translateX(50%); text-align: right; padding-right: 50px; padding-left: 0; }
    @media (max-width: $breakpoint-md) { .item-year { position: relative; right: auto; transform: none; text-align: left; padding: 0; margin-bottom: 8px; } }
  }

  &:not(.alt) {
    padding-right: 50px;
    text-align: right;
    @media (max-width: $breakpoint-md) { text-align: left; padding-right: 0; }
    
    .item-year { left: 100%; transform: translateX(-50%); text-align: left; padding-left: 50px; }
    @media (max-width: $breakpoint-md) { .item-year { position: relative; left: auto; transform: none; text-align: left; padding: 0; margin-bottom: 8px; } }
  }

  .item-year {
    position: absolute; top: 0; width: 200px;
    display: flex; flex-direction: column;
    
    .year-num { font-family: $font-family-display; font-size: $font-size-2xl; font-weight: 900; color: $color-primary; line-height: 1; }
    .year-month { font-size: $font-size-sm; font-weight: 700; color: #94a3b8; }
  }

  .item-content {
    background: #fff;
    padding: $spacing-lg;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    p { font-size: $font-size-sm; font-weight: 600; line-height: 1.7; color: $color-text-primary; }
  }

  .item-dot {
    position: absolute; top: 15px; left: 50%; width: 12px; height: 12px;
    background: $color-accent-gold; border: 3px solid #fff; border-radius: 50%;
    transform: translateX(-50%); z-index: 5;
    @media (max-width: $breakpoint-md) { left: 30px; transform: translateX(-50%); }
  }
}

// ────────────────────────────────────────────────
// FACILITIES
// ────────────────────────────────────────────────
.facilities-editorial { background: #0f172a; color: #fff; }

.facility-strip-grid { display: flex; flex-direction: column; gap: 80px; margin-top: 60px; }

.facility-strip {
  display: flex; align-items: center; gap: 60px;
  @media (max-width: $breakpoint-lg) { flex-direction: column; gap: 30px; }

  &.reverse { flex-direction: row-reverse; @media (max-width: $breakpoint-lg) { flex-direction: column; } }

  .strip-img-box {
    flex: 1; position: relative; border-radius: 4px; overflow: hidden;
    :deep(img) { width: 100%; aspect-ratio: 16/9; object-fit: cover; transition: transform 0.6s; }
    &:hover :deep(img) { transform: scale(1.05); }
    
    .strip-num {
      position: absolute; top: 20px; left: 20px;
      font-family: $font-family-display; font-size: $font-size-sm; font-weight: 800;
      background: $color-accent-gold; color: #fff; padding: 4px 12px; border-radius: 2px;
    }
  }

  .strip-content {
    flex: 0 0 400px;
    @media (max-width: $breakpoint-lg) { flex: 1; width: 100%; }

    .strip-head {
      display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: $spacing-lg;
      h3 { font-size: $font-size-xl; font-weight: 800; color: #fff; }
      .strip-area { font-family: $font-family-display; font-size: $font-size-xs; color: $color-accent-gold; font-weight: 700; }
    }
    p { font-size: $font-size-md; line-height: 1.8; color: rgba(255,255,255,0.6); font-weight: 500; }
    .strip-line { width: 60px; height: 4px; background: $color-accent-gold; margin-top: $spacing-xl; }
  }
}

// ────────────────────────────────────────────────
// ACCESS
// ────────────────────────────────────────────────
.access-grid-asym {
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start;
  @media (max-width: $breakpoint-lg) { grid-template-columns: 1fr; gap: 40px; }
}

.map-frame {
  position: relative; padding: 20px;
  .map-corner {
    position: absolute; width: 60px; height: 60px; border: 2px solid $color-accent-gold;
    &.tr { top: 0; right: 0; border-left: none; border-bottom: none; }
    &.bl { bottom: 0; left: 0; border-right: none; border-top: none; }
  }
}

.map-placeholder-industrial {
  height: 500px; background: #f1f5f9; border-radius: 4px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  color: #94a3b8; border: 1px solid #e2e8f0;
  
  .map-icon { font-size: 48px; margin-bottom: 10px; }
  .map-text { font-family: $font-family-display; font-size: $font-size-sm; font-weight: 800; letter-spacing: 0.2em; }
  .map-note { font-size: 10px; margin-top: 5px; }
}

.access-details { display: flex; flex-direction: column; gap: $spacing-xl; margin: 40px 0; }

.access-card-modern {
  display: flex; gap: $spacing-lg; padding-bottom: $spacing-lg; border-bottom: 1px solid #f1f5f9;
  
  .card-icon { width: 40px; height: 40px; background: #fff; border: 1px solid #e2e8f0; border-radius: 80%; display: flex; align-items: center; justify-content: center; color: $color-primary; font-size: 20px; flex-shrink: 0; }
  h4 { font-size: $font-size-md; font-weight: 800; margin-bottom: 6px; }
  p { font-size: $font-size-sm; color: #64748b; line-height: 1.6; }
}

.btn-industrial-gold {
  background: $color-accent-gold; color: #fff; border: none; padding: 18px 40px; border-radius: 4px;
  font-weight: 800; font-size: $font-size-md; cursor: pointer; display: flex; align-items: center; gap: 10px;
  transition: all 0.3s;
  
  &:hover { background: $color-primary-dark; transform: translateX(10px); }
}
</style>

