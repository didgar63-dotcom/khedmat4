
export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).json({ok:false, error:'method_not_allowed'})
  const payload = req.body || {}
  try{
    const r = await fetch('https://d25-pi.vercel.app/api/diagnose', {
      method:'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    })
    let data
    try { data = await r.json() } catch(_) { data = { ok:false, error:'invalid_json', status:r.status } }
    if (!r.ok) return res.status(200).json({ ok:false, status:r.status, data })
    return res.status(200).json({ ok:true, data })
  }catch(e){
    // Fallback estimation (very simple heuristic)
    const t = (payload.text||'').toLowerCase()
    let estimate = 650000
    if (t.includes('کولر') || t.includes('ac')) estimate = 700000
    if (t.includes('پکیج')) estimate = 800000
    if (t.includes('یخچال')) estimate = 900000
    return res.status(200).json({ ok:false, error:'proxy_failed', estimate })
  }
}
