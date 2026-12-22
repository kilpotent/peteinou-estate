import type { CategoryKey, DealKey } from '../types'

interface DealInfo {
  label: string
  single: string
  /** Ρήμα για την αναζήτηση της αρχικής: «Θέλω να …» */
  verb: string
  slug: string
  categories: CategoryKey[]
}

interface CategoryInfo {
  label: string
  single: string
  /** Μορφή για την πρόταση αναζήτησης: «Θέλω να αγοράσω …» */
  phrase: string
  slug: string
}

export const DEALS: Record<DealKey, DealInfo> = {
  sale: {
    label: 'Πωλήσεις',
    single: 'Πώληση',
    verb: 'αγοράσω',
    slug: 'poliseis',
    categories: ['apartments', 'houses', 'plots', 'land', 'commercial', 'storage', 'industrial', 'seaside', 'parking', 'investment'],
  },
  rent: {
    label: 'Ενοικιάσεις',
    single: 'Ενοικίαση',
    verb: 'νοικιάσω',
    slug: 'enoikiaseis',
    categories: ['apartments', 'houses', 'commercial'],
  },
}

export const DEAL_KEYS: DealKey[] = ['sale', 'rent']

export const CATEGORIES: Record<CategoryKey, CategoryInfo> = {
  apartments: { label: 'Διαμερίσματα', single: 'Διαμέρισμα', phrase: 'διαμέρισμα', slug: 'diamerismata' },
  houses: { label: 'Μονοκατοικίες', single: 'Μονοκατοικία', phrase: 'μονοκατοικία', slug: 'monokatoikies' },
  plots: { label: 'Οικόπεδα', single: 'Οικόπεδο', phrase: 'οικόπεδο', slug: 'oikopeda' },
  land: { label: 'Αγροτεμάχια', single: 'Αγροτεμάχιο', phrase: 'αγροτεμάχιο', slug: 'agrotemaxia' },
  commercial: {
    label: 'Επαγγελματικοί χώροι - Καταστήματα - Γραφεία',
    single: 'Επαγγελματικός χώρος',
    phrase: 'επαγγελματικό χώρο',
    slug: 'epaggelmatikoi-xoroi',
  },
  storage: { label: 'Αποθήκες', single: 'Αποθήκη', phrase: 'αποθήκη', slug: 'apothikes' },
  industrial: {
    label: 'Βιομηχανικά - Βιοτεχνικά',
    single: 'Βιομηχανικό - Βιοτεχνικό',
    phrase: 'βιομηχανικό ακίνητο',
    slug: 'viomixanika',
  },
  seaside: { label: 'Παραθαλάσσια', single: 'Παραθαλάσσιο', phrase: 'παραθαλάσσιο', slug: 'parathalassia' },
  parking: { label: 'Θέσεις Στάθμευσης', single: 'Θέση στάθμευσης', phrase: 'θέση στάθμευσης', slug: 'theseis-stathmeusis' },
  investment: { label: 'Επενδυτικά', single: 'Επενδυτικό', phrase: 'επενδυτικό ακίνητο', slug: 'ependytika' },
}

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[]
