'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { GalleryImage } from '@/types'

type DisplayImage = { id: number; src: string; label: string; caption: string }

type Group = { title: string; grid: string; tile: (i: number) => string; photos: [file: string, label: string][] }

// Each group has its own shape: one big plate for food, a row of snacks, tall glasses for drinks
const GROUPS: Group[] = [
  {
    title: 'Dari dapur',
    grid: 'grid-cols-2 lg:grid-cols-3',
    tile: (i) => (i === 0 ? 'col-span-2 row-span-2' : i === 5 ? 'col-span-2 lg:col-span-1' : ''),
    photos: [
      ['ayam-taliwang', 'Ayam Bakar Taliwang'],
      ['ayam-kremes', 'Ayam Kremes'],
      ['sate-kambing', 'Sate Kambing'],
      ['sate-ayam', 'Sate Ayam'],
      ['sop-iga-kambing', 'Sop Iga Kambing'],
      ['tongseng-kambing', 'Tongseng Kambing'],
    ],
  },
  {
    title: 'Teman ngobrol',
    grid: 'grid-cols-2 sm:grid-cols-3',
    tile: (i) => (i === 0 ? 'col-span-2 sm:col-span-1' : ''),
    photos: [
      ['siomay-mentai', 'Siomay Ayam Mentai'],
      ['kentang-goreng', 'Kentang Goreng Homemade'],
      ['mac-and-cheese', 'Mac & Cheese'],
    ],
  },
  {
    title: 'Minuman',
    grid: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
    tile: (i) => (i === 0 ? 'col-span-2 lg:col-span-1' : ''),
    photos: [
      ['wedang-uwuh', 'Wedang Uwuh'],
      ['ronde', 'Ronde'],
      ['lemon-tea', 'Lemon Tea'],
      ['milo-dinosaur', 'Milo Dinosaur'],
      ['latte', 'Latte'],
    ],
  },
]

const own = ([file, label]: [string, string], i: number): DisplayImage => ({
  id: -(i + 1),
  src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/photos/${file}.jpg`,
  label,
  caption: '',
})
const OWN_PHOTOS = GROUPS.flatMap((g) => g.photos).map(own)

function toDisplay(img: GalleryImage, index: number): DisplayImage {
  return { id: img.id, src: img.url, label: img.alt_text ?? `Foto ${index + 1}`, caption: img.caption ?? '' }
}

export default function GaleriPage() {
  const [uploads, setUploads] = useState<DisplayImage[]>([])
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const supabase = useRef(createClient()).current

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .order('display_order')
      // Skip the stock placeholders that were seeded into the database
      const rows = ((data ?? []) as GalleryImage[]).filter((img) => !img.url.includes('unsplash.com'))
      setUploads(rows.map(toDisplay))
    }
    load()
  }, [supabase])

  // The viewer steps through every photo in the order it appears on the page
  const images = [...uploads, ...OWN_PHOTOS]

  const sections = [
    ...(uploads.length
      ? [{ title: 'Terbaru', grid: 'grid-cols-2 lg:grid-cols-3', tile: () => '', photos: uploads }]
      : []),
    ...GROUPS.map((g) => ({ ...g, photos: g.photos.map(([, label]) => OWN_PHOTOS.find((p) => p.label === label)!) })),
  ]

  const dialog = useRef<HTMLDialogElement>(null)
  const swipeStart = useRef(0)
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

      <div className="container-wide py-10 pb-20 space-y-16">
        {sections.map((section) => (
          <section key={section.title} aria-label={section.title}>
            <h2 className="font-display font-bold text-display-md text-primary border-b-4 border-primary pb-2 mb-5">
              {section.title}
            </h2>
            <ul className={`grid gap-x-4 gap-y-6 ${section.grid}`}>
              {section.photos.map((item, i) => (
                <li key={item.id} className={`flex ${section.tile(i)}`}>
                  <button className="flex flex-col w-full text-left cursor-pointer transition-transform active:scale-[0.98]" onClick={() => openLightbox(images.indexOf(item))}>
                    {/* The big tile stretches to the height of its two neighbours */}
                    <span className={`block relative w-full overflow-hidden rounded-md bg-warm-200 ${
                      section.title === 'Dari dapur' && i === 0 ? 'grow aspect-[4/3] lg:aspect-auto' : section.title === 'Minuman' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                    }`}>
                      <Image src={item.src} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 66vw" />
                    </span>
                    <span className="mt-2 font-bold text-warm-800">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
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
        className="lightbox w-full max-w-2xl bg-warm-900 text-white p-3 rounded-md backdrop:bg-black/85"
      >
        {lightboxIndex !== null && images[lightboxIndex] && (
          <>
            <div
              className="relative w-full aspect-[4/3] touch-pan-y select-none"
              onPointerDown={(e) => { swipeStart.current = e.clientX }}
              onPointerUp={(e) => {
                const dx = e.clientX - swipeStart.current
                if (Math.abs(dx) > 50) navigateLightbox(dx > 0 ? 'prev' : 'next')
              }}
            >
              <Image src={images[lightboxIndex].src} alt={images[lightboxIndex].label} fill className="object-contain" sizes="672px" draggable={false} />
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
