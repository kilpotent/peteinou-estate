import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { SITE } from '../data/site'

export interface Crumb {
  label: string
  to?: string
}

export function Seo({ title }: { title?: string }) {
  const full = title ? `${title} | ${SITE.name}` : `${SITE.name} | Μεσιτικό γραφείο στη Λαμία`
  return <title>{full}</title>
}

/** Διαδρομή: «Αρχική / … / τρέχουσα σελίδα» */
export function Breadcrumb({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <ol className={`breadcrumb${light ? ' breadcrumb--light' : ''}`} aria-label="Διαδρομή">
      <li>
        <Link to="/">Αρχική</Link>
      </li>
      {items.map((c, i) =>
        c.to && i < items.length - 1 ? (
          <li key={i}>
            <Link to={c.to}>{c.label}</Link>
          </li>
        ) : (
          <li key={i} aria-current="page">
            {c.label}
          </li>
        ),
      )}
    </ol>
  )
}

interface PageHeroProps {
  crumbs: Crumb[]
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}

/** Σκούρα μπλε κεφαλίδα των εσωτερικών σελίδων */
export function PageHero({ crumbs, eyebrow, title, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb items={crumbs} />
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
