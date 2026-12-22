import { useEffect, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Gate } from './gate/Gate'
import { GateContext, type GatePhase } from './gate/context'
import { Header } from './Header'

export function Layout() {
  const { pathname, search } = useLocation()

  // Η εισαγωγή με την πόρτα φαίνεται όταν κάποιος ανοίγει την αρχική (όχι σε links προς άλλες σελίδες)
  const [gate, setGate] = useState<GatePhase>(() => (pathname === '/' && !search ? 'idle' : 'done'))
  const gated = gate !== 'done'
  // Το site περιμένει πίσω από την πόρτα λίγο πιο «μακριά» και πλησιάζει καθώς περνάμε το κατώφλι
  const far = gate === 'idle' || gate === 'unlock' || gate === 'open'
  // Μόλις ανοίξει η πόρτα το site φαίνεται, οπότε τα εφέ της αρχικής μπορούν να ξεκινήσουν
  const visible = gate !== 'idle' && gate !== 'unlock'

  // Οι ενότητες με .reveal εμφανίζονται σταδιακά καθώς έρχονται στην οθόνη
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible')
            io.unobserve(en.target)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname, search])

  return (
    <GateContext value={visible}>
      {gated && <Gate onPhase={setGate} />}
      <div className={far ? 'site is-far' : 'site'} inert={gated}>
        <a className="skip-link" href="#main">
          Μετάβαση στο περιεχόμενο
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollRestoration />
    </GateContext>
  )
}
