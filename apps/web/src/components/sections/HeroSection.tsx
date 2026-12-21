'use client'

import { useState, useEffect } from 'react'
import { RESTAURANT, WHATSAPP_ORDER_URL, getIsOpenNow } from '@/lib/constants'
import { useBusinessHours } from '@/hooks/useBusinessHours'

const RATING = '4,8 ★'
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export function HeroSection() {
  const hours = useBusinessHours()
  const [status, setStatus] = useState<{ open: boolean; text: string; until: string } | null>(null)

  useEffect(() => {
    const check = () => {
      const day = DAYS[new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' })).getDay()]
      const today = hours.find((h) => h.day === day)
      const open = getIsOpenNow(hours)
      const from = today?.open.replace(':', '.')
      const to = today?.close.replace(':', '.')
      setStatus({
        open,
        until: today?.isOpen ? to! : 'Tutup',
        text: !today?.isOpen
          ? 'Hari ini tutup'
          : open
            ? `Buka sekarang, sampai ${today.close === '00:00' ? 'tengah malam' : to}`
            : `Sedang tutup. Jam hari ini ${from} – ${to}`,
      })
    }
    check()
    const interval = setInterval(check, 60_000)
    return () => clearInterval(interval)
  }, [hours])

  return (
    <header className="wrap">
      <div className="frame">
        <div>
          <h1>Warung hangat untuk keluarga dan sahabat</h1>
          <p>Masakan Indonesia dari dapur kami di Citra Indah City, Jonggol.</p>
          <div className={status && !status.open ? 'now shut' : 'now'} aria-live="polite">
            <i />
            <span>{status?.text}</span>
          </div>
          <a className="rate" href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            {RATING} dari 114 ulasan Google
          </a>
          <div className="btns">
            <a className="btn solid" href="#menu">Lihat menu</a>
            <a className="btn" href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export does not optimise it */}
        <img className="piko logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.webp`} alt="PawonLoka" width={776} height={552} fetchPriority="high" decoding="async" style={{ height: 'auto' }} />
      </div>
      <div className="facts">
        <a href="#mampir">
          <b>{status?.until ?? '–'}</b>
          <span>Buka sampai</span>
        </a>
        <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer">
          <b>{RATING}</b>
          <span>114 ulasan</span>
        </a>
        <a href="#mampir">
          <b>Jonggol</b>
          <span>Lihat lokasi</span>
        </a>
      </div>
    </header>
  )
}
