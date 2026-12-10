'use client'

import { useState, useEffect } from 'react'
import { MenuRow } from '@/components/ui/MenuRow'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { WHATSAPP_ORDER_URL } from '@/lib/constants'
import { fetchPosMenu, type PosMenu } from '@/lib/posMenu'
import { cn } from '@/lib/utils'

export default function MenuPage() {
  const [menu, setMenu] = useState<PosMenu>({ categories: [], bestSellers: [] })
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [active, setActive] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetchPosMenu()
      .then((data) => {
        setMenu(data)
        setState('ready')
      })
      .catch(() => setState('failed'))
  }, [])

  const { categories } = menu
  const q = query.trim().toLowerCase()
  const groups = categories
    .filter((c) => active === null || c.name === active)
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => `${i.name} ${i.description ?? ''}`.toLowerCase().includes(q)),
    }))
    .filter((c) => c.items.length > 0)

  const chip = (selected: boolean) =>
    cn(
      'shrink-0 min-h-11 px-4 rounded-md border-2 font-bold cursor-pointer transition-colors',
      selected ? 'bg-warm-800 border-warm-800 text-warm-50' : 'border-warm-300 text-warm-800 hover:border-warm-800'
    )

  return (
    <>
      <div className="container-wide pt-28 md:pt-32 pb-6">
        <h1 className="font-display font-extrabold text-display-xl text-warm-800">Menu</h1>
      </div>

      <div className="sticky top-16 md:top-20 z-30 bg-warm-50 border-y border-warm-200">
        <div className="container-wide py-3 flex flex-col lg:flex-row gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari menu, misalnya sate"
            aria-label="Cari menu"
            className="w-full lg:max-w-xs min-h-11 px-4 rounded-md bg-white border-2 border-warm-300 text-warm-900"
          />
          <div className="flex gap-2 overflow-x-auto no-scrollbar p-1 -m-1" role="group" aria-label="Kategori menu">
            <button className={chip(active === null)} aria-pressed={active === null} onClick={() => setActive(null)}>Semua</button>
            {categories.map((c) => (
              <button key={c.name} className={chip(active === c.name)} aria-pressed={active === c.name} onClick={() => setActive(c.name)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-wide py-10 min-h-96 text-warm-800">
        {state === 'loading' && <p role="status">Memuat menu…</p>}
        {state === 'failed' && (
          <p role="alert">Menu belum bisa dimuat. Muat ulang halaman, atau tanyakan menu lewat WhatsApp.</p>
        )}
        {state === 'ready' && groups.length === 0 && (
          <div>
            <p className="mb-3">Tidak ada menu yang cocok dengan pencarian ini.</p>
            <button className="btn btn-outline" onClick={() => { setQuery(''); setActive(null) }}>Tampilkan semua menu</button>
          </div>
        )}
        {groups.map((c) => (
          <section key={c.name} className="mb-12" aria-labelledby={`kategori-${c.id}`}>
            <h2 id={`kategori-${c.id}`} className="font-display font-bold text-display-md text-primary border-b-4 border-primary pb-2 mb-3">
              {c.label}
            </h2>
            <ul className="md:columns-2 gap-16">
              {c.items.map((item) => <MenuRow key={item.id} item={item} />)}
            </ul>
          </section>
        ))}
      </div>

      <div className="bg-warm-100 py-12">
        <div className="container-wide flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <h2 className="font-display font-bold text-display-sm text-warm-800">Sudah pilih? Pesan lewat WhatsApp.</h2>
          <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <WhatsAppIcon />
            Pesan via WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}
