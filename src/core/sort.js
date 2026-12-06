/** @param {Order} order */
const timeOf = (order) => Date.parse(order.createdAt)

/**
 * كسر التعادل ثابت في الاتجاهين (الأحدث ثم رقم الطلب)
 * حتى لا تتقلب الصفوف المتساوية عند عكس الاتجاه.
 * @param {Order} a
 * @param {Order} b
 */
function compareTies(a, b) {
  const byTime = timeOf(b) - timeOf(a)
  if (byTime !== 0) return byTime
  if (a.id === b.id) return 0
  return a.id < b.id ? -1 : 1
}

/**
 * يرتّب نسخة جديدة من الطلبات حسب التاريخ أو المبلغ.
 * @param {Order[]} orders
 * @param {{ by?: 'date' | 'amount', dir?: 'asc' | 'desc' }} [options]
 * @returns {Order[]}
 */
export function sortOrders(orders, { by = 'date', dir = 'desc' } = {}) {
  const sign = dir === 'asc' ? 1 : -1
  return [...orders].sort((a, b) => {
    const primary = by === 'amount' ? a.total - b.total : timeOf(a) - timeOf(b)
    return primary !== 0 ? primary * sign : compareTies(a, b)
  })
}
