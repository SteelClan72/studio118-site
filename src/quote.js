const form = document.querySelector('#quote')
const project = form.elements.project
const button = form.querySelector('button[type="submit"]')
const status = form.querySelector('[role=status]')
const fallback = form.querySelector('.quote-fallback')
const originalButton = button.innerHTML
let starter = ''

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    if (!project.value.trim() || project.value.trim() === starter.trim()) {
      starter = link.dataset.service + ' – '
      project.value = starter
      project.setCustomValidity('')
    }
  })
})
function showStatus(message, state) {
  status.textContent = message
  status.dataset.state = state
  fallback.hidden = state !== 'error'
}
project.addEventListener('input', () => project.setCustomValidity(''))
form.addEventListener('submit', async event => {
  event.preventDefault()
  if (button.disabled || form.elements._honey.value) return
  if (!project.value.trim() || (starter && project.value.trim() === starter.trim())) {
    project.setCustomValidity('Please tell us a little about your project.')
    project.reportValidity()
    return
  }
  button.disabled = true
  button.textContent = 'Sending request…'
  form.setAttribute('aria-busy', 'true')
  showStatus('Sending your request…', 'sending')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch('/api/quote', {
      method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form), signal: controller.signal
    })
    const data = await response.json()
    if (!response.ok || String(data.success) !== 'true' || /activat|confirm your email/i.test(data.message || '')) throw Error()
    form.reset()
    starter = ''
    showStatus('Thank you! Your request was submitted. We’ll reply by email.', 'success')
  } catch {
    showStatus('We couldn’t confirm your submission. Your details have been kept. Please try again, or email us directly.', 'error')
  } finally {
    clearTimeout(timer)
    button.disabled = false
    button.innerHTML = originalButton
    form.removeAttribute('aria-busy')
    status.focus({ preventScroll: true })
    status.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
})
