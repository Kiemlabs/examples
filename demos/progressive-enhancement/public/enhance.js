const form = document.querySelector('form')
const region = document.querySelector('#results')
let previous
form.addEventListener('submit',async event => {
  event.preventDefault()
  previous?.abort()
  const controller = previous = new AbortController()
  const url = new URL(form.action)
  url.search = new URLSearchParams(new FormData(form))
  region.setAttribute('aria-busy','true')
  try {
    const response = await fetch(url,{signal:controller.signal})
    if (!response.ok) throw Error('Search failed')
    const page = new DOMParser().parseFromString(await response.text(),'text/html')
    const result = page.querySelector('#results')
    if (!result) throw Error('Missing results')
    if (controller.signal.aborted) return
    region.replaceChildren(...result.childNodes)
    history.pushState(null,'',url)
  } catch {
    if (!controller.signal.aborted) location.assign(url)
  } finally {
    if (!controller.signal.aborted) region.removeAttribute('aria-busy')
  }
})
window.addEventListener('popstate',() => location.reload())
