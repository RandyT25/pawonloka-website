'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { BUSINESS_HOURS } from '@/lib/constants'

export interface BusinessHour {
  day: string
  open: string
  close: string
  isOpen: boolean
}

export function useBusinessHours(): BusinessHour[] {
  const [hours, setHours] = useState<BusinessHour[]>([...BUSINESS_HOURS])
  const supabase = useRef(createClient()).current

  useEffect(() => {
    supabase
      .from('business_hours')
      .select('day_name, is_open, open_time, close_time, day_of_week')
      .order('day_of_week')
      .then(({ data }) => {
        if (!data || data.length === 0) return
        // Sort Monday-first (day_of_week 0=Sunday moves to end)
        const sorted = [...data].sort((a, b) => {
          const da = a.day_of_week === 0 ? 7 : a.day_of_week
          const db = b.day_of_week === 0 ? 7 : b.day_of_week
          return da - db
        })
        setHours(
          sorted.map((row) => ({
            day: row.day_name,
            open: (row.open_time ?? '08:00').slice(0, 5),
            close: (row.close_time ?? '22:00').slice(0, 5),
            isOpen: row.is_open,
          }))
        )
      })
  }, [supabase])

  return hours
}
