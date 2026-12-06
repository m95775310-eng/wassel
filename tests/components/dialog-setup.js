// jsdom لا يدعم showModal كاملاً؛ نعرّف الحد الأدنى فقط إن غاب
export function ensureDialogSupport() {
  const proto = globalThis.HTMLDialogElement?.prototype
  if (!proto) return
  if (typeof proto.showModal !== 'function') {
    proto.showModal = function showModal() {
      this.open = true
    }
  }
  if (typeof proto.close !== 'function') {
    proto.close = function close() {
      this.open = false
    }
  }
}
