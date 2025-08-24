
import Link from 'next/link'

export default function Nav({theme, setTheme}){
  return (
    <nav className="nav container">
      <div className="brand">
        <img src="/icons/icon-192.png" width="28" height="28" alt="لوگو" style={{borderRadius:8}}/>
        دیدگر
        <span className="badge">Enterprise</span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <Link href="/book">رزرو</Link>
        <Link href="/dashboard">داشبورد</Link>
        <button className="button secondary" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
          {theme==='dark'?'حالت روشن':'حالت تیره'}
        </button>
      </div>
    </nav>
  )
}
