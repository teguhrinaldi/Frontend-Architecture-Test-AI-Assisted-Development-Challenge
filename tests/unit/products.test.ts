import { expect, it, vi } from 'vitest'
import { useProducts } from '../../src/composables/useProducts'
import * as catalog from '../../src/services/catalog'

it('recovers from a failed request and filters names without modifying the catalog', async () => {
  const products = useProducts()
  vi.spyOn(catalog, 'fetchProducts').mockRejectedValueOnce(new Error('offline'))
  await products.load()
  expect(products.error.value).toBe(true)
  const retry = products.load()
  expect(products.loading.value).toBe(true)
  products.query.value = ' uSb '
  await retry
  expect(products.error.value).toBe(false)
  expect(products.loading.value).toBe(false)
  expect(products.results.value.map(item => item.id)).toEqual([7])
  products.query.value = '無線'
  expect(products.results.value.map(item => item.id)).toEqual([1, 4])
  products.query.value = 'no match'
  expect(products.results.value).toHaveLength(0)
  products.query.value = '  '
  expect(products.results.value).toHaveLength(8)
})
