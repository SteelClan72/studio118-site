const dialog = document.querySelector('#photo-viewer')
const links = [...document.querySelectorAll('[data-viewer-group]')]
const supported = typeof dialog?.showModal === 'function'

if (supported && links.length) {
  const image = dialog.querySelector('.viewer-image')
  const title = dialog.querySelector('#photo-title')
  const count = dialog.querySelector('.viewer-count')
  const note = dialog.querySelector('.viewer-note')
  const error = dialog.querySelector('.viewer-error')
  const closeButton = dialog.querySelector('.viewer-close')
  const previous = dialog.querySelector('.viewer-prev')
  const next = dialog.querySelector('.viewer-next')
  const stage = dialog.querySelector('.viewer-stage')
  let items = [], index = 0, trigger = null, closing = false, touch = null

  function render() {
    const item = items[index]
    const thumb = item.querySelector('img')
    title.textContent = thumb.alt
    image.alt = thumb.alt
    image.hidden = false
    error.hidden = true
    const src = thumb.getAttribute('src')
    if (image.getAttribute('src') !== src) image.src = src
    count.textContent = items.length > 1 ? `${index + 1} of ${items.length}` : ''
    previous.hidden = next.hidden = items.length < 2
    note.hidden = item.dataset.viewerGroup !== 'gallery' && !src.includes('tumbler-1200.webp')
  }

  function stateForCurrent() {
    return { group: items[index].dataset.viewerGroup, index }
  }

  function updateHistory() {
    if (history.state?.studioPhoto) {
      history.replaceState({ ...history.state, studioPhoto: stateForCurrent() }, '')
    }
  }

  function open(link, push = true) {
    items = links.filter(item => item.dataset.viewerGroup === link.dataset.viewerGroup)
    index = items.indexOf(link)
    trigger = link
    closing = false
    render()
    if (!dialog.open) {
      dialog.showModal()
      document.documentElement.classList.add('viewer-open')
      closeButton.focus({ preventScroll: true })
    }
    if (push) history.pushState({ ...history.state, studioPhoto: stateForCurrent() }, '', location.href)
  }

  function move(delta) {
    if (items.length < 2 || closing) return
    index = (index + delta + items.length) % items.length
    render()
    updateHistory()
  }

  function dismiss() {
    if (closing || !dialog.open) return
    closing = true
    if (history.state?.studioPhoto) history.back()
    else dialog.close()
  }

  links.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
      event.preventDefault()
      open(link)
    })
  })

  image.addEventListener('error', () => {
    image.hidden = true
    error.hidden = false
    image.removeAttribute('src')
  })

  closeButton.addEventListener('click', dismiss)
  previous.addEventListener('click', () => move(-1))
  next.addEventListener('click', () => move(1))
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dismiss()
  })
  dialog.addEventListener('cancel', event => {
    event.preventDefault()
    dismiss()
  })
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('viewer-open')
    closing = false
    trigger?.focus({ preventScroll: true })
  })
  window.addEventListener('popstate', event => {
    const state = event.state?.studioPhoto
    if (state) {
      const link = links.filter(item => item.dataset.viewerGroup === state.group)[state.index]
      if (link) open(link, false)
      else if (dialog.open) dialog.close()
    } else if (dialog.open) dialog.close()
  })
  // If the page was reloaded on a viewer history entry, restore the same photo.
  if (history.state?.studioPhoto) {
    const state = history.state.studioPhoto
    const link = links.filter(item => item.dataset.viewerGroup === state.group)[state.index]
    if (link) open(link, false)
  }

  // Mobile swipe is optional; the visible Previous and Next buttons always work.
  stage.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null
  }, { passive: true })
  stage.addEventListener('touchcancel', () => { touch = null }, { passive: true })
  stage.addEventListener('touchend', event => {
    if (!touch || event.changedTouches.length !== 1 || event.touches.length) { touch = null; return }
    const dx = event.changedTouches[0].clientX - touch.x
    const dy = event.changedTouches[0].clientY - touch.y
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.8) move(dx < 0 ? 1 : -1)
    touch = null
  }, { passive: true })
}
