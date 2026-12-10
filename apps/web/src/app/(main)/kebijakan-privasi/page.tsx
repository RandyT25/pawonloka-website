import type { Metadata } from 'next'
import { LegalPage } from '@/components/ui/LegalPage'
import { RESTAURANT } from '@/lib/constants'

export const metadata: Metadata = { title: 'Kebijakan Privasi' }

export default function Page() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      sections={[
        ['Data yang kami terima', 'Saat Anda mengisi formulir kontak, kami menerima nama dan pesan Anda, serta nomor WhatsApp, email, dan subjek jika Anda mengisinya.'],
        ['Untuk apa data dipakai', 'Hanya untuk membalas pesan, mengurus pesanan, dan menanggapi masukan Anda. Kami tidak menjual data Anda.'],
        ['Penyimpanan dan layanan pihak ketiga', 'Pesan disimpan di layanan basis data Supabase. Situs ini menampilkan peta dari Google Maps dan dapat memakai alat statistik kunjungan. Layanan tersebut memiliki kebijakan privasinya sendiri.'],
        ['Menghapus data Anda', `Untuk melihat atau menghapus data Anda, hubungi kami di ${RESTAURANT.phone}.`],
      ]}
    />
  )
}
