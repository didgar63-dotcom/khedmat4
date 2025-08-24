
import Document, { Html, Head, Main, NextScript } from 'next/document'

export default class MyDocument extends Document {
  render(){
    return (
      <Html lang="fa" dir="rtl">
        <Head>
          <meta name="theme-color" content="#8b5cf6" />
          <link rel="manifest" href="/manifest.json"/>
          <link rel="icon" href="/icons/icon-192.png" />
          <link rel="apple-touch-icon" href="/icons/icon-192.png" />
          <meta property="og:title" content="دیدگر — پلتفرم هوشمند خدمات متمرکز" />
          <meta property="og:description" content="قیمت‌گذاری عادلانه با هوش مصنوعی، پرداخت امانی، گارانتی کیفیت، تکنسین‌های اختصاصی." />
          <meta property="og:type" content="website" />
          <meta property="og:image" content="/icons/icon-512.png" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context":"https://schema.org",
                "@type":"WebSite",
                "name":"دیدگر",
                "url":"https://example.com",
                "potentialAction":{
                  "@type":"SearchAction",
                  "target":"https://example.com/book?q={search_term_string}",
                  "query-input":"required name=search_term_string"
                }
              })
            }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
