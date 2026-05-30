import Layout from '../../components/Layout'
import Link from 'next/link'

export default function DanaDarurat(){
  return (
    <Layout>
      <article className="mt-6">
        <h1 className="text-3xl font-bold">Dana Darurat: Panduan Lengkap</h1>
        <p className="text-gray-600 mt-2">Dana darurat adalah pondasi stabilitas finansial. Memiliki dana darurat mengurangi risiko menjual investasi saat pasar turun.</p>

        <h2 className="mt-6 text-xl font-semibold">Target Besaran</h2>
        <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
          <li>Single tanpa tanggungan: 3–6 bulan pengeluaran.</li>
          <li>Keluarga dengan anak/satu penghasilan: 6–12 bulan pengeluaran.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold">Cara Membangun</h2>
        <ol className="list-decimal ml-6 mt-2 text-sm text-gray-700">
          <li>Mulai dari target kecil (mis. 1 juta) lalu naikkan bertahap.</li>
          <li>Gunakan rekening terpisah atau produk pasar uang rendah risiko.</li>
          <li>Otomatiskan transfer setiap gajian ke rekening darurat.</li>
        </ol>

        <h2 className="mt-6 text-xl font-semibold">Kapan Menggunakan</h2>
        <p className="text-sm text-gray-700 mt-2">Gunakan dana darurat untuk kejadian tak terduga: kehilangan pekerjaan, biaya medis besar, atau perbaikan rumah penting. Jangan gunakan untuk keinginan atau investasi spekulatif.</p>

        <p className="mt-6 text-sm text-gray-500">Ingin tahu berapa besar dana darurat ideal Anda? Gunakan <Link href="/simulasi" className="text-emerald-600">kalkulator dana darurat</Link>.</p>
      </article>
    </Layout>
  )
}
