<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'
import MobileBottomBar from './MobileBottomBar.vue'
</script>

<template>
  <div class="default-layout">
    <AppHeader />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
    <MobileBottomBar />
  </div>
</template>

<style lang="scss" scoped>
.default-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  // Add bottom padding on mobile to avoid content hidden by MobileBottomBar
  @media (max-width: $breakpoint-lg) {
    padding-bottom: 58px;
  }
}
</style>
