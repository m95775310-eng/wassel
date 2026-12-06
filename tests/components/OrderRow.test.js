import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OrderRow from '../../src/components/OrderRow/OrderRow.vue'

const row = {
  id: 'W-1040',
  customer: 'محمد الحميري',
  match: null,
  amountText: '36,000',
  dateText: '1 نوفمبر 2026، 8:00 ص',
  status: { label: 'جديد', tone: 'new' },
}

const mountRow = () =>
  mount(OrderRow, {
    props: { row },
    attachTo: document.createElement('tbody'),
  })

describe('OrderRow', () => {
  it('يعرض الحقول الخمسة', () => {
    const text = mountRow().text()
    for (const part of ['W-1040', 'محمد الحميري', '36,000', 'ر.ي', '1 نوفمبر 2026، 8:00 ص', 'جديد']) {
      expect(text).toContain(part)
    }
  })

  it('زر الحذف يطلق delete بالرقم', async () => {
    const wrapper = mountRow()
    await wrapper.find('button[aria-label="حذف الطلب W-1040"]').trigger('click')
    expect(wrapper.emitted('delete')).toEqual([['W-1040']])
  })

  it('زر التعديل يطلق edit بالرقم', async () => {
    const wrapper = mountRow()
    const edit = wrapper.find('button[aria-label="تعديل الطلب W-1040"]')
    expect(edit.attributes('title')).toBe('تعديل الطلب W-1040')
    await edit.trigger('click')
    expect(wrapper.emitted('edit')).toEqual([['W-1040']])
  })

  it('الشارة تحمل درجة اللون', () => {
    expect(mountRow().find('[data-tone]').attributes('data-tone')).toBe('new')
  })
})
