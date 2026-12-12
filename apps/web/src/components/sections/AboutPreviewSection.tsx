import Link from 'next/link'

export function AboutPreviewSection() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="about-heading">
      <div className="container-wide grid gap-10 lg:grid-cols-2 lg:gap-20">
        <h2 id="about-heading" className="font-display font-bold text-display-lg text-warm-800">
          <dfn className="not-italic text-primary">Pawon</dfn> artinya dapur.<br />
          <dfn className="not-italic text-secondary">Loka</dfn> artinya tempat.
        </h2>
        <div className="max-w-prose text-lg text-warm-700 leading-relaxed">
          <p className="mb-4">
            Kami ingin menjadi dapur tempat berkumpul: keluarga duduk bersama, sahabat mampir sepulang kerja,
            dan tetangga di Citra Indah City punya meja yang selalu hangat.
          </p>
          <p className="mb-6">Masakannya terinspirasi dari rasa nusantara, dengan harga yang ramah.</p>
          <Link href="/tentang" className="inline-block py-2.5 font-bold text-primary underline underline-offset-4">Baca cerita kami</Link>
        </div>
      </div>
    </section>
  )
}
