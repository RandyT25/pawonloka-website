import Link from 'next/link'

export function AboutPreviewSection() {
  return (
    <section className="wrap story" id="cerita">
      <div className="in">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export does not optimise it */}
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/piko/food.webp`} alt="PIKO" />
        <div>
          <h2>Halo, aku PIKO!</h2>
          <p>
            Teman kecil dari dapur PawonLoka, terinspirasi dari periuk tanah liat tradisional. PawonLoka lahir dari ide
            sederhana: menciptakan sesuatu yang menyenangkan, hangat, dan ramah di tempat yang kami sebut rumah, Jonggol.
          </p>
          <p>
            <Link className="btn" href="/tentang" style={{ marginTop: 14 }}>Baca cerita kami</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
