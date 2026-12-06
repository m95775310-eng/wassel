import { beforeAll, describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ConfirmDeleteDialog from '../../src/components/ConfirmDeleteDialog/ConfirmDeleteDialog.vue'
import { ensureDialogSupport } from './dialog-setup.js'

beforeAll(ensureDialogSupport)

const mountDialog = (props = {}) =>
  mount(ConfirmDeleteDialog, {
    props: { open: true, orderId: 'W-1040', customer: 'محمد الحميري', ...props },
    attachTo: document.body,
  })

const button = (wrapper, label) => wrapper.findAll('button').find((b) => b.text() === label)

describe('ConfirmDeleteDialog', () => {
  it('يعرض العنوان والنص حرفياً ويُفتح', () => {
    const wrapper = mountDialog()
    expect(wrapper.find('h2').text()).toBe('حذف الطلب W-1040؟')
    expect(wrapper.text()).toContain('سيُحذف طلب محمد الحميري من القائمة.')
    expect(wrapper.find('dialog').element.open).toBe(true)
    wrapper.unmount()
  })

  it('«حذف الطلب» يطلق confirm', async () => {
    const wrapper = mountDialog()
    await button(wrapper, 'حذف الطلب').trigger('click')
    expect(wrapper.emitted('confirm')).toHaveLength(1)
    wrapper.unmount()
  })

  it('«إلغاء» يطلق cancel', async () => {
    const wrapper = mountDialog()
    await button(wrapper, 'إلغاء').trigger('click')
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    wrapper.unmount()
  })

  it('Escape (حدث cancel الأصلي) يطلق cancel', async () => {
    const wrapper = mountDialog()
    await wrapper.find('dialog').trigger('cancel')
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    wrapper.unmount()
  })

  it('«إلغاء» عليه التركيز الأولي', () => {
    const wrapper = mountDialog()
    expect(button(wrapper, 'إلغاء').attributes('autofocus')).toBeDefined()
    wrapper.unmount()
  })
})
