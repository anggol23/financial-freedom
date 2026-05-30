import Layout from '../../components/Layout'
import Link from 'next/link'

export default function AturGaji(){
  return (
    <Layout>
      <article className="mt-6">
        <h1 className="text-3xl font-bold">Cara Mengatur Gaji Bulanan</h1>
        <p className="text-gray-600 mt-2">Mengatur gaji dengan disiplin membuat tujuan finansial lebih mudah tercapai. Berikut metode sederhana yang bisa langsung dipraktikkan.</p>

        <h2 className="mt-6 text-xl font-semibold">Metode 50/30/20</h2>
        <p className="text-sm text-gray-700 mt-2">Alokasikan 50% untuk kebutuhan, 30% untuk keinginan, dan 20% untuk tabungan/investasi. Untuk keluarga muda, Anda bisa menyesuaikan menjadi 50/20/30 atau menambah porsi investasi jika prioritas.</p>

        <h2 className="mt-6 text-xl font-semibold">Langkah Praktis</h2>
        <ol className="list-decimal ml-6 mt-2 text-sm text-gray-700">
          <li>Catat semua pengeluaran selama 1 bulan untuk baseline.</li>
          <li>Tetapkan alokasi otomatis: transfer ke rekening tabungan/investasi setiap gajian.</li>
          <li>Kurangi langganan yang jarang digunakan dan masukkan ke pos investasi.</li>
        </ol>

        <h2 className="mt-6 text-xl font-semibold">Alat Bantu</h2>
        <p className="text-sm text-gray-700 mt-2">Gunakan fitur Cashflow calculator di situs ini untuk mengetahui sisa setelah kebutuhan pokok, dan atur target menabung otomatis.</p>

        <p className="mt-6 text-sm text-gray-500">Mau langsung coba atur gaji dan lihat sisa keuangan? Coba <Link href="/simulasi" className="text-emerald-600">kalkulator cashflow</Link>.</p>
      </article>
    </Layout>
  )
}
