<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <h1 class="error-title">ページが見つかりません</h1>
      <p class="error-desc">
        お探しのページは移動・削除されたか、URLが間違っている可能性があります。
      </p>
      <div class="error-actions">
        <el-button type="primary" size="large" @click="router.push('/')">
          トップページへ戻る
        </el-button>
        <el-button size="large" plain @click="router.push('/contact')">
          お問い合わせ
        </el-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.not-found-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: $color-bg-base;
}

.not-found-content {
  text-align: center;
  padding: $spacing-2xl;
}

.error-code {
  font-size: 120px;
  font-weight: 900;
  color: $color-primary;
  opacity: 0.15;
  line-height: 1;
  margin-bottom: $spacing-lg;

  @media (max-width: $breakpoint-md) {
    font-size: 80px;
  }
}

.error-title {
  font-size: $font-size-3xl;
  font-weight: 700;
  color: $color-text-primary;
  margin-bottom: $spacing-md;
}

.error-desc {
  font-size: $font-size-md;
  color: $color-text-secondary;
  margin-bottom: $spacing-2xl;
  line-height: 1.7;
}

.error-actions {
  display: flex;
  gap: $spacing-md;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
