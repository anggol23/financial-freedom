import { useState } from 'react'

export default function CalculatorCashflow(){
  const [income,setIncome]=useState('')
  const [loan,setLoan]=useState('')
  const [needs,setNeeds]=useState('')
  const [invest,setInvest]=useState('')

  const parse = v => Math.max(0, Number(v) || 0)

  const remaining = () => parse(income) - (parse(loan)+parse(needs)+parse(invest))

  const status = () => {
    const rem = remaining()
    if(rem < 0) return 'Defisit'
    if(rem < parse(income)*0.1) return 'Berisiko'
    return 'Sehat'
  }
  const fmt = (v) => new Intl.NumberFormat('id-ID').format(Number(v || 0))

  return (
    <div className="card">
      <h3 className="font-semibold">Kalkulator Cashflow</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input value={income} onChange={e=>setIncome(e.target.value)} placeholder="Penghasilan bulanan" className="input" />
        <input value={loan} onChange={e=>setLoan(e.target.value)} placeholder="Cicilan / hutang" className="input" />
        <input value={needs} onChange={e=>setNeeds(e.target.value)} placeholder="Kebutuhan keluarga" className="input" />
        <input value={invest} onChange={e=>setInvest(e.target.value)} placeholder="Investasi (rutin)" className="input" />
      </div>
      <div className="mt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="text-sm text-gray-500">Sisa Uang</div>
          <div className="text-lg font-semibold">Rp {fmt(remaining())}</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Status</div>
          <div className="text-lg font-semibold">{status()}</div>
        </div>
      </div>
    </div>
  )
}
