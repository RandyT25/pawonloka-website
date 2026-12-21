// The POS is the single source for menu items and prices. This calls the same
// public, read-only function the POS customer ordering page uses.

export type PosItem = { id: string; name: string; price: number; description: string | null; badge_label: string | null; image: string | null }
export type PosCategory = { id: number; name: string; label: string; items: PosItem[] }
export type PosMenu = { categories: PosCategory[]; bestSellers: PosItem[] }

// POS category names shown in Indonesian. Anything not listed shows as typed in the POS.
const LABELS: Record<string, string> = {
  Drinks: 'Minuman',
  'Main Dishies': 'Hidangan Utama',
  Snacks: 'Snack',
  'Gen-Z Specials': 'Gen-Z Special',
}

// Sold at the till, but not something to browse on the website
const HIDDEN = ['es batu', 'take away box']

type Raw = {
  categories: { id: number; name: string; sort: number; visible: boolean | null }[]
  products: { sku: string; name: string; price: number; desc: string | null; image_url: string | null; cat: string; available: boolean | null }[]
  best_sellers: string[]
}

export async function fetchPosMenu(): Promise<PosMenu> {
  const url = process.env.NEXT_PUBLIC_POS_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_POS_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('POS settings are missing')

  const res = await fetch(`${url}/rest/v1/rpc/get_public_menu`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: '{}',
  })
  if (!res.ok) throw new Error(`POS menu request failed: ${res.status}`)
  const data: Raw = await res.json()

  const available = data.products.filter((p) => p.available !== false && !HIDDEN.includes(p.name.trim().toLowerCase()))
  const toItem = (p: Raw['products'][number]): PosItem => ({
    id: p.sku,
    name: p.name,
    price: p.price,
    description: p.desc || null,
    badge_label: null,
    image: p.image_url || null,
  })

  return {
    categories: data.categories
      .filter((c) => c.visible !== false)
      // Food before drinks (stable sort keeps the POS order otherwise)
      .sort((a, b) => Number(a.name === 'Drinks') - Number(b.name === 'Drinks'))
      .map((c) => ({
        id: c.id,
        name: c.name,
        label: LABELS[c.name] ?? c.name,
        items: available.filter((p) => p.cat === c.name).map(toItem),
      }))
      .filter((c) => c.items.length > 0),
    // Best sellers of the last 30 days, in order
    bestSellers: data.best_sellers.flatMap((sku) => available.filter((p) => p.sku === sku).map(toItem)),
  }
}

// Build-time fetch for static HTML: never fails the build, the browser fetches again as a fallback.
export async function fetchPosMenuForBuild(): Promise<PosMenu | null> {
  try {
    return await fetchPosMenu()
  } catch (e) {
    console.warn('[posMenu] build-time menu fetch skipped:', e instanceof Error ? e.message : e)
    return null
  }
}
