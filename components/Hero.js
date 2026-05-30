import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero(){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} className="text-4xl md:text-5xl font-bold leading-tight">Bangun Financial Freedom Secara Realistis</motion.h1>
        <p className="mt-4 text-gray-600">Atur cashflow, bangun dana darurat, mulai investasi aman, dan capai kebebasan finansial jangka panjang untuk keluarga muda.</p>

        <div className="mt-6 flex flex-wrap gap-3 items-center">
          <Link href="#simulasi" className="btn btn-primary">Mulai Simulasi</Link>
          <Link href="#edukasi" className="btn btn-ghost">Pelajari Investasi</Link>
          <Link href="/dashboard" className="btn btn-ghost">Buka Dashboard</Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <div className="text-sm text-gray-500">Sasaran Pengguna</div>
            <div className="text-lg font-semibold">Karyawan, Guru, Freelancer, Developer, Keluarga Muda (22–40)</div>
            <div className="text-sm text-gray-500 mt-2">Fokus pada pemula investasi dan pengelolaan anggaran rumah tangga.</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-500">Konsep Utama</div>
            <div className="text-lg font-semibold">Bukan cepat kaya — bertumbuh stabil dan aman</div>
            <div className="text-sm text-gray-500 mt-2">Prinsip: cashflow sehat, dana darurat, investasi rutin, dan target jangka panjang.</div>
          </div>
          <div className="card md:col-span-2">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div>
                <div className="text-sm text-gray-500">Estimasi Contoh</div>
                <div className="text-2xl font-bold text-emerald-600">Rp 60.000.000</div>
                <div className="text-sm text-gray-500">Estimasi hasil portofolio setelah 10 tahun (simulasi)</div>
              </div>
              <div className="w-full md:w-56">
                <div className="text-sm text-gray-500">Progress Dana Darurat</div>
                <div className="w-full bg-gray-200 h-3 rounded-full mt-2"><div style={{width:'45%'}} className="h-3 bg-emerald-600 rounded-full"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="w-full h-64 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white">
          <div className="text-center">
            <div className="text-sm opacity-80">Ilustrasi</div>
            <div className="text-xl font-semibold">Grafik pertumbuhan aset & keluarga muda</div>
          </div>
        </div>
      </div>
    </section>
  )
}
