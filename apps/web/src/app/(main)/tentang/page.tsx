import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Tentang Kami – Cerita PawonLoka dan PIKO',
  description:
    'Kenali cerita PawonLoka dan maskot PIKO: akar masakan Indonesia dari Jawa dan Manado, sentuhan Belgia, dan hangatnya suasana rumah di Jonggol.',
  alternates: { canonical: '/tentang/' },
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
    <>
      <header className="wrap">
        <div className="frame">
          <div>
            <h1>Halo, aku PIKO!</h1>
            <p>
              <b lang="en">Little Pot. Big Warmth.</b>
              <br />
              Teman kecil dari dapur PawonLoka, terinspirasi dari periuk tanah liat tradisional: pertemuan tradisi,
              kepribadian, dan kehangatan.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export does not optimise it */}
          <img className="piko" src={piko('happy')} alt="PIKO, maskot PawonLoka: periuk tanah liat dengan ikat kepala batik" />
        </div>
      </header>

      <section className="wrap" aria-label="Tugas PIKO">
        <div className="roles">
          {roles.map(({ pose, title, body }) => (
            <div key={pose} className="box">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export does not optimise it */}
              <img src={piko(pose)} alt="" />
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <h2>Cerita kami</h2>
        <div className="prose">
          <p>
            PawonLoka lahir dari ide sederhana: menciptakan sesuatu yang menyenangkan, hangat, dan ramah di tempat yang
            kami sebut rumah, Jonggol.
          </p>
          <p>
            Terinspirasi dari perpaduan warisan Indonesia dan pengaruh Eropa, kami mempertemukan dua dunia kuliner,
            dan ingin keduanya duduk berdampingan dengan nyaman.
          </p>
        </div>
        <div className="worlds">
          {worlds.map(({ title, body }) => (
            <div key={title} className="box">
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className="prose" style={{ marginTop: 22 }}>
          <p>
            Orang dewasa bisa menikmati rasa nusantara, sementara anak-anak dan generasi muda menemukan comfort food
            Barat yang mereka suka.
          </p>
          <p>
            Niat kami bukan sekadar membuka satu restoran lagi. Kami ingin membuat tempat di lingkungan ini di mana
            keluarga, teman, dan warga sekitar bisa menikmati makanan enak, merasa nyaman, dan membuat kenangan bersama.
          </p>
          <p><b>Akar Indonesia, inspirasi internasional, dan hangatnya rumah.</b></p>
        </div>
      </section>

      <section className="wrap">
        <div className="name">
          <h2>Arti nama kami</h2>
          <p><b>Pawon</b>, dari bahasa Jawa untuk dapur: memasak, kehangatan, dan kebersamaan.</p>
          <p><b>Loka</b>, tempat atau dunia di mana orang berkumpul.</p>
          <q>Rasa yang lahir dari dapur penuh cerita.</q>
        </div>
        <p className="all">
          <b>Buka sejak September 2025</b>
          <br />
          <br />
          <Link className="btn solid" href="/menu">Lihat menu</Link>
        </p>
      </section>
    </>
  )
}
