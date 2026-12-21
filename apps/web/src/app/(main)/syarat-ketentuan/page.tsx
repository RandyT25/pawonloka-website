import type { Metadata } from 'next'
import { LegalPage } from '@/components/ui/LegalPage'
import { RESTAURANT } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan',
  description:
    'Syarat dan ketentuan penggunaan situs PawonLoka, termasuk pemesanan, harga, dan tanggung jawab. Mohon dibaca sebelum menggunakan layanan kami.',
  alternates: { canonical: '/syarat-ketentuan/' },
}


export default function Page() {
  return (
    <LegalPage
      title="Syarat & Ketentuan"
      sections={[
        ['Harga dan ketersediaan', 'Harga dan menu di situs ini dapat berubah sewaktu-waktu. Harga yang berlaku adalah harga saat pesanan dikonfirmasi.'],
        ['Pemesanan', 'Pesanan lewat WhatsApp berlaku setelah kami membalas dan mengonfirmasinya.'],
        ['Foto', 'Tampilan hidangan yang disajikan dapat berbeda dari foto.'],
        ['Pertanyaan', `Hubungi kami di ${RESTAURANT.phone}.`],
      ]}
    />
  )
}
