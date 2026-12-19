// The homepage's "open Dashboard and history" link asks the official extension to
// open its own dashboard. The logo always goes to the homepage. The page never
// needs access to saved screenshots, tab IDs or the user's Chrome account.
const storeId = 'kgfebdappfbcilhmklibflojndncfajl'
let opening = false
for (const link of document.querySelectorAll('a[data-open-dashboard]')) {
  link.addEventListener('click', async event => {
    if (!event.isTrusted || window.top !== window || !window.chrome?.runtime?.sendMessage) return
    event.preventDefault()
    if (opening) return
    opening = true
    try {
      const result = await chrome.runtime.sendMessage(storeId, {kind: 'open-dashboard'})
      if (result?.opened) return
    } catch {
      // Visitors with an older version or a different unpacked ID get the guide.
    } finally {
      opening = false
    }
    location.assign(link.href)
  })
}
