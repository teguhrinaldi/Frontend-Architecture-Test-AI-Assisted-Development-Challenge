<script setup lang="ts">
import { ref, watch } from 'vue'
import { MAX_QUANTITY, validQuantity } from '../stores/cart'

const props = defineProps<{ quantity: number; name: string }>()
const emit = defineEmits<{ change: [quantity: number]; remove: [] }>()
const invalid = ref(false)
const draft = ref(String(props.quantity))
watch(() => props.quantity, value => { draft.value = String(value) })

function commit() {
  const value = Number(draft.value)
  invalid.value = !/^\d+$/.test(draft.value) || !validQuantity(value)
  draft.value = String(invalid.value ? props.quantity : value)
  if (!invalid.value && value !== props.quantity) emit('change', value)
}

function step(delta: 1 | -1) {
  invalid.value = false
  const next = props.quantity + delta
  if (next === 0) emit('remove')
  else emit('change', next)
}
</script>

<template>
  <div class="quantity-controls">
    <button :aria-label="'減少' + name" @click="step(-1)">−</button>
    <input v-model="draft" type="text" inputmode="numeric" :aria-label="name + '數量'"
           @input="invalid = false" @blur="commit" @keydown.enter="($event.target as HTMLInputElement).blur()">
    <button :aria-label="'增加' + name" :disabled="quantity >= MAX_QUANTITY" @click="step(1)">+</button>
  </div>
  <small v-if="invalid" role="alert">請輸入 1 至 {{ MAX_QUANTITY }} 的整數</small>
</template>
