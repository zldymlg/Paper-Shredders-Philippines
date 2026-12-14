import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const LEGACY_LIST = '/list_of_all_paper_shredders'

function currentPath() {
  let p = window.location.pathname
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length)
  p = p.replace(/\.html$/, '').replace(/\/+$/, '')
  return p || '/'
}

function isSafeInternal(to: string) {
  const pathOnly = to.split(/[?#]/)[0] ?? ''
  return pathOnly.startsWith('/') && !pathOnly.startsWith('//') && !pathOnly.startsWith('/\\') && !pathOnly.includes('\\')
}

const RouterContext = createContext<{ path: string; navigate: (to: string, opts?: { replace?: boolean }) => void }>({
  path: '/',
  navigate: () => {},
})

export function href(to: string) {
  if (!isSafeInternal(to)) return `${BASE}/`
  const pathOnly = to.split(/[?#]/)[0] || '/'
  return `${BASE}${pathOnly}`
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onPop = () => setPath(currentPath())
    window.addEventListener('popstate', onPop)
    const hash = window.location.hash.slice(1)
    if (hash) document.getElementById(decodeURIComponent(hash))?.scrollIntoView()
    const clean = currentPath()
    const normalized = `${href(clean)}${window.location.search}${window.location.hash}`
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
    if (current !== normalized) window.history.replaceState({}, '', normalized)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (path !== LEGACY_LIST) return
    window.history.replaceState({}, '', href('/paper-shredders-list'))
    setPath('/paper-shredders-list')
  }, [path])

  const navigate = useCallback((to: string, opts?: { replace?: boolean }) => {
    if (!isSafeInternal(to)) return
    const url = new URL(to, window.location.origin)
    const next = url.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
    const dest = `${href(next)}${url.search}${url.hash}`
    if (next !== path) {
      window.history[opts?.replace ? 'replaceState' : 'pushState']({}, '', dest)
      setPath(next)
    } else if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== dest) {
      window.history.replaceState({}, '', dest)
    }
    requestAnimationFrame(() => {
      if (url.hash) document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
      else if (next !== path) window.scrollTo({ top: 0 })
    })
  }, [path])

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    if (!isSafeInternal(to)) return
    e.preventDefault()
    navigate(to)
  }
  const rel = rest.target === '_blank' ? 'noopener noreferrer' : rest.rel
  return (
    <a {...rest} href={href(to)} rel={rel} onClick={handle}>
      {children}
    </a>
  )
}
