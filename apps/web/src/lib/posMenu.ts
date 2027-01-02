// The POS is the single source for menu items and prices. This calls the same
// public, read-only function the POS customer ordering page uses.

export type PosItem = { id: string; name: string; price: number; description: string | null; badge_label: string | null; image: string | null; cardImage: string | null; temps: string | null; icedImage: string | null }
export type PosCategory = { id: number; name: string; label: string; items: PosItem[] }
export type PosMenu = { categories: PosCategory[]; bestSellers: PosItem[] }

// POS category names shown in Indonesian. Anything not listed shows as typed in the POS.
const LABELS: Record<string, string> = {
  Drinks: 'Minuman',
  'Main Dishies': 'Hidangan Utama',
  Snacks: 'Snack',
  'Gen-Z Specials': 'Gen-Z Special',
}

// Website-only dish photos in public/menu (<slug>-card.webp 4:3, <slug>-thumb.webp square).
// They replace the POS photo for these dishes on the website, the POS itself is not touched.
const LOCAL_PHOTOS: Record<string, string> = {
  'ayam bakar': 'ayam-bakar',
  'ayam bakar taliwang': 'ayam-taliwang',
  'nasi goreng ayam kremes': 'nasi-goreng-ayam-kremes',
  'sop ayam pontianak': 'sop-ayam-pontianak',
  'mie goreng ayam': 'mie-goreng',
  cireng: 'cireng',
  mendoan: 'mendoan',
  'siomay ayam mentai': 'siomay-ayam',
  'pisang semut goreng': 'pisang-semut-goreng',
  'pisang coklat keju bakar': 'pisang-coklat-keju-bakar',
  'thai tea': 'thai-tea',
  matcha: 'matcha',
  'yuzu lychee': 'yuzu-lychee',
  'teh tawar': 'teh-tawar-hot',
  'teh manis': 'teh-manis-hot',
  ronde: 'ronde',
  'mac & cheese': 'mac-and-cheese',
  'sop iga kambing': 'sop-iga-kambing',
  'tongseng kambing': 'tongseng-kambing',
  'tongseng ayam': 'tongseng-kambing', // looks the same, owner OK
  'nasi goreng kambing': 'nasi-goreng-kambing',
  'nasi goreng telor': 'nasi-goreng-telor',
  'bihun goreng ayam': 'bihun-goreng',
  americano: 'americano',
  latte: 'latte-hot',
  'milo dinosaur': 'milo-dinosaur',
  'tengkleng rica': 'tengkleng-rica',
  'ayam kremes': 'ayam-kremes',
  'mie goreng telor': 'mie-goreng-telor',
  'sate kambing': 'sate-kambing',
  'wedang jahe': 'wedang-jahe',
  'wedang jahe susu': 'wedang-jahe-susu',
  'air mineral': 'air-mineral',
  'air hangat': 'air-hangat',
  'flavored coffee latte': 'aren-latte-hot',
  'caramel latte': 'caramel-latte-hot',
  'aren latte': 'aren-latte-hot',
  'butterscotch latte': 'butterscotch-latte-hot',
}

// Drinks whose main photo is the hot one, with a second photo of the iced version
const ICED_PHOTOS: Record<string, string> = {
  americano: '/menu/americano-iced-thumb.webp',
  latte: '/menu/latte-thumb.webp',
  'teh tawar': '/menu/teh-thumb.webp',
  'teh manis': '/menu/teh-thumb.webp',
  'caramel latte': '/menu/caramel-latte-thumb.webp',
  'aren latte': '/menu/aren-latte-thumb.webp',
  'butterscotch latte': '/menu/butterscotch-latte-thumb.webp',
  'flavored coffee latte': '/menu/aren-latte-thumb.webp',
}

// Dishes shown without a photo on the website (the POS keeps its own photo)
const NO_PHOTO = ['sate ayam', 'kentang goreng homemade', 'lemon tea', 'wedang uwuh']

// One POS item with a flavour choice, listed on the website as one drink per flavour (owner, 2 Jan 2027)
const FLAVORS: Record<string, string[]> = { 'flavored coffee latte': ['Caramel', 'Aren', 'Butterscotch'] }

// POS names are typed freely ("Bihun Goreng ayam", "Mie NYemek ayam"): show every word capitalised on the website
const titleCase = (s: string) => s.trim().toLowerCase().replace(/(^|\s)(\S)/g, (_, a, b) => a + b.toUpperCase())

// Sold at the till, but not something to browse on the website
// Yuzu Lemon: off the website while the last yuzu syrup is used up, then it leaves the POS (owner, 2 Jan 2027)
const HIDDEN = ['es batu', 'take away box', 'yuzu lemon']
// Whole POS categories kept off the website (owner, 1 Jan 2027)
const HIDDEN_CATS = ['Extra', 'Ice Cream', 'Frozen Food', 'Kerupuk']

type Raw = {
  categories: { id: number; name: string; sort: number; visible: boolean | null }[]
  products: { sku: string; name: string; price: number; desc: string | null; image_url: string | null; cat: string; available: boolean | null; linked_modifiers?: string[] | null }[]
  modifier_groups?: { id: string; options: { name: string }[]; linked_products?: string[] | null }[]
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

  const available = data.products.filter((p) => p.available !== false && !HIDDEN_CATS.includes(p.cat) && !HIDDEN.includes(p.name.trim().toLowerCase()))
  // "Panas / Dingin" comes from the POS options on each drink, same matching as the ordering page
  const temps = (p: Raw['products'][number]) => {
    const groups = (data.modifier_groups ?? []).filter((g) =>
      p.linked_modifiers?.length ? p.linked_modifiers.includes(g.id) : g.linked_products?.includes(p.sku))
    const names = groups.flatMap((g) => g.options.map((o) => o.name))
    return ['Panas', 'Dingin'].filter((t) => names.includes(t)).join(' / ') || null
  }
  // Only flavours the POS still offers
  const split = (p: Raw['products'][number]) => {
    const offered = (data.modifier_groups ?? []).filter((g) => g.linked_products?.includes(p.sku)).flatMap((g) => g.options.map((o) => o.name))
    const flavors = (FLAVORS[p.name.trim().toLowerCase()] ?? []).filter((f) => offered.includes(f))
    return flavors.length ? flavors.map((f) => ({ ...toItem({ ...p, name: `${f} Latte` }), id: `${p.sku}-${f}`, temps: temps(p) })) : [toItem(p)]
  }
  const toItem = (p: Raw['products'][number]): PosItem => {
    const name = p.name.trim().toLowerCase()
    const slug = LOCAL_PHOTOS[name]
    const own = NO_PHOTO.includes(name) ? null : p.image_url || null
    return {
      id: p.sku,
      name: titleCase(p.name),
      price: p.price,
      description: p.desc || null,
      badge_label: null,
      temps: temps(p),
      icedImage: ICED_PHOTOS[name] ?? null,
      image: slug ? `/menu/${slug}-thumb.webp` : own,
      cardImage: slug ? `/menu/${slug}-card.webp` : own,
    }
  }

  return {
    categories: data.categories
      .filter((c) => c.visible !== false)
      // Food before drinks (stable sort keeps the POS order otherwise)
      .sort((a, b) => Number(a.name === 'Drinks') - Number(b.name === 'Drinks'))
      .map((c) => ({
        id: c.id,
        name: c.name,
        label: LABELS[c.name] ?? c.name,
        items: available.filter((p) => p.cat === c.name).flatMap(split),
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
