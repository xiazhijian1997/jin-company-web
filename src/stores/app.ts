import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const isMobileMenuOpen = ref(false)
  const isLoading = ref(false)

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function closeMobileMenu() {
    isMobileMenuOpen.value = false
  }

  function setLoading(val: boolean) {
    isLoading.value = val
  }

  return { isMobileMenuOpen, isLoading, toggleMobileMenu, closeMobileMenu, setLoading }
})
