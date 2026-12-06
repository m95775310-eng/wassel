<template>
  <tr
    class="order-row"
    role="row"
  >
    <td
      class="order-row__id"
      role="cell"
    >
      {{ row.id }}
    </td>
    <td
      class="order-row__name"
      role="cell"
    >
      <HighlightedName
        :name="row.customer"
        :match="row.match"
      />
    </td>
    <td
      class="order-row__amount"
      role="cell"
    >
      {{ row.amountText }} <span class="order-row__currency">ر.ي</span>
    </td>
    <td
      class="order-row__date"
      role="cell"
    >
      {{ row.dateText }}
    </td>
    <td
      class="order-row__status"
      role="cell"
    >
      <StatusBadge :status="row.status" />
    </td>
    <td
      class="order-row__actions"
      role="cell"
    >
      <button
        class="order-row__action"
        type="button"
        :aria-label="`تعديل الطلب ${row.id}`"
        :title="`تعديل الطلب ${row.id}`"
        @click="emit('edit', row.id)"
      >
        <IconEdit />
      </button>
      <button
        class="order-row__action order-row__action--delete"
        type="button"
        :aria-label="`حذف الطلب ${row.id}`"
        :title="`حذف الطلب ${row.id}`"
        @click="emit('delete', row.id)"
      >
        <IconTrash />
      </button>
    </td>
  </tr>
</template>

<script setup>
import HighlightedName from '../HighlightedName/HighlightedName.vue'
import StatusBadge from '../StatusBadge/StatusBadge.vue'
import IconEdit from '../icons/IconEdit.vue'
import IconTrash from '../icons/IconTrash.vue'

defineProps({
  row: { type: Object, required: true },
})

const emit = defineEmits(['edit', 'delete'])
</script>

<style scoped src="./OrderRow.css"></style>
