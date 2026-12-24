export interface Product {
  readonly id: number
  readonly name: string
  readonly price: number
  readonly tile: number
}

const catalog: Product[] = [
  { id: 1, name: '無線藍牙耳機', price: 2999, tile: 0 },
  { id: 2, name: '智慧手錶', price: 8999, tile: 1 },
  { id: 3, name: '便攜式充電器', price: 1299, tile: 2 },
  { id: 4, name: '無線滑鼠', price: 899, tile: 3 },
  { id: 5, name: '機械鍵盤', price: 3999, tile: 4 },
  { id: 6, name: '網路攝影機', price: 2199, tile: 5 },
  { id: 7, name: 'USB隨身碟', price: 599, tile: 6 },
  { id: 8, name: '桌面擴音器', price: 1599, tile: 7 },
]

const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

export async function fetchProducts() {
  await delay(300)
  return catalog
}

export async function simulateCheckout() {
  await delay(1200)
}

const amount = new Intl.NumberFormat('zh-TW')
export const priceLabel = (price: number) => 'NT$ ' + amount.format(price)
