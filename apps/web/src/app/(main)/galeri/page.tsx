'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { GalleryImage } from '@/types'

type DisplayImage = {
  id: number
  src: string
  label: string
  caption: string
  tall: boolean
}

const PHOTOS: [file: string, label: string, tall?: boolean][] = [
  ['ayam-kremes', 'Ayam Kremes'],
  ['siomay-mentai', 'Siomay Ayam Mentai', true],
  ['sate-kambing', 'Sate Kambing'],
  ['sop-iga-kambing', 'Sop Iga Kambing'],
  ['ayam-taliwang', 'Ayam Bakar Taliwang'],
  ['wedang-uwuh', 'Wedang Uwuh'],
  ['sate-ayam', 'Sate Ayam'],
  ['ronde', 'Ronde'],
  ['tongseng-kambing', 'Tongseng Kambing'],
  ['lemon-tea', 'Lemon Tea'],
  ['mac-and-cheese', 'Mac & Cheese'],
  ['milo-dinosaur', 'Milo Dinosaur'],
  ['kentang-goreng', 'Kentang Goreng Homemade'],
  ['latte', 'Latte'],
]

// PawonLoka's own photos. Anything uploaded in the admin panel is shown first.
const OWN_PHOTOS: DisplayImage[] = PHOTOS.map(([file, label, tall], i) => ({
  id: -(i + 1),
  src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/photos/${file}.jpg`,
  label,
  caption: '',
  tall: tall ?? false,
}))

function toDisplay(img: GalleryImage, index: number): DisplayImage {
  return {
    id: img.id,
    src: img.url,
    label: img.alt_text ?? `Foto ${index + 1}`,
    caption: img.caption ?? '',
    tall: img.is_featured,
  }
}

export default function GaleriPage() {
  const [images, setImages] = useState<DisplayImage[]>(OWN_PHOTOS)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const supabase = useRef(createClient()).current

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .order('display_order')
      // Skip the stock placeholders that were seeded into the database
      const uploads = ((data ?? []) as GalleryImage[]).filter((img) => !img.url.includes('unsplash.com'))
      setImages([...uploads.map(toDisplay), ...OWN_PHOTOS])
    }
    load()
  }, [supabase])

  const dialog = useRef<HTMLDialogElement>(null)
  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    dialog.current?.showModal()
  }
  const closeLightbox = () => dialog.current?.close()

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null) return
    const newIndex = direction === 'prev'
      ? (lightboxIndex - 1 + images.length) % images.length
      : (lightboxIndex + 1) % images.length
    setLightboxIndex(newIndex)
  }

  return (
    <>
      <div className="container-wide pt-28 md:pt-32">
        <h1 className="font-display font-extrabold text-display-xl text-warm-800">Galeri</h1>
      </div>

      {/* Gallery Grid */}
      <div className="py-8 pb-20">
        <div className="container-wide">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((item, index) => (
              <button
                key={item.id}
                className="block w-full break-inside-avoid rounded-md overflow-hidden cursor-pointer"
                onClick={() => openLightbox(index)}
                aria-label={`Lihat foto: ${item.label}`}
              >
                <span className="block relative" style={{ aspectRatio: item.tall ? '3/4' : '4/3' }}>
                  <Image src={item.src} alt={item.label} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Native <dialog>: Escape closes it and focus stays inside */}
      <dialog
        ref={dialog}
        aria-label="Foto galeri"
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => e.target === e.currentTarget && closeLightbox()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') navigateLightbox('prev')
          if (e.key === 'ArrowRight') navigateLightbox('next')
        }}
        className="w-full max-w-2xl bg-warm-900 text-white p-3 rounded-md backdrop:bg-black/85"
      >
        {lightboxIndex !== null && images[lightboxIndex] && (
          <>
            <div className="relative w-full aspect-[4/3]">
              <Image src={images[lightboxIndex].src} alt={images[lightboxIndex].label} fill className="object-contain" sizes="672px" />
            </div>
            <p className="mt-3 font-bold">{images[lightboxIndex].label}</p>
            <p className="text-sm text-warm-300">{images[lightboxIndex].caption}</p>
          </>
        )}
        <div className="flex justify-between mt-3">
          <button onClick={() => navigateLightbox('prev')} className="p-3 cursor-pointer" aria-label="Foto sebelumnya"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={closeLightbox} className="p-3 cursor-pointer" aria-label="Tutup"><X className="w-6 h-6" /></button>
          <button onClick={() => navigateLightbox('next')} className="p-3 cursor-pointer" aria-label="Foto berikutnya"><ChevronRight className="w-6 h-6" /></button>
        </div>
      </dialog>
    </>
  )
}
