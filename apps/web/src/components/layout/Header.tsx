'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_LINKS, RESTAURANT, WHATSAPP_ORDER_URL } from '@/lib/constants'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

export function Header() {
  // Native <dialog> gives Escape to close, focus trapping and an inert closed state
  const menu = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const isActive = (href: string) => pathname.replace(/\/$/, '') === href.replace(/\/$/, '')
  const close = () => menu.current?.close()

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-warm-200">
      <div className="container-wide flex items-center justify-between h-16 md:h-20">
        <Link href="/" aria-label="PawonLoka, ke beranda">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.png`}
            alt="PawonLoka"
            width={80}
            height={80}
            className="h-16 w-16 md:h-20 md:w-20 object-contain scale-125"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Navigasi utama">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(
                'py-2 border-b-2 font-semibold transition-colors',
                isActive(href) ? 'border-primary text-primary' : 'border-transparent text-warm-800 hover:text-primary'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-4 md:px-6">
            <WhatsAppIcon />
            Pesan
          </a>
          <button
            onClick={() => menu.current?.showModal()}
            className="lg:hidden flex items-center justify-center w-12 h-12 rounded-md text-warm-800 cursor-pointer active:bg-warm-100"
            aria-label="Buka menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu navigasi"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-xs bg-warm-50 p-0 backdrop:bg-warm-900/60"
      >
        <div className="flex flex-col h-full p-5">
          <button onClick={close} className="self-end flex items-center justify-center w-12 h-12 text-warm-800 cursor-pointer" aria-label="Tutup menu">
            <X className="w-6 h-6" />
          </button>
          <nav className="flex-1" aria-label="Navigasi mobile">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={isActive(href) ? 'page' : undefined}
                className={cn(
                  'block py-3 active:bg-warm-100 font-display text-2xl font-bold border-b border-warm-200',
                  isActive(href) ? 'text-primary' : 'text-warm-800'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mb-3">
            <WhatsAppIcon />
            Pesan via WhatsApp
          </a>
          <a href={`tel:${RESTAURANT.phoneE164}`} className="btn btn-outline">
            {RESTAURANT.phone}
          </a>
        </div>
      </dialog>
    </header>
  )
}
