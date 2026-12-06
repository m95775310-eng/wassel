// التشكيل (U+064B–U+0652) والتطويل لا يغيّران الاسم، فيُتجاهلان في البحث
const IGNORED = /[ً-ْـ]/

const LETTER_MAP = {
  'أ': 'ا',
  'إ': 'ا',
  'آ': 'ا',
  'ٱ': 'ا',
  'ة': 'ه',
  'ى': 'ي',
  'ؤ': 'و',
  'ئ': 'ي',
}

/**
 * هل الحرف تشكيل أو تطويل يُتجاهل عند المقارنة؟
 * @param {string} char
 * @returns {boolean}
 */
export function isIgnoredMark(char) {
  return IGNORED.test(char)
}

/**
 * يوحّد النص ويحفظ لكل حرف ناتج موضعه في النص الأصلي،
 * حتى نلوّن الجزء الصحيح من الاسم الأصلي بعد البحث في النص الموحَّد.
 * @param {unknown} text
 * @returns {{ text: string, map: number[] }}
 */
export function normalizeWithMap(text) {
  const source = typeof text === 'string' ? text : ''
  let result = ''
  const map = []

  for (let i = 0; i < source.length; i++) {
    const char = source[i]
    if (isIgnoredMark(char)) continue

    if (/\s/.test(char)) {
      if (result === '' || result.endsWith(' ')) continue
      result += ' '
      map.push(i)
      continue
    }

    for (const piece of (LETTER_MAP[char] ?? char).toLowerCase()) {
      result += piece
      map.push(i)
    }
  }

  if (result.endsWith(' ')) {
    result = result.slice(0, -1)
    map.pop()
  }

  return { text: result, map }
}

/**
 * يوحّد الحروف العربية للمقارنة: همزات، تاء مربوطة، ألف مقصورة، تشكيل، مسافات.
 * @param {unknown} text
 * @returns {string}
 */
export function normalizeArabic(text) {
  return normalizeWithMap(text).text
}
