<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from 'vue'
import { useCart, type CartLine } from '../stores/cart'
import { priceLabel } from '../services/catalog'
import BaseDialog from './BaseDialog.vue'
import CartItem from './CartItem.vue'

const emit = defineEmits<{ close: []; complete: [] }>()
const cart = useCart()
const closeButton = useTemplateRef('closeButton')
const confirmation = ref<'checkout' | CartLine | null>(null)
const failed = ref(false)

function resetConfirmation() {
  confirmation.value = null
  failed.value = false
}

async function finishConfirmation() {
  resetConfirmation()
  await nextTick()
  // The action that opened this confirmation may now be gone or disabled.
  closeButton.value?.focus()
}

async function confirm() {
  const action = confirmation.value
  if (!action || cart.pending) return
  if (action !== 'checkout') {
    cart.remove(action.product.id)
    await finishConfirmation()
    return
  }
  failed.value = false
  try {
    if (await cart.checkout()) {
      await finishConfirmation()
      emit('complete')
    }
  } catch {
    failed.value = true
  }
}
</script>

<template>
  <BaseDialog class="cart-sidebar" title-id="cart-title" :busy="cart.pending" @cancel="emit('close')">
    <div class="cart-header">
      <h2 id="cart-title">購物車</h2>
      <button ref="closeButton" class="icon-button" aria-label="關閉購物車" @click="emit('close')">×</button>
    </div>
    <ul v-if="cart.lines.length" id="cartItems">
      <CartItem v-for="line in cart.lines" :key="line.product.id" :line="line"
                @change="cart.setQuantity(line.product.id, $event)" @remove="confirmation = line" />
    </ul>
    <p v-else class="empty">購物車是空的</p>
    <div class="cart-total">
      <div class="summary" aria-live="polite">
        <span>總計（{{ cart.totalQuantity }} 件）</span>
        <strong id="totalPrice">{{ priceLabel(cart.totalPrice) }}</strong>
      </div>
      <button class="primary checkout-btn" :disabled="!cart.lines.length || cart.pending"
              @click="confirmation = 'checkout'">結帳</button>
    </div>
  </BaseDialog>

  <BaseDialog v-if="confirmation" class="confirmation" title-id="confirm-title" :busy="cart.pending"
              @cancel="resetConfirmation">
    <template v-if="confirmation === 'checkout'">
      <h2 id="confirm-title">確認結帳</h2>
      <p>共 {{ cart.totalQuantity }} 件商品，總計 {{ priceLabel(cart.totalPrice) }}。</p>
      <p>此為模擬結帳，不會實際扣款。</p>
      <p v-if="failed" role="alert">結帳失敗，請再試一次。</p>
    </template>
    <template v-else>
      <h2 id="confirm-title">移除商品？</h2>
      <p>確定要移除購物車中的「{{ confirmation.product.name }}」共 {{ confirmation.quantity }} 件嗎？</p>
    </template>
    <div class="dialog-actions">
      <button class="secondary" autofocus :disabled="cart.pending" @click="resetConfirmation">取消</button>
      <button class="primary" :class="{ danger: confirmation !== 'checkout' }"
              :disabled="cart.pending" @click="confirm">
        {{ cart.pending ? '結帳中…' : confirmation === 'checkout' ? '確認結帳' : '確認移除' }}
      </button>
    </div>
  </BaseDialog>
</template>
