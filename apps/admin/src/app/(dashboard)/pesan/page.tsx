'use client'

import { useState, useEffect } from 'react'
import { AdminHeader } from '@/components/layout/AdminHeader'
import { createClient } from '@/lib/supabase/client'

type Status = 'unread' | 'read' | 'replied'
interface Message {
  id: number
  name: string
  email: string | null
  phone: string | null
  subject: string | null
  message: string
  status: Status
  created_at: string
}

const STATUS_LABEL: Record<Status, string> = { unread: 'Baru', read: 'Sudah dibaca', replied: 'Selesai' }

// 0812-3456 and +62 812 3456 both become 628123456
const waNumber = (phone: string) => phone.replace(/\D/g, '').replace(/^0/, '62')

export default function PesanPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    createClient()
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError('Pesan gagal dimuat. Muat ulang halaman ini.')
        else setMessages((data ?? []) as Message[])
        setLoading(false)
      })
  }, [])

  const setStatus = async (id: number, status: Status) => {
    setError('')
    const { error } = await createClient().from('contact_submissions').update({ status } as never).eq('id', id)
    if (error) return setError('Status gagal disimpan. Coba lagi.')
    setMessages((list) => list.map((m) => (m.id === id ? { ...m, status } : m)))
  }

  return (
    <>
      <AdminHeader title="Pesan" subtitle="Pesan dari formulir kontak di website" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl space-y-4">
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          {loading && <p className="text-muted-foreground">Memuat pesan...</p>}
          {!loading && !error && messages.length === 0 && <p className="text-muted-foreground">Belum ada pesan.</p>}

          {messages.map((m) => (
            <article key={m.id} className="admin-card">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold text-foreground">{m.name}</h2>
                <span className={`text-xs px-2 py-0.5 rounded shrink-0 ${m.status === 'unread' ? 'bg-primary text-white font-semibold' : 'bg-muted text-muted-foreground'}`}>
                  {STATUS_LABEL[m.status]}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(m.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' })}
                {m.subject && `, ${m.subject}`}
              </p>
              <p className="text-sm text-foreground mt-3 whitespace-pre-wrap break-words">{m.message}</p>
              {(m.phone || m.email) && (
                <p className="text-sm text-muted-foreground mt-3">{[m.phone, m.email].filter(Boolean).join(', ')}</p>
              )}
              <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border text-sm">
                {m.phone && (
                  <a
                    href={`https://wa.me/${waNumber(m.phone)}?text=${encodeURIComponent(`Halo ${m.name}, terima kasih sudah menghubungi PawonLoka.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => m.status === 'unread' && setStatus(m.id, 'read')}
                    className="btn-primary"
                  >
                    Balas via WhatsApp
                  </a>
                )}
                {m.email && <a href={`mailto:${m.email}`} className="py-2 font-medium text-primary underline">Balas via email</a>}
                {m.status === 'unread' && (
                  <button onClick={() => setStatus(m.id, 'read')} className="py-2 font-medium text-primary cursor-pointer">Tandai sudah dibaca</button>
                )}
                {m.status !== 'replied' && (
                  <button onClick={() => setStatus(m.id, 'replied')} className="py-2 font-medium text-primary cursor-pointer">Tandai selesai</button>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
