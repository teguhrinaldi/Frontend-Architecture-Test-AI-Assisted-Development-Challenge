<script setup lang="ts">
defineProps<{ message: string }>()
defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div role="status" aria-atomic="true">
    <div v-if="message" class="toast">
      {{ message }}
      <button class="icon-button" aria-label="關閉通知" @click="$emit('dismiss')">×</button>
    </div>
  </div>
</template>
