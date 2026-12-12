import { formatPrice } from '@/lib/utils'
import type { MenuItem } from '@/types'

type Props = {
  item: Pick<MenuItem, 'name' | 'description' | 'price' | 'badge_label'> & { image?: string | null }
  /** Keep a photo column, empty when the dish has no photo, so names stay aligned */
  photoSlot?: boolean
}

/** One line on the menu board. Inherits text color, so it works on light and dark. */
export function MenuRow({ item, photoSlot }: Props) {
  return (
    <li className="py-3 break-inside-avoid flex items-center gap-3">
      {photoSlot && (
        <span className="w-14 sm:w-16 shrink-0">
          {item.image && (
            // eslint-disable-next-line @next/next/no-img-element -- remote POS photo, static export does not optimise it
            <img src={item.image} alt="" loading="lazy" width={64} height={64} className="w-14 h-14 sm:w-16 sm:h-16 rounded-md object-cover" />
          )}
        </span>
      )}
      <div className="flex-1 min-w-0">
      <div className="flex items-baseline gap-3">
        <h3 className="font-display text-lg sm:text-xl font-bold capitalize">{item.name}</h3>
        <span className="flex-1 sm:border-b-2 border-dotted border-current opacity-30" aria-hidden="true" />
        <span className="font-bold tabular-nums whitespace-nowrap">{formatPrice(item.price)}</span>
      </div>
      {(item.badge_label || item.description) && (
        <p className="mt-1 text-[0.95rem] opacity-85 max-w-prose">
          {item.badge_label && <strong className="mr-2">{item.badge_label}.</strong>}
          {item.description}
        </p>
      )}
      </div>
    </li>
  )
}
