const MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
]

const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

const amountFormatter = new Intl.NumberFormat('en-US')

// نقرأ أجزاء التاريخ من النص لأن الطلب سُجّل بتوقيت صنعاء،
// وتحويله إلى Date يغيّر اليوم والساعة على جهاز في منطقة زمنية أخرى
const ISO_PARTS = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/

/**
 * @param {number} amount
 * @returns {string} مثل '36,000'
 */
export function formatAmount(amount) {
  return amountFormatter.format(amount)
}

/**
 * @param {string} iso مثل '2026-11-01T08:00:00+03:00'
 * @returns {string} مثل '1 نوفمبر 2026، 8:00 ص'، أو '' لنص غير صالح
 */
export function formatDateTime(iso) {
  const parts = ISO_PARTS.exec(typeof iso === 'string' ? iso : '')
  if (!parts) return ''

  const [, year, month, day, hours, minutes] = parts
  const hour24 = Number(hours)
  const hour12 = hour24 % 12 || 12
  const period = hour24 < 12 ? 'ص' : 'م'

  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}، ${hour12}:${minutes} ${period}`
}

/**
 * تاريخ اليوم لرأس الصفحة بتوقيت جهاز المستخدم.
 * @param {Date} date
 * @returns {string} مثل 'الأحد، 6 ديسمبر 2026'
 */
export function formatToday(date) {
  return `${DAYS[date.getDay()]}، ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}
