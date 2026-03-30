<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getPlaceholder } from '@/utils/image'

const props = defineProps<{
  src: string
  alt?: string
  category?: string
  aspectRatio?: string
}>()

const isLoaded = ref(false)
const hasError = ref(false)
const imgRef = ref<HTMLImageElement | null>(null)

const fallbackSrc = getPlaceholder(props.category || 'default')

function onLoad() {
  isLoaded.value = true
}

function onError() {
  hasError.value = true
  isLoaded.value = true
}

onMounted(() => {
  if (imgRef.value?.complete) {
    isLoaded.value = true
  }
})
</script>

<template>
  <div
    class="lazy-image"
    :style="{ aspectRatio: aspectRatio || '4/3' }"
  >
    <div v-if="!isLoaded" class="image-skeleton"></div>
    <img
      ref="imgRef"
      :src="hasError ? fallbackSrc : src"
      :alt="alt || ''"
      loading="lazy"
      :class="{ loaded: isLoaded }"
      @load="onLoad"
      @error="onError"
    />
  </div>
</template>

<style lang="scss" scoped>
.lazy-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: $color-bg-base;
  border-radius: $radius-md;
}

.image-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, $color-bg-base 25%, $color-border-light 50%, $color-bg-base 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity $transition-base;

  &.loaded {
    opacity: 1;
  }
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
