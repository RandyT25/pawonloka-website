'use client'

import { Fragment } from 'react'
import { useBusinessHours, type BusinessHour } from '@/hooks/useBusinessHours'

function groupHours(hours: BusinessHour[]) {
  const groups: { first: string; last: string; time: string }[] = []
  for (const { day, open, close, isOpen } of hours) {
    const time = isOpen ? `${open} – ${close}` : 'Tutup'
    const previous = groups[groups.length - 1]
    if (previous?.time === time) previous.last = day
    else groups.push({ first: day, last: day, time })
  }
  return groups
}

export function HoursList({ className }: { className?: string }) {
  const hours = useBusinessHours()
  return (
    <dl className={className}>
      {groupHours(hours).map(({ first, last, time }) => (
        <Fragment key={first}>
          <dt>{first === last ? first : `${first} – ${last}`}</dt>
          <dd className="tabular-nums">{time.replace(/:/g, '.')}</dd>
        </Fragment>
      ))}
    </dl>
  )
}
