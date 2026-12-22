import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { AgentPhoto, CheckItem, CtaBand, EmptyState } from '../components/Blocks'
import { HomeHero } from '../components/HomeHero'
import { Icon } from '../components/Icon'
import { ListingCard } from '../components/ListingCard'
import { Seo } from '../components/PageHead'
import { CATEGORIES } from '../data/catalog'
import { categoriesFor, listPath, recentListings } from '../lib/listings'
import type { CategoryKey, DealKey } from '../types'

export default function Home() {
  const recent = recentListings(5)

  return (
    <>
      <Seo />

      <HomeHero />

      <HeroSearch />

      <section className="section section--recent" aria-labelledby="recent-title">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">ΝΕΕΣ ΚΑΤΑΧΩΡΗΣΕΙΣ</span>
              <h2 id="recent-title">Πρόσφατες αγγελίες</h2>
            </div>
            <Link className="link-arrow" to="/akinita">
              Όλες οι αγγελίες <Icon name="arrow" />
            </Link>
          </div>
          {recent.length ? (
            <div className="recent-grid" id="recent-listings">
              {recent.map((l, i) => (
                <ListingCard key={l.id} listing={l} featured={i === 0} />
              ))}
            </div>
          ) : (
            <EmptyState title="Δεν υπάρχουν ακόμη αγγελίες" text="Σύντομα θα προστεθούν νέα ακίνητα." />
          )}
        </div>
      </section>

      <section className="section section--alt section--services">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">ΠΩΣ ΜΠΟΡΟΥΜΕ ΝΑ ΒΟΗΘΗΣΟΥΜΕ</span>
            <h2>Δίπλα σας σε κάθε βήμα</h2>
            <p>
              Είτε πουλάτε, είτε αγοράζετε, είτε νοικιάζετε, φροντίζουμε για όλα — από την πρώτη συζήτηση μέχρι την
              υπογραφή.
            </p>
          </div>
          <div className="services reveal">
            <article className="service">
              <div className="service__icon">
                <Icon name="doc" />
              </div>
              <h3>Ανάθεση ακινήτου</h3>
              <p>
                Θέλετε να πουλήσετε ή να νοικιάσετε; Αναλαμβάνουμε την εκτίμηση, την προβολή και τη διαπραγμάτευση,
                ώστε να πετύχετε το καλύτερο αποτέλεσμα.
              </p>
              <Link className="link-arrow" to="/anathesi">
                Αναθέστε μας <Icon name="arrow" />
              </Link>
            </article>
            <article className="service">
              <div className="service__icon">
                <Icon name="search" />
              </div>
              <h3>Ζήτηση ακινήτου</h3>
              <p>
                Πείτε μας τι ψάχνετε και θα σας ενημερώσουμε πρώτους για ακίνητα που ταιριάζουν στις ανάγκες και στον
                προϋπολογισμό σας.
              </p>
              <Link className="link-arrow" to="/zitisi">
                Καταχωρήστε ζήτηση <Icon name="arrow" />
              </Link>
            </article>
            <article className="service">
              <div className="service__icon">
                <Icon name="calc" />
              </div>
              <h3>Στεγαστικό δάνειο</h3>
              <p>
                Υπολογίστε τη μηνιαία δόση σας και ενημερωθείτε για τα βήματα και τα δικαιολογητικά για την έγκριση
                στεγαστικού δανείου.
              </p>
              <Link className="link-arrow" to="/stegastiko-daneio">
                Υπολογίστε τη δόση <Icon name="arrow" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <AgentPhoto />
          <div className="split__body reveal">
            <span className="eyebrow">Η ΕΤΑΙΡΕΙΑ</span>
            <h2>Προσωπική εξυπηρέτηση, επαγγελματικό αποτέλεσμα</h2>
            <p>
              Πιστεύουμε ότι κάθε ακίνητο έχει τη δική του ιστορία και κάθε πελάτης τις δικές του ανάγκες. Γι’ αυτό σας
              ακούμε προσεκτικά, σας μιλάμε με ειλικρίνεια και σας συνοδεύουμε σε όλη τη διαδικασία — από την πρώτη
              επίσκεψη μέχρι την παράδοση των κλειδιών.
            </p>
            <ul className="checklist">
              <CheckItem title="Ρεαλιστική εκτίμηση αξίας" text="Τιμολόγηση με βάση τα πραγματικά δεδομένα της αγοράς." />
              <CheckItem
                title="Νομική και τεχνική ασφάλεια"
                text="Συνεργασία με δικηγόρους, συμβολαιογράφους και μηχανικούς."
              />
              <CheckItem title="Διαφάνεια σε κάθε βήμα" text="Συνεχής ενημέρωση, χωρίς εκπλήξεις." />
            </ul>
            <Link className="btn btn--outline" to="/etaireia">
              Γνωρίστε μας <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function HeroSearch() {
  const navigate = useNavigate()
  const [deal, setDeal] = useState<DealKey>('sale')
  const [cat, setCat] = useState<CategoryKey | ''>('')
  const cats = categoriesFor(deal)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const p = new URLSearchParams()
    for (const k of ['q', 'pmax']) {
      const v = String(fd.get(k) ?? '').trim()
      if (v) p.set(k, v)
    }
    const qs = p.toString()
    navigate(listPath(deal, cat || null) + (qs ? `?${qs}` : ''))
  }

  return (
    <div className="search">
      <div className="container">
        <form className="search__card" id="hero-search" role="search" aria-label="Αναζήτηση ακινήτων" onSubmit={submit}>
          <div className="search__field">
            <label htmlFor="s-deal">ΣΥΝΑΛΛΑΓΗ</label>
            <select
              id="s-deal"
              name="deal"
              value={deal}
              onChange={(e) => {
                const d = e.target.value as DealKey
                setDeal(d)
                if (cat && !categoriesFor(d).includes(cat)) setCat('')
              }}
            >
              <option value="sale">Αγορά</option>
              <option value="rent">Ενοικίαση</option>
            </select>
          </div>
          <div className="search__field">
            <label htmlFor="s-cat">ΚΑΤΗΓΟΡΙΑ</label>
            <select id="s-cat" name="cat" value={cat} onChange={(e) => setCat(e.target.value as CategoryKey | '')}>
              <option value="">Όλες οι κατηγορίες</option>
              {cats.map((k) => (
                <option key={k} value={k}>
                  {CATEGORIES[k].label}
                </option>
              ))}
            </select>
          </div>
          <div className="search__field">
            <label htmlFor="s-q">ΠΕΡΙΟΧΗ Ή ΚΩΔΙΚΟΣ</label>
            <input id="s-q" name="q" type="search" placeholder="π.χ. Κέντρο ή 1008" autoComplete="off" />
          </div>
          <div className="search__field">
            <label htmlFor="s-pmax">ΜΕΓΙΣΤΗ ΤΙΜΗ (€)</label>
            <input id="s-pmax" name="pmax" type="number" min="0" step="any" inputMode="numeric" placeholder="Χωρίς όριο" />
          </div>
          <button className="btn btn--primary" type="submit">
            <Icon name="search" /> Αναζήτηση
          </button>
        </form>
      </div>
    </div>
  )
}
