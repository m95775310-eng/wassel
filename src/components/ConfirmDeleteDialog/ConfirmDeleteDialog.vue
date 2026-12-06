<template>
  <dialog
    ref="dialog"
    class="confirm-dialog"
    :aria-labelledby="titleId"
    @cancel.prevent="emit('cancel')"
  >
    <h2
      :id="titleId"
      class="confirm-dialog__title"
    >
      حذف الطلب {{ orderId }}؟
    </h2>
    <p class="confirm-dialog__text">
      سيُحذف طلب {{ customer }} من القائمة.
    </p>
    <div class="confirm-dialog__actions">
      <button
        class="button button--danger"
        type="button"
        @click="emit('confirm')"
      >
        حذف الطلب
      </button>
      <button
        class="button button--secondary"
        type="button"
        autofocus
        @click="emit('cancel')"
      >
        إلغاء
      </button>
    </div>
  </dialog>
</template>

<script setup>
import { onMounted, useId, useTemplateRef, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  orderId: { type: String, default: '' },
  customer: { type: String, default: '' },
})

const emit = defineEmits(['confirm', 'cancel'])

const titleId = useId()
const dialog = useTemplateRef('dialog')

// فتح <dialog> وإغلاقه أثر جانبي على DOM، فمكانه watch لا computed
function syncOpen(isOpen) {
  const element = dialog.value
  if (!element) return
  if (isOpen && !element.open) element.showModal()
  if (!isOpen && element.open) element.close()
}

watch(() => props.open, syncOpen)
onMounted(() => syncOpen(props.open))
</script>

<style scoped src="./ConfirmDeleteDialog.css"></style>
