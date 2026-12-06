<template>
  <div class="orders-table">
    <div class="orders-table__scroll">
      <table
        class="orders-table__table"
        role="table"
        aria-label="قائمة الطلبات"
      >
        <caption class="visually-hidden">
          قائمة الطلبات
        </caption>
        <thead
          class="orders-table__head"
          role="rowgroup"
        >
          <tr
            class="orders-table__head-row"
            role="row"
          >
            <th
              v-for="title in COLUMNS"
              :key="title"
              scope="col"
              role="columnheader"
            >
              {{ title }}
            </th>
          </tr>
        </thead>
        <tbody
          class="orders-table__body"
          role="rowgroup"
        >
          <OrderRow
            v-for="row in rows"
            :key="row.id"
            :row="row"
            @edit="emit('edit', $event)"
            @delete="emit('delete', $event)"
          />
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import OrderRow from '../OrderRow/OrderRow.vue'

defineProps({
  rows: { type: Array, required: true },
})

const emit = defineEmits(['edit', 'delete'])

const COLUMNS = ['رقم الطلب', 'اسم الزبون', 'المبلغ', 'التاريخ', 'الحالة', 'إجراءات']
</script>

<style scoped src="./OrdersTable.css"></style>
