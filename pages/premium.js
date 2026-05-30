import Layout from '../components/Layout'
import Link from 'next/link'

export default function Premium(){
  return (
    <Layout>
      <section className="mt-6">
        <h1 className="text-3xl font-bold">Paket Premium</h1>
        <p className="text-gray-600 mt-2">Fitur lengkap untuk pengguna yang ingin analisis mendalam dan rekomendasi otomatis.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="card">
            <h3 className="font-semibold">Advanced Simulator</h3>
            <p className="text-sm text-gray-500 mt-2">Simulasi multi-skenario, inflasi, dan alokasi dinamis.</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">Rekomendasi AI</h3>
            <p className="text-sm text-gray-500 mt-2">Saran portofolio bertarget keluarga muda.</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">Laporan PDF</h3>
            <p className="text-sm text-gray-500 mt-2">Eksport laporan bulanan dan rekomendasi yang mudah dibagikan.</p>
          </div>
        </div>

        <div className="mt-8">
          <Link href="#" className="btn btn-primary">Mulai Uji Coba Premium</Link>
        </div>
      </section>
    </Layout>
  )
}
