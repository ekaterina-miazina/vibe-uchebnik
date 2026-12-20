// GitHub Pages can cache a previous deployment. Check the published page
// when returning to the tab and once a minute while it is visible.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  const source = doc => Array.from(
    doc.querySelectorAll('title, style, template, script, main[data-catalog]'),
    node => node.outerHTML
  ).join('')
  const initial = source(document)
  let checking = false
  async function checkUpdate() {
    if (checking || document.hidden || document.querySelector('dialog[open]')) return
    checking = true
    try {
      const url = new URL(location.href)
      url.searchParams.set('v', Date.now())
      const response = await fetch(url, {cache:'no-store'})
      if (!response.ok) return
      const page = new DOMParser().parseFromString(await response.text(), 'text/html')
      if (page.querySelector('script[data-updates]') && source(page) !== initial) {
        location.replace(url)
      }
    } catch {
      // Keep the lesson usable offline.
    } finally {
      checking = false
    }
  }
  document.addEventListener('visibilitychange', checkUpdate)
  setInterval(checkUpdate, 60000)
}
