import { useSyncExternalStore } from 'react'
import { scrollToTarget } from './useSmoothScroll'

/*
 * Minimal hash router: project pages live at #/work/<slug>, everything else is the home page.
 * Hash URLs work on any static host (and in the single-file build) without server rewrites.
 */

const listeners = new Set()
let pendingTarget = null

const subscribe = (fn) => {
  listeners.add(fn)
  window.addEventListener('popstate', fn)
  window.addEventListener('hashchange', fn)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('popstate', fn)
    window.removeEventListener('hashchange', fn)
  }
}

const getHash = () => window.location.hash

export const projectHref = (slug) => `#/work/${slug}`

export function parseRoute(hash) {
  const m = hash.match(/^#\/work\/([\w-]+)\/?$/)
  return m ? { name: 'project', slug: m[1] } : { name: 'home' }
}

export function useRoute() {
  return parseRoute(useSyncExternalStore(subscribe, getHash))
}

/** Navigate to a hash route (pass '' for home). `target` is a section selector to land on afterwards. */
export function navigate(hash, target = null) {
  pendingTarget = target
  const url = hash || window.location.pathname + window.location.search
  window.history.pushState(null, '', url)
  listeners.forEach((fn) => fn())
}

/** Read and clear the section the home page should scroll to after a route change. */
export function takePendingTarget() {
  const t = pendingTarget
  pendingTarget = null
  return t
}

/** Scroll to a home-page section, returning to the home page first if on a project page. */
export function goToSection(target) {
  if (parseRoute(getHash()).name === 'home') scrollToTarget(target)
  else navigate('', target)
}
