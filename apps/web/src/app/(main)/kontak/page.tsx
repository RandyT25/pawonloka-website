'use client'

import { useState } from 'react'
import { RESTAURANT } from '@/lib/constants'
import { VisitUsSection } from '@/components/sections/VisitUsSection'

const SUBJECTS = ['Pemesanan / Reservasi', 'Catering / Event', 'Masukan & Saran', 'Kerjasama Bisnis', 'Lainnya']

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
    <>
      <header className="wrap">
        <h1 className="page">Kontak</h1>
      </header>

      <div className="kgrid">
        <VisitUsSection />

        <section className="wrap">
          <form className="box form" onSubmit={handleSubmit} noValidate>
            <h2>Tulis pesan</h2>
            <label>
              Nama
              <input id="name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
            </label>
            {errors.name && <p id="name-error" className="err">{errors.name}</p>}
            <label>
              Subjek
              <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
                <option value="">Pilih subjek</option>
                {SUBJECTS.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label>
              Pesan
              <textarea id="message" required rows={4} value={message} onChange={(e) => setMessage(e.target.value)}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
            </label>
            {errors.message && <p id="message-error" className="err">{errors.message}</p>}
            <button type="submit" className="btn solid">Lanjut ke WhatsApp</button>
            <p>WhatsApp akan terbuka dengan pesan Anda. Tekan kirim di sana.</p>
          </form>
        </section>
      </div>
    </>
  )
}
