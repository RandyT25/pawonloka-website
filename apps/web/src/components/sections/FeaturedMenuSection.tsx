'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { fetchPosMenu, type PosItem, type PosMenu } from '@/lib/posMenu'
import { formatPrice } from '@/lib/utils'

const DISHES = ['Ayam Bakar taliwang', 'Nasi Goreng Ayam Kremes', 'Sop Ayam Pontianak', 'Sop Iga Kambing']
const DRINKS = ['Matcha', 'Milo Dinosaur', 'Latte', 'Thai Tea']

const key = (name: string) => name.trim().toLowerCase()

export function FeaturedMenuSection({ initialMenu = null }: { initialMenu?: PosMenu | null }) {
  const [items, setItems] = useState<PosItem[]>(initialMenu?.categories.flatMap((c) => c.items) ?? [])

  useEffect(() => {
    // If the POS cannot be reached, show no list rather than outdated prices
    fetchPosMenu()
      .then((menu) => setItems(menu.categories.flatMap((c) => c.items)))
      .catch(() => {})
  }, [])

  // tall: drinks use a 4:5 photo (<slug>-tall.webp in public/menu) so the whole glass shows
  const cards = (names: string[], tall = false) => (
    <div className={tall ? 'cards tall' : 'cards'}>
      {names.map((name) => {
        const item = items.find((i) => key(i.name) === key(name))
        return item && (
          <div className="card" key={item.id}>
            {/* eslint-disable-next-line @next/next/no-img-element -- remote POS photo, static export does not optimise it */}
            {(item.cardImage ?? item.image) && <img src={tall ? (item.cardImage ?? item.image)!.replace('-hot-card.webp', '-card.webp').replace('-card.webp', '-tall.webp') : (item.cardImage ?? item.image)!} alt={item.name} loading="lazy" />}
            <div>
              <b>{item.name}{item.temps && <small className="temps">{item.temps}</small>}</b>
              <span>{formatPrice(item.price)}</span>
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <>
      <section className="wrap" id="menu">
        <h2>Yang paling dicari</h2>
        {cards(DISHES)}
      </section>
      <section className="wrap">
        <h2>Teman ngobrol</h2>
        {cards(DRINKS, true)}
        <div className="all">
          <Link className="btn solid" href="/menu">Lihat menu lengkap</Link>
        </div>
      </section>
    </>
  )
}
