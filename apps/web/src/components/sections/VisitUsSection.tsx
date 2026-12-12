import { RESTAURANT, WHATSAPP_ORDER_URL } from '@/lib/constants'
import { HoursList } from '@/components/ui/HoursList'
import { MapEmbed } from '@/components/ui/MapEmbed'

export function VisitUsSection() {
  return (
    <section className="bg-warm-100 py-16 md:py-24" aria-labelledby="visit-heading">
      <div className="container-wide grid gap-10 lg:grid-cols-2">
        <div className="text-warm-800">
          <h2 id="visit-heading" className="font-display font-bold text-display-lg mb-5">Mampir ke warung</h2>
          <address className="not-italic text-lg leading-relaxed max-w-sm mb-6">{RESTAURANT.address.full}</address>
          <HoursList className="max-w-sm mb-8" />
          <div className="flex flex-wrap gap-3">
            <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Petunjuk arah</a>
            <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Chat WhatsApp</a>
            <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Ulasan di Google</a>
          </div>
        </div>
        <MapEmbed className="w-full min-h-80 h-full rounded-md" />
      </div>
    </section>
  )
}
