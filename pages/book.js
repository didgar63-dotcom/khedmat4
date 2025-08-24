
import Head from 'next/head'
import { useState } from 'react'
import Layout from '../components/Layout'

export default function Book({theme, setTheme}){
  const [form, setForm] = useState({ name:'', phone:'', city:'تهران', category:'یخچال', brand:'', description:'' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    setResult(null)
    try{
      const r = await fetch('/api/diagnose-proxy', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ text: form.description, brand: form.brand, category: form.category, city: form.city })
      })
      const data = await r.json()
      setResult(data)
    }catch(err){
      setResult({ ok:false, error: 'network_error' })
    }finally{
      setLoading(false)
    }
  }

  return (
    <>
      <Head><title>رزرو خدمت — دیدگر</title></Head>
      <Layout theme={theme} setTheme={setTheme}>
        <h2 style={{marginTop:8}}>فرم درخواست سرویس</h2>
        <form onSubmit={submit} className="card" style={{maxWidth:800}}>
          <div className="form-row">
            <div><label>نام</label><input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/></div>
            <div><label>تلفن</label><input className="input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} required/></div>
          </div>
          <div className="form-row">
            <div>
              <label>شهر</label>
              <select className="select" value={form.city} onChange={e=>setForm({...form, city:e.target.value})}>
                <option>تهران</option><option>کرج</option><option>اصفهان</option><option>شیراز</option>
              </select>
            </div>
            <div>
              <label>دسته</label>
              <select className="select" value={form.category} onChange={e=>setForm({...form, category:e.target.value})}>
                <option>یخچال</option><option>لباسشویی</option><option>ظرفشویی</option><option>کولر گازی</option><option>پکیج</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div><label>برند</label><input className="input" value={form.brand} onChange={e=>setForm({...form, brand:e.target.value})}/></div>
            <div><label>شرح مشکل</label><input className="input" placeholder="مثلاً صدا می‌دهد / خنک نمی‌کند / کد خطا E15" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} required/></div>
          </div>
          <div style={{display:'flex', gap:12, marginTop:12}}>
            <button className="button" disabled={loading}>{loading?'در حال تحلیل...':'دریافت تشخیص و هزینه'}</button>
          </div>
        </form>

        {result && (
          <div className="card" style={{maxWidth:800}}>
            <h3>نتیجهٔ عیب‌یابی</h3>
            <pre style={{whiteSpace:'pre-wrap', background:'rgba(0,0,0,.05)', padding:12, borderRadius:12, direction:'ltr'}}>
{JSON.stringify(result, null, 2)}
            </pre>
            <p style={{color:'var(--muted)'}}>* اگر ارتباط با سرور اصلی قطع باشد، پاسخ fallback نمایش داده می‌شود.</p>
          </div>
        )}
      </Layout>
    </>
  )
}
