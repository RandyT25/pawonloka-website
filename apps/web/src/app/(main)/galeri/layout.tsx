import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Galeri',
  description: 'Foto hidangan dan minuman PawonLoka.',
  alternates: { canonical: `${SITE_URL}/galeri` },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
