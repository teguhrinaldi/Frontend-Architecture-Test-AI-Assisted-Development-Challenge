import { onUnmounted, ref } from 'vue'

export function useToast() {
  const message = ref('')
  let timer: number | undefined

  function dismiss() {
    window.clearTimeout(timer)
    message.value = ''
  }

  function notify(text: string) {
    dismiss()
    message.value = text
    timer = window.setTimeout(dismiss, 3000)
  }

  onUnmounted(dismiss)
  return { message, notify, dismiss }
}
