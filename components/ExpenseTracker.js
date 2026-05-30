import React, {useState, useMemo} from 'react'

export default function ExpenseTracker(){
  const [items, setItems] = useState([])
  const [form, setForm] = useState({date:'', type:'expense', category:'', amount:'', note:''})

  const totals = useMemo(()=>{
    const income = items.filter(i=>i.type==='income').reduce((s,i)=>s+Number(i.amount||0),0)
    const expense = items.filter(i=>i.type==='expense').reduce((s,i)=>s+Number(i.amount||0),0)
    return {income, expense, net: income-expense}
  },[items])

  const addItem = (e)=>{
    e.preventDefault()
    if(!form.amount) return
    setItems(prev=>[...prev, {...form, amount: Number(form.amount)}])
    setForm({date:'', type:'expense', category:'', amount:'', note:''})
  }

  const removeItem = (idx)=>{
    setItems(prev=>prev.filter((_,i)=>i!==idx))
  }

  const downloadExcel = async ()=>{
    if(items.length===0) return
    const XLSX = await import('xlsx')
    const data = items.map((it, i)=>({No: i+1, Tanggal: it.date||'', Tipe: it.type, Kategori: it.category||'', Jumlah: it.amount, Catatan: it.note||''}))
    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Pengeluaran')
    XLSX.writeFile(wb, 'pengeluaran.xlsx')
  }

  return (
    <div>
      <form onSubmit={addItem} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-end">
        <div>
          <label className="label">Tanggal</label>
          <input type="date" value={form.date} onChange={e=>setForm(f=>({...f, date:e.target.value}))} className="input input-bordered w-full" />
        </div>

        <div>
          <label className="label">Tipe</label>
          <select value={form.type} onChange={e=>setForm(f=>({...f, type:e.target.value}))} className="select select-bordered w-full">
            <option value="expense">Pengeluaran</option>
            <option value="income">Pemasukan</option>
          </select>
        </div>

        <div>
          <label className="label">Kategori</label>
          <input value={form.category} onChange={e=>setForm(f=>({...f, category:e.target.value}))} placeholder="Contoh: Makan" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="label">Jumlah</label>
          <input value={form.amount} onChange={e=>setForm(f=>({...f, amount:e.target.value}))} type="number" step="0.01" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="label">&nbsp;</label>
          <div className="flex gap-2">
            <button className="btn btn-primary" type="submit">Tambah</button>
            <button type="button" className="btn btn-ghost" onClick={()=>setForm({date:'', type:'expense', category:'', amount:'', note:''})}>Bersihkan</button>
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="label">Catatan</label>
          <input value={form.note} onChange={e=>setForm(f=>({...f, note:e.target.value}))} placeholder="Deskripsi singkat" className="input input-bordered w-full" />
        </div>
      </form>

      <div className="mt-4">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Tipe</th>
                <th>Kategori</th>
                <th>Jumlah</th>
                <th>Catatan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx)=> (
                <tr key={idx}>
                  <td>{idx+1}</td>
                  <td>{it.date}</td>
                  <td>{it.type}</td>
                  <td>{it.category}</td>
                  <td>{it.amount}</td>
                  <td>{it.note}</td>
                  <td><button className="btn btn-sm btn-error" onClick={()=>removeItem(idx)}>Hapus</button></td>
                </tr>
              ))}
              {items.length===0 && (
                <tr><td colSpan={7} className="text-center">Belum ada data</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div>
            <div className="text-sm">Total Pemasukan: <strong>{totals.income}</strong></div>
            <div className="text-sm">Total Pengeluaran: <strong>{totals.expense}</strong></div>
            <div className="text-sm">Saldo Bersih: <strong>{totals.net}</strong></div>
          </div>

          <div className="flex gap-2">
            <button className="btn" onClick={()=>{navigator.clipboard.writeText(JSON.stringify(items)); alert('Data disalin ke clipboard')}}>Salin JSON</button>
            <button className="btn btn-primary" onClick={downloadExcel}>Download Excel</button>
          </div>
        </div>
      </div>
    </div>
  )
}
