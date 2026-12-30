import { useEffect, useState } from 'react'
import { SITE } from '../data/projects'

function formatTimeForZone(timeZone) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

export function useLocalClock(timeZone = SITE.timeZone) {
  const [time, setTime] = useState(() => formatTimeForZone(timeZone))

  useEffect(() => {
    setTime(formatTimeForZone(timeZone))
    const id = window.setInterval(() => setTime(formatTimeForZone(timeZone)), 1000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return time
}

// Backwards-compatible alias
export const useISTClock = useLocalClock