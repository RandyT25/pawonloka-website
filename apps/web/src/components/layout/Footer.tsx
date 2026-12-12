import Link from 'next/link'
import { NAV_LINKS, RESTAURANT } from '@/lib/constants'
import { HoursList } from '@/components/ui/HoursList'

const LEGAL_LINKS = [
  { href: '/kebijakan-privasi', label: 'Kebijakan Privasi' },
  { href: '/syarat-ketentuan', label: 'Syarat & Ketentuan' },
]

const link = 'inline-block py-2.5 hover:text-white underline-offset-4 hover:underline'

export function Footer() {
  return (
    <footer className="bg-warm-900 text-warm-200">
      <div className="container-wide py-14 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-bold text-white mb-3">PawonLoka</p>
          <address className="not-italic leading-relaxed max-w-xs mb-3">{RESTAURANT.address.full}</address>
          <a href={`tel:${RESTAURANT.phoneE164}`} className={link}>{RESTAURANT.phone}</a>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-3">Jam buka</h2>
          <HoursList className="max-w-xs" />
        </div>
        <nav aria-label="Navigasi bawah">
          <h2 className="text-lg font-bold text-white mb-3">Jelajahi</h2>
          <ul>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}><Link href={href} className={link}>{label}</Link></li>
            ))}
            <li><Link href="/catering" className={link}>Catering</Link></li>
            <li><a href={RESTAURANT.social.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>
            <li><a href={RESTAURANT.social.tiktok} target="_blank" rel="noopener noreferrer" className={link}>TikTok</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-warm-700">
        <div className="container-wide py-5 flex flex-wrap items-center justify-between gap-3 text-sm text-warm-300">
          <p>© {new Date().getFullYear()} PawonLoka</p>
          <div className="flex gap-5">
            {LEGAL_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className={link}>{label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
