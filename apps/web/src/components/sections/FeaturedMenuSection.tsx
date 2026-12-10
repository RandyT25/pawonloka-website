'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MenuRow } from '@/components/ui/MenuRow'
import { fetchPosMenu, type PosItem } from '@/lib/posMenu'

export function FeaturedMenuSection() {
  const [items, setItems] = useState<PosItem[]>([])

  useEffect(() => {
    // If the POS cannot be reached, show no list rather than outdated prices
    fetchPosMenu()
      .then((menu) => setItems(menu.bestSellers.slice(0, 6)))
      .catch(() => {})
  }, [])

  return (
    <section className="bg-warm-800 text-warm-50 py-16 md:py-24" aria-labelledby="favorites-heading">
      <div className="container-wide">
        <h2 id="favorites-heading" className="font-display font-bold text-display-lg mb-8">Favorit di warung kami</h2>
        <ul className="grid md:grid-cols-2 gap-x-16 gap-y-2">
          {items.map((item) => <MenuRow key={item.id} item={item} />)}
        </ul>
        <Link href="/menu" className="btn mt-10 bg-accent text-accent-foreground hover:bg-accent-light">
          Lihat menu lengkap
        </Link>
      </div>
    </section>
  )
}
