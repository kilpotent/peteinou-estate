export type DealKey = 'sale' | 'rent'

export type CategoryKey =
  | 'apartments'
  | 'houses'
  | 'plots'
  | 'land'
  | 'commercial'
  | 'storage'
  | 'industrial'
  | 'seaside'
  | 'parking'
  | 'investment'

export interface Listing {
  /** Αριθμός αγγελίας. Εμφανίζεται ως κωδικός «ΜΠ» + id (π.χ. ΜΠ1016). */
  id: number
  deal: DealKey
  category: CategoryKey
  /** Ημερομηνία καταχώρησης ΕΕΕΕ-ΜΜ-ΗΗ */
  date: string
  title: string
  location: string
  /** Σε € (για ενοικίαση: ανά μήνα). null = «Κατόπιν επικοινωνίας» */
  price: number | null
  area?: number
  plot?: number
  bedrooms?: number
  bathrooms?: number
  floor?: string
  year?: number
  energy?: string
  heating?: string
  features?: string[]
  description?: string
  images: string[]
}

export interface Announcement {
  date: string
  tag?: string
  title: string
  body: string
}
