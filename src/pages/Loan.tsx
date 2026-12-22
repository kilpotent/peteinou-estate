import { useState, type CSSProperties } from 'react'
import { CtaBand } from '../components/Blocks'
import { Consent, Form, FormStatus, PHONE_PATTERN } from '../components/Form'
import { Icon } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'
import { nf } from '../lib/format'
import { monthlyPayment } from '../lib/loan'

type Key = 'price' | 'down' | 'rate' | 'years'
type Values = Record<Key, number>

const ROWS: { k: Key; label: string; unit: string; min: number; max: number; step: number; decimal?: boolean }[] = [
  { k: 'price', label: 'Αξία ακινήτου', unit: '€', min: 20000, max: 1500000, step: 5000 },
  { k: 'down', label: 'Ίδια κεφάλαια (προκαταβολή)', unit: '€', min: 0, max: 200000, step: 1000 },
  { k: 'rate', label: 'Επιτόκιο', unit: '%', min: 0.5, max: 10, step: 0.05, decimal: true },
  { k: 'years', label: 'Διάρκεια', unit: 'έτη', min: 5, max: 35, step: 1 },
]
const START: Values = { price: 200000, down: 40000, rate: 3.9, years: 25 }

const parse = (k: Key, s: string) =>
  k === 'rate' ? parseFloat(s.replace(/[^\d,.]/g, '').replace(',', '.')) : parseInt(s.replace(/\D/g, ''), 10)
const fmt = (k: Key, v: number) =>
  k === 'rate' ? v.toLocaleString('el-GR', { maximumFractionDigits: 2 }) : k === 'years' ? String(v) : nf.format(v)
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const fmtAll = (v: Values) => Object.fromEntries(ROWS.map(({ k }) => [k, fmt(k, v[k])])) as Record<Key, string>

export default function Loan() {
  const [val, setVal] = useState<Values>(START)
  const [text, setText] = useState(() => fmtAll(START))

  const limits = (k: Key, v: Values) => {
    const row = ROWS.find((r) => r.k === k)!
    return { min: row.min, max: k === 'down' ? v.price : row.max }
  }

  /** Η προκαταβολή που μετράει: ποτέ πάνω από την αξία του ακινήτου (η τιμή του χρήστη κρατιέται) */
  const effective = (v: Values): Values => ({ ...v, down: Math.min(v.down, v.price) })
  const cur = effective(val)

  const onRange = (k: Key, n: number) => {
    const next = effective({ ...val, [k]: n })
    setVal({ ...val, [k]: n })
    setText((t) => ({ ...t, [k]: fmt(k, next[k]), down: fmt('down', next.down) }))
  }
  const onNum = (k: Key, s: string) => {
    setText((t) => ({ ...t, [k]: s }))
    const n = parse(k, s)
    if (!Number.isFinite(n)) return
    const { min, max } = limits(k, val)
    const next = { ...val, [k]: clamp(n, min, max) }
    setVal(next)
    if (k === 'price') setText((t) => ({ ...t, down: fmt('down', effective(next).down) }))
  }
  const onBlur = (k: Key) => setText((t) => ({ ...t, [k]: fmt(k, cur[k]), down: fmt('down', cur.down) }))

  const P = Math.max(0, cur.price - cur.down)
  const n = val.years * 12
  const M = monthlyPayment(P, val.rate, val.years)
  const total = M * n
  const interest = Math.max(0, total - P)
  const ltv = val.price ? (P / val.price) * 100 : 0
  const capPct = total ? (P / total) * 100 : 100

  return (
    <>
      <Seo title="Στεγαστικό Δάνειο" />
      <PageHero crumbs={[{ label: 'Στεγαστικό Δάνειο' }]} eyebrow="ΧΡΗΜΑΤΟΔΟΤΗΣΗ" title="Στεγαστικό δάνειο">
        <p>
          Υπολογίστε ενδεικτικά τη μηνιαία δόση σας και μάθετε τι χρειάζεται για να αποκτήσετε το ακίνητο που θέλετε με
          στεγαστικό δάνειο.
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="calc reveal" id="loan-calc">
            <div className="calc__inputs">
              {ROWS.map((row) => {
                const { min, max } = limits(row.k, val)
                const pct = ((cur[row.k] - min) / (max - min || 1)) * 100
                return (
                  <div key={row.k} className="calc__row">
                    <div className="calc__row-head">
                      <label htmlFor={`lc-${row.k}`}>{row.label}</label>
                      <div className="calc__num">
                        <input
                          id={`lc-${row.k}`}
                          type="text"
                          inputMode={row.decimal ? 'decimal' : 'numeric'}
                          autoComplete="off"
                          value={text[row.k]}
                          onChange={(e) => onNum(row.k, e.target.value)}
                          onBlur={() => onBlur(row.k)}
                        />
                        <span>{row.unit}</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={row.step}
                      value={cur[row.k]}
                      aria-label={row.label}
                      style={{ '--p': `${pct}%` } as CSSProperties}
                      onChange={(e) => onRange(row.k, Number(e.target.value))}
                    />
                    {row.k === 'down' && (
                      <span className="calc__hint" id="lc-down-pct">
                        {cur.price ? `${Math.round((cur.down / cur.price) * 100)}% της αξίας` : ''}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="calc__result">
              <span className="eyebrow eyebrow--light">ΕΝΔΕΙΚΤΙΚΗ ΜΗΝΙΑΙΑ ΔΟΣΗ</span>
              <div className="calc__monthly">
                <span id="lc-monthly">{nf.format(Math.round(M))}</span> <small>€ / μήνα</small>
              </div>
              <div className="calc__bar" aria-hidden="true">
                <span id="lc-bar-cap" style={{ width: `${capPct}%` }}></span>
                <span id="lc-bar-int" style={{ width: `${100 - capPct}%` }}></span>
              </div>
              <div className="calc__legend">
                <span>
                  <i style={{ background: '#d2d2d2' }}></i>Κεφάλαιο
                </span>
                <span>
                  <i style={{ background: '#5f5f5f' }}></i>Τόκοι
                </span>
              </div>
              <dl className="calc__stats">
                <div>
                  <dt>Ποσό δανείου</dt>
                  <dd id="lc-loan">{nf.format(Math.round(P))} €</dd>
                </div>
                <div>
                  <dt>Συνολικοί τόκοι</dt>
                  <dd id="lc-interest">{nf.format(Math.round(interest))} €</dd>
                </div>
                <div>
                  <dt>Συνολικό ποσό αποπληρωμής</dt>
                  <dd id="lc-total">{nf.format(Math.round(total))} €</dd>
                </div>
                <div>
                  <dt>Ποσοστό χρηματοδότησης</dt>
                  <dd id="lc-ltv">{Math.round(ltv)}%</dd>
                </div>
              </dl>
              <p className="calc__note" id="lc-note">
                {ltv > 80
                  ? 'Σημείωση: οι τράπεζες συνήθως χρηματοδοτούν έως το 80% της αξίας του ακινήτου (εκτός ειδικών προγραμμάτων).'
                  : ''}
              </p>
              <div className="btn-wrap">
                <a className="btn btn--silver btn--block" href="#loan-contact">
                  Ζητήστε ενημέρωση <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
          <p className="disclaimer">
            Ο υπολογισμός είναι ενδεικτικός και αφορά σταθερό επιτόκιο με ισόποσες μηνιαίες (τοκοχρεολυτικές) δόσεις.
            Δεν περιλαμβάνει έξοδα φακέλου, ασφάλιστρα και εισφορές (π.χ. εισφορά Ν.128/75). Η τελική δόση και οι όροι
            του δανείου καθορίζονται από την τράπεζα.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Η ΔΙΑΔΙΚΑΣΙΑ</span>
              <h2>Τα βήματα μέχρι την εκταμίευση</h2>
            </div>
            <p>
              Σας καθοδηγούμε σε κάθε στάδιο και συντονίζουμε όλους τους εμπλεκόμενους, για να κινηθεί η διαδικασία
              γρήγορα και χωρίς άγχος.
            </p>
          </div>
          <div className="steps steps--5 reveal">
            <div className="step">
              <h3>Προέγκριση</h3>
              <p>
                Η τράπεζα εξετάζει τα εισοδήματα και τις υποχρεώσεις σας και σας ενημερώνει για το ποσό που μπορείτε να
                δανειστείτε.
              </p>
            </div>
            <div className="step">
              <h3>Επιλογή ακινήτου</h3>
              <p>Βρίσκουμε μαζί το ακίνητο που ταιριάζει στις ανάγκες και στον προϋπολογισμό σας.</p>
            </div>
            <div className="step">
              <h3>Εκτίμηση &amp; έλεγχος</h3>
              <p>Ο μηχανικός της τράπεζας εκτιμά το ακίνητο και ο δικηγόρος ελέγχει τους τίτλους ιδιοκτησίας.</p>
            </div>
            <div className="step">
              <h3>Οριστική έγκριση</h3>
              <p>Η τράπεζα εκδίδει την οριστική έγκριση και ορίζεται η ημερομηνία υπογραφής του συμβολαίου.</p>
            </div>
            <div className="step">
              <h3>Συμβόλαιο &amp; εκταμίευση</h3>
              <p>Υπογράφεται το συμβόλαιο αγοραπωλησίας και η τράπεζα εκταμιεύει το ποσό του δανείου.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col two-col--reverse">
          <div className="prose reveal">
            <span className="eyebrow">ΔΙΚΑΙΟΛΟΓΗΤΙΚΑ</span>
            <h2 style={{ marginTop: '14px' }}>Τι θα χρειαστείτε</h2>
            <p>Η ακριβής λίστα διαφέρει ανά τράπεζα. Παρακάτω θα βρείτε τα δικαιολογητικά που ζητούνται συνήθως.</p>
            <h3>Προσωπικά &amp; εισοδηματικά</h3>
            <ul>
              <li>Αστυνομική ταυτότητα ή διαβατήριο</li>
              <li>ΑΦΜ και ΑΜΚΑ</li>
              <li>Εκκαθαριστικά σημειώματα και δηλώσεις Ε1 των δύο τελευταίων ετών</li>
              <li>Πρόσφατο Ε9</li>
              <li>Μισθωτοί: πρόσφατες μισθοδοτικές καταστάσεις ή βεβαίωση αποδοχών</li>
              <li>Ελεύθεροι επαγγελματίες: έντυπα Ε3 και στοιχεία έναρξης δραστηριότητας</li>
            </ul>
            <h3>Για το ακίνητο</h3>
            <ul>
              <li>Τίτλος ιδιοκτησίας του πωλητή</li>
              <li>Οικοδομική άδεια και κατόψεις</li>
              <li>Τοπογραφικό διάγραμμα (για μονοκατοικίες και οικόπεδα)</li>
              <li>Πιστοποιητικό Ενεργειακής Απόδοσης (ΠΕΑ)</li>
              <li>Βεβαίωση μηχανικού για αυθαίρετα</li>
            </ul>
            <p>
              Σας βοηθάμε να συγκεντρώσετε όλα τα απαραίτητα έγγραφα και επικοινωνούμε με την τράπεζα για λογαριασμό σας,
              ώστε να μη χαθεί χρόνος.
            </p>
          </div>

          <aside className="sticky-side" id="loan-contact">
            <Form className="side-form form" subject="Ενημέρωση για στεγαστικό δάνειο">
              <div>
                <h3>Θέλετε βοήθεια με τη χρηματοδότηση;</h3>
                <p style={{ color: 'var(--muted)', fontSize: '15px', margin: '0' }}>
                  Αφήστε μας τα στοιχεία σας και θα σας καλέσουμε.
                </p>
              </div>
              <div className="field">
                <label htmlFor="l-name">
                  Ονοματεπώνυμο <span className="req">*</span>
                </label>
                <input id="l-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="l-phone">
                  Τηλέφωνο <span className="req">*</span>
                </label>
                <input
                  id="l-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern={PHONE_PATTERN}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="l-email">Email</label>
                <input id="l-email" name="email" type="email" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="l-msg">Μήνυμα</label>
                <textarea
                  id="l-msg"
                  name="message"
                  rows={4}
                  placeholder="π.χ. Ενδιαφέρομαι για δάνειο περίπου 150.000 €"
                ></textarea>
              </div>
              <Consent id="l-consent" />
              <button className="btn btn--primary btn--block" type="submit">
                Αποστολή <Icon name="arrow" />
              </button>
              <FormStatus />
            </Form>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
