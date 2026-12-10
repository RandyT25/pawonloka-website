import { formatPrice } from '@/lib/utils'
import type { MenuItem } from '@/types'

type Props = { item: Pick<MenuItem, 'name' | 'description' | 'price' | 'badge_label'> }

/** One line on the menu board. Inherits text color, so it works on light and dark. */
export function MenuRow({ item }: Props) {
  return (
    <li className="py-3 break-inside-avoid">
      <div className="flex items-baseline gap-3">
        <h3 className="font-display text-xl font-bold capitalize">{item.name}</h3>
        <span className="flex-1 border-b-2 border-dotted border-current opacity-30" aria-hidden="true" />
        <span className="font-bold tabular-nums whitespace-nowrap">{formatPrice(item.price)}</span>
      </div>
      {(item.badge_label || item.description) && (
        <p className="mt-1 text-[0.95rem] opacity-85 max-w-prose">
          {item.badge_label && <strong className="mr-2">{item.badge_label}.</strong>}
          {item.description}
        </p>
      )}
    </li>
  )
}
