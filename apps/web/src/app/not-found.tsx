import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap">
      <header>
        <h1 className="page">Halaman tidak ditemukan</h1>
        <p>Maaf, halaman yang kamu cari tidak ada atau sudah pindah. Yuk lanjut ke salah satu halaman ini.</p>
      </header>
      <div className="btns">
        <Link href="/" className="btn solid">Beranda</Link>
        <Link href="/menu/" className="btn">Menu</Link>
        <Link href="/kontak/" className="btn">Kontak</Link>
      </div>
    </main>
  )
}
