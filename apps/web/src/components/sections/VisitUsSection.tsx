import { RESTAURANT } from '@/lib/constants'
import { HoursList } from '@/components/ui/HoursList'
import { MapEmbed } from '@/components/ui/MapEmbed'

export function VisitUsSection() {
  return (
    <section className="wrap" id="mampir">
      <div className="visit">
        <div>
          <h2>Mampir ke warung</h2>
          <p>Citra Indah City Blok CH No.0025, Bukit Meranti, Jonggol, Bogor 16830</p>
          <HoursList />
          <div className="btns">
            <a className="btn solid" href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer">Petunjuk arah</a>
          </div>
        </div>
        <MapEmbed className="map" />
      </div>
    </section>
  )
}
