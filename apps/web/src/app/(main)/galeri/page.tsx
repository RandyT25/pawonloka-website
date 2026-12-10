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

// Stock illustrations, shown only until real photos are uploaded in the admin panel
const FALLBACK: DisplayImage[] = [
  { id: 1, src: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&h=600&fit=crop', label: 'Ayam panggang', caption: 'Foto ilustrasi', tall: true },
  { id: 2, src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop', label: 'Nasi goreng', caption: 'Foto ilustrasi', tall: false },
  { id: 3, src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop', label: 'Sate panggang', caption: 'Foto ilustrasi', tall: false },
  { id: 4, src: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&h=600&fit=crop', label: 'Ayam goreng renyah', caption: 'Foto ilustrasi', tall: true },
]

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
  const [images, setImages] = useState<DisplayImage[]>(FALLBACK)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const supabase = useRef(createClient()).current

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .order('display_order')
      if (data && data.length > 0) {
        setImages((data as GalleryImage[]).map(toDisplay))
      }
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
