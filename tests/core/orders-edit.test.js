import { describe, it, expect } from 'vitest'
import { removeOrder, updateOrder, validateOrderPatch } from '../../src/core/orders-edit.js'

const makeOrders = () => [
  { id: 'W-1040', customer: 'محمد الحميري', total: 36000, createdAt: '2026-11-01T08:00:00+03:00', status: 'new', statusAr: 'جديد' },
  { id: 'W-1041', customer: 'سارة المقطري', total: 4800, createdAt: '2026-11-02T09:00:00+03:00', status: 'on_the_way', statusAr: 'في الطريق' },
  { id: 'W-1042', customer: 'علي صالح', total: 2900, createdAt: '2026-11-03T10:00:00+03:00', status: 'delivered', statusAr: 'تم التوصيل' },
]

const NAME_ERROR = 'اكتب اسم الزبون'
const TOTAL_ERROR = 'اكتب مبلغاً صحيحاً أكبر من صفر'
const STATUS_ERROR = 'اختر حالة الطلب'

describe('removeOrder', () => {
  it('يحذف الطلب ويترك الأصل كما هو', () => {
    const orders = makeOrders()
    const result = removeOrder(orders, 'W-1041')
    expect(result.map((o) => o.id)).toEqual(['W-1040', 'W-1042'])
    expect(orders).toHaveLength(3)
  })

  it('رقم غير موجود يعيد نسخة بنفس الطول', () => {
    const orders = makeOrders()
    const result = removeOrder(orders, 'W-9999')
    expect(result).toHaveLength(3)
    expect(result).not.toBe(orders)
  })

  it('حذف الطلب الوحيد يعيد مصفوفة فارغة (F6)', () => {
    expect(removeOrder([makeOrders()[0]], 'W-1040')).toEqual([])
  })
})

describe('validateOrderPatch', () => {
  it('اسم من مسافات فقط مرفوض (F7)', () => {
    const result = validateOrderPatch({ customer: '  ', total: 100, status: 'new' })
    expect(result.valid).toBe(false)
    expect(result.errors).toEqual({ customer: NAME_ERROR })
  })

  it('اسم أطول من 60 حرفاً مرفوض', () => {
    const result = validateOrderPatch({ customer: 'ا'.repeat(61), total: 100, status: 'new' })
    expect(result.errors.customer).toBe(NAME_ERROR)
  })

  it('اسم من 60 حرفاً مقبول', () => {
    expect(validateOrderPatch({ customer: 'ا'.repeat(60), total: 100, status: 'new' }).valid).toBe(true)
  })

  it('مبلغ سالب مرفوض (F7)', () => {
    expect(validateOrderPatch({ customer: 'علي', total: -5, status: 'new' }).errors.total).toBe(TOTAL_ERROR)
  })

  it('مبلغ نصي غير رقمي مرفوض (F7)', () => {
    expect(validateOrderPatch({ customer: 'علي', total: 'abc', status: 'new' }).errors.total).toBe(TOTAL_ERROR)
  })

  it('مبلغ كسري أو صفر أو فارغ مرفوض', () => {
    expect(validateOrderPatch({ customer: 'علي', total: 12.5, status: 'new' }).errors.total).toBe(TOTAL_ERROR)
    expect(validateOrderPatch({ customer: 'علي', total: 0, status: 'new' }).errors.total).toBe(TOTAL_ERROR)
    expect(validateOrderPatch({ customer: 'علي', total: '', status: 'new' }).errors.total).toBe(TOTAL_ERROR)
    expect(validateOrderPatch({ customer: 'علي', total: '12.5', status: 'new' }).errors.total).toBe(TOTAL_ERROR)
  })

  it('حالة غير معروفة مرفوضة', () => {
    expect(validateOrderPatch({ customer: 'علي', total: 100, status: 'x' }).errors.status).toBe(STATUS_ERROR)
  })

  it('يجمع كل الأخطاء معاً', () => {
    const result = validateOrderPatch({ customer: '', total: 'abc', status: '' })
    expect(result).toEqual({
      valid: false,
      errors: { customer: NAME_ERROR, total: TOTAL_ERROR, status: STATUS_ERROR },
    })
  })

  it('مدخلات صحيحة: يقص الاسم ويحوّل المبلغ النصي إلى عدد', () => {
    expect(validateOrderPatch({ customer: ' علي ', total: '36000', status: 'delivered' })).toEqual({
      valid: true,
      errors: {},
      value: { customer: 'علي', total: 36000, status: 'delivered' },
    })
  })
})

describe('updateOrder', () => {
  it('يغيّر الحقول الثلاثة ونص الحالة للطلب المطابق فقط', () => {
    const orders = makeOrders()
    const result = updateOrder(orders, 'W-1040', { customer: 'محمد علي', total: 40000, status: 'delivered' })

    expect(result[0]).toEqual({
      id: 'W-1040',
      customer: 'محمد علي',
      total: 40000,
      createdAt: '2026-11-01T08:00:00+03:00',
      status: 'delivered',
      statusAr: 'تم التوصيل',
    })
    expect(result[1]).toBe(orders[1])
    expect(result[2]).toBe(orders[2])
  })

  it('لا يغيّر الأصل', () => {
    const orders = makeOrders()
    updateOrder(orders, 'W-1040', { customer: 'محمد علي', total: 40000, status: 'delivered' })
    expect(orders[0].customer).toBe('محمد الحميري')
    expect(orders[0].total).toBe(36000)
  })
})
