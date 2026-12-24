<script setup lang="ts">
defineProps<{ count: number }>()
defineEmits<{ open: [] }>()
</script>

<template>
  <header class="header">
    <div class="container header-content">
      <h1>
        <svg aria-hidden="true" viewBox="0 0 40 40" width="39" height="39">
          <path d="M13 16V11a7 7 0 0 1 14 0v5" fill="none" stroke="currentColor" stroke-width="3.4"/>
          <path d="M5 13a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3l2 19q.3 5-5 5H8q-5.3 0-5-5Z" fill="currentColor"/>
          <path d="M13 20a7 7 0 0 0 14 0" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/>
        </svg>
        精品商店
      </h1>
      <button class="cart-icon" aria-haspopup="dialog" @click="$emit('open')">
        <svg aria-hidden="true" class="icon" viewBox="0 0 24 24">
          <path d="M2 3h2.5L8 17h11M6 7h15.5l-2 7H7.3"/>
          <circle cx="9" cy="20.5" r="1"/><circle cx="18" cy="20.5" r="1"/>
        </svg>
        購物車 <span id="cartCount">{{ count }}</span>
      </button>
    </div>
  </header>
</template>
