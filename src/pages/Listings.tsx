import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { EmptyState } from '../components/Blocks'
import { ListingCard } from '../components/ListingCard'
import { PageHero, Seo, type Crumb } from '../components/PageHead'
import { CATEGORIES, DEALS } from '../data/catalog'
import { LISTINGS } from '../data/listings'
import { upperGr } from '../lib/format'
import { categoriesFor, categoryFromSlug, filterListings, listPath, SORTS, type SortKey } from '../lib/listings'
import type { CategoryKey, DealKey } from '../types'
import NotFound from './NotFound'

const TEXT_KEYS = ['q', 'pmin', 'pmax', 'amin', 'amax'] as const
type TextKey = (typeof TEXT_KEYS)[number]
type Drafts = Record<TextKey, string>

const draftsFrom = (params: URLSearchParams) =>
  Object.fromEntries(TEXT_KEYS.map((k) => [k, params.get(k) ?? ''])) as Drafts

export default function Listings({ deal }: { deal?: DealKey }) {
  const { cat: catSlug } = useParams()
  const { pathname } = useLocation()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const timers = useRef<Partial<Record<TextKey, ReturnType<typeof setTimeout>>>>({})

  // Τα πεδία κειμένου κρατούν ό,τι πληκτρολογείται και το γράφουν στο URL λίγο μετά
  const [drafts, setDrafts] = useState<Drafts>(() => draftsFrom(params))
  const paramStr = params.toString()
  const [seen, setSeen] = useState(paramStr)
  if (seen !== paramStr) {
    // Το URL άλλαξε απ' έξω (π.χ. σύνδεσμος του μενού): τα πεδία ακολουθούν
    setSeen(paramStr)
    setDrafts((d) => {
      const next = { ...d }
      let changed = false
      for (const k of TEXT_KEYS) {
        const p = params.get(k) ?? ''
        if (d[k].trim() !== p) {
          next[k] = p
          changed = true
        }
      }
      return changed ? next : d
    })
  }

  useEffect(() => {
    const t = timers.current
    return () => Object.values(t).forEach(clearTimeout)
  }, [pathname])

  const setParam = useCallback(
    (k: string, v: string) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (v.trim()) next.set(k, v.trim())
          else next.delete(k)
          return next
        },
        { replace: true, preventScrollReset: true },
      )
    },
    [setParams],
  )

  const onType = (k: TextKey, v: string) => {
    setDrafts((d) => ({ ...d, [k]: v }))
    clearTimeout(timers.current[k])
    timers.current[k] = setTimeout(() => setParam(k, v), 220)
  }

  const cat = categoryFromSlug(catSlug)
  if (catSlug && (!cat || (deal && !DEALS[deal].categories.includes(cat)))) return <NotFound />

  const num = (k: TextKey) => {
    const v = params.get(k)
    if (!v) return null
    const n = Number(v.replace(',', '.'))
    return Number.isFinite(n) ? n : null
  }
  const sortParam = params.get('sort')
  const sort: SortKey = SORTS.some((s) => s.value === sortParam) ? (sortParam as SortKey) : 'newest'
  const items = filterListings(
    { deal, cat, q: params.get('q') ?? '', pmin: num('pmin'), pmax: num('pmax'), amin: num('amin'), amax: num('amax') },
    sort,
  )

  /** Αλλαγή συναλλαγής / κατηγορίας: νέα διεύθυνση, με τα υπόλοιπα φίλτρα όπως είναι */
  const go = (d?: DealKey | null, c?: CategoryKey | null) => {
    Object.values(timers.current).forEach(clearTimeout)
    const next = new URLSearchParams()
    TEXT_KEYS.forEach((k) => drafts[k].trim() && next.set(k, drafts[k].trim()))
    if (sort !== 'newest') next.set('sort', sort)
    const qs = next.toString()
    navigate(listPath(d, c) + (qs ? `?${qs}` : ''), { replace: true, preventScrollReset: true })
  }

  const onReset = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    Object.values(timers.current).forEach(clearTimeout)
    setDrafts(draftsFrom(new URLSearchParams()))
    navigate(listPath(), { replace: true, preventScrollReset: true })
  }

  const catKeys = categoriesFor(deal)
  const pool = LISTINGS.filter((l) => !deal || l.deal === deal)
  const title = cat ? CATEGORIES[cat].label : deal ? DEALS[deal].label : 'Όλες οι αγγελίες'
  const suffix = deal && cat ? (deal === 'rent' ? ' προς ενοικίαση' : ' προς πώληση') : ''
  const crumbs: Crumb[] = deal
    ? [{ label: DEALS[deal].label, to: listPath(deal) }, ...(cat ? [{ label: CATEGORIES[cat].label }] : [])]
    : [{ label: 'Αγγελίες', to: listPath() }, ...(cat ? [{ label: CATEGORIES[cat].label }] : [])]

  return (
    <>
      <Seo title={title + suffix} />
      <PageHero crumbs={crumbs} eyebrow={deal ? upperGr(DEALS[deal].label) : 'ΑΓΓΕΛΙΕΣ'} title={title}>
        <p>
          Δείτε τα διαθέσιμα ακίνητα και επικοινωνήστε μαζί μας για περισσότερες πληροφορίες ή για να κανονίσουμε μια
          επίσκεψη.
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <form
            className="filters"
            id="filters"
            role="search"
            aria-label="Φίλτρα αναζήτησης"
            onSubmit={(e) => e.preventDefault()}
            onReset={onReset}
          >
            <div className="field">
              <label htmlFor="f-deal">Συναλλαγή</label>
              <select
                id="f-deal"
                name="deal"
                value={deal ?? ''}
                onChange={(e) => {
                  const d = (e.target.value || null) as DealKey | null
                  go(d, cat && categoriesFor(d).includes(cat) ? cat : null)
                }}
              >
                <option value="">Όλες</option>
                <option value="rent">Ενοικίαση</option>
                <option value="sale">Πώληση</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-cat">Κατηγορία</label>
              <select
                id="f-cat"
                name="cat"
                value={cat ?? ''}
                onChange={(e) => go(deal, (e.target.value || null) as CategoryKey | null)}
              >
                <option value="">Όλες οι κατηγορίες</option>
                {catKeys.map((k) => (
                  <option key={k} value={k}>
                    {CATEGORIES[k].label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field field--wide">
              <label htmlFor="f-q">Περιοχή, κωδικός ή λέξη</label>
              <input
                id="f-q"
                name="q"
                type="search"
                placeholder="π.χ. Κέντρο ή 1008"
                autoComplete="off"
                value={drafts.q}
                onChange={(e) => onType('q', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="f-pmin">Τιμή (€)</label>
              <div className="range">
                <NumberInput id="f-pmin" k="pmin" label="Τιμή από" placeholder="Από" drafts={drafts} onType={onType} />
                <NumberInput k="pmax" label="Τιμή έως" placeholder="Έως" drafts={drafts} onType={onType} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-amin">Εμβαδόν (τ.μ.)</label>
              <div className="range">
                <NumberInput id="f-amin" k="amin" label="Εμβαδόν από" placeholder="Από" drafts={drafts} onType={onType} />
                <NumberInput k="amax" label="Εμβαδόν έως" placeholder="Έως" drafts={drafts} onType={onType} />
              </div>
            </div>
            <button className="btn btn--outline" type="reset">
              Καθαρισμός
            </button>
          </form>

          <div className="chips" id="cat-chips" aria-label="Κατηγορίες">
            <button type="button" className={`chip${!cat ? ' is-active' : ''}`} onClick={() => go(deal, null)}>
              Όλες<span>{pool.length}</span>
            </button>
            {catKeys.map((k) => (
              <button key={k} type="button" className={`chip${cat === k ? ' is-active' : ''}`} onClick={() => go(deal, k)}>
                {CATEGORIES[k].label}
                <span>{pool.filter((l) => l.category === k).length}</span>
              </button>
            ))}
          </div>

          <div className="results-bar">
            <p id="results-count" aria-live="polite">
              <strong>{items.length}</strong> {items.length === 1 ? 'ακίνητο' : 'ακίνητα'}
            </p>
            <label className="sort" htmlFor="sort">
              Ταξινόμηση
              <select
                id="sort"
                name="sort"
                form="filters"
                value={sort}
                onChange={(e) => setParam('sort', e.target.value === 'newest' ? '' : e.target.value)}
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid" id="results">
            {items.length ? (
              items.map((l) => <ListingCard key={l.id} listing={l} />)
            ) : (
              <EmptyState
                title="Δεν βρέθηκαν ακίνητα με αυτά τα κριτήρια"
                text="Δοκιμάστε να αλλάξετε τα φίλτρα — ή πείτε μας τι ψάχνετε και θα σας ενημερώσουμε μόλις βρεθεί κάτι κατάλληλο."
              />
            )}
          </div>
        </div>
      </section>
    </>
  )
}

interface NumberInputProps {
  k: TextKey
  id?: string
  label: string
  placeholder: string
  drafts: Drafts
  onType: (k: TextKey, v: string) => void
}

function NumberInput({ k, id, label, placeholder, drafts, onType }: NumberInputProps) {
  return (
    <input
      id={id}
      name={k}
      type="number"
      min="0"
      step="any"
      inputMode="numeric"
      placeholder={placeholder}
      aria-label={label}
      value={drafts[k]}
      onChange={(e) => onType(k, e.target.value)}
    />
  )
}
