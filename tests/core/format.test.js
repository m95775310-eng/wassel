import { describe, it, expect } from 'vitest'
import { formatAmount, formatDateTime, formatToday } from '../../src/core/format.js'

describe('formatAmount', () => {
  it('يفصل الآلاف بفاصلة وأرقام غربية', () => {
    expect(formatAmount(36000)).toBe('36,000')
    expect(formatAmount(113300)).toBe('113,300')
  })

  it('الصفر والأعداد الصغيرة بلا فاصلة', () => {
    expect(formatAmount(0)).toBe('0')
    expect(formatAmount(950)).toBe('950')
  })
})

describe('formatDateTime', () => {
  it('صباحاً', () => {
    expect(formatDateTime('2026-11-01T08:00:00+03:00')).toBe('1 نوفمبر 2026، 8:00 ص')
  })

  it('مساءً', () => {
    expect(formatDateTime('2026-11-22T17:27:00+03:00')).toBe('22 نوفمبر 2026، 5:27 م')
    expect(formatDateTime('2026-11-30T23:59:00+03:00')).toBe('30 نوفمبر 2026، 11:59 م')
  })

  it('الظهر 12 مساءً ومنتصف الليل 12 صباحاً', () => {
    expect(formatDateTime('2026-11-05T12:28:00+03:00')).toBe('5 نوفمبر 2026، 12:28 م')
    expect(formatDateTime('2026-11-05T00:05:00+03:00')).toBe('5 نوفمبر 2026، 12:05 ص')
  })

  it('يقرأ من النص نفسه بلا تحويل للمنطقة الزمنية', () => {
    // 01:30 بتوقيت صنعاء يبقى 1 يناير مهما كانت منطقة الجهاز
    expect(formatDateTime('2026-01-01T01:30:00+03:00')).toBe('1 يناير 2026، 1:30 ص')
  })

  it('نص غير صالح يعيد نصاً فارغاً (F5)', () => {
    expect(formatDateTime('غير تاريخ')).toBe('')
    expect(formatDateTime(undefined)).toBe('')
  })
})

describe('formatToday', () => {
  it('اسم اليوم ثم التاريخ', () => {
    expect(formatToday(new Date(2026, 11, 6))).toBe('الأحد، 6 ديسمبر 2026')
    expect(formatToday(new Date(2026, 0, 1))).toBe('الخميس، 1 يناير 2026')
  })
})
