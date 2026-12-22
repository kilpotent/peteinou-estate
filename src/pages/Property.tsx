import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { EmptyState } from '../components/Blocks'
import { Form, FormStatus, PHONE_PATTERN } from '../components/Form'
import { Icon, type IconName } from '../components/Icon'
import { ListingCard, Price } from '../components/ListingCard'
import { Breadcrumb, Seo } from '../components/PageHead'
import { CATEGORIES, DEALS } from '../data/catalog'
import { SITE } from '../data/site'
import { nf, paragraphs, telHref } from '../lib/format'
import { findListing, listPath, similarListings } from '../lib/listings'
import type { Listing } from '../types'

export default function Property() {
  const { id } = useParams()
  const l = findListing(Number(id))

  if (!l) {
    return (
      <div className="prop">
        <div className="container" id="property">
          <Seo title="Το ακίνητο δεν βρέθηκε" />
          <div style={{ padding: '60px 0' }}>
            <EmptyState
              title="Το ακίνητο δεν βρέθηκε"
              text="Η αγγελία μπορεί να έχει αποσυρθεί ή ο σύνδεσμος να μην είναι σωστός."
            />
          </div>
        </div>
      </div>
    )
  }
  return <PropertyView key={l.id} listing={l} />
}

function PropertyView({ listing: l }: { listing: Listing }) {
  const d = DEALS[l.deal]
  const c = CATEGORIES[l.category]
  const imgs = l.images.length ? l.images : ['/images/hero.jpg']
  const [idx, setIdx] = useState(0)
  const show = (i: number) => setIdx((i + imgs.length) % imgs.length)

  useEffect(() => {
    if (imgs.length < 2) return
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '')) return
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + imgs.length) % imgs.length)
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % imgs.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [imgs.length])

  const facts: [IconName, string, string | number | undefined][] = [
    ['hash', 'Κωδικός', l.id],
    ['tag', 'Κατηγορία', c.single],
    ['area', 'Εμβαδόν', l.area != null ? `${nf.format(l.area)} τ.μ.` : undefined],
    ['grid', 'Οικόπεδο', l.plot != null ? `${nf.format(l.plot)} τ.μ.` : undefined],
    ['layers', 'Όροφος', l.floor],
    ['bed', 'Υπνοδωμάτια', l.bedrooms],
    ['bath', 'Μπάνια', l.bathrooms],
    ['calendar', 'Έτος κατασκευής', l.year],
    ['bolt', 'Ενεργειακή κλάση', l.energy],
    ['flame', 'Θέρμανση', l.heating],
  ]
  const shownFacts = facts.filter(([, , v]) => v != null && v !== '')
  const perSqm = l.deal === 'sale' && l.price && l.area ? `${nf.format(Math.round(l.price / l.area))} €/τ.μ.` : ''
  const text = paragraphs(l.description)
  const similar = similarListings(l, 3)

  return (
    <div className="prop">
      <Seo title={l.title} />
      <div className="container" id="property">
        <Breadcrumb
          light
          items={[
            { label: d.label, to: listPath(l.deal) },
            { label: c.label, to: listPath(l.deal, l.category) },
            { label: `Κωδ. ${l.id}` },
          ]}
        />

        <div className="prop-head">
          <div>
            <div className="prop-tags">
              <span className="tag tag--dark">{d.single}</span>
              <span className="tag">{c.single}</span>
              <span className="tag">Κωδ. {l.id}</span>
            </div>
            <h1>{l.title}</h1>
            <p className="prop-loc">
              <Icon name="pin" />
              {l.location}
            </p>
          </div>
          <div className="prop-price">
            <span>{l.deal === 'rent' ? 'ΜΙΣΘΩΜΑ' : 'ΤΙΜΗ'}</span>
            <strong>
              <Price listing={l} />
            </strong>
            {perSqm && <em>{perSqm}</em>}
          </div>
        </div>

        <div className="gallery">
          <div className="gallery__main">
            <img key={idx} src={imgs[idx]} alt={`${l.title} — φωτογραφία ${idx + 1}`} width="1200" height="800" />
            {imgs.length > 1 && (
              <>
                <button
                  className="gallery__nav gallery__nav--prev"
                  type="button"
                  aria-label="Προηγούμενη φωτογραφία"
                  onClick={() => show(idx - 1)}
                >
                  <Icon name="chev-left" />
                </button>
                <button
                  className="gallery__nav gallery__nav--next"
                  type="button"
                  aria-label="Επόμενη φωτογραφία"
                  onClick={() => show(idx + 1)}
                >
                  <Icon name="chev-right" />
                </button>
                <span className="gallery__count">
                  {idx + 1} / {imgs.length}
                </span>
              </>
            )}
          </div>
          {imgs.length > 1 && (
            <div className="gallery__thumbs">
              {imgs.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={i === idx ? 'is-active' : ''}
                  aria-label={`Φωτογραφία ${i + 1}`}
                  onClick={() => show(i)}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="prop-layout">
          <div className="prop-main">
            <section className="prop-block">
              <h2>Βασικά χαρακτηριστικά</h2>
              <dl className="facts">
                {shownFacts.map(([ic, k, v]) => (
                  <div key={k}>
                    <dt>
                      <Icon name={ic} />
                      {k}
                    </dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {text.length > 0 && (
              <section className="prop-block">
                <h2>Περιγραφή</h2>
                {text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            )}
            {l.features && l.features.length > 0 && (
              <section className="prop-block">
                <h2>Παροχές &amp; χαρακτηριστικά</h2>
                <ul className="features">
                  {l.features.map((x) => (
                    <li key={x}>
                      <Icon name="check" />
                      {x}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="prop-aside">
            <div className="agent">
              <div className="agent__head">
                <div className="agent__logo">
                  <img src="/images/logo-mark.png" alt="" width="40" height="40" />
                </div>
                <div>
                  <strong>{SITE.agent}</strong>
                  <span>{SITE.name}</span>
                </div>
              </div>
              <a className="btn btn--silver btn--block" href={telHref(SITE.mobile.tel)}>
                <Icon name="phone" /> {SITE.mobile.display}
              </a>
              <a className="btn btn--outline-light btn--block" href="#inquiry">
                <Icon name="mail" /> Αποστολή μηνύματος
              </a>
            </div>

            <Form className="inquiry form" id="inquiry" subject={`Ενδιαφέρον για ακίνητο – Κωδ. ${l.id}`}>
              <h3>Ενδιαφέρεστε για το ακίνητο;</h3>
              <input type="hidden" name="property" data-label="Ακίνητο" value={`Κωδ. ${l.id} – ${l.title}`} />
              <div className="field">
                <label htmlFor="iq-name">
                  Ονοματεπώνυμο <span className="req">*</span>
                </label>
                <input id="iq-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="iq-phone">
                  Τηλέφωνο <span className="req">*</span>
                </label>
                <input id="iq-phone" name="phone" type="tel" autoComplete="tel" pattern={PHONE_PATTERN} required />
              </div>
              <div className="field">
                <label htmlFor="iq-email">Email</label>
                <input id="iq-email" name="email" type="email" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="iq-msg">Μήνυμα</label>
                <textarea
                  id="iq-msg"
                  name="message"
                  rows={4}
                  defaultValue={`Θα ήθελα περισσότερες πληροφορίες για το ακίνητο με κωδικό ${l.id}.`}
                ></textarea>
              </div>
              <div className="field">
                <label className="check" htmlFor="iq-consent">
                  <input type="checkbox" id="iq-consent" name="consent" value="Ναι" data-label="Συγκατάθεση" required />
                  <span>Συμφωνώ να χρησιμοποιηθούν τα στοιχεία μου για την επικοινωνία μαζί μου.</span>
                </label>
              </div>
              <button className="btn btn--primary btn--block" type="submit">
                Αποστολή <Icon name="arrow" />
              </button>
              <FormStatus />
            </Form>
          </aside>
        </div>

        {similar.length > 0 && (
          <section style={{ marginTop: '80px' }}>
            <div className="section-head">
              <div>
                <span className="eyebrow">ΜΠΟΡΕΙ ΝΑ ΣΑΣ ΕΝΔΙΑΦΕΡΟΥΝ</span>
                <h2>Παρόμοια ακίνητα</h2>
              </div>
              <Link className="link-arrow" to={listPath(l.deal, l.category)}>
                Δείτε όλα <Icon name="arrow" />
              </Link>
            </div>
            <div className="grid">
              {similar.map((x) => (
                <ListingCard key={x.id} listing={x} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
