import { useEffect, useState } from 'react'

/**
 * Красная линия разреза вдоль левого края коврика: отмечает, сколько
 * страницы прочитано. Уважает prefers-reduced-motion, потому что это
 * не анимация, а прямая связь с прокруткой.
 */
export function Cutter() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="cutter" aria-hidden="true">
      <i style={{ transform: `scaleY(${progress})` }} />
    </div>
  )
}
