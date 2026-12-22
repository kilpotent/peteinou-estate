import type { Listing } from '../types'

export const nf = new Intl.NumberFormat('el-GR')

export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function daysAgo(iso: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((today.getTime() - parseDate(iso).getTime()) / 864e5)
}

export function relDate(iso: string): string {
  const n = daysAgo(iso)
  if (n <= 0) return 'Σήμερα'
  if (n === 1) return 'Χθες'
  if (n < 7) return `Πριν από ${n} ημέρες`
  return parseDate(iso).toLocaleDateString('el-GR', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const isNew = (l: Listing) => daysAgo(l.date) < 7

/** Χωρίς τόνους, πεζά: για αναζήτηση */
export const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/** Κεφαλαία χωρίς τόνους (σωστή ελληνική τυπογραφία) */
export const upperGr = (s: string) => norm(s).toUpperCase()

export const listingCode = (l: Pick<Listing, 'id'>) => `ΜΠ${l.id}`

export function priceParts(l: Listing): { amount: string; suffix: string } {
  if (l.price == null) return { amount: 'Κατόπιν επικοινωνίας', suffix: '' }
  return { amount: `${nf.format(l.price)} €`, suffix: l.deal === 'rent' ? '/μήνα' : '' }
}

export const paragraphs = (s = '') => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

export const telHref = (tel: string) => `tel:${tel}`
