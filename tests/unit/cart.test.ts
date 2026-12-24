import { beforeEach, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCart } from '../../src/stores/cart'
import { simulateCheckout } from '../../src/services/catalog'

vi.mock('../../src/services/catalog', () => ({ simulateCheckout: vi.fn() }))

const first = { id: 1, name: '無線藍牙耳機', price: 2999, tile: 0 }
const second = { id: 2, name: '智慧手錶', price: 8999, tile: 1 }

beforeEach(() => {
  vi.resetAllMocks()
  setActivePinia(createPinia())
})

it('merges repeated additions and counts units across distinct lines', () => {
  const cart = useCart()
  cart.add(first)
  cart.add(first)
  cart.add(second)
  expect(cart.lines).toHaveLength(2)
  expect(cart.totalQuantity).toBe(3)
  expect(cart.totalPrice).toBe(14997)
  cart.setQuantity(2, 12)
  expect(cart.totalQuantity).toBe(14)
  expect(cart.totalPrice).toBe(113986)
  cart.remove(2)
  expect(cart.totalPrice).toBe(5998)
})

it.each([0, -1, 1.5, NaN, Infinity, 1000])('rejects invalid quantity %s without deleting a line', value => {
  const cart = useCart()
  cart.add(first)
  expect(cart.setQuantity(1, value)).toBe(false)
  expect(cart.totalQuantity).toBe(1)
})

it('ignores missing IDs and prevents overflow on repeat add', () => {
  const cart = useCart()
  cart.add(first)
  expect(cart.setQuantity(2, 3)).toBe(false)
  cart.remove(2)
  expect(cart.setQuantity(1, 999)).toBe(true)
  expect(cart.add(first)).toBe(false)
  expect(cart.totalQuantity).toBe(999)
})

it('ignores empty checkout', async () => {
  expect(await useCart().checkout()).toBe(false)
  expect(simulateCheckout).not.toHaveBeenCalled()
})

it('locks all mutations and duplicate checkout until the order completes', async () => {
  const cart = useCart()
  cart.add(first)
  let release!: () => void
  vi.mocked(simulateCheckout).mockReturnValueOnce(new Promise(resolve => { release = resolve }))
  const order = cart.checkout()
  expect(cart.pending).toBe(true)
  expect(await cart.checkout()).toBe(false)
  expect(cart.add(second)).toBe(false)
  expect(cart.setQuantity(1, 7)).toBe(false)
  cart.remove(1)
  expect(cart.totalQuantity).toBe(1)
  expect(simulateCheckout).toHaveBeenCalledTimes(1)
  release()
  expect(await order).toBe(true)
  expect(cart.pending).toBe(false)
  expect(cart.totalQuantity).toBe(0)
  expect(cart.totalPrice).toBe(0)
})

it('keeps items after checkout failure and allows retry', async () => {
  const cart = useCart()
  cart.add(first)
  vi.mocked(simulateCheckout).mockRejectedValueOnce(new Error('test failure'))
  await expect(cart.checkout()).rejects.toThrow('test failure')
  expect(cart.pending).toBe(false)
  expect(cart.totalQuantity).toBe(1)
  expect(await cart.checkout()).toBe(true)
})
