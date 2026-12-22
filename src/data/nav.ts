import { listPath } from '../lib/listings'
import { CATEGORIES, DEALS } from './catalog'

export interface NavLinkItem {
  label: string
  to: string
}

export interface NavItem {
  label: string
  to?: string
  /** Ενεργό όταν η διαδρομή ξεκινά με αυτό το πρόθεμα */
  match?: string
  children?: NavLinkItem[]
  all?: NavLinkItem
}

const dealMenu = (deal: 'sale' | 'rent'): NavItem => ({
  label: DEALS[deal].label,
  match: `/${DEALS[deal].slug}`,
  children: DEALS[deal].categories.map((c) => ({ label: CATEGORIES[c].label, to: listPath(deal, c) })),
  all: { label: deal === 'sale' ? 'Όλες οι πωλήσεις' : 'Όλες οι ενοικιάσεις', to: listPath(deal) },
})

export const NAV: NavItem[] = [
  { label: 'Αρχική', to: '/' },
  dealMenu('rent'),
  dealMenu('sale'),
  { label: 'Ανάθεση', to: '/anathesi' },
  { label: 'Ζήτηση', to: '/zitisi' },
  { label: 'Εταιρεία', to: '/etaireia' },
  { label: 'Στεγαστικό Δάνειο', to: '/stegastiko-daneio' },
  {
    label: 'Πληροφορίες',
    match: '/(epikoinonia|anakoinoseis)',
    children: [
      { label: 'Επικοινωνία', to: '/epikoinonia' },
      { label: 'Ανακοινώσεις', to: '/anakoinoseis' },
    ],
  },
]
