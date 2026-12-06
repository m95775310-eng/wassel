<template>
  <AppHeader :today="today" />

  <main class="container app">
    <div class="app__intro">
      <h1 class="app__title">
        الطلبات
      </h1>
      <p class="app__lead">
        ابحث باسم الزبون، ورتّب الطلبات حسب التاريخ أو المبلغ.
      </p>
    </div>

    <OrdersToolbar
      ref="toolbar"
      :query="query"
      :sort-by="sortBy"
      :dir="dir"
      :disabled="phase !== 'ready'"
      @update:query="setQuery"
      @clear="clearQuery"
      @sort="setSortBy"
      @toggle-dir="toggleDir"
    />

    <p
      class="app__count"
      role="status"
      aria-live="polite"
    >
      <template v-if="phase === 'ready'">
        عرض <strong class="app__count-number">{{ view.shown }}</strong> من {{ view.total }} طلب
      </template>
    </p>

    <LoadingState v-if="phase === 'loading'" />

    <StateMessage
      v-else-if="phase === 'error'"
      role="alert"
      variant="danger"
      title="ما قدرنا نجيب الطلبات"
      text="انقطع الاتصال قبل ما تكتمل القائمة. تأكد من الإنترنت وحاول مرة ثانية."
      action-label="إعادة المحاولة"
      @action="retry"
    >
      <template #icon>
        <IconOffline />
      </template>
    </StateMessage>

    <StateMessage
      v-else-if="!view.hasOrders"
      title="ما فيه طلبات حتى الآن"
    >
      <template #icon>
        <IconBox :size="28" />
      </template>
    </StateMessage>

    <StateMessage
      v-else-if="view.isEmpty"
      :title="`ما فيه طلب باسم «${query.trim()}»`"
      text="تأكد من كتابة الاسم، أو جرّب الاسم الأول فقط."
      action-label="مسح البحث"
      @action="clearAndFocusSearch"
    >
      <template #icon>
        <IconSearch :size="28" />
      </template>
    </StateMessage>

    <OrdersTable
      v-else
      :rows="view.rows"
      @edit="openEdit"
      @delete="openDelete"
    />

    <p
      class="visually-hidden"
      aria-live="polite"
    >
      {{ announcement }}
    </p>

    <ConfirmDeleteDialog
      :open="Boolean(deleting)"
      :order-id="deleting?.id"
      :customer="deleting?.customer"
      @confirm="confirmDelete"
      @cancel="deleting = null"
    />

    <EditOrderDialog
      :open="Boolean(editing)"
      :order="editing"
      @save="confirmEdit"
      @cancel="editing = null"
    />
  </main>
</template>

<script setup>
import { nextTick, ref, useTemplateRef } from 'vue'
import { useOrders } from './composables/useOrders.js'
import { readSimulatedState } from './config.js'
import { formatToday } from './core/format.js'
import AppHeader from './components/AppHeader/AppHeader.vue'
import OrdersToolbar from './components/OrdersToolbar/OrdersToolbar.vue'
import OrdersTable from './components/OrdersTable/OrdersTable.vue'
import LoadingState from './components/LoadingState/LoadingState.vue'
import StateMessage from './components/StateMessage/StateMessage.vue'
import ConfirmDeleteDialog from './components/ConfirmDeleteDialog/ConfirmDeleteDialog.vue'
import EditOrderDialog from './components/EditOrderDialog/EditOrderDialog.vue'
import IconOffline from './components/icons/IconOffline.vue'
import IconBox from './components/icons/IconBox.vue'
import IconSearch from './components/icons/IconSearch.vue'

const {
  phase,
  orders,
  query,
  sortBy,
  dir,
  view,
  announcement,
  retry,
  setQuery,
  clearQuery,
  setSortBy,
  toggleDir,
  deleteOrder,
  saveOrder,
} = useOrders({ simulate: readSimulatedState(window.location.search) })

const today = formatToday(new Date())
const toolbar = useTemplateRef('toolbar')

/** @type {import('vue').Ref<Order | null>} */
const deleting = ref(null)
/** @type {import('vue').Ref<Order | null>} */
const editing = ref(null)

const findOrder = (id) => orders.value.find((order) => order.id === id) ?? null

async function clearAndFocusSearch() {
  clearQuery()
  await nextTick()
  toolbar.value?.focusSearch()
}

function openDelete(id) {
  deleting.value = findOrder(id)
}

async function confirmDelete() {
  deleteOrder(deleting.value.id)
  deleting.value = null
  // زر الحذف اختفى مع صفه، فنعيد التركيز لمكان ثابت
  await nextTick()
  toolbar.value?.focusSearch()
}

function openEdit(id) {
  editing.value = findOrder(id)
}

// <dialog> يعيد التركيز تلقائياً لزر التعديل الذي فتحه عند الإغلاق
function confirmEdit(value) {
  const result = saveOrder(editing.value.id, value)
  if (result.valid) editing.value = null
}
</script>

<style scoped src="./App.css"></style>
