import { describe, it, expect } from 'vitest'
import { DATA_PATH, LOAD_DELAY_MS, readSimulatedState } from '../../src/config.js'

describe('الثوابت', () => {
  it('مسار البيانات وتأخير التحميل', () => {
    expect(DATA_PATH).toBe('data/orders.json')
    expect(LOAD_DELAY_MS).toBe(700)
  })
})

describe('readSimulatedState', () => {
  it('يقرأ الحالتين المعروفتين', () => {
    expect(readSimulatedState('?state=error')).toBe('error')
    expect(readSimulatedState('?state=loading')).toBe('loading')
  })

  it('يقرأ المعامل بين معاملات أخرى', () => {
    expect(readSimulatedState('?a=1&state=error')).toBe('error')
  })

  it('بلا معامل أو بقيمة غير معروفة يعيد null', () => {
    expect(readSimulatedState('')).toBeNull()
    expect(readSimulatedState('?state=xyz')).toBeNull()
    expect(readSimulatedState('?other=error')).toBeNull()
  })
})
