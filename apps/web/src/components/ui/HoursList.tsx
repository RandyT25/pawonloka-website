'use client'

import { useBusinessHours } from '@/hooks/useBusinessHours'

export function HoursList({ className }: { className?: string }) {
  const hours = useBusinessHours()
  return (
    <dl className={className}>
      {hours.map(({ day, open, close, isOpen }) => (
        <div key={day} className="flex justify-between gap-4 py-1">
          <dt>{day}</dt>
          <dd className="tabular-nums">{isOpen ? `${open} – ${close}` : 'Tutup'}</dd>
        </div>
      ))}
    </dl>
  )
}
