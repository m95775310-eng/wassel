import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HighlightedName from '../../src/components/HighlightedName/HighlightedName.vue'

describe('HighlightedName', () => {
  it('يلوّن الجزء المطابق فقط', () => {
    const wrapper = mount(HighlightedName, { props: { name: 'إبراهيم الضالعي', match: { start: 0, end: 7 } } })
    expect(wrapper.find('mark').text()).toBe('إبراهيم')
    expect(wrapper.text()).toBe('إبراهيم الضالعي')
  })

  it('بلا تطابق لا يوجد <mark>', () => {
    const wrapper = mount(HighlightedName, { props: { name: 'علي', match: null } })
    expect(wrapper.find('mark').exists()).toBe(false)
    expect(wrapper.text()).toBe('علي')
  })

  it('تطابق في وسط الاسم', () => {
    const wrapper = mount(HighlightedName, { props: { name: 'سارة المقطري', match: { start: 7, end: 12 } } })
    expect(wrapper.find('mark').text()).toBe('مقطري')
  })
})
