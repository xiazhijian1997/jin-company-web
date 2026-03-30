<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import { useMockFallback } from '@/composables/useMockFallback'
import { getJobDetail } from '@/api/recruitment'
import { mockJobs } from '@/mock/recruitment'

const route = useRoute()
const router = useRouter()
const jobId = computed(() => Number(route.params.id))

const { data: job, loading, fetch } = useMockFallback({
  apiFn: async () => (await getJobDetail(jobId.value)).data,
  mockFn: () => mockJobs.find(j => j.id === jobId.value) ?? null,
})

onMounted(() => fetch())
</script>

<template>
  <div class="recruitment-detail-view">
    <BreadcrumbNav
      :items="[
        { label: '採用情報', path: '/recruitment' },
        { label: job?.title || '...' },
      ]"
    />

    <section class="section">
      <div class="container">
        <div v-if="loading">
          <el-skeleton :rows="10" animated />
        </div>
        <div v-else-if="job" class="job-detail">
          <div class="job-header">
            <el-tag size="default" type="primary">{{ job.employmentType }}</el-tag>
            <h1 class="job-title">{{ job.title }}</h1>
            <p class="job-department">{{ job.department }}</p>
          </div>

          <div class="job-content">
            <div class="job-main-info">
              <div class="info-section">
                <h3>仕事内容</h3>
                <p>{{ job.description }}</p>
              </div>

              <div class="info-section">
                <h3>求める人材</h3>
                <p>{{ job.requirements }}</p>
              </div>

              <div class="info-section">
                <h3>福利厚生</h3>
                <div class="benefits-list">
                  <div v-for="benefit in job.benefits" :key="benefit" class="benefit-item">
                    <el-icon><Check /></el-icon>
                    <span>{{ benefit }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="job-sidebar">
              <div class="conditions-card">
                <h3 class="conditions-title">募集条件</h3>
                <div class="condition-row">
                  <span class="condition-label">雇用形態</span>
                  <span>{{ job.employmentType }}</span>
                </div>
                <div class="condition-row">
                  <span class="condition-label">部署</span>
                  <span>{{ job.department }}</span>
                </div>
                <div class="condition-row">
                  <span class="condition-label">勤務地</span>
                  <span>{{ job.location }}</span>
                </div>
                <div class="condition-row">
                  <span class="condition-label">給与</span>
                  <span class="salary">{{ job.salary }}</span>
                </div>
                <div class="condition-row">
                  <span class="condition-label">勤務時間</span>
                  <span>{{ job.workHours }}</span>
                </div>
                <div class="condition-row">
                  <span class="condition-label">休日・休暇</span>
                  <span>{{ job.holidays }}</span>
                </div>
              </div>

              <div class="apply-card">
                <h3>応募・お問い合わせ</h3>
                <p>ご興味をお持ちの方は、下記よりお気軽にお問い合わせください。</p>
                <el-button type="primary" size="large" class="apply-btn" @click="router.push('/contact')">
                  応募・問い合わせる
                </el-button>
                <el-button size="default" plain class="back-btn" @click="router.push('/recruitment')">
                  求人一覧へ戻る
                </el-button>
              </div>
            </div>
          </div>
        </div>
        <div v-else>
          <el-empty description="求人が見つかりませんでした">
            <el-button type="primary" @click="router.push('/recruitment')">採用情報一覧へ</el-button>
          </el-empty>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.job-header {
  margin-bottom: $spacing-2xl;

  .job-title {
    font-size: $font-size-3xl;
    font-weight: 800;
    color: $color-text-primary;
    margin: $spacing-sm 0 $spacing-xs;
  }

  .job-department {
    font-size: $font-size-md;
    color: $color-text-muted;
  }
}

.job-content {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: $spacing-2xl;
  align-items: start;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
  }
}

.info-section {
  margin-bottom: $spacing-2xl;

  h3 {
    font-size: $font-size-lg;
    font-weight: 700;
    color: $color-text-primary;
    margin-bottom: $spacing-md;
    padding-left: $spacing-sm;
    border-left: 3px solid $color-primary;
  }

  p {
    font-size: $font-size-md;
    color: $color-text-secondary;
    line-height: 1.8;
  }
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: $font-size-md;

  .el-icon {
    color: $color-success;
    flex-shrink: 0;
  }
}

.conditions-card {
  background: $color-bg-base;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  margin-bottom: $spacing-lg;
  border: 1px solid $color-border-light;

  .conditions-title {
    font-size: $font-size-lg;
    font-weight: 700;
    margin-bottom: $spacing-lg;
    padding-bottom: $spacing-sm;
    border-bottom: 2px solid $color-primary;
  }
}

.condition-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: $spacing-sm 0;
  border-bottom: 1px solid $color-border-light;

  &:last-child {
    border-bottom: none;
  }
}

.condition-label {
  font-size: $font-size-xs;
  color: $color-text-muted;
  font-weight: 600;
}

.salary {
  font-weight: 600;
  color: $color-primary;
}

.apply-card {
  background: $color-primary;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  color: $color-text-white;
  text-align: center;

  h3 {
    font-size: $font-size-lg;
    font-weight: 700;
    margin-bottom: $spacing-sm;
  }

  p {
    font-size: $font-size-sm;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.7;
    margin-bottom: $spacing-lg;
  }
}

.apply-btn {
  width: 100%;
  margin-bottom: $spacing-sm;
}

.back-btn {
  width: 100%;
  color: $color-text-white !important;
  border-color: rgba(255, 255, 255, 0.4) !important;

  &:hover {
    background: rgba(255, 255, 255, 0.1) !important;
  }
}
</style>
