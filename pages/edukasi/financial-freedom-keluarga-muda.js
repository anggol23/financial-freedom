import Layout from '../../components/Layout'
import Link from 'next/link'

export default function FFKeluarga(){
  return (
    <Layout>
      <article className="mt-6">
        <h1 className="text-3xl font-bold">Financial Freedom untuk Keluarga Muda</h1>
        <p className="text-gray-600 mt-2">Financial freedom bukan berarti pensiun dini langsung, melainkan memiliki kebebasan memilih tanpa tekanan finansial — untuk keluarga muda, fokus pada stabilitas dan perencanaan jangka menengah.</p>

        <h2 className="mt-6 text-xl font-semibold">Langkah Praktis</h2>
        <ol className="list-decimal ml-6 mt-2 text-sm text-gray-700">
          <li>Susun anggaran keluarga dan alokasikan berdasarkan prioritas (kebutuhan, tabungan, investasi).</li>
          <li>Buat target keuangan: dana darurat, pendidikan anak, rumah, pensiun.</li>
          <li>Mulai investasi teratur di instrumen yang cocok (reksa dana, obligasi, saham terdiversifikasi).</li>
          <li>Kembangkan penghasilan sampingan untuk percepat target.</li>
        </ol>

        <h2 className="mt-6 text-xl font-semibold">Contoh Rencana 5 Tahun</h2>
        <p className="text-sm text-gray-700 mt-2">Tahun 1-2 fokus membangun dana darurat 6 bulan dan melunasi utang konsumtif. Tahun 3-5 alokasikan 10-20% pendapatan ke investasi jangka menengah dan long-term retirement.</p>

        <h2 className="mt-6 text-xl font-semibold">Kebiasaan Keuangan Sehat</h2>
        <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
          <li>Catat pengeluaran rutin.</li>
          <li>Terapkan aturan 50/30/20 atau modifikasi yang sesuai keluarga.</li>
          <li>Tinjau portofolio dan budget setiap 6 bulan.</li>
        </ul>

        <p className="mt-6 text-sm text-gray-500">Ingin menilai seberapa cepat Anda bisa mencapai target? Gunakan <Link href="/simulasi" className="text-emerald-600">simulator perencanaan</Link>.</p>
      </article>
    </Layout>
  )
}
