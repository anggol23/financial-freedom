import Layout from '../components/Layout'
import Link from 'next/link'

const articles = [
  {title:'Reksa dana untuk pemula', slug:'reksa-dana-pemula', excerpt:'Kenali jenis reksa dana, cara memilih dan memulai investasi reksa dana.'},
  {title:'Cara beli saham untuk pemula', slug:'cara-beli-saham', excerpt:'Langkah praktis dan aman memulai beli saham bagi pemula.'},
  {title:'Financial freedom untuk keluarga muda', slug:'financial-freedom-keluarga-muda', excerpt:'Rencana realistis mencapai kebebasan finansial sebagai keluarga muda.'},
  {title:'Cara mengatur gaji bulanan', slug:'cara-mengatur-gaji-bulanan', excerpt:'Metode budgeting sederhana untuk alokasi gaji efektif.'},
  {title:'Dana darurat: panduan lengkap', slug:'dana-darurat', excerpt:'Kenapa dana darurat penting, target, dan cara membangunnya.'},
  {title:'Investasi aman untuk keluarga muda', slug:'investasi-aman', excerpt:'Pilihan investasi dengan risiko moderat untuk proteksi keluarga.'}
]

export default function Edukasi(){
  return (
    <Layout>
      <section className="mt-6">
        <h1 className="text-3xl font-bold">Edukasi Finansial</h1>
        <p className="text-gray-600 mt-2">Kumpulan panduan lengkap dan praktis untuk keluarga muda — dari budgeting, dana darurat, hingga investasi yang aman dan terukur.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {articles.map(a=> (
            <article key={a.slug} className="card">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{a.excerpt}</p>
              <div className="mt-3"><Link href={`/edukasi/${a.slug}`} className="text-emerald-600">Baca selengkapnya →</Link></div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  )
}
