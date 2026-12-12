import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Daftar menu dan harga PawonLoka di Citra Indah City, Jonggol.',
  alternates: { canonical: `${SITE_URL}/menu` },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
