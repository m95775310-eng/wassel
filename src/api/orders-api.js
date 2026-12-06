const isFilledText = (value) => typeof value === 'string' && value.trim() !== ''

/**
 * هل الطلب الخام يحوي الحقول التي لا يُعرض بدونها؟
 * الحالة ليست منها: getStatus يعرض «غير معروف» بدل أن يُسقط الطلب.
 * @param {unknown} raw
 */
function isUsable(raw) {
  return (
    raw !== null &&
    typeof raw === 'object' &&
    isFilledText(raw.id) &&
    isFilledText(raw.customer) &&
    isFilledText(raw.created_at) &&
    Number.isFinite(raw.total)
  )
}

/**
 * يحوّل محتوى الملف إلى طلبات بالحقول المستخدمة فقط، ويتخطى الطلب الناقص.
 * @param {unknown} json
 * @returns {Order[]}
 * @throws {Error} INVALID_DATA إن لم تكن orders مصفوفة
 */
export function parseOrders(json) {
  if (!json || !Array.isArray(json.orders)) throw new Error('INVALID_DATA')

  return json.orders.filter(isUsable).map((raw) => ({
    id: raw.id,
    customer: raw.customer,
    total: raw.total,
    createdAt: raw.created_at,
    status: raw.status,
    statusAr: raw.status_ar,
  }))
}

/** @param {number} ms */
const wait = (ms) => new Promise((done) => setTimeout(done, ms))

/**
 * يجلب الطلبات بعد تأخير محاكٍ. simulate يفرض حالة للعرض دون شبكة.
 * @param {{
 *   url: string,
 *   delayMs?: number,
 *   simulate?: 'loading' | 'error' | null,
 *   fetchFn?: (url: string) => Promise<{ ok: boolean, status: number, json: () => Promise<unknown> }>
 * }} options
 * @returns {Promise<Order[]>}
 */
export async function loadOrders({ url, delayMs = 0, simulate = null, fetchFn = (input) => fetch(input) }) {
  // بلا تأخير لا نجدول مؤقتاً، فلا يتأخر الجلب دورة كاملة من حلقة الأحداث
  if (delayMs > 0) await wait(delayMs)

  if (simulate === 'loading') return new Promise(() => {})
  if (simulate === 'error') throw new Error('SIMULATED')

  const response = await fetchFn(url)
  if (!response.ok) throw new Error(`HTTP_${response.status}`)
  return parseOrders(await response.json())
}
