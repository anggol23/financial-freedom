import Layout from '../components/Layout'
import Link from 'next/link'

export default function Produk(){
  return (
    <Layout>
      <section className="mt-6">
        <h1 className="text-3xl font-bold">Produk & Fitur</h1>
        <p className="text-gray-600 mt-2">Solusi untuk keluarga muda: atur cashflow, dana darurat, investasi rutin, dan pantau progres kebebasan finansial.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="card">
            <h3 className="font-semibold">Kalkulator Cashflow</h3>
            <p className="text-sm text-gray-500 mt-2">Hitung sisa uang tiap bulan dan dapatkan rekomendasi alokasi sederhana.</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">Dana Darurat</h3>
            <p className="text-sm text-gray-500 mt-2">Target 3x, 6x, 12x pengeluaran lengkap dengan progress visual.</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">Simulasi Investasi</h3>
            <p className="text-sm text-gray-500 mt-2">Simulasi compounding dengan asumsi return dan kontribusi rutin.</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold">Fitur Premium</h2>
          <p className="text-sm text-gray-500 mt-2">Analisis cashflow otomatis, rekomendasi investasi berbasis AI, laporan PDF bulanan, dan simulasi advanced.</p>
          <div className="mt-4">
            <Link href="/premium" className="btn btn-primary">Lihat Paket Premium</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
