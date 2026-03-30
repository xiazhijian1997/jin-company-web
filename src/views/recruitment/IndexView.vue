<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getJobList } from '@/api/recruitment'
import { mockJobs, mockBenefits } from '@/mock/recruitment'

const router = useRouter()

const { data: jobs, loading, fetch } = useMockFallback({
  apiFn: async () => (await getJobList()).data,
  mockFn: () => mockJobs,
})

const benefits = mockBenefits

onMounted(() => fetch())
</script>

<template>
  <div class="recruitment-view">
    <BreadcrumbNav :items="[{ label: '採用情報' }]" />

    <!-- Hero -->
    <section class="recruitment-hero">
      <div class="container">
        <h1 class="hero-title">採用情報</h1>
        <p class="hero-subtitle">
          あなたの力を金属リサイクルの現場で活かしてください。<br>
          経験者・未経験者ともに歓迎します。
        </p>
      </div>
    </section>

    <!-- Benefits -->
    <section class="section">
      <div class="container">
        <SectionTitle title="当社で働く魅力" subtitle="充実した環境と制度で、長期的なキャリアを築けます。" />
        <div class="benefits-grid">
          <div v-for="benefit in benefits" :key="benefit.title" class="benefit-card">
            <div class="benefit-icon">{{ benefit.icon }}</div>
            <h3 class="benefit-title">{{ benefit.title }}</h3>
            <p class="benefit-desc">{{ benefit.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Job Listings -->
    <section class="section section--gray">
      <div class="container">
        <SectionTitle title="募集職種" align="left" />
        <div v-if="loading" class="loading-state">
          <el-skeleton v-for="i in 3" :key="i" :rows="4" animated style="margin-bottom: 24px" />
        </div>
        <div v-else class="jobs-list">
          <div
            v-for="job in (jobs || []).filter(j => j.isActive)"
            :key="job.id"
            class="job-card"
          >
            <div class="job-header">
              <div class="job-main">
                <el-tag size="small" type="primary" class="job-type-tag">{{ job.employmentType }}</el-tag>
                <h3 class="job-title">{{ job.title }}</h3>
              </div>
              <el-button
                type="primary"
                plain
                @click="router.push(`/recruitment/${job.id}`)"
              >
                詳細を見る
              </el-button>
            </div>

            <div class="job-details">
              <div class="detail-item">
                <span class="detail-label">部署</span>
                <span>{{ job.department }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">勤務地</span>
                <span>{{ job.location }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">給与</span>
                <span class="salary">{{ job.salary }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">勤務時間</span>
                <span>{{ job.workHours }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">休日</span>
                <span>{{ job.holidays }}</span>
              </div>
            </div>

            <div class="job-benefits">
              <el-tag
                v-for="benefit in job.benefits.slice(0, 4)"
                :key="benefit"
                size="small"
                type="info"
                class="benefit-tag"
              >
                {{ benefit }}
              </el-tag>
              <span v-if="job.benefits.length > 4" class="more-benefits">
                他{{ job.benefits.length - 4 }}件
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Application CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>ご応募・ご質問はこちら</h2>
          <p>まずはお気軽にお問い合わせください。見学・面接日程などもご相談いただけます。</p>
          <el-button type="warning" size="large" @click="router.push('/contact')">
            応募・問い合わせる
          </el-button>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.recruitment-hero {
  background: linear-gradient(135deg, $color-primary-dark, $color-primary);
  padding: $spacing-3xl 0;
  color: $color-text-white;

  .hero-title {
    font-size: $font-size-4xl;
    font-weight: 800;
    margin-bottom: $spacing-md;
  }

  .hero-subtitle {
    font-size: $font-size-lg;
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.7;
  }
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-lg;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: $breakpoint-sm) {
    grid-template-columns: 1fr;
  }
}

.benefit-card {
  text-align: center;
  padding: $spacing-xl $spacing-lg;
  background: $color-bg-white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  border: 1px solid $color-border-light;

  .benefit-icon {
    font-size: 2.25rem; // 36px
    margin-bottom: $spacing-md;
  }
}

.benefit-title {
  font-size: $font-size-md;
  font-weight: 700;
  color: $color-text-primary;
  margin-bottom: $spacing-sm;
}

.benefit-desc {
  font-size: $font-size-sm;
  color: $color-text-secondary;
  line-height: 1.7;
}

.jobs-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.job-card {
  background: $color-bg-white;
  border-radius: $radius-lg;
  padding: $spacing-xl;
  box-shadow: $shadow-sm;
  border: 1px solid $color-border-light;
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: $spacing-lg;
  gap: $spacing-md;

  @media (max-width: $breakpoint-sm) {
    flex-direction: column;
  }
}

.job-main {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.job-type-tag {
  align-self: flex-start;
}

.job-title {
  font-size: $font-size-xl;
  font-weight: 700;
  color: $color-text-primary;
}

.job-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  background: $color-bg-base;
  border-radius: $radius-md;
  padding: $spacing-lg;

  @media (max-width: $breakpoint-md) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: $breakpoint-sm) {
    grid-template-columns: 1fr;
  }
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.detail-label {
  font-size: $font-size-xs;
  color: $color-text-muted;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.salary {
  font-weight: 600;
  color: $color-primary;
}

.job-benefits {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
  align-items: center;
}

.benefit-tag {
  margin: 0;
}

.more-benefits {
  font-size: $font-size-xs;
  color: $color-text-muted;
}

.cta-section {
  background: linear-gradient(135deg, $color-primary, $color-primary-light);
  padding: $spacing-3xl 0;
}

.cta-content {
  text-align: center;
  color: $color-text-white;

  h2 {
    font-size: $font-size-3xl;
    font-weight: 700;
    margin-bottom: $spacing-md;
  }

  p {
    font-size: $font-size-md;
    color: rgba(255, 255, 255, 0.85);
    margin-bottom: $spacing-xl;
  }
}
</style>
