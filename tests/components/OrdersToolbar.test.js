import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OrdersToolbar from '../../src/components/OrdersToolbar/OrdersToolbar.vue'

const mountToolbar = (props = {}) =>
  mount(OrdersToolbar, { props: { query: '', sortBy: 'date', dir: 'desc', ...props }, attachTo: document.body })

describe('OrdersToolbar', () => {
  it('الكتابة تطلق update:query بالقيمة', async () => {
    const wrapper = mountToolbar()
    await wrapper.find('input[type="search"]').setValue('علي')
    expect(wrapper.emitted('update:query')).toEqual([['علي']])
  })

  it('زر المسح لا يظهر والخانة فارغة', () => {
    const wrapper = mountToolbar()
    expect(wrapper.find('button[aria-label="مسح البحث"]').exists()).toBe(false)
  })

  it('زر المسح يظهر مع النص ويطلق clear ويعيد التركيز للخانة', async () => {
    const wrapper = mountToolbar({ query: 'علي' })
    await wrapper.find('button[aria-label="مسح البحث"]').trigger('click')
    expect(wrapper.emitted('clear')).toHaveLength(1)
    expect(document.activeElement).toBe(wrapper.find('input').element)
    wrapper.unmount()
  })

  it('Escape يمسح البحث', async () => {
    const wrapper = mountToolbar({ query: 'علي' })
    await wrapper.find('input').trigger('keydown', { key: 'Escape' })
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('الضغط على «المبلغ» يطلق sort بـ amount', async () => {
    const wrapper = mountToolbar()
    const amount = wrapper.findAll('button').find((b) => b.text() === 'المبلغ')
    await amount.trigger('click')
    expect(wrapper.emitted('sort')).toEqual([['amount']])
  })

  it('زر الترتيب النشط عليه aria-pressed', () => {
    const wrapper = mountToolbar({ sortBy: 'amount' })
    const pressed = wrapper.findAll('button[aria-pressed="true"]')
    expect(pressed.map((b) => b.text())).toEqual(['المبلغ'])
  })

  it('نص الاتجاه حسب الترتيب', () => {
    expect(mountToolbar({ sortBy: 'amount', dir: 'desc' }).find('.toolbar__dir').text()).toBe('الأعلى أولاً')
    expect(mountToolbar({ sortBy: 'amount', dir: 'asc' }).find('.toolbar__dir').text()).toBe('الأقل أولاً')
    expect(mountToolbar({ sortBy: 'date', dir: 'desc' }).find('.toolbar__dir').text()).toBe('الأحدث أولاً')
    expect(mountToolbar({ sortBy: 'date', dir: 'asc' }).find('.toolbar__dir').text()).toBe('الأقدم أولاً')
  })

  it('زر الاتجاه يطلق toggle-dir وتسميته تصف حالته', async () => {
    const wrapper = mountToolbar()
    const dir = wrapper.find('.toolbar__dir')
    expect(dir.attributes('aria-label')).toBe('اتجاه الترتيب: الأحدث أولاً، اضغط للعكس')
    await dir.trigger('click')
    expect(wrapper.emitted('toggle-dir')).toHaveLength(1)
  })

  it('disabled يعطّل الخانة وكل الأزرار', () => {
    const wrapper = mountToolbar({ disabled: true })
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    expect(wrapper.findAll('button').every((b) => b.attributes('disabled') !== undefined)).toBe(true)
  })
})
