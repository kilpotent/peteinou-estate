import { CATEGORIES, CATEGORY_KEYS, DEALS } from '../data/catalog'
import { LISTINGS } from '../data/listings'
import type { CategoryKey, DealKey, Listing } from '../types'
import { listingCode, norm, parseDate } from './format'

export const byDateDesc = (a: Listing, b: Listing) =>
  parseDate(b.date).getTime() - parseDate(a.date).getTime() || b.id - a.id

export const recentListings = (n = 5) => [...LISTINGS].sort(byDateDesc).slice(0, n)

export const findListing = (id: number) => LISTINGS.find((l) => l.id === id)

/* ---------- URLs ---------- */

export function listPath(deal?: DealKey | null, cat?: CategoryKey | null): string {
  const base = deal ? `/${DEALS[deal].slug}` : '/akinita'
  return base + (cat ? `/${CATEGORIES[cat].slug}` : '')
}

export const propertyPath = (l: Pick<Listing, 'id'>) => `/akinito/${l.id}`

export const categoryFromSlug = (slug?: string): CategoryKey | undefined =>
  slug ? CATEGORY_KEYS.find((k) => CATEGORIES[k].slug === slug) : undefined

/** Κατηγορίες που ισχύουν για μια συναλλαγή (ή όλες) */
export const categoriesFor = (deal?: DealKey | null): CategoryKey[] => (deal ? DEALS[deal].categories : CATEGORY_KEYS)

/* ---------- Φίλτρα ---------- */

export interface Criteria {
  deal?: DealKey | null
  cat?: CategoryKey | null
  q?: string
  pmin?: number | null
  pmax?: number | null
  amin?: number | null
  amax?: number | null
}

export const SORTS = [
  { value: 'newest', label: 'Νεότερες πρώτα' },
  { value: 'price-asc', label: 'Τιμή: χαμηλή → υψηλή' },
  { value: 'price-desc', label: 'Τιμή: υψηλή → χαμηλή' },
  { value: 'area-desc', label: 'Εμβαδόν: μεγαλύτερο πρώτα' },
] as const

export type SortKey = (typeof SORTS)[number]['value']

const sorters: Record<SortKey, (a: Listing, b: Listing) => number> = {
  newest: byDateDesc,
  'price-asc': (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
  'price-desc': (a, b) => (b.price ?? -1) - (a.price ?? -1),
  'area-desc': (a, b) => (b.area ?? 0) - (a.area ?? 0),
}

export function filterListings(c: Criteria, sort: SortKey = 'newest'): Listing[] {
  const words = norm(c.q?.trim() ?? '')
    .split(/\s+/)
    .filter(Boolean)
  return LISTINGS.filter((l) => {
    if (c.deal && l.deal !== c.deal) return false
    if (c.cat && l.category !== c.cat) return false
    if (words.length) {
      const cat = CATEGORIES[l.category]
      const hay = norm(
        [l.id, listingCode(l), l.title, l.location, cat.single, cat.label, ...(l.features ?? [])].join(' '),
      )
      if (!words.every((w) => hay.includes(w))) return false
    }
    if (c.pmin != null && (l.price == null || l.price < c.pmin)) return false
    if (c.pmax != null && (l.price == null || l.price > c.pmax)) return false
    if (c.amin != null && (l.area ?? 0) < c.amin) return false
    if (c.amax != null && (l.area ?? 0) > c.amax) return false
    return true
  }).sort(sorters[sort])
}

export function similarListings(l: Listing, n = 3): Listing[] {
  const others = LISTINGS.filter((x) => x.id !== l.id && x.deal === l.deal)
  const same = others.filter((x) => x.category === l.category).sort(byDateDesc)
  const rest = others.filter((x) => x.category !== l.category).sort(byDateDesc)
  return [...same, ...rest].slice(0, n)
}
