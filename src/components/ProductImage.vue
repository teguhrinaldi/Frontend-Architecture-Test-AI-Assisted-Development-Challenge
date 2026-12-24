<script setup lang="ts">
defineProps<{ tile: number }>()
</script>

<template>
  <!-- The catalog image contains two rows of four tiles. The adjacent title names each product. -->
  <div class="product-image" aria-hidden="true"
       :style="{ backgroundPosition: (tile % 4) * 100 / 3 + '% ' + Math.floor(tile / 4) * 100 + '%' }"></div>
</template>
