const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}
})

export async function onRequestPost({request}) {
  const origin = new URL(request.url).origin
  if (request.headers.get('Origin') && request.headers.get('Origin') !== origin) {
    return json({success:false},403)
  }
  if (Number(request.headers.get('Content-Length') || 0) > 20000) return json({success:false},413)
  let input
  try { input = await request.formData() } catch { return json({success:false},400) }
  const field = key => String(input.get(key) || '').trim()
  const name = field('name'), email = field('email'), project = field('project')
  const quantity = field('quantity'), deadline = field('deadline')
  if (field('_honey')) return json({success:false},400)
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !project || project.length > 2500 || deadline.length > 80 || (quantity && (!/^\d+$/.test(quantity) || Number(quantity) < 1 || quantity.length > 9))) {
    return json({success:false},400)
  }
  const body = new FormData()
  for (const [key,value] of Object.entries({name,email,project,quantity,deadline,_subject:'Studio One Eighteen | Quote request'})) body.append(key,value)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(),15000)
  try {
    const response = await fetch('https://formsubmit.co/ajax/support@studio118.ca', {
      method:'POST', headers:{Accept:'application/json',Origin:origin,Referer:origin+'/'}, body, signal:controller.signal
    })
    const raw = await response.text()
    let data
    try { data = JSON.parse(raw) } catch { return json({success:false,reason:'upstream_non_json',upstream:response.status},502) }
    if (!response.ok || String(data.success) !== 'true' || /activat|confirm your email/i.test(data.message || '')) return json({success:false,reason:'provider_rejected',upstream:response.status},502)
    return json({success:true})
  } catch (error) { return json({success:false,reason:error.name==='AbortError'?'timeout':'connection_failed'},502) }
  finally { clearTimeout(timer) }
}
