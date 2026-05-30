import {useState} from 'react'
import Layout from '../components/Layout'
import CalculatorCashflow from '../components/CalculatorCashflow'
import EmergencyFund from '../components/EmergencyFund'
import InvestmentSimulator from '../components/InvestmentSimulator'
import ExpenseTracker from '../components/ExpenseTracker'

const tabs = [
  {id:'cashflow', label:'Cashflow'},
  {id:'pengeluaran', label:'Pengeluaran'},
  {id:'dana', label:'Dana Darurat'},
  {id:'invest', label:'Investasi'}
]

export default function Simulasi(){
  const [active, setActive] = useState('cashflow')

  return (
    <Layout>
      <section className="mt-6">
        <h1 className="text-3xl font-bold">Simulasi Keuangan</h1>
        <p className="lead mt-2">Gabungkan kalkulator cashflow, target dana darurat, dan simulasi investasi untuk merencanakan langkah keuangan Anda.</p>

        <div className="mt-6 flex gap-2">
          {tabs.map(t=> (
            <button key={t.id} onClick={()=>setActive(t.id)} className={`btn ${active===t.id? 'btn-primary':'btn-ghost'}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <div style={{display: active==='cashflow'? 'block':'none'}}>
            <div className="card">
              <h2 className="text-xl font-semibold">Kalkulator Cashflow</h2>
              <CalculatorCashflow/>
            </div>
          </div>

          <div style={{display: active==='pengeluaran'? 'block':'none'}}>
            <div className="card">
              <h2 className="text-xl font-semibold">Pencatatan Pengeluaran & Pemasukan</h2>
              <ExpenseTracker/>
            </div>
          </div>

          <div style={{display: active==='dana'? 'block':'none'}}>
            <div className="card">
              <h2 className="text-xl font-semibold">Kalkulator Dana Darurat</h2>
              <EmergencyFund/>
            </div>
          </div>

          <div style={{display: active==='invest'? 'block':'none'}}>
            <div className="card">
              <h2 className="text-xl font-semibold">Simulasi Investasi</h2>
              <InvestmentSimulator/>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
