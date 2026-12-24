<script setup lang="ts">
import type { CartLine } from '../stores/cart'
import { priceLabel } from '../services/catalog'
import ProductImage from './ProductImage.vue'
import QuantityControl from './QuantityControl.vue'

defineProps<{ line: CartLine }>()
defineEmits<{ change: [quantity: number]; remove: [] }>()
</script>

<template>
  <li class="cart-item">
    <ProductImage :tile="line.product.tile" />
    <div>
      <h3>{{ line.product.name }}</h3>
      <p>{{ priceLabel(line.product.price) }}</p>
      <QuantityControl :name="line.product.name" :quantity="line.quantity"
                       @change="$emit('change', $event)" @remove="$emit('remove')" />
    </div>
    <button class="link remove" :aria-label="'移除' + line.product.name" @click="$emit('remove')">移除</button>
  </li>
</template>
