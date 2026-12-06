import { describe, it, expect } from 'vitest'
import { filterByCustomer, findMatch } from '../../src/core/search.js'

const orders = [
  { id: 'W-1', customer: 'محمد الحميري' },
  { id: 'W-2', customer: 'إبراهيم الضالعي' },
  { id: 'W-3', customer: 'سارة المقطري' },
]

describe('filterByCustomer', () => {
  it('«ابراهيم» تجد «إبراهيم الضالعي» (F1)', () => {
    expect(filterByCustomer(orders, 'ابراهيم').map((o) => o.id)).toEqual(['W-2'])
  })

  it('بحث من مسافات فقط يعيد الكل بنفس الترتيب (F2)', () => {
    expect(filterByCustomer(orders, '   ').map((o) => o.id)).toEqual(['W-1', 'W-2', 'W-3'])
  })

  it('«الحميري» تجد طلباً واحداً', () => {
    expect(filterByCustomer(orders, 'الحميري')).toHaveLength(1)
  })

  it('«منصور» لا تجد شيئاً', () => {
    expect(filterByCustomer(orders, 'منصور')).toEqual([])
  })

  it('«ساره» بالهاء تجد «سارة» بالتاء المربوطة (F1)', () => {
    expect(filterByCustomer(orders, 'ساره').map((o) => o.id)).toEqual(['W-3'])
  })

  it('لا يغيّر المصفوفة الأصلية', () => {
    const result = filterByCustomer(orders, '')
    expect(result).not.toBe(orders)
    expect(orders).toHaveLength(3)
  })
})

describe('findMatch', () => {
  it('يجد الموضع رغم الهمزة', () => {
    expect(findMatch('إبراهيم الضالعي', 'ابراهيم')).toEqual({ start: 0, end: 7 })
  })

  it('يمتد على التشكيل داخل الكلمة', () => {
    // م0 ُ1 ح2 َ3 م4 ّ5 َ6 د7 ' '8
    expect(findMatch('مُحَمَّد علي', 'محمد')).toEqual({ start: 0, end: 8 })
  })

  it('يشمل التشكيل بعد آخر حرف مطابق كي لا ينفصل عن حرفه', () => {
    // م0 ح1 م2 د3 ٌ4
    expect(findMatch('محمدٌ', 'محمد')).toEqual({ start: 0, end: 5 })
  })

  it('يجد الجزء في وسط الاسم', () => {
    // س0 ا1 ر2 ة3 ' '4 ا5 ل6 م7 ق8 ط9 ر10 ي11
    expect(findMatch('سارة المقطري', 'مقطري')).toEqual({ start: 7, end: 12 })
  })

  it('استعلام فارغ يعيد null', () => {
    expect(findMatch('علي', '')).toBeNull()
    expect(findMatch('علي', '   ')).toBeNull()
  })

  it('لا تطابق يعيد null', () => {
    expect(findMatch('علي', 'منصور')).toBeNull()
  })
})
