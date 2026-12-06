import { isIgnoredMark, normalizeArabic, normalizeWithMap } from './normalize.js'

/**
 * الطلبات التي يحتوي اسم زبونها على نص البحث بعد التوحيد.
 * بحث فارغ أو من مسافات فقط يعيد كل الطلبات.
 * @param {Order[]} orders
 * @param {string} query
 * @returns {Order[]}
 */
export function filterByCustomer(orders, query) {
  const needle = normalizeArabic(query)
  if (!needle) return orders.slice()
  return orders.filter((order) => normalizeArabic(order.customer).includes(needle))
}

/**
 * موضع أول تطابق في الاسم الأصلي (end غير شامل)، أو null.
 * @param {string} name
 * @param {string} query
 * @returns {Match | null}
 */
export function findMatch(name, query) {
  const needle = normalizeArabic(query)
  if (!needle) return null

  const { text, map } = normalizeWithMap(name)
  const index = text.indexOf(needle)
  if (index === -1) return null

  let end = map[index + needle.length - 1] + 1
  // التشكيل يتبع حرفه، فلو قُطع عنه لتشوّه رسم الحرف داخل <mark>
  while (end < name.length && isIgnoredMark(name[end])) end++

  return { start: map[index], end }
}
