'use client'

import { useEffect, useState } from 'react'

// Tall spacer that gives the page something to scroll, which in turn
// rotates the attractor. With the background off there's nothing to
// rotate, so the runway disappears and the page stops scrolling.
export default function ScrollRunway() {
  const [bgOn, setBgOn] = useState(false)

  useEffect(() => {
    try {
      setBgOn(localStorage.getItem('bg') === 'on')
    } catch {}
    const onBg = (ev: Event) => {
      const next = (ev as CustomEvent<boolean>).detail
      setBgOn(next)
      if (!next) window.scrollTo(0, 0)
    }
    window.addEventListener('site-bg', onBg)
    return () => window.removeEventListener('site-bg', onBg)
  }, [])

  if (!bgOn) return null
  return <div aria-hidden="true" className="h-[400vh]" />
}
