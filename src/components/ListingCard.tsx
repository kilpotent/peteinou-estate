import { Link } from 'react-router'
import { CATEGORIES, DEALS } from '../data/catalog'
import { isNew, nf, priceParts, relDate } from '../lib/format'
import { propertyPath } from '../lib/listings'
import type { Listing } from '../types'
import { Icon } from './Icon'

/** Τιμή όπως εμφανίζεται στις κάρτες: «850 €/μήνα» ή «Κατόπιν επικοινωνίας» */
export function Price({ listing }: { listing: Listing }) {
  const p = priceParts(listing)
  return (
    <>
      {p.amount}
      {p.suffix && <small>{p.suffix}</small>}
    </>
  )
}

export function ListingCard({ listing: l, featured = false }: { listing: Listing; featured?: boolean }) {
  const img = l.images[0] ?? '/images/hero.jpg'
  const specs = [
    l.area != null && (
      <li key="area">
        <Icon name="area" />
        {nf.format(l.area)} τ.μ.
      </li>
    ),
    l.bedrooms != null && (
      <li key="bed">
        <Icon name="bed" />
        {l.bedrooms}
        <span className="visually-hidden"> υπνοδωμάτια</span>
      </li>
    ),
    l.bathrooms != null && (
      <li key="bath">
        <Icon name="bath" />
        {l.bathrooms}
        <span className="visually-hidden"> μπάνια</span>
      </li>
    ),
    l.bedrooms == null && l.floor && (
      <li key="floor">
        <Icon name="layers" />
        {l.floor}
      </li>
    ),
    l.bedrooms == null && !l.floor && l.plot != null && (
      <li key="plot">
        <Icon name="grid" />
        Οικόπεδο {nf.format(l.plot)} τ.μ.
      </li>
    ),
  ].filter(Boolean)

  return (
    <article className={`card${featured ? ' card--featured' : ''}`}>
      <div className="card__media">
        <img src={img} alt={l.title} width="1200" height="800" loading={featured ? 'eager' : 'lazy'} />
        <div className="card__badges">
          <span className={`badge${l.deal === 'sale' ? ' badge--sale' : ''}`}>{DEALS[l.deal].single}</span>
          {isNew(l) && <span className="badge badge--new">Νέο</span>}
        </div>
        <span className="card__code">Κωδ. {l.id}</span>
      </div>
      <div className="card__body">
        <div className="card__cat">{CATEGORIES[l.category].single}</div>
        <h3 className="card__title">
          <Link to={propertyPath(l)}>{l.title}</Link>
        </h3>
        <div className="card__loc">
          <Icon name="pin" />
          {l.location}
        </div>
        {specs.length > 0 && <ul className="card__specs">{specs}</ul>}
        <div className="card__foot">
          <span className="price">
            <Price listing={l} />
          </span>
          <span className="card__date">{relDate(l.date)}</span>
        </div>
      </div>
    </article>
  )
}
