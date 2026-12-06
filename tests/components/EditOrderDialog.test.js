import { beforeAll, describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EditOrderDialog from '../../src/components/EditOrderDialog/EditOrderDialog.vue'
import { ensureDialogSupport } from './dialog-setup.js'

beforeAll(ensureDialogSupport)

const order = {
  id: 'W-1040',
  customer: 'محمد الحميري',
  total: 36000,
  createdAt: '2026-11-01T08:00:00+03:00',
  status: 'new',
  statusAr: 'جديد',
}

const mountDialog = () =>
  mount(EditOrderDialog, { props: { open: true, order }, attachTo: document.body })

const fieldByLabel = (wrapper, label) => {
  const labelEl = wrapper.findAll('label').find((l) => l.text() === label)
  return wrapper.find(`#${labelEl.attributes('for')}`)
}

const button = (wrapper, label) => wrapper.findAll('button').find((b) => b.text() === label)

describe('EditOrderDialog', () => {
  it('يعرض العنوان والتاريخ وقيم الطلب', () => {
    const wrapper = mountDialog()
    expect(wrapper.find('h2').text()).toBe('تعديل الطلب W-1040')
    expect(wrapper.text()).toContain('1 نوفمبر 2026، 8:00 ص')
    expect(fieldByLabel(wrapper, 'اسم الزبون').element.value).toBe('محمد الحميري')
    expect(fieldByLabel(wrapper, 'المبلغ (ر.ي)').element.value).toBe('36000')
    expect(fieldByLabel(wrapper, 'الحالة').element.value).toBe('new')
    wrapper.unmount()
  })

  it('اسم فارغ يعرض «اكتب اسم الزبون» ولا يطلق save (F7)', async () => {
    const wrapper = mountDialog()
    const name = fieldByLabel(wrapper, 'اسم الزبون')
    await name.setValue('   ')
    await wrapper.find('form').trigger('submit')

    expect(wrapper.emitted('save')).toBeUndefined()
    expect(wrapper.text()).toContain('اكتب اسم الزبون')
    expect(name.attributes('aria-invalid')).toBe('true')
    const errorId = name.attributes('aria-describedby')
    expect(wrapper.find(`#${errorId}`).text()).toBe('اكتب اسم الزبون')
    expect(document.activeElement).toBe(name.element)
    wrapper.unmount()
  })

  it('مدخلات صحيحة تطلق save بالقيمة المحوّلة', async () => {
    const wrapper = mountDialog()
    await fieldByLabel(wrapper, 'اسم الزبون').setValue(' محمد علي ')
    await fieldByLabel(wrapper, 'المبلغ (ر.ي)').setValue('40000')
    await fieldByLabel(wrapper, 'الحالة').setValue('delivered')
    await button(wrapper, 'حفظ التعديل').trigger('click')

    expect(wrapper.emitted('save')).toEqual([[{ customer: 'محمد علي', total: 40000, status: 'delivered' }]])
    wrapper.unmount()
  })

  it('«إلغاء» يطلق cancel دون save', async () => {
    const wrapper = mountDialog()
    await button(wrapper, 'إلغاء').trigger('click')
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('save')).toBeUndefined()
    wrapper.unmount()
  })
})
