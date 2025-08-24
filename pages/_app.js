
import '../styles/globals.css'
import { useEffect, useState } from 'react'

export default function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState('light')

  useEffect(()=>{
    const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    const initial = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light')
    setTheme(initial)
  },[])

  useEffect(()=>{
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
      localStorage.setItem('theme', theme)
    }
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', ()=> {
        navigator.serviceWorker.register('/sw.js').catch(()=>{})
      })
    }
  }, [theme])

  return <Component {...pageProps} theme={theme} setTheme={setTheme}/>
}
