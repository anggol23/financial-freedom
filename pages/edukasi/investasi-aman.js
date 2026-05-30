import Layout from '../../components/Layout'
import Link from 'next/link'

export default function InvestasiAman(){
  return (
    <Layout>
      <article className="mt-6">
        <h1 className="text-3xl font-bold">Investasi Aman untuk Keluarga Muda</h1>
        <p className="text-gray-600 mt-2">Investasi aman tidak berarti tanpa risiko, melainkan memilih instrumen dengan profil risiko moderat yang sesuai tujuan keluarga.</p>

        <h2 className="mt-6 text-xl font-semibold">Pilihan Instrumen</h2>
        <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
          <li><strong>Deposito berjangka:</strong> aman, return rendah, cocok untuk tujuan jangka pendek.</li>
          <li><strong>Reksa dana pasar uang/pendapatan tetap:</strong> likuid dan risiko rendah-sedang.</li>
          <li><strong>Obligasi korporasi/negara:</strong> return stabil jika memilih penerbit terpercaya.</li>
          <li><strong>ETF terdiversifikasi:</strong> alternatif saham dengan diversifikasi otomatis.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold">Strategi Alokasi</h2>
        <p className="text-sm text-gray-700 mt-2">Gabungkan instrumen untuk menyeimbangkan likuiditas dan pertumbuhan. Contoh konservatif: 50% pasar uang/obligasi, 30% reksa dana campuran, 20% saham/ETF.</p>

        <h2 className="mt-6 text-xl font-semibold">Proteksi</h2>
        <p className="text-sm text-gray-700 mt-2">Pastikan asuransi jiwa dan kesehatan dasar untuk menghindari likuidasi investasi saat kondisi darurat.</p>

        <p className="mt-6 text-sm text-gray-500">Mau melihat simulasi alokasi portofolio? Kunjungi <Link href="/simulasi" className="text-emerald-600">simulator investasi</Link>.</p>
      </article>
    </Layout>
  )
}
