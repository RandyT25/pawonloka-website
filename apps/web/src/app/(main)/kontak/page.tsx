'use client'

import { useState } from 'react'
import { RESTAURANT, SITE_URL, WHATSAPP_ORDER_URL } from '@/lib/constants'
import { HoursList } from '@/components/ui/HoursList'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { MapEmbed } from '@/components/ui/MapEmbed'

// text-base keeps iPhone Safari from zooming in on focus
const field = 'w-full min-h-11 px-4 py-2.5 rounded-md bg-white border-2 border-warm-500 text-base text-warm-900 placeholder:text-warm-500'
const labelClass = 'block font-bold text-warm-800 mb-1.5'

const SUBJECTS = ['Pemesanan / Reservasi', 'Catering / Event', 'Masukan & Saran', 'Kerjasama Bisnis', 'Lainnya']
const errorClass = 'mt-1.5 font-bold text-destructive'

export default function KontakPage() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({})

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next = {
      name: name.trim() ? undefined : 'Isi nama Anda.',
      message: message.trim() ? undefined : 'Tulis pesan Anda.',
    }
    setErrors(next)
    const firstInvalid = next.name ? 'name' : next.message ? 'message' : null
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }
    const text = [
      `Halo PawonLoka! Saya ${name.trim()}.`,
      subject && `Subjek: ${subject}`,
      message.trim(),
    ].filter(Boolean).join('\n\n')
    window.open(`${RESTAURANT.whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="container-wide pt-28 md:pt-32 pb-20 text-warm-800">
      <h1 className="font-display font-extrabold text-display-xl mb-10">Kontak</h1>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-lg mb-5">Cara tercepat menghubungi kami adalah lewat WhatsApp.</p>
          <div className="flex flex-wrap gap-3 mb-8">
            <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon />
              Chat WhatsApp
            </a>
            <a href={`tel:${RESTAURANT.phoneE164}`} className="btn btn-outline">{RESTAURANT.phone}</a>
          </div>
          <address className="not-italic text-lg leading-relaxed max-w-sm mb-2">{RESTAURANT.address.full}</address>
          <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 mb-6 font-bold text-primary underline underline-offset-4">
            Petunjuk arah
          </a>
          <h2 className="text-xl font-bold mb-2">Jam buka</h2>
          <HoursList className="max-w-sm mb-8" />
          <MapEmbed className="w-full h-48 sm:h-64 rounded-md" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <h2 className="font-display font-bold text-display-sm">Tulis pesan</h2>
          <div>
            <label htmlFor="name" className={labelClass}>Nama (wajib)</label>
            <input id="name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={field} />
            {errors.name && <p id="name-error" className={errorClass}>{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="subject" className={labelClass}>Subjek</label>
            <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={field}>
              <option value="">Pilih subjek</option>
              {SUBJECTS.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>Pesan (wajib)</label>
            <textarea id="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={field} />
            {errors.message && <p id="message-error" className={errorClass}>{errors.message}</p>}
          </div>
          <button type="submit" className="btn btn-primary w-full">
            <WhatsAppIcon />
            Lanjut ke WhatsApp
          </button>
          <p className="text-warm-600">WhatsApp akan terbuka dengan pesan Anda. Tekan kirim di sana.</p>
        </form>
      </div>
    </div>
  )
}
