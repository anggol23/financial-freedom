import Layout from '../../components/Layout'
import Link from 'next/link'

export default function ReksaDana(){
  return (
    <Layout>
      <article className="mt-6">
        <h1 className="text-3xl font-bold">Reksa Dana untuk Pemula</h1>
        <p className="text-gray-600 mt-2">Reksa dana adalah wadah investasi yang mengumpulkan dana dari banyak investor untuk dikelola oleh manajer investasi. Untuk keluarga muda, reksa dana sering direkomendasikan karena kemudahan diversifikasi dan modal awal yang relatif kecil.</p>

        <h2 className="mt-6 text-xl font-semibold">Jenis Reksa Dana</h2>
        <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
          <li><strong>Pasar uang:</strong> risiko paling rendah, cocok untuk dana darurat jangka pendek.</li>
          <li><strong>Pendapatan tetap:</strong> fokus pada obligasi, risiko sedang.</li>
          <li><strong>Saham:</strong> potensi return tinggi tapi volatilitas lebih besar.</li>
          <li><strong>Campuran:</strong> kombinasi saham dan obligasi untuk keseimbangan risiko-return.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold">Cara Memilih</h2>
        <ol className="list-decimal ml-6 mt-2 text-sm text-gray-700">
          <li>Kenali tujuan: dana darurat, investasi jangka menengah, atau pensiun.</li>
          <li>Periksa kinerja historis minimal 3-5 tahun (jangan hanya mengandalkan 1 tahun).</li>
          <li>Perhatikan rasio biaya (expense ratio) dan biaya pembelian/penjualan.</li>
          <li>Pilih manajer investasi yang sudah terpercaya dan terdaftar di OJK.</li>
        </ol>

        <h2 className="mt-6 text-xl font-semibold">Langkah Memulai</h2>
        <p className="text-sm text-gray-700 mt-2">Buka akun di platform reksa dana (bank/agen/online), lakukan registrasi, pilih produk, dan mulai investasi rutin (SIP) untuk disiplin menabung.</p>

        <h2 className="mt-6 text-xl font-semibold">Tips untuk Keluarga Muda</h2>
        <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
          <li>Mulai dengan porsi kecil dan naikkan seiring pendapatan.</li>
          <li>Gunakan reksa dana pasar uang untuk dana darurat.</li>
          <li>Jika takut volatilitas, pilih campuran dengan proporsi saham moderat.</li>
        </ul>

        <p className="mt-6 text-sm text-gray-500">Ingin melihat simulasi hasil reksa dana berdasarkan setoran rutin? <Link href="/simulasi" className="text-emerald-600">Coba simulator kami</Link>.</p>
      </article>
    </Layout>
  )
}
