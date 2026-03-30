<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
}>()
</script>

<template>
  <div class="section-title" :class="`align-${align || 'center'}`">
    <h2 class="title">{{ title }}</h2>
    <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    <div class="title-divider">
      <span class="divider-bar"></span>
      <span class="divider-diamond">◆</span>
      <span class="divider-bar"></span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.section-title {
  margin-bottom: $spacing-2xl;

  &.align-center {
    text-align: center;
  }

  &.align-left {
    text-align: left;
  }

  &.align-right {
    text-align: right;
  }
}

.title {
  font-size: clamp(22px, 1.5vw + 14px, 30px);
  font-weight: 700;
  color: $color-text-primary;
  letter-spacing: 0.03em; // reduced — Japanese heading text
  margin-bottom: $spacing-sm;
  line-height: $line-height-tight;
}

.subtitle {
  font-size: $font-size-md;
  color: $color-text-secondary;
  margin-bottom: $spacing-md;
  line-height: $line-height-base;
}

.title-divider {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-top: $spacing-md;

  .align-center & {
    justify-content: center;
  }
}

.divider-bar {
  display: block;
  width: 48px;
  height: 2px;
  background: $color-primary;
  opacity: 0.4;
}

.divider-diamond {
  color: $color-accent-gold;
  font-size: 0.625rem; // 10px — decorative element, not text content
}
</style>
