import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturedMenuSection } from '@/components/sections/FeaturedMenuSection'
import { AboutPreviewSection } from '@/components/sections/AboutPreviewSection'
import { VisitUsSection } from '@/components/sections/VisitUsSection'
import { fetchPosMenuForBuild } from '@/lib/posMenu'
import { BUSINESS_HOURS, RESTAURANT, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: { absolute: 'PawonLoka – Warung Makan Keluarga di Citra Indah City, Jonggol' },
  description:
    'Warung makan keluarga di Citra Indah City, Jonggol. Nikmati ayam bakar taliwang, sate ayam, tongseng kambing, dan sop iga kambing dalam suasana hangat dan nyaman.',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
}

const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: RESTAURANT.name,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/logo.png`,
  sameAs: ['https://www.instagram.com/pawonloka', 'https://www.tiktok.com/@pawonloka'],
  hasMenu: `${SITE_URL}/menu/`,
  email: RESTAURANT.email,
  telephone: RESTAURANT.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: RESTAURANT.address.street,
    addressLocality: 'Jonggol',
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
    closes: h.close === '00:00' ? '23:59' : h.close,
  })),
  servesCuisine: 'Indonesian',
  priceRange: 'Rp15.000-Rp35.000',
  currenciesAccepted: 'IDR',
  paymentAccepted: 'Cash, QRIS',
  hasMap: RESTAURANT.googleMapsUrl,
}

export default async function HomePage() {
  const menu = await fetchPosMenuForBuild()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <HeroSection />
      <AboutPreviewSection />
      <FeaturedMenuSection initialMenu={menu} />
      <VisitUsSection />
    </>
  )
}
