/* ==========================================================================
   Εισαγωγή: η εξώπορτα του γραφείου σε όλη την οθόνη και ένα ασημένιο κλειδί
   που αιωρείται και γυρίζει μπροστά της. Πατώντας το κλειδί:
   1. το κλειδί στρίβει προς τα εμάς, μπαίνει στην κλειδαριά και γυρίζει,
   2. τα φώτα αναβοσβήνουν και η πόρτα ανοίγει προς τα μέσα: από το άνοιγμα
      φαίνεται κατευθείαν το ίδιο το site, που περιμένει από πίσω,
   3. η κάμερα περνά το κατώφλι και το site γεμίζει την οθόνη. Στο τέλος της κίνησης
      η πόρτα σβήνει ομαλά (χωρίς λάμψη του τοίχου στις άκρες της οθόνης).
   Οι συντεταγμένες είναι pixels της φωτογραφίας door.jpg (1672×941).
   ========================================================================== */

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { upperGr } from '../../lib/format'
import type { GatePhase } from './context'

interface Rect { x: number; y: number; w: number; h: number }

const IMG = { w: 1672, h: 941 }
const DOOR_SRC = '/images/gate/door.jpg'
const KEY_SRC = '/images/gate/key.webp'

/** Το φύλλο της πόρτας (χωρίς την κάσα) */
const LEAF: Rect = { x: 728, y: 343, w: 213, h: 434 }
/** Η κλειδαριά, αριστερά από το χερούλι */
const LOCK = { x: 741, y: 585 }
/** Το κλειδί (key.webp, 353×1100) αιωρείται στο κέντρο της πόρτας */
const KEY_H = 300
const KEY_W = (KEY_H * 353) / 1100
const KEY: Rect = { x: LEAF.x + LEAF.w / 2 - KEY_W / 2, y: 382, w: KEY_W, h: KEY_H }
/** Οι δύο απλίκες δίπλα στην πόρτα */
const SCONCES = [{ x: 617, y: 388 }, { x: 1054, y: 388 }]
/** Το φως που βγαίνει από την ανοιχτή πόρτα στο πλακόστρωτο */
const SPILL: Rect = { x: 600, y: 790, w: 472, h: 151 }
/** Πόσα αντίγραφα του κλειδιού στοιβάζονται για να έχει πάχος όταν γυρίζει στο πλάι */
const LAYERS = 15

/** Χρόνοι (ms από το κλικ) */
const PUSH = 1550 // όσο κρατά το πέρασμα από την πόρτα (ίδιο με το transition στο CSS)
const T = { turn: 1180, click: 1480, open: 1620, enter: 2350, done: 2350 + PUSH + 60, leave: 520 }

const pctX = (v: number) => `${(v / IMG.w) * 100}%`
const pctY = (v: number) => `${(v / IMG.h) * 100}%`
const box = (r: Rect): CSSProperties => ({ left: pctX(r.x), top: pctY(r.y), width: pctX(r.w), height: pctY(r.h) })
const at = (x: number, y: number): CSSProperties => ({ left: pctX(x), top: pctY(y) })

/** Εικόνα της πόρτας κομμένη ακριβώς στο ορθογώνιο r (ως background) */
const crop = (r: Rect): CSSProperties => ({
  backgroundImage: `url(${DOOR_SRC})`,
  backgroundSize: `${(IMG.w / r.w) * 100}% ${(IMG.h / r.h) * 100}%`,
  backgroundPosition: `${(r.x / (IMG.w - r.w)) * 100}% ${(r.y / (IMG.h - r.h)) * 100}%`,
})

/** Ο τοίχος έχει μια τρύπα εκεί που είναι το φύλλο (1px μικρότερη, για να μη φαίνεται ραφή) */
const hole = (() => {
  const l = pctX(LEAF.x + 1), r = pctX(LEAF.x + LEAF.w - 1)
  const t = pctY(LEAF.y + 1), b = pctY(LEAF.y + LEAF.h - 1)
  return `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${l} ${t}, ${r} ${t}, ${r} ${b}, ${l} ${b}, ${l} ${t})`
})()

const LEAF_CX = LEAF.x + LEAF.w / 2
const LEAF_CY = LEAF.y + LEAF.h / 2

const sceneVars = {
  '--origin': `${pctX(LEAF_CX)} ${pctY(LEAF_CY)}`,
  // στο τέλος το κέντρο της πόρτας έρχεται στο κέντρο της οθόνης
  '--enter-x': pctX(IMG.w / 2 - LEAF_CX),
  '--enter-y': pctY(IMG.h / 2 - LEAF_CY),
} as CSSProperties

const keyVars = {
  ...box(KEY),
  // μετακίνηση της μύτης του κλειδιού (πάνω κέντρο) ως την κλειδαριά, σε % του κλειδιού
  '--to-x': `${((LOCK.x - (KEY.x + KEY.w / 2)) / KEY.w) * 100}%`,
  '--to-y': `${((LOCK.y - KEY.y) / KEY.h) * 100}%`,
} as CSSProperties

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Κυβική καμπύλη από τη γωνία a με ταχύτητα v (μοίρες/s) ως τη γωνία b με μηδενική ταχύτητα */
function hermite(a: number, b: number, v: number, dur: number, k: number) {
  const k2 = k * k, k3 = k2 * k
  return (2 * k3 - 3 * k2 + 1) * a + (k3 - 2 * k2 + k) * v * (dur / 1000) + (-2 * k3 + 3 * k2) * b
}

interface Tween { from: number; to: number; start: number; dur: number; v: number }

/** onPhase: ενημερώνει το Layout για κάθε φάση, ώστε το site από πίσω να «πλησιάζει» μαζί μας */
export function Gate({ onPhase }: { onPhase: (p: GatePhase) => void }) {
  const [phase, setPhaseState] = useState<GatePhase>('idle')
  const setPhase = (p: GatePhase) => {
    setPhaseState(p)
    onPhase(p)
  }
  const [click, setClick] = useState(false)
  const [loaded, setLoaded] = useState(0)
  const ready = loaded >= 2

  const spinRef = useRef<HTMLSpanElement>(null)
  const bobRef = useRef<HTMLSpanElement>(null)
  const motion = useRef({ angle: -28, speed: 55, hover: false, still: false, tween: null as Tween | null })
  const timers = useRef<number[]>([])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  // Η σελίδα από κάτω δεν κυλά όσο φαίνεται η πόρτα (ροδέλα, αφή, πλήκτρα)
  useEffect(() => {
    const stop = (e: Event) => e.preventDefault()
    const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']
    const onKey = (e: KeyboardEvent) => {
      if (scrollKeys.includes(e.key) || (e.key === ' ' && !(e.target instanceof HTMLButtonElement))) e.preventDefault()
    }
    window.addEventListener('wheel', stop, { passive: false })
    window.addEventListener('touchmove', stop, { passive: false })
    window.addEventListener('keydown', onKey)
    const ids = timers.current
    return () => {
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
      window.removeEventListener('keydown', onKey)
      ids.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  // Χωρίς scrollbar μόνο όσο το κλειδί αιωρείται. Επιστρέφει μόλις πατηθεί, ώστε η
  // μικρή αλλαγή πλάτους του site να γίνει όσο η πόρτα είναι ακόμη κλειστή.
  const gated = phase === 'idle'
  useEffect(() => {
    if (!gated) return
    document.documentElement.classList.add('is-gated')
    return () => document.documentElement.classList.remove('is-gated')
  }, [gated])

  // Αιώρηση και περιστροφή του κλειδιού
  useEffect(() => {
    const spin = spinRef.current
    const bob = bobRef.current
    if (!spin || !bob || reducedMotion()) return
    const m = motion.current
    const t0 = performance.now()
    let last = t0
    let amp = 1
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (m.tween) {
        const { from, to, start, dur, v } = m.tween
        const k = Math.min(1, Math.max(0, (now - start) / dur))
        m.angle = hermite(from, to, v, dur, k)
        m.speed = 0
      } else {
        const target = m.hover ? 150 : 55
        m.speed += (target - m.speed) * Math.min(1, dt * 3)
        m.angle += m.speed * dt
      }
      amp = m.still ? Math.max(0, amp - dt * 2.5) : amp
      const s = (now - t0) / 1000
      const y = Math.sin((s * 2 * Math.PI) / 3.4) * 3.2 * amp
      const r = Math.sin((s * 2 * Math.PI) / 5.3) * 2.2 * amp
      bob.style.transform = `translateY(${y.toFixed(3)}%) rotate(${r.toFixed(3)}deg)`
      spin.style.transform = `rotateY(${m.angle.toFixed(2)}deg)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const leave = () => {
    setPhase('leave')
    later(() => onPhase('done'), T.leave)
  }

  const unlock = () => {
    if (phase !== 'idle' || !ready) return
    if (reducedMotion()) return leave()
    setPhase('unlock')
    const m = motion.current
    m.still = true
    // στρίβει ώστε να κοιτάζει μπροστά (επόμενο πολλαπλάσιο των 360°)
    const front = Math.ceil((m.angle + 40) / 360) * 360
    m.tween = { from: m.angle, to: front, start: performance.now(), dur: 820, v: m.speed }
    // μέσα στην κλειδαριά: μια στροφή 90°
    later(() => {
      m.tween = { from: front, to: front + 90, start: performance.now(), dur: 380, v: 0 }
    }, T.turn)
    later(() => setClick(true), T.click)
    later(() => setPhase('open'), T.open)
    later(() => setPhase('enter'), T.enter)
    later(() => onPhase('done'), T.done)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase === 'idle') leave()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const onLoad = () => setLoaded((n) => n + 1)

  return (
    <div
      className={`gate is-${phase}${ready ? ' is-ready' : ''}${click ? ' is-click' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Είσοδος στο site"
    >
      <div className="gate__scene" style={sceneVars}>
        <img className="gate__wall" src={DOOR_SRC} alt="" style={{ clipPath: hole }} onLoad={onLoad} />
        {/* σκιά στο βάθος της κάσας, για να μοιάζει το site «μέσα» από την πόρτα */}
        <div className="gate__jamb" style={box(LEAF)} aria-hidden="true" />
        <div className="gate__leaf" style={{ ...box(LEAF), ...crop(LEAF) }} aria-hidden="true" />

        <div className="gate__spill" style={box(SPILL)} aria-hidden="true" />
        {SCONCES.map((s, i) => (
          <span key={i} className="gate__sconce" style={at(s.x, s.y)} aria-hidden="true" />
        ))}
        <span className="gate__flash" style={at(LOCK.x, LOCK.y)} aria-hidden="true" />

        <button
          type="button"
          className="gate__key"
          style={keyVars}
          onClick={unlock}
          onPointerEnter={() => (motion.current.hover = true)}
          onPointerLeave={() => (motion.current.hover = false)}
          aria-label="Ξεκλειδώστε την πόρτα για να μπείτε"
        >
          <span className="gate__halo" />
          <span className="gate__bob" ref={bobRef}>
            <span className="gate__tilt">
              <span className="gate__spin" ref={spinRef}>
                {Array.from({ length: LAYERS }, (_, i) => {
                  const z = i - (LAYERS - 1) / 2
                  const edge = i === 0 || i === LAYERS - 1
                  return (
                    <img
                      key={i}
                      src={KEY_SRC}
                      alt=""
                      draggable={false}
                      className={edge ? undefined : 'is-core'}
                      style={{ '--z': z } as CSSProperties}
                      onLoad={i === 0 ? onLoad : undefined}
                    />
                  )
                })}
              </span>
            </span>
          </span>
        </button>

        <p className="gate__hint" style={at(LEAF_CX, 736)} aria-hidden="true">
          {upperGr('Πατήστε το κλειδί')}
        </p>
      </div>

      <button type="button" className="gate__skip" onClick={leave}>
        {upperGr('Παράλειψη')}
      </button>
    </div>
  )
}
