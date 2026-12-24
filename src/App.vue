<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProductList from './components/ProductList.vue'
import CartDrawer from './components/CartDrawer.vue'
import ToastList from './components/ToastList.vue'
import { useCart, MAX_QUANTITY } from './stores/cart'
import { useToast } from './composables/useToast'
import type { Product } from './services/catalog'

const cart = useCart()
const cartOpen = ref(false)
const { message, notify, dismiss } = useToast()

function addProduct(product: Product) {
  if (cart.add(product)) {
    notify(`已加入購物車：${product.name}（共 ${cart.totalQuantity} 件）`)
  } else if (!cart.pending) {
    notify(`每項商品最多可加入 ${MAX_QUANTITY} 件`)
  }
}

function openCart() {
  dismiss()
  cartOpen.value = true
}

function completeOrder() {
  cartOpen.value = false
  notify('結帳成功！感謝您的購買。')
}
</script>

<template>
  <AppHeader :count="cart.totalQuantity" @open="openCart" />
  <main class="container">
    <ProductList @add="addProduct" />
  </main>
  <CartDrawer v-if="cartOpen" @close="cartOpen = false" @complete="completeOrder" />
  <ToastList :message="message" @dismiss="dismiss" />
</template>
