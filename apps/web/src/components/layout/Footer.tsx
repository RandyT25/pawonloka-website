import Link from 'next/link'
import { RESTAURANT } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="wrap">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export does not optimise it */}
      <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/piko/thankyou.webp`} alt="" />
      <p>
        {RESTAURANT.address.street}, Jonggol
        <br />
        <a href={`tel:${RESTAURANT.phoneE164}`}>{RESTAURANT.phone}</a>
      </p>
      <p className="links">
        <Link href="/catering">Catering</Link>
        <a href={RESTAURANT.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={RESTAURANT.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
      </p>
      <p className="small">
        © {new Date().getFullYear()} PawonLoka · <Link href="/kebijakan-privasi">Kebijakan Privasi</Link> ·{' '}
        <Link href="/syarat-ketentuan">Syarat & Ketentuan</Link>
      </p>
    </footer>
  )
}
