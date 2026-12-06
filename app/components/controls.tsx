'use client'

import { useEffect, useState } from 'react'
import SpeedDial from 'app/components/speed-dial'

// Top-right control cluster: speed dial (optional), background on/off,
// plus theme and font toggles. Preferences persist in localStorage.
export default function Controls({ showDial = true }: { showDial?: boolean }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('light')
  const [font, setFont] = useState<'sans' | 'serif'>('serif')
  const [bgOn, setBgOn] = useState(false)

  useEffect(() => {
    const el = document.documentElement
    setTheme(el.dataset.theme === 'light' ? 'light' : 'dark')
    setFont(el.dataset.font === 'serif' ? 'serif' : 'sans')
    try {
      setBgOn(localStorage.getItem('bg') === 'on')
    } catch {}
  }, [])

  const toggleBg = () => {
    const next = !bgOn
    setBgOn(next)
    try {
      localStorage.setItem('bg', next ? 'on' : 'off')
    } catch {}
    window.dispatchEvent(new CustomEvent('site-bg', { detail: next }))
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {}
    window.dispatchEvent(new CustomEvent('site-theme', { detail: next }))
  }

  const toggleFont = () => {
    const next = font === 'sans' ? 'serif' : 'sans'
    setFont(next)
    document.documentElement.dataset.font = next
    try {
      localStorage.setItem('font', next)
    } catch {}
  }

  const btn =
    'ctrl flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[13px] transition-transform hover:scale-105'

  return (
    <div className="controls fixed bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-row items-center gap-2 md:bottom-auto md:left-auto md:right-6 md:top-6 md:translate-x-0 md:items-start">
      {showDial && bgOn && <SpeedDial />}
      <button
        type="button"
        onClick={toggleBg}
        className={btn}
        aria-label={`Turn background ${bgOn ? 'off' : 'on'}`}
        title={bgOn ? 'Turn background off' : 'Turn background on'}
      >
        {bgOn ? (
          // sparkles / animation on
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
            <circle cx="12" cy="12" r="2.5" />
          </svg>
        ) : (
          // crossed out
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="2.5" />
            <path d="M4 4l16 16" />
          </svg>
        )}
      </button>
      <button
        type="button"
        onClick={toggleTheme}
        className={btn}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      >
        {theme === 'dark' ? (
          // sun
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        ) : (
          // moon
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
          </svg>
        )}
      </button>
      <button
        type="button"
        onClick={toggleFont}
        className={btn}
        aria-label={`Switch to ${font === 'sans' ? 'serif' : 'sans-serif'} font`}
        title={font === 'sans' ? 'Serif font' : 'Sans-serif font'}
        style={{
          fontFamily:
            font === 'sans'
              ? "'Lora Variable', Georgia, serif"
              : "-apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <span className="leading-none">Aa</span>
      </button>
    </div>
  )
}
