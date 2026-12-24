import { defineStore } from 'pinia'
import { simulateCheckout, type Product } from '../services/catalog'

export const MAX_QUANTITY = 999
export interface CartLine {
  product: Product
  quantity: number
}

export function validQuantity(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= MAX_QUANTITY
}

export const useCart = defineStore('cart', {
  state: () => ({
    lines: [] as CartLine[],
    pending: false,
  }),
  getters: {
    totalQuantity: state => state.lines.reduce((sum, line) => sum + line.quantity, 0),
    totalPrice: state => state.lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
  },
  actions: {
    add(product: Product) {
      if (this.pending) return false
      const line = this.lines.find(item => item.product.id === product.id)
      if (line) return this.setQuantity(product.id, line.quantity + 1)
      this.lines.push({ product, quantity: 1 })
      return true
    },
    setQuantity(id: number, quantity: number) {
      const line = this.lines.find(item => item.product.id === id)
      if (this.pending || !line || !validQuantity(quantity)) return false
      line.quantity = quantity
      return true
    },
    remove(id: number) {
      if (this.pending) return
      this.lines = this.lines.filter(item => item.product.id !== id)
    },
    async checkout() {
      if (this.pending || !this.lines.length) return false
      this.pending = true
      try {
        await simulateCheckout()
        this.lines = []
        return true
      } finally {
        this.pending = false
      }
    },
  },
})
