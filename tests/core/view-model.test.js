import { describe, it, expect } from 'vitest'
import { buildView } from '../../src/core/view-model.js'

const orders = [
  { id: 'W-1040', customer: 'محمد الحميري', total: 36000, createdAt: '2026-11-01T08:00:00+03:00', status: 'new', statusAr: 'جديد' },
  { id: 'W-1041', customer: 'إبراهيم الضالعي', total: 4800, createdAt: '2026-11-02T17:27:00+03:00', status: 'on_the_way', statusAr: 'في الطريق' },
  { id: 'W-1042', customer: 'سارة المقطري', total: 113300, createdAt: '2026-11-03T10:00:00+03:00', status: 'delivered', statusAr: 'تم التوصيل' },
]

const base = { orders, query: '', sortBy: 'date', dir: 'desc' }

describe('buildView', () => {
  it('بلا بحث: كل الطلبات مرتبة بالأحدث', () => {
    const view = buildView(base)
    expect(view.shown).toBe(3)
    expect(view.total).toBe(3)
    expect(view.hasOrders).toBe(true)
    expect(view.isEmpty).toBe(false)
    expect(view.rows.map((r) => r.id)).toEqual(['W-1042', 'W-1041', 'W-1040'])
  })

  it('الصف جاهز للعرض', () => {
    const row = buildView({ ...base, sortBy: 'amount', dir: 'asc' }).rows[1]
    expect(row).toEqual({
      id: 'W-1040',
      customer: 'محمد الحميري',
      match: null,
      amountText: '36,000',
      dateText: '1 نوفمبر 2026، 8:00 ص',
      status: { label: 'جديد', tone: 'new' },
    })
  })

  it('المبلغ تنازلياً يبدأ بالأكبر', () => {
    expect(buildView({ ...base, sortBy: 'amount', dir: 'desc' }).rows[0].amountText).toBe('113,300')
  })

  it('«ابراهيم» تصفّي وتحدد موضع التلوين', () => {
    const view = buildView({ ...base, query: 'ابراهيم' })
    expect(view.shown).toBe(1)
    expect(view.total).toBe(3)
    expect(view.rows[0].match).toEqual({ start: 0, end: 7 })
    expect(view.rows[0].status.tone).toBe('way')
    expect(view.rows[0].dateText).toBe('2 نوفمبر 2026، 5:27 م')
  })

  it('«منصور» لا يجد شيئاً: بحث فارغ', () => {
    const view = buildView({ ...base, query: 'منصور' })
    expect(view.rows).toEqual([])
    expect(view.shown).toBe(0)
    expect(view.isEmpty).toBe(true)
    expect(view.hasOrders).toBe(true)
  })

  it('لا طلبات أصلاً: ليست حالة بحث فارغ (F6)', () => {
    const view = buildView({ ...base, orders: [] })
    expect(view.hasOrders).toBe(false)
    expect(view.isEmpty).toBe(false)
    expect(view.rows).toEqual([])
  })
})
