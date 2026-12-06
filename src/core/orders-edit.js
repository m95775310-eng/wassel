import { STATUS_OPTIONS, getStatus } from './status.js'

export const CUSTOMER_MAX_LENGTH = 60

const MESSAGES = {
  customer: 'اكتب اسم الزبون',
  total: 'اكتب مبلغاً صحيحاً أكبر من صفر',
  status: 'اختر حالة الطلب',
}

/**
 * يحوّل المبلغ إلى عدد. النص يُقبل أرقاماً فقط، لأن Number('') = 0 وNumber('1e3') = 1000.
 * @param {number | string} total
 * @returns {number} NaN إن لم يكن رقماً
 */
function toAmount(total) {
  if (typeof total === 'number') return total
  if (typeof total === 'string' && /^\d+$/.test(total.trim())) return Number(total.trim())
  return NaN
}

/**
 * يحذف الطلب ويعيد مصفوفة جديدة.
 * @param {Order[]} orders
 * @param {string} id
 * @returns {Order[]}
 */
export function removeOrder(orders, id) {
  return orders.filter((order) => order.id !== id)
}

/**
 * يتحقق من مدخلات نافذة التعديل ويعيد القيم المنظّفة إن صحّت.
 * @param {OrderPatch} patch
 * @returns {Validation}
 */
export function validateOrderPatch({ customer, total, status } = {}) {
  const name = typeof customer === 'string' ? customer.trim() : ''
  const amount = toAmount(total)
  const errors = {}

  if (!name || name.length > CUSTOMER_MAX_LENGTH) errors.customer = MESSAGES.customer
  if (!Number.isInteger(amount) || amount < 1) errors.total = MESSAGES.total
  if (!STATUS_OPTIONS.some((option) => option.value === status)) errors.status = MESSAGES.status

  if (Object.keys(errors).length > 0) return { valid: false, errors }
  return { valid: true, errors, value: { customer: name, total: amount, status } }
}

/**
 * يطبّق قيماً تم التحقق منها على طلب واحد، ويبقي رقمه وتاريخه.
 * @param {Order[]} orders
 * @param {string} id
 * @param {{ customer: string, total: number, status: string }} value
 * @returns {Order[]}
 */
export function updateOrder(orders, id, { customer, total, status }) {
  return orders.map((order) =>
    order.id === id
      ? { ...order, customer, total, status, statusAr: getStatus(status).label }
      : order,
  )
}
