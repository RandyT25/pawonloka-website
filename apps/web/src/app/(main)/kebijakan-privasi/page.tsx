import type { Metadata } from 'next'
import { LegalPage } from '@/components/ui/LegalPage'
import { RESTAURANT } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi',
  description:
    'Kebijakan privasi PawonLoka menjelaskan data apa yang kami kumpulkan, cara kami menggunakannya, dan cara menghubungi kami jika ada pertanyaan.',
  alternates: { canonical: '/kebijakan-privasi/' },
}


export default function Page() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      sections={[
        ['Data yang kami terima', 'Formulir kontak di situs ini tidak menyimpan data. Isinya disusun menjadi pesan WhatsApp, dan kami baru menerimanya setelah Anda menekan kirim di WhatsApp, bersama nomor Anda.'],
        ['Untuk apa data dipakai', 'Hanya untuk membalas pesan, mengurus pesanan, dan menanggapi masukan Anda. Kami tidak menjual data Anda.'],
        ['Penyimpanan dan layanan pihak ketiga', 'Pesan WhatsApp diproses oleh WhatsApp. Pesan yang pernah dikirim lewat formulir sebelumnya tersimpan di layanan basis data Supabase. Situs ini menampilkan peta dari Google Maps dan dapat memakai alat statistik kunjungan. Layanan tersebut memiliki kebijakan privasinya sendiri.'],
        ['Menghapus data Anda', `Untuk melihat atau menghapus data Anda, hubungi kami di ${RESTAURANT.phone}.`],
      ]}
    />
  )
}
