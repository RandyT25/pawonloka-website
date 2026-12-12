import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturedMenuSection } from '@/components/sections/FeaturedMenuSection'
import { AboutPreviewSection } from '@/components/sections/AboutPreviewSection'
import { VisitUsSection } from '@/components/sections/VisitUsSection'
import { BUSINESS_HOURS, RESTAURANT, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'PawonLoka – Warung Hangat untuk Keluarga dan Sahabat',
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
}

const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: RESTAURANT.fullName,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: RESTAURANT.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: RESTAURANT.address.street,
    addressLocality: RESTAURANT.address.district,
    addressRegion: RESTAURANT.address.province,
    postalCode: RESTAURANT.address.postalCode,
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -6.4917632,
    longitude: 107.0342139,
  },
  openingHoursSpecification: BUSINESS_HOURS.map((h, i) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i],
    opens: h.open,
    closes: h.close,
  })),
  servesCuisine: 'Indonesian',
  priceRange: 'Rp',
  currenciesAccepted: 'IDR',
  paymentAccepted: 'Cash',
  hasMap: RESTAURANT.googleMapsUrl,
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <HeroSection />
      <FeaturedMenuSection />
      <AboutPreviewSection />
      <VisitUsSection />
    </>
  )
}
