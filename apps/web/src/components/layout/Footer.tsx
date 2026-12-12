import Image from 'next/image'
import Link from 'next/link'
import { NAV_LINKS, RESTAURANT } from '@/lib/constants'
import { HoursList } from '@/components/ui/HoursList'

const link = 'inline-block py-2 hover:text-primary underline-offset-4 hover:underline'

const LINKS = [...NAV_LINKS, { href: '/catering', label: 'Catering' }]
const LEGAL_LINKS = [
  { href: '/kebijakan-privasi', label: 'Kebijakan Privasi' },
  { href: '/syarat-ketentuan', label: 'Syarat & Ketentuan' },
]

export function Footer() {
  return (
    <footer className="border-t border-warm-200 bg-warm-50 text-warm-700">
      <div className="container-wide py-8">
        <div className="flex flex-col md:flex-row md:justify-between gap-4 md:gap-10">
          <div className="flex items-start gap-3">
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.png`} alt="PawonLoka" width={56} height={56} className="w-14 h-14 object-contain shrink-0" />
            <div>
              <address className="not-italic">{RESTAURANT.address.street}, Jonggol</address>
              <a href={`tel:${RESTAURANT.phoneE164}`} className={link}>{RESTAURANT.phone}</a>
            </div>
          </div>
          <HoursList className="w-full max-w-xs" />
        </div>

        <nav aria-label="Navigasi bawah" className="mt-5 flex flex-wrap gap-x-5 font-bold text-warm-800">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={link}>{label}</Link>
          ))}
          <a href={RESTAURANT.social.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
          <a href={RESTAURANT.social.tiktok} target="_blank" rel="noopener noreferrer" className={link}>TikTok</a>
        </nav>

        <div className="mt-4 pt-3 border-t border-warm-200 flex flex-wrap items-center gap-x-5 text-sm text-warm-600">
          <p>© {new Date().getFullYear()} PawonLoka</p>
          {LEGAL_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={link}>{label}</Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
