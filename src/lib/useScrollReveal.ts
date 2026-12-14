import { useEffect, type RefObject } from 'react'

// Blocks that animate in. Atomic elements (cards, list items, forms) animate as one unit;
// containers only animate when they hold no smaller animated blocks.
const CANDIDATES = [
  'h1',
  'section:first-child p',
  '.max-w-3xl',
  'article',
  'li',
  'form',
  'table',
  'address',
  'img',
  'nav[aria-label="On this page"]',
  'div[class*="rounded-3xl"]',
  'div[class*="rounded-[2rem]"]',
  'a[class*="rounded-3xl"]',
].join(',')
const ATOMIC = 'article, li, form, table, address, a[class*="rounded-3xl"]'

/** Reveals content as it scrolls into view and hides it again once it leaves, so it replays on scroll back. */
export function useScrollReveal(root: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const container = root.current
    if (!container) return
    if (typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement
          if (e.isIntersecting) {
            // Coming from above the viewport (scrolling back up) slides down instead of up.
            el.dataset.revealDir = e.boundingClientRect.top < 0 ? 'down' : 'up'
            el.classList.add('is-revealed')
          } else {
            el.classList.remove('is-revealed')
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )

    const scan = () => {
      const all = Array.from(container.querySelectorAll<HTMLElement>(CANDIDATES))
      const kept = all.filter((el) => {
        const atomicAncestor = el.parentElement?.closest(ATOMIC)
        return !(atomicAncestor && container.contains(atomicAncestor))
      })
      const set = new Set(kept)
      const leaves = kept.filter((el) => !Array.from(el.querySelectorAll<HTMLElement>(CANDIDATES)).some((c) => set.has(c)))

      for (const el of leaves) {
        // Always (re)observe: an effect re-run creates a new observer, and observe() is idempotent.
        if (!el.dataset.reveal) {
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : []
          const index = Math.max(0, siblings.indexOf(el))
          el.dataset.reveal = el.tagName === 'IMG' ? 'zoom' : 'fade'
          el.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`)
        }
        // Content already on screen shows right away, even if observer callbacks are delayed.
        const r = el.getBoundingClientRect()
        if (r.bottom > 0 && r.top < window.innerHeight) el.classList.add('is-revealed')
        io.observe(el)
      }
    }

    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scan)
    }
    scan()
    const mo = new MutationObserver(schedule)
    mo.observe(container, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
      io.disconnect()
    }
  }, [root, key])
}
