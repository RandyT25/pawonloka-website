import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RESTAURANT, SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Cerita PawonLoka dan PIKO: akar Indonesia, inspirasi internasional, dan hangatnya rumah di Jonggol.',
  alternates: { canonical: `${SITE_URL}/tentang` },
}

const piko = (pose: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/piko/${pose}.webp`

const roles = [
  { pose: 'welcome', title: 'Menyambut tamu', body: 'Siapa pun yang mampir, aku sambut dengan hangat.' },
  { pose: 'food', title: 'Mengenalkan hidangan', body: 'Dari masakan nusantara sampai comfort food ala Barat.' },
  { pose: 'cooking', title: 'Teman di dapur', body: 'Ikut merayakan senangnya memasak dan makan bersama.' },
]

const worlds = [
  { title: 'Akar Indonesia', body: 'Dari Jawa dan Manado, yang menginspirasi menu nusantara dan kekayaan rasa Indonesia kami.' },
  { title: 'Sentuhan Belgia', body: 'Sudut pandang lain, terutama dalam cara kami meracik comfort food dan hidangan Barat yang akrab di lidah.' },
]

export default function TentangPage() {
  return (
    <div className="pt-24 md:pt-32 text-warm-800">
      <header className="container-wide grid gap-4 md:grid-cols-[auto_1fr] md:items-center md:gap-12 max-w-4xl pb-12 md:pb-16">
        <Image src={piko('happy')} alt="PIKO, maskot PawonLoka: periuk tanah liat dengan ikat kepala batik" width={580} height={640} priority className="w-40 md:w-64 h-auto mx-auto" />
        <div className="text-center md:text-left">
          <h1 className="font-display font-extrabold text-display-xl mb-2">Halo, aku <span className="text-primary">PIKO</span>!</h1>
          <p className="font-bold text-secondary mb-4" lang="en">Little Pot. Big Warmth.</p>
          <p className="text-lg md:text-xl leading-relaxed text-warm-700">
            Teman kecil dari dapur PawonLoka, terinspirasi dari periuk tanah liat tradisional: pertemuan tradisi,
            kepribadian, dan kehangatan.
          </p>
        </div>
      </header>

      <section className="bg-warm-100 py-10 md:py-14" aria-label="Tugas PIKO">
        <ul className="container-wide grid gap-8 md:grid-cols-3">
          {roles.map(({ pose, title, body }) => (
            <li key={pose} className="flex items-center gap-4 md:flex-col md:text-center">
              <Image src={piko(pose)} alt="" width={300} height={282} className="w-28 md:w-40 h-auto shrink-0" />
              <div>
                <h2 className="font-display font-bold text-xl text-primary mb-1">{title}</h2>
                <p className="leading-relaxed text-warm-700 md:max-w-xs">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-wide max-w-3xl py-12 md:py-20" aria-labelledby="story-heading">
        <h2 id="story-heading" className="font-display font-bold text-display-md mb-5">Cerita kami</h2>
        <div className="space-y-4 text-lg leading-relaxed text-warm-700">
          <p>
            PawonLoka lahir dari ide sederhana: menciptakan sesuatu yang menyenangkan, hangat, dan ramah di tempat yang
            kami sebut rumah, Jonggol.
          </p>
          <p>
            Terinspirasi dari perpaduan warisan Indonesia dan pengaruh Eropa, kami mempertemukan dua dunia kuliner,
            dan ingin keduanya duduk berdampingan dengan nyaman.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 my-8">
          {worlds.map(({ title, body }) => (
            <div key={title} className="border-t-4 border-primary pt-3">
              <h3 className="font-display font-bold text-xl mb-1">{title}</h3>
              <p className="leading-relaxed text-warm-700">{body}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 text-lg leading-relaxed text-warm-700">
          <p>
            Orang dewasa bisa menikmati rasa nusantara, sementara anak-anak dan generasi muda menemukan comfort food
            Barat yang mereka suka.
          </p>
          <p>
            Niat kami bukan sekadar membuka satu restoran lagi. Kami ingin membuat tempat di lingkungan ini di mana
            keluarga, teman, dan warga sekitar bisa menikmati makanan enak, merasa nyaman, dan membuat kenangan bersama.
          </p>
          <p className="font-bold text-warm-800">Akar Indonesia, inspirasi internasional, dan hangatnya rumah.</p>
        </div>
      </section>

      <section className="bg-warm-800 text-warm-50 py-12 md:py-16 text-center" aria-labelledby="name-heading">
        <div className="container-wide max-w-2xl">
          <h2 id="name-heading" className="font-display font-bold text-display-md mb-6">Arti nama kami</h2>
          <p className="text-lg mb-2">
            <strong className="text-primary-300">Pawon</strong>, dari bahasa Jawa untuk dapur: memasak, kehangatan, dan kebersamaan.
          </p>
          <p className="text-lg">
            <strong className="text-secondary-300">Loka</strong>, tempat atau dunia di mana orang berkumpul.
          </p>
          <p className="font-display font-bold text-2xl md:text-3xl mt-8 text-balance">
            “Rasa yang lahir dari dapur penuh cerita.”
          </p>
        </div>
      </section>

      <section className="container-wide py-12 md:py-16 text-center">
        <Image src={piko('thankyou')} alt="" width={300} height={282} className="w-32 h-auto mx-auto mb-4" />
        <p className="mb-5 font-bold text-primary">Buka sejak September 2025</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/menu" className="btn btn-primary">Lihat menu</Link>
          <a href={RESTAURANT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Petunjuk arah</a>
        </div>
      </section>
    </div>
  )
}
