import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

function generateData(monthly, years, rate){
  const months = years*12
  let balance = 0
  const data = []
  for(let m=1;m<=months;m++){
    balance = (balance + monthly) * (1 + rate/12)
    // push monthly data but reduce points for large n
    if(m % Math.max(1,Math.floor(months/Math.min(40, months))) === 0 || m===months) data.push({month: m, balance: Math.round(balance)})
  }
  return data
}

export default function InvestmentSimulator(){
  const [monthly,setMonthly]=useState(500000)
  const [years,setYears]=useState(10)
  const [rate,setRate]=useState(8) // percent
  const [showInfo, setShowInfo] = useState(false)
  const fmt = (v) => new Intl.NumberFormat('id-ID').format(Number(v || 0))

  const monthlyNum = Math.max(0, Number(monthly) || 0)
  const yearsNum = Math.max(1, Number(years) || 1)
  const annualRate = Math.max(0, Number(rate) || 0) / 100

  const data = generateData(monthlyNum, yearsNum, annualRate)
  const final = data.length? data[data.length-1].balance : 0
  const totalInvested = monthlyNum * yearsNum * 12
  const gain = Math.max(0, final - totalInvested)

  // presets for pemula
  const applyPreset = (key) => {
    if(key==='conservative'){ setRate(5); }
    if(key==='moderate'){ setRate(8); }
    if(key==='aggressive'){ setRate(12); }
  }

  return (
    <div className="card">
      <h3 className="font-semibold">Simulasi Investasi (Ramai Pemula)</h3>

      <p className="text-sm text-gray-500 mt-2">Masukkan kontribusi bulanan, jangka waktu (tahun), dan estimasi return tahunan. Gunakan preset risiko untuk rekomendasi cepat.</p>

      <div className="mt-3 grid md:grid-cols-3 gap-3">
        <label className="text-xs text-gray-500">Setoran bulanan (Rp)</label>
        <label className="text-xs text-gray-500">Jangka waktu (tahun)</label>
        <div className="flex items-center gap-2">
          <label className="text-xs text-gray-500">Estimasi return tahunan (%)</label>
          <button onClick={()=>setShowInfo(s=>!s)} className="text-xs text-gray-400 hover:text-gray-600" aria-label="Info estimasi return">(i)</button>
        </div>

        <input value={monthly} onChange={e=>setMonthly(e.target.value)} className="input" placeholder="500.000" />
        <input value={years} onChange={e=>setYears(e.target.value)} className="input" placeholder="10" />
        <input value={rate} onChange={e=>setRate(e.target.value)} className="input" placeholder="8" />
      </div>

      {showInfo && (
        <div className="mt-2 text-sm text-gray-500">Estimasi return tahunan adalah perkiraan rata-rata persentase kenaikan nilai investasi per tahun. Contoh: <strong>8%</strong> berarti rata-rata pengembalian 8% per tahun. Hasil riil dapat berbeda karena biaya, pajak, dan volatilitas pasar.</div>
      )}

      <div className="mt-3 flex gap-2">
        <button onClick={()=>applyPreset('conservative')} className="btn btn-ghost">Konservatif 5%</button>
        <button onClick={()=>applyPreset('moderate')} className="btn btn-ghost">Moderate 8%</button>
        <button onClick={()=>applyPreset('aggressive')} className="btn btn-ghost">Agresif 12%</button>
      </div>

      <div className="mt-4 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="month" tickFormatter={(m)=> Math.ceil(m/12)} label={{ value: 'Tahun', position: 'insideBottomRight', offset: -5 }} />
            <YAxis tickFormatter={(v)=> (v>=1000? (v/1000000).toFixed(1)+'jt' : v)} />
            <Tooltip labelFormatter={(m)=>`Bulan ke-${m}`} formatter={(v)=>`Rp ${fmt(v)}`} />
            <Line type="monotone" dataKey="balance" stroke="#059669" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 grid md:grid-cols-3 gap-4">
        <div>
          <div className="text-sm text-gray-500">Total Modal</div>
          <div className="font-semibold">Rp {fmt(totalInvested)}</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Estimasi Hasil Akhir</div>
          <div className="font-semibold">Rp {fmt(final)}</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Estimasi Keuntungan</div>
          <div className="font-semibold text-emerald-600">Rp {fmt(gain)}</div>
        </div>
      </div>

      <div className="mt-3 text-sm text-gray-500">Catatan: Ini hanya simulasi sederhana. Hasil riil tergantung biaya, pajak, dan volatilitas pasar.</div>
    </div>
  )
}
