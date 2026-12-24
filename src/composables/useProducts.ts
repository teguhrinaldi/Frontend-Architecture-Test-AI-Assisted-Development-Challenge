import { computed, ref } from 'vue'
import { fetchProducts, type Product } from '../services/catalog'

export function useProducts() {
  const products = ref<Product[]>([])
  const query = ref('')
  const loading = ref(false)
  const error = ref(false)
  const keyword = computed(() => query.value.trim().toLowerCase())
  const results = computed(() =>
    products.value.filter(product => product.name.toLowerCase().includes(keyword.value))
  )

  async function load() {
    if (loading.value) return
    loading.value = true
    error.value = false
    try {
      products.value = await fetchProducts()
    } catch {
      error.value = true
    } finally {
      loading.value = false
    }
  }

  return { results, query, keyword, loading, error, load }
}
