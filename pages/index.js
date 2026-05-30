import Layout from '../components/Layout'
import Hero from '../components/Hero'
import CalculatorCashflow from '../components/CalculatorCashflow'
import EmergencyFund from '../components/EmergencyFund'
import InvestmentSimulator from '../components/InvestmentSimulator'

export default function Home(){
  return (
    <Layout>
      <Hero />

      <section className="mt-12 grid md:grid-cols-3 gap-6">
        <CalculatorCashflow />
        <EmergencyFund />
        <InvestmentSimulator />
      </section>

      <section id="produk" className="mt-12">
        <h2 className="text-2xl font-semibold">Produk Unggulan</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="card">
            <h4 className="font-semibold">Tracking Pengeluaran</h4>
            <p className="text-sm text-gray-500 mt-2">Pantau pengeluaran bulanan dan lihat tren secara visual.</p>
          </div>
          <div className="card">
            <h4 className="font-semibold">Simulasi Financial Freedom</h4>
            <p className="text-sm text-gray-500 mt-2">Simulasi kapan Anda bisa pensiun secara finansial berdasarkan target investasi.</p>
          </div>
          <div className="card">
            <h4 className="font-semibold">Rekomendasi Investasi</h4>
            <p className="text-sm text-gray-500 mt-2">Saran alokasi sederhana untuk pemula.</p>
          </div>
        </div>
      </section>

      <section id="edukasi" className="mt-12">
        <h2 className="text-2xl font-semibold">Edukasi Finansial</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="card">
            <h4 className="font-semibold">Reksa dana untuk pemula</h4>
            <p className="text-sm text-gray-500 mt-2">Panduan ringkas memilih reksa dana yang sesuai keluarga muda.</p>
          </div>
          <div className="card">
            <h4 className="font-semibold">Cara beli saham</h4>
            <p className="text-sm text-gray-500 mt-2">Langkah aman memulai investasi saham dengan modal kecil.</p>
          </div>
          <div className="card">
            <h4 className="font-semibold">Dana darurat</h4>
            <p className="text-sm text-gray-500 mt-2">Kenapa dana darurat penting dan cara membangunnya.</p>
          </div>
        </div>
      </section>

      <section className="mt-12 text-center">
        <h2 className="text-2xl font-semibold">Testimoni</h2>
        <p className="mt-4 text-gray-600">"Aplikasi ini membantu kami menata keuangan keluarga baru — lebih tenang dan terencana." — keluarga muda, Jakarta</p>
      </section>

      <section className="mt-12 text-center">
        <h2 className="text-xl font-semibold">Mulai perjalanan financial freedom kamu hari ini.</h2>
        <div className="mt-4">
          <a href="#" className="px-6 py-3 bg-emerald-600 text-white rounded-lg">Mulai Gratis</a>
        </div>
      </section>
    </Layout>
  )
}
