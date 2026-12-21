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

      <section className="wrap">
        <div className="box">
          <h2>Pertanyaan yang sering ditanyakan</h2>
          <details>
            <summary>Jam buka PawonLoka?</summary>
            <p>Selasa sampai Kamis 16.00–23.00. Senin dan Jumat 16.00–24.00. Sabtu 12.00–24.00. Minggu 13.00–24.00.</p>
          </details>
          <details>
            <summary>Di mana lokasinya?</summary>
            <p>{RESTAURANT.address.full}.</p>
          </details>
          <details>
            <summary>Bagaimana cara memesan?</summary>
            <p>Datang langsung, atau pesan lewat WhatsApp di {RESTAURANT.phone}. Lihat <a href="/menu/">daftar menu dan harga</a> dulu.</p>
          </details>
          <details>
            <summary>Pembayaran apa yang diterima?</summary>
            <p>Tunai dan QRIS.</p>
          </details>
          <details>
            <summary>Apakah melayani catering atau acara?</summary>
            <p>Ya. Lihat <a href="/catering/">halaman catering</a>, lalu hubungi kami lewat WhatsApp.</p>
          </details>
          <details>
            <summary>Apakah tempatnya bisa diakses kursi roda?</summary>
            <p>Ya, tempat duduk dan pintu masuknya ramah kursi roda.</p>
          </details>
        </div>
      </section>
    </>
  )
}
