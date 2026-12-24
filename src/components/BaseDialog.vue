<script setup lang="ts">
import { onMounted, onBeforeUnmount, useTemplateRef } from 'vue'

defineProps<{ titleId: string; busy?: boolean }>()
const emit = defineEmits<{ cancel: [] }>()
const dialog = useTemplateRef('dialog')
onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <dialog ref="dialog" :aria-labelledby="titleId" :aria-busy="busy"
          @cancel.prevent="!busy && emit('cancel')" @click.self="!busy && emit('cancel')">
    <div class="panel"><slot /></div>
  </dialog>
</template>
