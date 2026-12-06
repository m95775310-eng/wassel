<template>
  <dialog
    ref="dialog"
    class="edit-dialog"
    :aria-labelledby="ids.title"
    @cancel.prevent="emit('cancel')"
  >
    <form
      class="edit-dialog__form"
      novalidate
      @submit.prevent="submit"
    >
      <h2
        :id="ids.title"
        class="edit-dialog__title"
      >
        تعديل الطلب {{ order?.id }}
      </h2>
      <p class="edit-dialog__date">
        {{ dateText }}
      </p>

      <div class="edit-dialog__field">
        <label
          class="edit-dialog__label"
          :for="ids.customer"
        >اسم الزبون</label>
        <input
          :id="ids.customer"
          ref="customerInput"
          v-model="form.customer"
          class="edit-dialog__input"
          type="text"
          :maxlength="CUSTOMER_MAX_LENGTH"
          autocomplete="off"
          :aria-invalid="Boolean(errors.customer)"
          :aria-describedby="errors.customer ? ids.customerError : undefined"
        >
        <p
          v-if="errors.customer"
          :id="ids.customerError"
          class="edit-dialog__error"
        >
          {{ errors.customer }}
        </p>
      </div>

      <div class="edit-dialog__field">
        <label
          class="edit-dialog__label"
          :for="ids.total"
        >المبلغ (ر.ي)</label>
        <input
          :id="ids.total"
          ref="totalInput"
          v-model="form.total"
          class="edit-dialog__input"
          type="text"
          inputmode="numeric"
          autocomplete="off"
          :aria-invalid="Boolean(errors.total)"
          :aria-describedby="errors.total ? ids.totalError : undefined"
        >
        <p
          v-if="errors.total"
          :id="ids.totalError"
          class="edit-dialog__error"
        >
          {{ errors.total }}
        </p>
      </div>

      <div class="edit-dialog__field">
        <label
          class="edit-dialog__label"
          :for="ids.status"
        >الحالة</label>
        <select
          :id="ids.status"
          ref="statusInput"
          v-model="form.status"
          class="edit-dialog__input"
          :aria-invalid="Boolean(errors.status)"
          :aria-describedby="errors.status ? ids.statusError : undefined"
        >
          <option
            v-for="option in STATUS_OPTIONS"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
        <p
          v-if="errors.status"
          :id="ids.statusError"
          class="edit-dialog__error"
        >
          {{ errors.status }}
        </p>
      </div>

      <div class="edit-dialog__actions">
        <button
          class="button button--primary"
          type="submit"
        >
          حفظ التعديل
        </button>
        <button
          class="button button--secondary"
          type="button"
          @click="emit('cancel')"
        >
          إلغاء
        </button>
      </div>
    </form>
  </dialog>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref, useId, useTemplateRef, watch } from 'vue'
import { STATUS_OPTIONS } from '../../core/status.js'
import { CUSTOMER_MAX_LENGTH, validateOrderPatch } from '../../core/orders-edit.js'
import { formatDateTime } from '../../core/format.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  order: { type: Object, default: null },
})

const emit = defineEmits(['save', 'cancel'])

const ids = {
  title: useId(),
  customer: useId(),
  customerError: useId(),
  total: useId(),
  totalError: useId(),
  status: useId(),
  statusError: useId(),
}

const dialog = useTemplateRef('dialog')
const fieldRefs = {
  customer: useTemplateRef('customerInput'),
  total: useTemplateRef('totalInput'),
  status: useTemplateRef('statusInput'),
}

const form = reactive({ customer: '', total: '', status: '' })
const errors = ref({})

const dateText = computed(() => (props.order ? formatDateTime(props.order.createdAt) : ''))

function resetForm() {
  form.customer = props.order?.customer ?? ''
  form.total = props.order ? String(props.order.total) : ''
  form.status = props.order?.status ?? ''
  errors.value = {}
}

// فتح النافذة يعيد الحقول لقيم الطلب، فلا تبقى مسودة من فتح سابق
function syncOpen(isOpen) {
  const element = dialog.value
  if (!element) return
  if (isOpen) resetForm()
  if (isOpen && !element.open) element.showModal()
  if (!isOpen && element.open) element.close()
}

resetForm()
watch(() => props.open, syncOpen)
onMounted(() => syncOpen(props.open))

async function submit() {
  const result = validateOrderPatch({ ...form })
  errors.value = result.errors
  if (result.valid) {
    emit('save', result.value)
    return
  }
  await nextTick()
  const firstInvalid = ['customer', 'total', 'status'].find((name) => result.errors[name])
  fieldRefs[firstInvalid].value?.focus()
}
</script>

<style scoped src="./EditOrderDialog.css"></style>
