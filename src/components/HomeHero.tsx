/* ==========================================================================
   Αρχική: το σαλόνι σε όλη την οθόνη, με τη φράση FIND THE PLACE / YOU'LL CALL HOME.
   Η πόρτα της εισαγωγής (gate) ανοίγει κατευθείαν εδώ: μόλις ανοίξει, το δωμάτιο
   φωτίζεται και η φράση ανεβαίνει.
   ========================================================================== */

import { useContext, useState, type CSSProperties } from 'react'
import { GateContext } from './gate/context'

const PHOTO = '/images/home.jpg'

export function HomeHero() {
  const entered = useContext(GateContext)
  // Χωρίς πόρτα (άλλη σελίδα → αρχική) όλα εμφανίζονται αμέσως.
  // Μετά την πόρτα περιμένουν να φτάσει η κάμερα στο κατώφλι.
  const [viaGate] = useState(!entered)

  const i = (n: number) => ({ '--i': n }) as CSSProperties

  return (
    <section
      className={`home-hero${entered ? ' is-in' : ''}`}
      style={{ '--d': viaGate ? '1.35s' : '.2s' } as CSSProperties}
      aria-labelledby="home-title"
    >
      <div className="home-hero__photo" aria-hidden="true">
        <img src={PHOTO} alt="" width="1672" height="941" fetchPriority="high" />
      </div>

      <h1 id="home-title" className="home-hero__title" lang="en">
        <span className="home-hero__line">
          <span style={i(0)}>Find the place</span>
        </span>{' '}
        <span className="home-hero__line">
          <span className="silver" style={i(1)}>
            you’ll call home.
          </span>
        </span>
      </h1>
    </section>
  )
}
