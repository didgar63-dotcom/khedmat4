
import Nav from './Nav'

export default function Layout({children, theme, setTheme}){
  return (
    <>
      <header><Nav theme={theme} setTheme={setTheme}/></header>
      <main className="container">{children}</main>
      <footer className="footer container">© {new Date().getFullYear()} دیدگر — پلتفرم خدمات هوشمند با پرداخت امانی و گارانتی.</footer>
    </>
  )
}
