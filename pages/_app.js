import '../styles/globals.css'
import Head from 'next/head'

export default function App({ Component, pageProps }){
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Financial Freedom Indonesia</title>
        <meta name="description" content="Bantu keluarga muda Indonesia mengatur keuangan, investasi, dan mencapai financial freedom secara realistis." />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
