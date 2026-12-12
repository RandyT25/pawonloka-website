import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Hubungi PawonLoka: WhatsApp, telepon, alamat, dan jam buka.',
  alternates: { canonical: `${SITE_URL}/kontak` },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
