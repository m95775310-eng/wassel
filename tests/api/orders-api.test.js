import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { loadOrders, parseOrders } from '../../src/api/orders-api.js'

const realJson = JSON.parse(readFileSync(resolve(process.cwd(), 'public/data/orders.json'), 'utf8'))

const okResponse = (body) => ({ ok: true, status: 200, json: async () => body })

describe('parseOrders', () => {
  it('يقرأ الملف الحقيقي: 22 طلباً بالحقول المستخدمة فقط', () => {
    const orders = parseOrders(realJson)
    expect(orders).toHaveLength(22)
    expect(orders[0]).toEqual({
      id: 'W-1040',
      customer: 'محمد الحميري',
      total: 36000,
      createdAt: '2026-11-01T08:00:00+03:00',
      status: 'new',
      statusAr: 'جديد',
    })
  })

  it('يرمي INVALID_DATA إن لم تكن orders مصفوفة (F4)', () => {
    expect(() => parseOrders({ orders: 'x' })).toThrow('INVALID_DATA')
    expect(() => parseOrders({})).toThrow('INVALID_DATA')
  })

  it('يرمي INVALID_DATA لـ null (F4)', () => {
    expect(() => parseOrders(null)).toThrow('INVALID_DATA')
  })

  it('يتخطى الطلب الناقص أو المبلغ غير الرقمي ويبقي البقية (F5)', () => {
    const valid = { id: 'W-1', customer: 'علي', total: 100, created_at: '2026-11-01T08:00:00+03:00', status: 'new', status_ar: 'جديد' }
    const orders = parseOrders({
      orders: [
        valid,
        { ...valid, id: 'W-2', customer: undefined },
        { ...valid, id: undefined },
        { ...valid, id: 'W-3', created_at: undefined },
        { ...valid, id: 'W-4', total: '100' },
        null,
      ],
    })
    expect(orders.map((o) => o.id)).toEqual(['W-1'])
  })

  it('يقبل طلباً بحالة ناقصة، فالعرض يتعامل معها (F5)', () => {
    const orders = parseOrders({ orders: [{ id: 'W-1', customer: 'علي', total: 100, created_at: '2026-11-01T08:00:00+03:00' }] })
    expect(orders[0].status).toBeUndefined()
    expect(orders[0].statusAr).toBeUndefined()
  })
})

describe('loadOrders', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('ينجح ويعيد الطلبات', async () => {
    const fetchFn = vi.fn(async () => okResponse(realJson))
    const orders = await loadOrders({ url: 'data/orders.json', delayMs: 0, simulate: null, fetchFn })
    expect(orders).toHaveLength(22)
    expect(fetchFn).toHaveBeenCalledWith('data/orders.json')
  })

  it('يرفض عند 404 (F4)', async () => {
    const fetchFn = async () => ({ ok: false, status: 404, json: async () => ({}) })
    await expect(loadOrders({ url: 'x', delayMs: 0, fetchFn })).rejects.toThrow('HTTP_404')
  })

  it('يرفض عند انقطاع الشبكة (F4)', async () => {
    const fetchFn = async () => {
      throw new TypeError('Failed to fetch')
    }
    await expect(loadOrders({ url: 'x', delayMs: 0, fetchFn })).rejects.toThrow('Failed to fetch')
  })

  it('يرفض عند JSON تالف (F4)', async () => {
    const fetchFn = async () => ({
      ok: true,
      status: 200,
      json: async () => {
        throw new SyntaxError('Unexpected token')
      },
    })
    await expect(loadOrders({ url: 'x', delayMs: 0, fetchFn })).rejects.toThrow('Unexpected token')
  })

  it('يرفض إن لم تكن orders مصفوفة (F4)', async () => {
    const fetchFn = async () => okResponse({ orders: {} })
    await expect(loadOrders({ url: 'x', delayMs: 0, fetchFn })).rejects.toThrow('INVALID_DATA')
  })

  it('محاكاة الخطأ ترفض دون جلب', async () => {
    const fetchFn = vi.fn()
    await expect(loadOrders({ url: 'x', delayMs: 0, simulate: 'error', fetchFn })).rejects.toThrow('SIMULATED')
    expect(fetchFn).not.toHaveBeenCalled()
  })

  it('محاكاة التحميل لا تنتهي ولا تجلب', async () => {
    const fetchFn = vi.fn()
    const pending = loadOrders({ url: 'x', delayMs: 0, simulate: 'loading', fetchFn })
    const timeout = new Promise((done) => setTimeout(() => done('still-pending'), 30))
    expect(await Promise.race([pending, timeout])).toBe('still-pending')
    expect(fetchFn).not.toHaveBeenCalled()
  })

  it('delayMs = 0 يجلب دون أي مؤقت', async () => {
    vi.useFakeTimers()
    const fetchFn = vi.fn(async () => okResponse(realJson))
    const promise = loadOrders({ url: 'x', delayMs: 0, fetchFn })
    await Promise.resolve()
    expect(fetchFn).toHaveBeenCalledOnce()
    await promise
  })

  it('ينتظر delayMs قبل الجلب', async () => {
    vi.useFakeTimers()
    const fetchFn = vi.fn(async () => okResponse(realJson))
    const promise = loadOrders({ url: 'x', delayMs: 700, fetchFn })
    await vi.advanceTimersByTimeAsync(699)
    expect(fetchFn).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(fetchFn).toHaveBeenCalledOnce()
    await promise
  })
})
