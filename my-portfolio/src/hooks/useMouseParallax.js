import { useEffect } from 'react'

export function useMouseParallax(refs) {
  useEffect(() => {
    const handler = (e) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const dx = (e.clientX - cx) / cx
      const dy = (e.clientY - cy) / cy
      refs.forEach(({ el, depth }) => {
        if (!el || !el.current) return
        const tx = dx * depth * 30
        const ty = dy * depth * 20
        // Use the `translate` property (independent of `transform`)
        // so CSS animations on `rotate` / `transform` can compose freely.
        el.current.style.translate = `${tx}px ${ty}px`
      })
    }
    document.addEventListener('mousemove', handler)
    return () => document.removeEventListener('mousemove', handler)
  }, [refs])
}
