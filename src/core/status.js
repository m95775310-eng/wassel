/** خيارات الحالة بالترتيب، تُستخدم في نافذة التعديل وفي التحقق */
export const STATUS_OPTIONS = [
  { value: 'new', label: 'جديد' },
  { value: 'on_the_way', label: 'في الطريق' },
  { value: 'delivered', label: 'تم التوصيل' },
]

// tone يربط الحالة بلون الشارة في CSS عبر data-tone
const TONES = { new: 'new', on_the_way: 'way', delivered: 'done' }

/**
 * نص الحالة ودرجة لونها. الحالة غير المعروفة لا تكسر العرض.
 * @param {string} [status]
 * @param {string} [statusAr]
 * @returns {Status}
 */
export function getStatus(status, statusAr) {
  const option = STATUS_OPTIONS.find((item) => item.value === status)
  if (option) return { label: option.label, tone: TONES[option.value] }
  return { label: statusAr || 'غير معروف', tone: 'unknown' }
}
