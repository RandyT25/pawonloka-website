'use client'

import { useState } from 'react'
import { RESTAURANT, SITE_URL, WHATSAPP_ORDER_URL } from '@/lib/constants'
import { HoursList } from '@/components/ui/HoursList'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { MapEmbed } from '@/components/ui/MapEmbed'
import { createClient } from '@/lib/supabase/client'

// text-base keeps iPhone Safari from zooming in on focus
const field = 'w-full min-h-11 px-4 py-2.5 rounded-md bg-white border-2 border-warm-500 text-base text-warm-900 placeholder:text-warm-500'
const labelClass = 'block font-bold text-warm-800 mb-1.5'

export default function KontakPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'invalid' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('invalid')
      return
    }
    setStatus('submitting')
    const { error } = await createClient()
      .from('contact_submissions')
      .insert({
        name: form.name.trim(),
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
        subject: form.subject || null,
        message: form.message.trim(),
      })
    if (error) {
      setStatus('error')
      return
    }
    setStatus('success')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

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
          <MapEmbed className="w-full h-64 rounded-md" />
        </div>

        <div>
          {status === 'success' ? (
            <div role="status">
              <h2 className="font-display font-bold text-display-sm mb-3">Pesan terkirim</h2>
              <p className="mb-6">Terima kasih. Kami akan membalas secepatnya.</p>
              <button onClick={() => setStatus('idle')} className="btn btn-outline">Kirim pesan lain</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h2 className="font-display font-bold text-display-sm">Kirim pesan</h2>
              <div>
                <label htmlFor="name" className={labelClass}>Nama (wajib)</label>
                <input id="name" type="text" required autoComplete="name" value={form.name} onChange={set('name')} className={field} />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>Nomor WhatsApp</label>
                <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={field} placeholder="08xx-xxxx-xxxx" />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input id="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className={field} />
              </div>
              <div>
                <label htmlFor="subject" className={labelClass}>Subjek</label>
                <select id="subject" value={form.subject} onChange={set('subject')} className={field}>
                  <option value="">Pilih subjek</option>
                  <option value="pemesanan">Pemesanan / Reservasi</option>
                  <option value="catering">Catering / Event</option>
                  <option value="feedback">Masukan & Saran</option>
                  <option value="kerjasama">Kerjasama Bisnis</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Pesan (wajib)</label>
                <textarea id="message" required rows={5} value={form.message} onChange={set('message')} className={field} />
              </div>

              {(status === 'invalid' || status === 'error') && (
                <p role="alert" className="font-bold text-destructive">
                  {status === 'invalid'
                    ? 'Isi nama dan pesan terlebih dahulu.'
                    : 'Pesan gagal terkirim. Coba lagi, atau hubungi kami lewat WhatsApp.'}
                </p>
              )}

              <button type="submit" disabled={status === 'submitting'} className="btn btn-primary w-full disabled:opacity-70">
                {status === 'submitting' ? 'Mengirim…' : 'Kirim pesan'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
