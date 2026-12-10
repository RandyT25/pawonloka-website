'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { RESTAURANT, WHATSAPP_ORDER_URL, getIsOpenNow } from '@/lib/constants'
import { useBusinessHours } from '@/hooks/useBusinessHours'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { cn } from '@/lib/utils'

// Stock stand-in. Replace with a real PawonLoka photo and remove the caption below.
const HERO_PHOTO = 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&h=1100&fit=crop'

const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export function HeroSection() {
  const hours = useBusinessHours()
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null)

  useEffect(() => {
    const check = () => {
      const day = DAYS[new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' })).getDay()]
      const today = hours.find((h) => h.day === day)
      const open = getIsOpenNow(hours)
      setStatus({
        open,
        text: !today?.isOpen
          ? 'Hari ini tutup'
          : open
            ? `Buka sekarang, sampai ${today.close}`
            : `Sedang tutup. Jam hari ini ${today.open} – ${today.close}`,
      })
    }
    check()
    const interval = setInterval(check, 60_000)
    return () => clearInterval(interval)
  }, [hours])

  return (
    <section className="pt-24 md:pt-28 pb-16" aria-labelledby="hero-heading">
      <div className="container-wide grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 id="hero-heading" className="font-display font-extrabold text-display-2xl text-warm-800 text-balance mb-5">
            Warung hangat untuk keluarga dan sahabat
          </h1>
          <p className="text-lg md:text-xl text-warm-700 max-w-md leading-relaxed mb-6">
            Masakan Indonesia dari dapur kami di Citra Indah City, Jonggol.
          </p>
          {/* Fixed height so the status does not shift the buttons when it appears */}
          <p className="flex items-center gap-2.5 min-h-6 mb-6 font-bold text-warm-800" aria-live="polite">
            {status && (
              <>
                <span className={cn('w-3 h-3 rounded-full shrink-0', status.open ? 'bg-secondary' : 'bg-destructive')} aria-hidden="true" />
                {status.text}
              </>
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon />
              Pesan via WhatsApp
            </a>
            <Link href="/menu" className="btn btn-outline">Lihat menu</Link>
          </div>
          <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-5 py-2 text-warm-600 underline underline-offset-4 hover:text-primary">
            {RESTAURANT.address.street}, Jonggol
          </a>
        </div>
        <figure className="w-full max-w-md mx-auto lg:max-w-lg">
          <div className="gable relative aspect-[4/5] bg-warm-200">
            <Image src={HERO_PHOTO} alt="Sate dan daging panggang di atas meja" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-sm text-warm-500 text-right">Foto ilustrasi</figcaption>
        </figure>
      </div>
    </section>
  )
}
