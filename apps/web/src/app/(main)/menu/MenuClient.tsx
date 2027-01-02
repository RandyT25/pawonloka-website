'use client'

import { useState, useEffect, useRef } from 'react'
import { fetchPosMenu, type PosMenu } from '@/lib/posMenu'
import { formatPrice } from '@/lib/utils'

export default function MenuClient({ initialMenu }: { initialMenu: PosMenu | null }) {
  const [menu, setMenu] = useState<PosMenu>(initialMenu ?? { categories: [], bestSellers: [] })
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>(initialMenu ? 'ready' : 'loading')
  const [active, setActive] = useState<number | null>(null)
  const row = useRef<HTMLElement>(null)
  const popup = useRef<HTMLDialogElement>(null)
  const [photo, setPhoto] = useState({ src: '', alt: '' })
  const [loaded, setLoaded] = useState('')

  const photoButton = (thumb: string, src: string, alt: string) => (
    <button type="button" className="zoom" aria-label={`Lihat foto ${alt}`} onClick={() => { setPhoto({ src: src.startsWith('/menu/') ? src.replace(/-(card|thumb)\.webp$/, '-full.webp') : src, alt }); popup.current?.showModal() }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- remote POS photo, static export does not optimise it */}
      <img src={thumb} alt="" loading="lazy" width={56} height={56} />
    </button>
  )

  useEffect(() => {
    fetchPosMenu()
      .then((data) => {
        setMenu(data)
        setState('ready')
      })
      .catch(() => { if (!initialMenu) setState('failed') })
  }, [])

  const { categories } = menu

  // Highlight the category currently under the sticky bar
  useEffect(() => {
    const onScroll = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-category]'))
      const current = sections.filter((el) => el.getBoundingClientRect().top < 120).pop() ?? sections[0]
      setActive(current ? Number(current.dataset.category) : null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [categories])

  // On phones the categories are one scrolling row: keep the highlighted one in view
  useEffect(() => {
    const link = row.current?.querySelector<HTMLElement>('[aria-current]')
    if (link) row.current?.scrollTo({ left: link.offsetLeft - 16 })
  }, [active])

  return (
    <>
      <header className="wrap">
        <h1 className="page">Menu</h1>
      </header>

      <div className="menugrid">
        <nav ref={row} className="wrap tabs" aria-label="Kategori menu">
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#kategori-${c.id}`}
              className={active === c.id ? 'on' : undefined}
              aria-current={active === c.id ? 'true' : undefined}
            >
              {c.label}
            </a>
          ))}
        </nav>

        <div>
          {state === 'loading' && (
            <div className="wrap" role="status" aria-label="Memuat menu">
              {Array.from({ length: 12 }, (_, i) => <div key={i} className="skeleton h-8 mb-4" />)}
            </div>
          )}
          {state === 'failed' && (
            <p role="alert" className="wrap">Menu belum bisa dimuat. Muat ulang halaman, atau tanyakan menu lewat WhatsApp.</p>
          )}
          {categories.map((c) => (
            <section key={c.id} className="wrap cat" id={`kategori-${c.id}`} data-category={c.id}>
              <h2>{c.label}</h2>
              <div className="list">
                {[...c.items].sort((a, b) => Number(!a.image) - Number(!b.image)).map((item) => (
                  <div className="row" key={item.id}>
                    {item.image && photoButton(item.image, item.cardImage ?? item.image, item.name)}
                    {item.icedImage && photoButton(item.icedImage, item.icedImage, `${item.name} dingin`)}
                    <b>{item.name}{item.temps && <small className="temps">{item.temps}</small>}</b>
                    <span>{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Tap anywhere or press Esc to close */}
      <dialog ref={popup} className="photo" onClick={() => popup.current?.close()} aria-label={photo.alt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* key: a new element each time, so the previous dish never shows while this one loads */}
        {photo.src && <img key={photo.src} src={photo.src} alt={photo.alt} hidden={loaded !== photo.src} onLoad={() => setLoaded(photo.src)} onError={() => setLoaded(photo.src)} />}
        {loaded !== photo.src && <div className="wait" role="status">Memuat foto…</div>}
        <p>{photo.alt}</p>
        <button type="button">Tutup</button>
      </dialog>
    </>
  )
}
