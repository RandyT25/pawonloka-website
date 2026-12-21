'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/constants'

const ICONS: Record<(typeof NAV_LINKS)[number]['href'], string> = {
  '/': 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  '/menu': 'M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21V3c-2 1-3 4-3 9h3',
  '/tentang': 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z',
  '/kontak': 'M4 20l1.5-4.500A8 8 0 1 1 8.500 18.500z',
}

export function Header() {
  const pathname = usePathname()
  const isActive = (href: string) => pathname.replace(/\/$/, '') === href.replace(/\/$/, '')
  const [up, setUp] = useState(false)

  useEffect(() => {
    const onScroll = () => setUp(window.scrollY >= 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = (icons: boolean) =>
    NAV_LINKS.map(({ href, label }) => (
      <Link key={href} href={href} className={isActive(href) ? 'on' : undefined} aria-current={isActive(href) ? 'page' : undefined}>
        {icons && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[href]} /></svg>}
        {label}
      </Link>
    ))

  return (
    <>
      <nav className="wrap top" aria-label="Navigasi utama">
        {/* Beranda already shows the big logo, so the bar carries it on the other pages only */}
        {!isActive('/') && (
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo-sm.webp`} alt="PawonLoka, ke Beranda" width={79} height={56} />
          </Link>
        )}
        <div className="menu">{links(false)}</div>
      </nav>
      <nav className="dock" aria-label="Navigasi">{links(true)}</nav>
      <button type="button" className="up" hidden={!up} aria-label="Kembali ke atas" onClick={() => window.scrollTo({ top: 0 })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14l7-7 7 7" /></svg>
      </button>
    </>
  )
}
