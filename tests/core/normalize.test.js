import { describe, it, expect } from 'vitest'
import { normalizeArabic, normalizeWithMap } from '../../src/core/normalize.js'

describe('normalizeArabic', () => {
  it('يوحّد الهمزات إلى ألف (F1)', () => {
    expect(normalizeArabic('إبراهيم')).toBe('ابراهيم')
    expect(normalizeArabic('أحمد')).toBe('احمد')
    expect(normalizeArabic('آمنة')).toBe('امنه')
  })

  it('يحذف التشكيل (F1)', () => {
    expect(normalizeArabic('مُحَمَّد')).toBe('محمد')
  })

  it('يحذف التطويل', () => {
    expect(normalizeArabic('محـــمد')).toBe('محمد')
  })

  it('يحوّل التاء المربوطة هاءً والألف المقصورة ياءً', () => {
    expect(normalizeArabic('فاطمة')).toBe('فاطمه')
    expect(normalizeArabic('ليلى')).toBe('ليلي')
  })

  it('يحوّل ؤ إلى و و ئ إلى ي', () => {
    expect(normalizeArabic('مؤمن')).toBe('مومن')
    expect(normalizeArabic('هانئ')).toBe('هاني')
  })

  it('يدمج المسافات المتتالية ويقص الأطراف (F1)', () => {
    expect(normalizeArabic('  محمد   الحميري ')).toBe('محمد الحميري')
  })

  it('يحوّل الحروف اللاتينية إلى صغيرة', () => {
    expect(normalizeArabic('Ali')).toBe('ali')
  })

  it('يعيد نصاً فارغاً لغير النصوص', () => {
    expect(normalizeArabic('')).toBe('')
    expect(normalizeArabic(undefined)).toBe('')
    expect(normalizeArabic(null)).toBe('')
  })
})

describe('normalizeWithMap', () => {
  it('يعيد موضع كل حرف موحَّد في النص الأصلي', () => {
    // م0 ُ1 ح2 َ3 م4 ّ5 َ6 د7
    expect(normalizeWithMap('مُحَمَّد')).toEqual({ text: 'محمد', map: [0, 2, 4, 7] })
  })

  it('يتخطى المسافات الزائدة في الخريطة', () => {
    // ' '0 ع1 ل2 ي3 ' '4 ' '5 ح6 ' '7
    expect(normalizeWithMap(' علي  ح ')).toEqual({ text: 'علي ح', map: [1, 2, 3, 4, 6] })
  })
})
