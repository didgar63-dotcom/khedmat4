
import Head from 'next/head'
import Layout from '../components/Layout'
import { useEffect, useState } from 'react'

export default function Dashboard({theme, setTheme}){
  const [items, setItems] = useState([])
  useEffect(()=>{
    fetch('/api/demo/bookings').then(r=>r.json()).then(d=>setItems(d.bookings||[])).catch(()=>{})
  },[])
  return (
    <>
      <Head><title>داشبورد — دیدگر</title></Head>
      <Layout theme={theme} setTheme={setTheme}>
        <h2>داشبورد نمایشی سفارش‌ها</h2>
        <div className="grid">
          {items.map((b,i)=>(
            <div className="card" key={i}>
              <h3>{b.category} — {b.city}</h3>
              <p>شرح: {b.description}</p>
              <p>برند: {b.brand||'نامشخص'}</p>
              <p>برآورد: {b.estimate.toLocaleString()} تومان</p>
              <button className="button">مشاهده جزئیات</button>
            </div>
          ))}
        </div>
      </Layout>
    </>
  )
}
