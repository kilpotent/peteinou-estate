import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { NAV, type NavItem } from '../data/nav'
import { SITE } from '../data/site'
import { telHref } from '../lib/format'
import { findListing, listPath } from '../lib/listings'
import { Icon } from './Icon'

const DESKTOP = '(min-width: 1121px)'
const isDesktop = () => window.matchMedia(DESKTOP).matches

/** Η σελίδα ενός ακινήτου φωτίζει στο μενού τη συναλλαγή και την κατηγορία του */
function menuPath(pathname: string): string {
  const m = pathname.match(/^\/akinito\/(\d+)/)
  const l = m ? findListing(Number(m[1])) : undefined
  return l ? listPath(l.deal, l.category) : pathname
}

function isActive(item: NavItem, path: string): boolean {
  if (item.to) return item.to === '/' ? path === '/' : path.startsWith(item.to)
  return item.match ? new RegExp(`^${item.match}(/|$)`).test(path) : false
}

export function Header() {
  const location = useLocation()
  const path = menuPath(location.pathname)
  const [open, setOpen] = useState(false)
  const [openItem, setOpenItem] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  // Κλείσιμο του μενού σε κάθε αλλαγή σελίδας
  const [navKey, setNavKey] = useState(location.key)
  if (navKey !== location.key) {
    setNavKey(location.key)
    setOpen(false)
    setOpenItem(null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (openItem) {
        setOpenItem(null)
        if (isDesktop()) {
          navRef.current?.querySelector<HTMLElement>(`[data-nav="${openItem}"] > .nav__link`)?.focus()
          return
        }
      }
      if (open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (isDesktop() && !(e.target as Element).closest('.nav__item.has-dropdown')) setOpenItem(null)
    }
    const mq = window.matchMedia(DESKTOP)
    const onBreakpoint = () => {
      setOpen(false)
      setOpenItem(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    mq.addEventListener('change', onBreakpoint)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
      mq.removeEventListener('change', onBreakpoint)
    }
  }, [open, openItem])

  // Στην αρχική η κεφαλίδα κάθεται διάφανη πάνω στη φωτογραφία του σαλονιού.
  // Γίνεται πάλι μαύρη μόλις κυλήσει η σελίδα ή ανοίξει το μενού στο κινητό.
  const home = location.pathname === '/'
  const over = home && !scrolled && !open

  return (
    <>
      <div className={`topbar${home ? ' topbar--over' : ''}`}>
        <div className="container">
          <div className="topbar__group">
            <a className="topbar__item" href={telHref(SITE.mobile.tel)}>
              <Icon name="phone" />
              {SITE.mobile.display}
            </a>
            <a className="topbar__item" href={`mailto:${SITE.email}`}>
              <Icon name="mail" />
              {SITE.email}
            </a>
          </div>
          <div className="topbar__group">
            <span className="topbar__item">
              <Icon name="clock" />
              {SITE.hoursShort}
            </span>
            <div className="topbar__social">
              <a href={SITE.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" />
              </a>
              <a href={SITE.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${over ? ' is-over' : ''}`} id="site-header">
        <div className="container">
          <Link className="brand" to="/" aria-label={`${SITE.name} — Αρχική`}>
            <img src="/images/logo-horizontal.png" alt={SITE.name} width="510" height="128" />
          </Link>
          <button
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού'}
            onClick={() => setOpen((o) => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav ref={navRef} className={`nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Κύριο μενού">
            <ul className="nav__list">
              {NAV.map((item) => {
                const active = isActive(item, path)
                if (!item.children) {
                  return (
                    <li key={item.label} className={`nav__item${active ? ' is-active' : ''}`} data-nav={item.label}>
                      <Link className="nav__link" to={item.to!} aria-current={active ? 'page' : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  )
                }
                const isOpen = openItem === item.label
                return (
                  <li
                    key={item.label}
                    className={`nav__item has-dropdown${active ? ' is-active' : ''}${isOpen ? ' is-open' : ''}`}
                    data-nav={item.label}
                    onMouseLeave={() => {
                      if (isDesktop()) setOpenItem((o) => (o === item.label ? null : o))
                    }}
                  >
                    <button
                      className="nav__link"
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenItem((o) => (o === item.label ? null : item.label))}
                    >
                      {item.label} <Icon name="chevron" />
                    </button>
                    <ul className={`dropdown${item.children.length > 5 ? ' dropdown--wide' : ''}`}>
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <Link to={c.to} aria-current={c.to === path ? 'page' : undefined}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                      {item.all && (
                        <li className="dropdown__all">
                          <Link to={item.all.to}>{item.all.label} →</Link>
                        </li>
                      )}
                    </ul>
                  </li>
                )
              })}
            </ul>
            <div className="nav__mobile-extra">
              <a className="btn btn--silver btn--block" href={telHref(SITE.mobile.tel)}>
                <Icon name="phone" /> {SITE.mobile.display}
              </a>
              <a className="btn btn--outline-light btn--block" href={`mailto:${SITE.email}`}>
                <Icon name="mail" /> {SITE.email}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
