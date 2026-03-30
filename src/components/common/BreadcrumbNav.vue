<script setup lang="ts">
import { useRouter } from 'vue-router'

interface BreadcrumbItem {
  label: string
  path?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()

const router = useRouter()
</script>

<template>
  <nav class="breadcrumb-nav">
    <div class="container">
      <el-breadcrumb separator="›">
        <el-breadcrumb-item @click="router.push('/')">
          <el-icon><HomeFilled /></el-icon>
          ホーム
        </el-breadcrumb-item>
        <el-breadcrumb-item
          v-for="item in items"
          :key="item.label"
          :to="item.path"
        >
          {{ item.label }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
.breadcrumb-nav {
  background: $color-bg-base;
  border-bottom: 1px solid $color-border-light;
  padding: $spacing-sm 0;

  :deep(.el-breadcrumb__item) {
    cursor: pointer;
    font-size: $font-size-sm;
  }

  :deep(.el-breadcrumb__inner) {
    color: $color-text-secondary;

    &:hover {
      color: $color-primary;
    }
  }

  :deep(.el-breadcrumb__separator) {
    color: $color-text-muted;
  }
}
</style>
