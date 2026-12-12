import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Karir',
  description: 'Bergabunglah dengan tim PawonLoka. Lowongan kerja dan peluang karir di restoran keluarga Indonesia terbaik.',
  robots: { index: false },
}

export default function KarirPage() {
  return (
    <div className="min-h-svh flex items-center justify-center pt-20 pb-20 bg-warm-50">
      <div className="container-narrow text-center">
        <h1 className="font-display font-bold text-display-lg text-warm-900 mb-5">
          Halaman Karir
        </h1>
        <p className="text-warm-700 text-lg max-w-md mx-auto mb-8">
          Kami sedang menyiapkan halaman karir yang lengkap. Untuk informasi lowongan saat ini, hubungi kami via WhatsApp.
        </p>
        <Link href="/kontak" className="btn btn-primary">
          Hubungi Kami
        </Link>
      </div>
    </div>
  )
}
