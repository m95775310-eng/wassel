import { computed, ref } from 'vue'
import { loadOrders } from '../api/orders-api.js'
import { DATA_PATH, LOAD_DELAY_MS } from '../config.js'
import { buildView } from '../core/view-model.js'
import { removeOrder, updateOrder, validateOrderPatch } from '../core/orders-edit.js'

/**
 * الحالة الوحيدة للتطبيق. المكوّنات تقرأ منها وتستدعي دوالها فقط.
 * يبدأ التحميل فور الإنشاء؛ simulate يخص أول تحميل فقط.
 * @param {{
 *   fetchFn?: Function,
 *   delayMs?: number,
 *   simulate?: 'loading' | 'error' | null,
 *   url?: string
 * }} [options]
 */
export function useOrders({
  fetchFn,
  delayMs = LOAD_DELAY_MS,
  simulate = null,
  url = import.meta.env.BASE_URL + DATA_PATH,
} = {}) {
  /** @type {import('vue').Ref<'loading' | 'ready' | 'error'>} */
  const phase = ref('loading')
  /** @type {import('vue').Ref<Order[]>} */
  const orders = ref([])
  const query = ref('')
  /** @type {import('vue').Ref<'date' | 'amount'>} */
  const sortBy = ref('date')
  /** @type {import('vue').Ref<'asc' | 'desc'>} */
  const dir = ref('desc')
  // نص لقارئ الشاشة بعد الحذف أو الحفظ
  const announcement = ref('')

  const view = computed(() =>
    buildView({ orders: orders.value, query: query.value, sortBy: sortBy.value, dir: dir.value }),
  )

  /** @param {'loading' | 'error' | null} [mode] */
  async function load(mode = null) {
    phase.value = 'loading'
    try {
      orders.value = await loadOrders({ url, delayMs, simulate: mode, fetchFn })
      phase.value = 'ready'
    } catch {
      phase.value = 'error'
    }
  }

  /** إعادة المحاولة تجلب فعلاً حتى لو فُتحت الصفحة بـ ?state=error */
  const retry = () => load(null)

  /** @param {string} value */
  const setQuery = (value) => {
    query.value = value
  }

  const clearQuery = () => {
    query.value = ''
  }

  /** @param {'date' | 'amount'} by */
  const setSortBy = (by) => {
    sortBy.value = by
  }

  const toggleDir = () => {
    dir.value = dir.value === 'desc' ? 'asc' : 'desc'
  }

  /** @param {string} id */
  function deleteOrder(id) {
    orders.value = removeOrder(orders.value, id)
    announcement.value = `حُذف الطلب ${id}`
  }

  /**
   * @param {string} id
   * @param {OrderPatch} patch
   * @returns {Validation}
   */
  function saveOrder(id, patch) {
    const result = validateOrderPatch(patch)
    if (result.valid) {
      orders.value = updateOrder(orders.value, id, result.value)
      announcement.value = `حُفظ تعديل الطلب ${id}`
    }
    return result
  }

  load(simulate)

  return {
    phase,
    orders,
    query,
    sortBy,
    dir,
    view,
    announcement,
    load,
    retry,
    setQuery,
    clearQuery,
    setSortBy,
    toggleDir,
    deleteOrder,
    saveOrder,
  }
}
