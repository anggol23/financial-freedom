import { useState } from 'react'

export default function EmergencyFund(){
  const [monthly,setMonthly]=useState('')
  const parse = v => Math.max(0, Number(v) || 0)
  const targets = () => {
    const m = parse(monthly)
    return {x3: m*3, x6: m*6, x12: m*12}
  }

  const t = targets()
  const fmt = (v) => new Intl.NumberFormat('id-ID').format(Number(v || 0))

  return (
    <div className="card">
      <h3 className="font-semibold">Kalkulator Dana Darurat</h3>
      <div className="mt-3">
        <input value={monthly} onChange={e=>setMonthly(e.target.value)} placeholder="Total pengeluaran bulanan" className="input" />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3">
        <div>
          <div className="text-sm text-gray-500">Target 3x</div>
          <div className="font-semibold">Rp {fmt(t.x3)}</div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2"><div style={{width: `${Math.min(100,(t.x3/(t.x12||1))*100)}%`}} className="h-2 bg-emerald-600 rounded-full"></div></div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Target 6x</div>
          <div className="font-semibold">Rp {fmt(t.x6)}</div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2"><div style={{width: `${Math.min(100,(t.x6/(t.x12||1))*100)}%`}} className="h-2 bg-emerald-600 rounded-full"></div></div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Target 12x</div>
          <div className="font-semibold">Rp {fmt(t.x12)}</div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2"><div style={{width: `100%`}} className="h-2 bg-emerald-600 rounded-full"></div></div>
        </div>
      </div>
    </div>
  )
}
