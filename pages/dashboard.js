import Layout from '../components/Layout'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const sample = Array.from({length:12}).map((_,i)=>({month: i+1, expenses: Math.round(2000000 + i*50000 + Math.random()*200000)}))

export default function Dashboard(){
  return (
    <Layout>
      <h1 className="text-2xl font-semibold">Dashboard Financial Tracker</h1>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="card">
          <div className="text-sm text-gray-500">Saldo</div>
          <div className="text-xl font-semibold">Rp 12.500.000</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Tabungan Bulanan</div>
          <div className="text-xl font-semibold">Rp 1.500.000</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Progres Dana Darurat</div>
          <div className="text-xl font-semibold">45%</div>
        </div>
      </div>

      <div className="mt-8 card">
        <h3 className="font-semibold">Pengeluaran Bulanan</h3>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sample}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line dataKey="expenses" stroke="#059669" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Layout>
  )
}
