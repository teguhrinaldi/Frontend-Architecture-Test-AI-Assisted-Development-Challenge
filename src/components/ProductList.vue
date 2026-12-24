<script setup lang="ts">
import { useProducts } from '../composables/useProducts'
import type { Product } from '../services/catalog'
import ProductCard from './ProductCard.vue'

defineEmits<{ add: [product: Product] }>()
const { results, query, keyword, loading, error, load } = useProducts()
load()
</script>

<template>
  <div class="toolbar">
    <div class="heading">
      <h2>{{ keyword ? '搜尋結果' : '全部商品' }}</h2>
      <span v-if="!loading && !error" role="status">{{ results.length }} 項商品</span>
    </div>
    <label class="search">
      <svg aria-hidden="true" class="icon" viewBox="0 0 24 24">
        <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
      </svg>
      <input v-model="query" type="search" placeholder="搜尋商品名稱…" aria-label="搜尋商品名稱">
    </label>
  </div>
  <p v-if="loading" class="empty" role="status">商品載入中…</p>
  <div v-else-if="error" class="empty" role="alert">
    商品載入失敗。<button class="link" @click="load">重新載入</button>
  </div>
  <div v-else-if="!results.length" class="empty">
    找不到符合的商品。<button class="link" @click="query = ''">顯示全部商品</button>
  </div>
  <div v-else id="productsGrid" class="products-grid">
    <ProductCard v-for="product in results" :key="product.id" :product="product" @add="$emit('add', product)" />
  </div>
</template>
