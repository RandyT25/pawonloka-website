import { RESTAURANT } from '@/lib/constants'

export function MapEmbed({ className }: { className?: string }) {
  return (
    <iframe
      src={`https://www.google.com/maps?q=${encodeURIComponent('PawonLoka Citra Indah City Jonggol')}&output=embed`}
      title="Peta lokasi PawonLoka"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className}
      style={{ border: 0 }}
    />
  )
}
