import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Renders children only once the section scrolls near the viewport, so
    below-fold content doesn't pay render/hydration cost on first load.
    Anchor links still work: when the URL hash matches `id`, the section
    mounts synchronously on the first render (ScrollManager can scroll to
    it), and the generous rootMargin mounts content well before it becomes
    visible, so scrolling never shows empty space. */
export function LazySection({ id, children }: { id?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState<boolean>(
    () => !!(id && typeof window !== 'undefined' && window.location.hash === `#${id}`),
  )

  useEffect(() => {
    if (mounted) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true)
          io.disconnect()
        }
      },
      { rootMargin: '1400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [mounted])

  return (
    // Placeholder height keeps unmounted sections stacked in document flow
    // (so the observer fires progressively, not all at once). The estimate is
    // replaced by real height while still far below the viewport, so the
    // swap is never visible. The id lives on the child section - the hash
    // check above already mounts it synchronously, so anchors keep working
    // without duplicating ids.
    <div ref={ref} style={mounted ? undefined : { minHeight: '500px' }}>
      {mounted ? children : null}
    </div>
  )
}
