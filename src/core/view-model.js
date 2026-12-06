import { filterByCustomer, findMatch } from './search.js'
import { sortOrders } from './sort.js'
import { formatAmount, formatDateTime } from './format.js'
import { getStatus } from './status.js'

/**
 * @param {Order} order
 * @param {string} query
 * @returns {Row}
 */
function toRow(order, query) {
  return {
    id: order.id,
    customer: order.customer,
    match: findMatch(order.customer, query),
    amountText: formatAmount(order.total),
    dateText: formatDateTime(order.createdAt),
    status: getStatus(order.status, order.statusAr),
  }
}

/**
 * يصفّي ثم يرتّب ثم يحوّل الطلبات إلى صفوف جاهزة للعرض.
 * isEmpty تعني «البحث لم يجد شيئاً»، وتختلف عن «لا طلبات أصلاً» (hasOrders = false).
 * @param {{ orders: Order[], query: string, sortBy: 'date' | 'amount', dir: 'asc' | 'desc' }} state
 * @returns {View}
 */
export function buildView({ orders, query, sortBy, dir }) {
  const visible = sortOrders(filterByCustomer(orders, query), { by: sortBy, dir })
  const rows = visible.map((order) => toRow(order, query))
  const hasOrders = orders.length > 0

  return {
    rows,
    shown: rows.length,
    total: orders.length,
    isEmpty: hasOrders && rows.length === 0,
    hasOrders,
  }
}
