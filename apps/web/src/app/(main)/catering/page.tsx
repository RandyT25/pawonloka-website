import type { Metadata } from 'next'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { RESTAURANT, SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Catering & Event untuk Acara Keluarga',
  description:
    'PawonLoka melayani catering untuk acara keluarga, arisan, ulang tahun, dan kantor di sekitar Jonggol. Hubungi kami lewat WhatsApp untuk pesan dan harga.',
  alternates: { canonical: '/catering/' },
}

const MESSAGE = 'Halo PawonLoka! Saya ingin bertanya tentang catering. Tanggal acara: , jumlah orang: '

export default function CateringPage() {
  return (
    <div className="container-wide pt-6 md:pt-14 pb-24 text-warm-800">
      <h1 className="font-display font-extrabold text-display-xl mb-5">Catering & Event</h1>
      <p className="text-lg max-w-md mb-8">
        Untuk acara keluarga, arisan, ulang tahun, atau kantor. Kirim tanggal dan jumlah orang, kami bantu pilihkan menunya.
      </p>
      <a href={`${RESTAURANT.whatsappUrl}?text=${encodeURIComponent(MESSAGE)}`} target="_blank" rel="noopener noreferrer" className="btn solid gap-2">
        <WhatsAppIcon />
        Tanya catering
      </a>
    </div>
  )
}
