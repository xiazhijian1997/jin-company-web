import { ref, type Ref } from 'vue'

interface UseMockFallbackOptions<T> {
  apiFn: () => Promise<T>
  mockFn: () => T
}

interface UseMockFallbackResult<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  fetch: () => Promise<void>
}

export function useMockFallback<T>({ apiFn, mockFn }: UseMockFallbackOptions<T>): UseMockFallbackResult<T> {
  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)
  const useMock = import.meta.env.VITE_USE_MOCK === 'true'

  const fetch = async () => {
    loading.value = true
    error.value = null

    if (useMock) {
      await new Promise(resolve => setTimeout(resolve, 200)) // simulate network delay
      data.value = mockFn()
      loading.value = false
      return
    }

    try {
      data.value = await apiFn()
    } catch (err) {
      console.warn('API unavailable, falling back to mock data:', err)
      data.value = mockFn()
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, fetch }
}
