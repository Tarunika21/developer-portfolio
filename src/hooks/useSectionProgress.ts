import { useEffect, useState } from 'react'

/** Track the visible section without rewriting the URL or browser history. */
export function useSectionProgress(ids: readonly string[], prefix = '', fallback = ids[0] ?? '') {
  const [snapshot, setSnapshot] = useState({ current: fallback, progress: 0 })

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      const root = document.documentElement
      const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight)
      const progress = maxScroll > 0
        ? Math.max(0, Math.min(100, Math.round(window.scrollY / maxScroll * 100)))
        : 0
      // A section becomes current just below the sticky header.
      const threshold = Math.max(112, Math.min(200, window.innerHeight * 0.22))
      let current = fallback
      for (const id of ids) {
        const element = document.getElementById(prefix + id)
        if (element && element.getBoundingClientRect().top <= threshold) current = id
      }
      if (maxScroll > 0 && window.scrollY >= maxScroll - 3) {
        current = ids[ids.length - 1] ?? current
      }
      setSnapshot(previous => previous.current === current && previous.progress === progress
        ? previous
        : { current, progress })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    observer?.observe(document.body)
    schedule()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer?.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ids, prefix, fallback])

  return snapshot
}
