import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontak, Lokasi & Jam Buka',
  description:
    'Hubungi PawonLoka lewat WhatsApp atau telepon. Temukan alamat di Citra Indah City, Jonggol, peta lokasi, dan jam buka setiap hari.',
  alternates: { canonical: '/kontak/' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
