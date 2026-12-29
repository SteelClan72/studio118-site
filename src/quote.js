const form = document.querySelector('#quote')
const project = form.elements.project
let starter = ''
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    if (!project.value.trim() || project.value === starter) {
      starter = link.dataset.service + ' – '
      project.value = starter
      project.setCustomValidity('')
    }
  })
})
project.addEventListener('input', () => project.setCustomValidity(''))
form.addEventListener('submit', async event => {
  event.preventDefault()
  const button = form.querySelector('button')
  const status = form.querySelector('[role=status]')
  if (button.disabled || form.elements._honey.value) return
  if (!project.value.trim()) {
    project.setCustomValidity('Tell us a little about your project.')
    project.reportValidity()
    return
  }
  button.disabled = true
  status.textContent = 'Sending…'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method:'POST', headers:{Accept:'application/json'}, body:new FormData(form), signal:controller.signal
    })
    const data = await response.json()
    if (!response.ok || String(data.success) !== 'true' || /activat|confirm your email/i.test(data.message || '')) throw Error()
    form.reset()
    status.textContent = 'Thank you! Your request was submitted. We’ll reply by email.'
  } catch {
    status.textContent = 'We couldn’t confirm your submission. Your details are still here. Please email support@studio118.ca or try again.'
  } finally {
    clearTimeout(timer)
    button.disabled = false
  }
})
