import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RESTAURANT, SITE_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Kisah di balik PawonLoka, warung hangat keluarga di Citra Indah City, Jonggol.',
  alternates: { canonical: `${SITE_URL}/tentang` },
}

const chapters = [
  {
    photo: 'sop-iga-kambing',
    alt: 'Sop iga kambing',
    title: 'Makanan yang menyatukan',
    body: 'PawonLoka lahir dari keyakinan sederhana: makanan yang baik menyatukan orang. Kami ingin menjadi tempat keluarga duduk bersama, menikmati hidangan hangat, dan membuat kenangan.',
  },
  {
    photo: 'sate-kambing',
    alt: 'Sate kambing dengan kecap dan bawang',
    title: 'Rasa nusantara',
    body: 'Masakan kami terinspirasi dari kuliner nusantara, dari nasi goreng sampai ayam bakar yang bumbunya meresap.',
  },
  {
    photo: 'wedang-uwuh',
    alt: 'Wedang uwuh hangat',
    title: 'Untuk tetangga sekitar',
    body: 'Dari Citra Indah City, Jonggol, kami melayani keluarga, pekerja, dan tetangga yang ingin mampir, makan, dan mengobrol.',
  },
]

export default function TentangPage() {
  return (
    <>
      <header className="bg-warm-800 text-warm-50 pt-28 md:pt-40 pb-16 md:pb-24">
        <div className="container-wide">
          <h1 className="font-display font-extrabold text-[2rem] leading-tight tracking-tight sm:text-display-2xl mb-6">
            <span className="text-primary-300">Pawon</span> artinya dapur.<br />
            <span className="text-secondary-300">Loka</span> artinya tempat.
          </h1>
          <p className="text-lg md:text-2xl text-warm-200 max-w-xl">Dapur hangat yang menyatukan hati.</p>
        </div>
      </header>

      <div className="md:container-wide md:py-24 md:space-y-24">
        {chapters.map(({ photo, alt, title, body }, i) => (
          <section key={photo} className="grid md:grid-cols-12 md:gap-12 md:items-center">
            {/* Edge to edge on phones, offset left and right on wider screens */}
            <div className={cn('relative aspect-[4/3] bg-warm-200 md:col-span-7 md:rounded-3xl md:overflow-hidden', i % 2 === 1 && 'md:order-last')}>
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/photos/${photo}.jpg`}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>
            <div className="px-5 py-10 md:p-0 md:col-span-5">
              <h2 className="font-display font-bold text-display-md text-primary mb-3 text-balance">{title}</h2>
              <p className="text-lg leading-relaxed text-warm-700 max-w-prose">{body}</p>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-warm-100 py-16 md:py-24" aria-labelledby="timeline-heading">
        <div className="container-wide text-warm-800">
          <h2 id="timeline-heading" className="text-lg font-bold mb-2">Perjalanan kami</h2>
          <p className="font-display font-extrabold text-display-xl text-primary mb-3">September 2025</p>
          <p className="text-lg mb-8 max-w-prose">PawonLoka buka di Citra Indah City, Jonggol.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/menu" className="btn btn-primary">Lihat menu</Link>
            <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Petunjuk arah</a>
          </div>
        </div>
      </section>
    </>
  )
}
