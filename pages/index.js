
import Head from 'next/head'
import Layout from '../components/Layout'
import Link from 'next/link'

export default function Home({theme, setTheme}){
  return (
    <>
      <Head><title>دیدگر — پلتفرم خدماتی هوشمند</title></Head>
      <Layout theme={theme} setTheme={setTheme}>
        <section className="hero">
          <div>
            <h1>پلتفرم خدماتی هوشمند با قیمت‌گذاری عادلانه و پرداخت امانی</h1>
            <p>
              تکنسین‌های استخدامی ما + هوش مصنوعی برای عیب‌یابی و برآورد هزینه.
              تجربه‌ای شفاف، سریع و قابل اعتماد برای خانه و کسب‌وکار.
            </p>
            <div style={{display:'flex',gap:12}}>
              <Link className="button" href="/book">درخواست سرویس</Link>
              <Link className="button secondary" href="/dashboard">مشاهده داشبورد</Link>
            </div>
            <div className="kpis">
              <div className="kpi"><strong>۴.۹/۵</strong><span>رضایت مشتری</span></div>
              <div className="kpi"><strong>۲۱ دقیقه</strong><span>میانگین پذیرش</span></div>
              <div className="kpi"><strong>۱۰۰٪</strong><span>پرداخت امانی</span></div>
              <div className="kpi"><strong>+۱۲۰</strong><span>شهر تحت پوشش</span></div>
            </div>
          </div>
          <div className="hero-card">
            <img src="/mock-hero.png" alt="نمایش اپ" style={{width:'100%',borderRadius:16}}/>
            <div style={{marginTop:12,fontSize:14, color:'var(--muted)'}}>نمونه نمای داشبورد و رزرو—نمایشی</div>
          </div>
        </section>

        <section className="grid">
          <div className="card">
            <h3>هوش مصنوعی عیب‌یابی</h3>
            <p>کد خطا/صدا/تصویر را بفرست—الگوریتم از دیتابیس عیب‌ها و هزینه‌ها نتیجه می‌دهد.</p>
          </div>
          <div className="card">
            <h3>قیمت‌گذاری شفاف</h3>
            <p>براساس زمان کار × نرخ محلی + قطعه با مرجع قیمت—Quote قفل‌شده.</p>
          </div>
          <div className="card">
            <h3>گارانتی و Escrow</h3>
            <p>پول تا تایید چک‌لیستِ «عیب رفع شد» آزاد نمی‌شود. مدرک قبل/بعد ثبت می‌شود.</p>
          </div>
        </section>
      </Layout>
    </>
  )
}
