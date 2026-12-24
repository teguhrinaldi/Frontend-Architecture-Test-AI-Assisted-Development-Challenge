<script setup lang="ts">
import { priceLabel, type Product } from '../services/catalog'
import ProductImage from './ProductImage.vue'

defineProps<{ product: Product }>()
defineEmits<{ add: [] }>()
</script>

<template>
  <article class="product-card">
    <ProductImage :tile="product.tile" />
    <div class="card-body">
      <h3>{{ product.name }}</h3>
      <div class="card-actions">
        <span class="product-price">{{ priceLabel(product.price) }}</span>
        <button class="primary add-to-cart-btn" :aria-label="'加入購物車：' + product.name" @click="$emit('add')">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M12 4v16"/></svg>
          加入購物車
        </button>
      </div>
    </div>
  </article>
</template>
