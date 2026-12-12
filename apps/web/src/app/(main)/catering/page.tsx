import type { Metadata } from 'next'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { RESTAURANT, SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Catering & Event',
  description: 'Catering PawonLoka untuk acara keluarga, arisan, ulang tahun, dan kantor di sekitar Jonggol.',
  alternates: { canonical: `${SITE_URL}/catering` },
}

const MESSAGE = 'Halo PawonLoka! Saya ingin bertanya tentang catering. Tanggal acara: , jumlah orang: '

export default function CateringPage() {
  return (
    <div className="container-wide pt-28 md:pt-40 pb-24 text-warm-800">
      <h1 className="font-display font-extrabold text-display-xl mb-5">Catering & Event</h1>
      <p className="text-lg max-w-md mb-8">
        Untuk acara keluarga, arisan, ulang tahun, atau kantor. Kirim tanggal dan jumlah orang, kami bantu pilihkan menunya.
      </p>
      <a href={`${RESTAURANT.whatsappUrl}?text=${encodeURIComponent(MESSAGE)}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        <WhatsAppIcon />
        Tanya catering
      </a>
    </div>
  )
}
