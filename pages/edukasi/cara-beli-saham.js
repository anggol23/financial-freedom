import Layout from '../../components/Layout'
import Link from 'next/link'

export default function CaraBeliSaham(){
  return (
    <Layout>
      <article className="mt-6">
        <h1 className="text-3xl font-bold">Cara Beli Saham untuk Pemula</h1>
        <p className="text-gray-600 mt-2">Investasi saham bisa menjadi sarana menumbuhkan kekayaan, namun perlu pemahaman dasar agar risiko terkelola.</p>

        <h2 className="mt-6 text-xl font-semibold">Langkah Awal</h2>
        <ol className="list-decimal ml-6 mt-2 text-sm text-gray-700">
          <li>Buka rekening efek di sekuritas terdaftar (online/filial bank).</li>
          <li>Lakukan verifikasi KYC dan sambungkan rekening bank untuk transfer.</li>
          <li>Pelajari dasar analisa: fundamental perusahaan dan rasio keuangan.</li>
          <li>Mulai dengan saham blue-chip atau ETF untuk diversifikasi mudah.</li>
        </ol>

        <h2 className="mt-6 text-xl font-semibold">Prinsip Aman</h2>
        <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
          <li>Jangan pakai dana darurat untuk beli saham. Simpan dana darurat terpisah.</li>
          <li>Gunakan strategi dollar-cost averaging (investasi rutin) untuk kurangi timing risk.</li>
          <li>Pahami bahwa harga bisa turun; bersiaplah untuk pegang jangka menengah-panjang.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold">Biaya & Pajak</h2>
        <p className="text-sm text-gray-700 mt-2">Perhatikan biaya transaksi broker, biaya custodian, dan pajak final atas dividen/keuntungan modal sesuai peraturan.</p>

        <p className="mt-6 text-sm text-gray-500">Butuh panduan langkah demi langkah membuka akun dan membeli saham pertama? Cek panduan lengkap atau coba dengan reksa dana jika ingin pendekatan lebih sederhana. <Link href="/edukasi/reksa-dana-pemula" className="text-emerald-600">Pelajari reksa dana →</Link></p>
      </article>
    </Layout>
  )
}
