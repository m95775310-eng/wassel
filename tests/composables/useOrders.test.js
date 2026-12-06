import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, it, expect, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { useOrders } from '../../src/composables/useOrders.js'

const realJson = JSON.parse(readFileSync(resolve(process.cwd(), 'public/data/orders.json'), 'utf8'))

const okFetch = async () => ({ ok: true, status: 200, json: async () => realJson })
const failFetch = async () => {
  throw new TypeError('Failed to fetch')
}

/** يبني الحالة ويجلب الملف الحقيقي، وينتظر انتهاء التحميل */
async function readyState(options = {}) {
  const state = useOrders({ fetchFn: okFetch, delayMs: 0, ...options })
  await flushPromises()
  return state
}

describe('useOrders: التحميل', () => {
  it('يبدأ loading ثم ready بـ 22 طلباً', async () => {
    const state = useOrders({ fetchFn: okFetch, delayMs: 0 })
    expect(state.phase.value).toBe('loading')
    await flushPromises()
    expect(state.phase.value).toBe('ready')
    expect(state.orders.value).toHaveLength(22)
    expect(state.view.value.total).toBe(22)
  })

  it('فشل الجلب ← error (F4)', async () => {
    const state = useOrders({ fetchFn: failFetch, delayMs: 0 })
    await flushPromises()
    expect(state.phase.value).toBe('error')
  })

  it('retry بعد الخطأ يجلب من جديد ← ready', async () => {
    let calls = 0
    const flakyFetch = async () => (++calls === 1 ? failFetch() : okFetch())
    const state = useOrders({ fetchFn: flakyFetch, delayMs: 0 })
    await flushPromises()
    expect(state.phase.value).toBe('error')

    state.retry()
    expect(state.phase.value).toBe('loading')
    await flushPromises()
    expect(state.phase.value).toBe('ready')
    expect(state.view.value.total).toBe(22)
  })

  it('محاكاة الخطأ لا تجلب، وretry يتجاهل المحاكاة ويجلب فعلاً', async () => {
    const fetchFn = vi.fn(okFetch)
    const state = useOrders({ fetchFn, delayMs: 0, simulate: 'error' })
    await flushPromises()
    expect(state.phase.value).toBe('error')
    expect(fetchFn).not.toHaveBeenCalled()

    state.retry()
    await flushPromises()
    expect(state.phase.value).toBe('ready')
    expect(fetchFn).toHaveBeenCalledOnce()
  })
})

describe('useOrders: البحث والترتيب', () => {
  it('الافتراضي: التاريخ، الأحدث أولاً', async () => {
    const state = await readyState()
    expect(state.sortBy.value).toBe('date')
    expect(state.dir.value).toBe('desc')
    expect(state.view.value.rows[0].id).toBe('W-1061')
  })

  it('«منصور» ← بحث فارغ', async () => {
    const state = await readyState()
    state.setQuery('منصور')
    expect(state.view.value.isEmpty).toBe(true)
    expect(state.view.value.shown).toBe(0)
  })

  it('clearQuery يعيد كل الطلبات', async () => {
    const state = await readyState()
    state.setQuery('منصور')
    state.clearQuery()
    expect(state.query.value).toBe('')
    expect(state.view.value.shown).toBe(22)
  })

  it('المبلغ تنازلياً يبدأ بـ 113,300، وعكس الاتجاه يبدأ بالأقل', async () => {
    const state = await readyState()
    state.setSortBy('amount')
    expect(state.view.value.rows[0].amountText).toBe('113,300')

    state.toggleDir()
    expect(state.dir.value).toBe('asc')
    expect(state.view.value.rows[0].amountText).toBe('13,200')
  })
})

describe('useOrders: الحذف والتعديل', () => {
  it('حذف طلب يُنقص العدد ويُعلن ذلك', async () => {
    const state = await readyState()
    state.deleteOrder('W-1040')
    expect(state.view.value.total).toBe(21)
    expect(state.orders.value.some((o) => o.id === 'W-1040')).toBe(false)
    expect(state.announcement.value).toBe('حُذف الطلب W-1040')
  })

  it('حذف كل الطلبات ← hasOrders false (F6)', async () => {
    const state = await readyState()
    for (const { id } of [...state.orders.value]) state.deleteOrder(id)
    expect(state.view.value.hasOrders).toBe(false)
    expect(state.view.value.isEmpty).toBe(false)
  })

  it('حذف طلب ظاهر في نتيجة بحث يحدّث العدّاد (F6)', async () => {
    const state = await readyState()
    state.setQuery('محمد الحميري')
    expect(state.view.value.shown).toBe(1)
    state.deleteOrder('W-1040')
    expect(state.view.value.shown).toBe(0)
    expect(state.view.value.total).toBe(21)
    expect(state.view.value.isEmpty).toBe(true)
  })

  it('saveOrder بمدخلات خاطئة لا يغيّر شيئاً (F7)', async () => {
    const state = await readyState()
    const before = state.orders.value
    const result = state.saveOrder('W-1040', { customer: '', total: -5, status: 'new' })
    expect(result.valid).toBe(false)
    expect(state.orders.value).toBe(before)
    expect(state.announcement.value).toBe('')
  })

  it('saveOrder صحيح يغيّر الطلب ويُعلن ذلك', async () => {
    const state = await readyState()
    const result = state.saveOrder('W-1040', { customer: 'محمد علي', total: '40000', status: 'delivered' })
    expect(result.valid).toBe(true)

    const order = state.orders.value.find((o) => o.id === 'W-1040')
    expect(order).toEqual({
      id: 'W-1040',
      customer: 'محمد علي',
      total: 40000,
      createdAt: '2026-11-01T08:00:00+03:00',
      status: 'delivered',
      statusAr: 'تم التوصيل',
    })
    expect(state.announcement.value).toBe('حُفظ تعديل الطلب W-1040')
  })
})
