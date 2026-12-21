import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Menu & Harga – Ayam Bakar Taliwang, Sate, Tongseng',
  description:
    'Lihat menu dan harga PawonLoka di Citra Indah City: ayam bakar taliwang, sate ayam, tongseng kambing, sop iga kambing, camilan, dessert, dan minuman.',
  alternates: { canonical: '/menu/' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
