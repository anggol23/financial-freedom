import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Layout({ children }){
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(()=>{
    const saved = localStorage.getItem('ff_theme')
    if(saved) setDark(saved === 'dark')
  },[])
  useEffect(()=>{
    if(dark){
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    localStorage.setItem('ff_theme', dark ? 'dark' : 'light')
  },[dark])

  return (
    <div className="min-h-screen">
      <nav className="fixed top-4 left-0 right-0 z-50">
        <div className="w-[96%] max-w-6xl mx-auto glass card relative">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold shadow">FF</div>
                <div className="hidden sm:block">
                  <div className="font-semibold text-gray-900 dark:text-gray-100">Financial Freedom</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Indonesia</div>
                </div>
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm text-gray-700 dark:text-gray-200 hover:text-emerald-600">Home</Link>
              <Link href="/produk" className="text-sm text-gray-700 dark:text-gray-200 hover:text-emerald-600">Produk</Link>
              <Link href="/simulasi" className="text-sm text-gray-700 dark:text-gray-200 hover:text-emerald-600">Kalkulator</Link>
              <Link href="/edukasi" className="text-sm text-gray-700 dark:text-gray-200 hover:text-emerald-600">Edukasi</Link>
              <Link href="/dashboard" className="text-sm text-gray-700 dark:text-gray-200 hover:text-emerald-600">Dashboard</Link>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={()=>setDark(d=>!d)} aria-label="Toggle theme" className="btn btn-ghost hidden sm:inline">{dark? 'Light' : 'Dark'}</button>
              <Link href="#" className="btn btn-primary hidden md:inline">Mulai Gratis</Link>

              {/* Mobile menu button */}
              <button onClick={()=>setOpen(o=>!o)} className="md:hidden p-2 rounded-lg bg-gray-100/60" aria-label="Toggle menu">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h14M3 10h14M3 14h14" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>

          {/* Mobile menu overlay (absolute inside container) to avoid pushing content */}
          {open && (
            <div className="absolute left-0 right-0 top-full mt-3 md:hidden z-50">
              <div className="glass card p-3">
                <div className="flex flex-col gap-2">
                  <Link href="/" className="py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700">Home</Link>
                  <Link href="/produk" className="py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700">Produk</Link>
                  <Link href="/simulasi" className="py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700">Kalkulator</Link>
                  <Link href="/edukasi" className="py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700">Edukasi</Link>
                  <Link href="/dashboard" className="py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700">Dashboard</Link>
                  <button onClick={()=>setDark(d=>!d)} className="py-2 px-3 rounded">{dark? 'Light' : 'Dark'}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <main className="pt-28 px-4 pb-20 max-w-6xl mx-auto">{children}</main>

      <footer className="text-center text-sm text-gray-400 py-8">© {new Date().getFullYear()} Financial Freedom Indonesia — Bukan cepat kaya, tapi bertumbuh stabil dan aman.</footer>
    </div>
  )
}
