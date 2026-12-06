/** مسار ملف الطلبات نسبةً إلى BASE_URL، كي يعمل محلياً وعلى GitHub Pages */
export const DATA_PATH = 'data/orders.json'

/** تأخير محاكٍ ليظهر التحميل كما سيظهر على شبكة حقيقية */
export const LOAD_DELAY_MS = 700

const SIMULATED_STATES = ['loading', 'error']

/**
 * يقرأ ?state=loading أو ?state=error ليرى المقيِّم كل حالة دون قطع الإنترنت.
 * @param {string} search مثل location.search
 * @returns {'loading' | 'error' | null}
 */
export function readSimulatedState(search) {
  const state = new URLSearchParams(search).get('state')
  return SIMULATED_STATES.includes(state) ? state : null
}
