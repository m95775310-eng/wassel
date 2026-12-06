import { describe, it, expect } from 'vitest'
import { STATUS_OPTIONS, getStatus } from '../../src/core/status.js'

describe('STATUS_OPTIONS', () => {
  it('الحالات الثلاث بالترتيب', () => {
    expect(STATUS_OPTIONS).toEqual([
      { value: 'new', label: 'جديد' },
      { value: 'on_the_way', label: 'في الطريق' },
      { value: 'delivered', label: 'تم التوصيل' },
    ])
  })
})

describe('getStatus', () => {
  it('الحالات المعروفة', () => {
    expect(getStatus('new')).toEqual({ label: 'جديد', tone: 'new' })
    expect(getStatus('on_the_way')).toEqual({ label: 'في الطريق', tone: 'way' })
    expect(getStatus('delivered')).toEqual({ label: 'تم التوصيل', tone: 'done' })
  })

  it('الحالة المعروفة تتجاهل نص status_ar المختلف', () => {
    expect(getStatus('new', 'نص قديم')).toEqual({ label: 'جديد', tone: 'new' })
  })

  it('حالة غير معروفة تعرض نصها العربي (F5)', () => {
    expect(getStatus('cancelled', 'ملغي')).toEqual({ label: 'ملغي', tone: 'unknown' })
  })

  it('حالة ناقصة تعرض «غير معروف» (F5)', () => {
    expect(getStatus(undefined)).toEqual({ label: 'غير معروف', tone: 'unknown' })
    expect(getStatus('cancelled', '')).toEqual({ label: 'غير معروف', tone: 'unknown' })
  })
})
