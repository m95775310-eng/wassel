import { describe, it, expect } from 'vitest'
import { sortOrders } from '../../src/core/sort.js'

const ids = (list) => list.map((o) => o.id)

const orders = [
  { id: 'W-1', total: 2900, createdAt: '2026-11-01T09:00:00+03:00' },
  { id: 'W-3', total: 12500, createdAt: '2026-11-03T10:00:00+03:00' },
  { id: 'W-2', total: 4800, createdAt: '2026-11-02T09:00:00+03:00' },
]

describe('sortOrders', () => {
  it('التاريخ تنازلياً يبدأ بالأحدث', () => {
    expect(ids(sortOrders(orders, { by: 'date', dir: 'desc' }))).toEqual(['W-3', 'W-2', 'W-1'])
  })

  it('التاريخ تصاعدياً يبدأ بالأقدم', () => {
    expect(ids(sortOrders(orders, { by: 'date', dir: 'asc' }))).toEqual(['W-1', 'W-2', 'W-3'])
  })

  it('المبلغ تصاعدياً', () => {
    expect(sortOrders(orders, { by: 'amount', dir: 'asc' }).map((o) => o.total)).toEqual([2900, 4800, 12500])
  })

  it('المبلغ تنازلياً', () => {
    expect(sortOrders(orders, { by: 'amount', dir: 'desc' }).map((o) => o.total)).toEqual([12500, 4800, 2900])
  })

  it('المبلغان المتساويان: الأحدث أولاً في الاتجاهين (F3)', () => {
    const ties = [
      { id: 'W-5', total: 5000, createdAt: '2026-11-05T09:00:00+03:00' },
      { id: 'W-4', total: 5000, createdAt: '2026-11-06T09:00:00+03:00' },
    ]
    expect(ids(sortOrders(ties, { by: 'amount', dir: 'asc' }))).toEqual(['W-4', 'W-5'])
    expect(ids(sortOrders(ties, { by: 'amount', dir: 'desc' }))).toEqual(['W-4', 'W-5'])
  })

  it('التاريخ والمبلغ متساويان: رقم الطلب تصاعدياً في الاتجاهين (F3)', () => {
    const ties = [
      { id: 'W-8', total: 5000, createdAt: '2026-11-05T09:00:00+03:00' },
      { id: 'W-7', total: 5000, createdAt: '2026-11-05T09:00:00+03:00' },
    ]
    expect(ids(sortOrders(ties, { by: 'date', dir: 'desc' }))).toEqual(['W-7', 'W-8'])
    expect(ids(sortOrders(ties, { by: 'date', dir: 'asc' }))).toEqual(['W-7', 'W-8'])
    expect(ids(sortOrders(ties, { by: 'amount', dir: 'desc' }))).toEqual(['W-7', 'W-8'])
  })

  it('الترتيب الافتراضي: التاريخ، الأحدث أولاً', () => {
    expect(ids(sortOrders(orders))).toEqual(['W-3', 'W-2', 'W-1'])
  })

  it('لا يغيّر المصفوفة الأصلية', () => {
    sortOrders(orders, { by: 'amount', dir: 'desc' })
    expect(ids(orders)).toEqual(['W-1', 'W-3', 'W-2'])
  })

  it('مصفوفة فارغة تعيد مصفوفة فارغة', () => {
    expect(sortOrders([], { by: 'date', dir: 'desc' })).toEqual([])
  })
})
