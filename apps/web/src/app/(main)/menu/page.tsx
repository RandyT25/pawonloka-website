'use client'

import { useState, useEffect, useRef } from 'react'
import { MenuRow } from '@/components/ui/MenuRow'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { WHATSAPP_ORDER_URL } from '@/lib/constants'
import { fetchPosMenu, type PosMenu } from '@/lib/posMenu'
import { cn } from '@/lib/utils'

export default function MenuPage() {
  const [menu, setMenu] = useState<PosMenu>({ categories: [], bestSellers: [] })
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [active, setActive] = useState<number | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLElement>(null)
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
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => `${i.name} ${i.description ?? ''}`.toLowerCase().includes(q)),
    }))
    .filter((c) => c.items.length > 0)

  // Highlight the category currently under the sticky bar
  const shown = groups.map((c) => c.id).join()
  useEffect(() => {
    const onScroll = () => {
      const line = (bar.current?.getBoundingClientRect().bottom ?? 0) + 40
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-category]'))
      const current = sections.filter((el) => el.getBoundingClientRect().top <= line).pop() ?? sections[0]
      setActive(current ? Number(current.dataset.category) : null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [shown])

  // On phones the categories are one scrolling row: keep the highlighted one in view
  useEffect(() => {
    const link = row.current?.querySelector<HTMLElement>('[aria-current]')
    if (link) row.current?.scrollTo({ left: link.offsetLeft - 16 })
  }, [active])

  return (
    <>
      <div className="container-wide pt-28 md:pt-32 pb-6">
        <h1 className="font-display font-extrabold text-display-xl text-warm-800">Menu</h1>
      </div>

      <div className="container-wide pb-3">
        <input
          type="search"
          enterKeyHint="search"
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari menu, misalnya sate"
          aria-label="Cari menu"
          className="w-full lg:max-w-xs min-h-11 px-4 rounded-md bg-white border-2 border-warm-500 text-warm-900 placeholder:text-warm-500"
        />
      </div>

      <div ref={bar} className="sticky top-16 md:top-20 z-30 bg-warm-800 shadow-warm-md">
        <div className="container-wide py-3">
          {/* The fade on phones shows there are more categories to the side */}
          <nav
            ref={row}
            aria-label="Kategori menu"
            className="relative flex gap-1 min-h-11 overflow-x-auto overscroll-x-contain scroll-smooth no-scrollbar p-1 -m-1 pr-16 lg:pr-1 [mask-image:linear-gradient(to_right,black_85%,transparent)] lg:flex-wrap lg:[mask-image:none]"
          >
            {groups.map((c) => (
              <a
                key={c.id}
                href={`#kategori-${c.id}`}
                aria-current={active === c.id ? 'true' : undefined}
                className={cn(
                  'shrink-0 inline-flex items-center min-h-11 px-4 lg:px-3 rounded-full font-bold whitespace-nowrap transition active:scale-95',
                  active === c.id ? 'bg-accent text-accent-foreground' : 'text-warm-200 hover:text-white hover:bg-white/10'
                )}
              >
                {c.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container-wide py-10 min-h-96 text-warm-800">
        {state === 'loading' && (
          <div role="status" aria-label="Memuat menu" className="md:columns-2 gap-16">
            {Array.from({ length: 12 }, (_, i) => <div key={i} className="skeleton h-8 mb-5 break-inside-avoid" />)}
          </div>
        )}
        {state === 'failed' && (
          <p role="alert">Menu belum bisa dimuat. Muat ulang halaman, atau tanyakan menu lewat WhatsApp.</p>
        )}
        {state === 'ready' && groups.length === 0 && (
          <div>
            <p className="mb-3">Tidak ada menu yang cocok dengan pencarian ini.</p>
            <button className="btn btn-outline" onClick={() => setQuery('')}>Tampilkan semua menu</button>
          </div>
        )}
        {groups.map((c) => (
          <section
            key={c.name}
            id={`kategori-${c.id}`}
            data-category={c.id}
            className="mb-12 scroll-mt-36 lg:scroll-mt-52 xl:scroll-mt-40"
            aria-label={c.label}
          >
            <h2 className="font-display font-bold text-display-md text-primary border-b-4 border-primary pb-2 mb-3">
              {c.label}
            </h2>
            <ul className="md:columns-2 gap-16">
              {c.items.map((item) => (
                <MenuRow key={item.id} item={item} photoSlot={c.items.some((i) => i.image)} />
              ))}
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
