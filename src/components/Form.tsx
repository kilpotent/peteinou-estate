import { createContext, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { CATEGORIES, CATEGORY_KEYS } from '../data/catalog'
import { SITE } from '../data/site'
import { Icon } from './Icon'

/* ==========================================================================
   Φόρμες: ελληνικά μηνύματα επικύρωσης και αποστολή.
   Αν έχει οριστεί SITE.formEndpoint, τα δεδομένα στέλνονται εκεί.
   Αλλιώς ανοίγει το πρόγραμμα email του επισκέπτη με έτοιμο μήνυμα.
   ========================================================================== */

export const PHONE_PATTERN = String.raw`\+?[0-9 ]{10,20}`

type Fieldish = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
type Status = { type: 'success' | 'error'; msg: string } | null

const isField = (el: unknown): el is Fieldish =>
  el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement

function errorText(el: Fieldish): string {
  const v = el.validity
  if (v.valueMissing) {
    if (el.type === 'checkbox') return 'Απαιτείται η συγκατάθεσή σας.'
    if (el.type === 'radio') return 'Επιλέξτε μία από τις επιλογές.'
    return 'Το πεδίο είναι υποχρεωτικό.'
  }
  if (el.type === 'email' && v.typeMismatch) return 'Μη έγκυρη διεύθυνση email.'
  if (el.type === 'tel' && v.patternMismatch) return 'Μη έγκυρο τηλέφωνο (τουλάχιστον 10 ψηφία).'
  return 'Μη έγκυρη τιμή.'
}

/** Ετικέτα πεδίου για το μήνυμα: data-label ή το κείμενο του label του */
function fieldLabel(el: Fieldish): string {
  if (el.dataset.label) return el.dataset.label
  const lab = el.closest('.field')?.querySelector(':scope > label, :scope > .field__label')
  return (lab?.textContent ?? el.name).replace('*', '').trim()
}

function clearError(target: EventTarget) {
  if (!isField(target)) return
  const fl = target.closest('.field')
  if (fl && target.checkValidity()) {
    fl.classList.remove('has-error')
    fl.querySelector('.field__error')?.remove()
  }
}

const StatusCtx = createContext<Status>(null)

interface FormProps {
  subject: string
  className?: string
  id?: string
  children: ReactNode
}

export function Form({ subject, className = 'form', id, children }: FormProps) {
  const [status, setStatus] = useState<Status>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus(null)
    form.querySelectorAll('.field.has-error').forEach((fl) => fl.classList.remove('has-error'))
    form.querySelectorAll('.field__error').forEach((x) => x.remove())

    let firstBad: Fieldish | null = null
    for (const el of Array.from(form.elements)) {
      if (!isField(el) || el.checkValidity()) continue
      const fl = el.closest('.field')
      if (fl && !fl.querySelector('.field__error')) {
        fl.classList.add('has-error')
        const err = document.createElement('span')
        err.className = 'field__error'
        err.textContent = errorText(el)
        fl.append(err)
      }
      firstBad ??= el
    }
    if (firstBad) {
      firstBad.focus()
      setStatus({ type: 'error', msg: 'Παρακαλούμε συμπληρώστε σωστά τα πεδία που επισημαίνονται.' })
      return
    }

    const fd = new FormData(form)
    const rows = new Map<string, string>()
    for (const [name, value] of fd.entries()) {
      const v = String(value).trim()
      if (!v) continue
      const item = form.elements.namedItem(name)
      const first = item instanceof RadioNodeList ? item[0] : item
      const label = isField(first) ? fieldLabel(first) : name
      rows.set(label, rows.has(label) ? `${rows.get(label)}, ${v}` : v)
    }

    const button = form.querySelector<HTMLButtonElement>('[type="submit"]')
    if (SITE.formEndpoint) {
      if (button) button.disabled = true
      try {
        fd.append('_subject', subject)
        const res = await fetch(SITE.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
        if (!res.ok) throw new Error(String(res.status))
        form.reset()
        setStatus({ type: 'success', msg: 'Ευχαριστούμε! Το μήνυμά σας στάλθηκε. Θα επικοινωνήσουμε μαζί σας σύντομα.' })
      } catch {
        setStatus({
          type: 'error',
          msg: `Δεν ήταν δυνατή η αποστολή. Δοκιμάστε ξανά ή καλέστε μας στο ${SITE.mobile.display}.`,
        })
      } finally {
        if (button) button.disabled = false
      }
    } else {
      const body = Array.from(rows, ([k, v]) => `${k}: ${v}`).join('\n')
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({
        type: 'success',
        msg: 'Ανοίγει το πρόγραμμα email σας με έτοιμο το μήνυμα — πατήστε «Αποστολή» για να ολοκληρωθεί.',
      })
    }
  }

  return (
    <StatusCtx.Provider value={status}>
      <form className={className} id={id} noValidate onSubmit={onSubmit} onChange={(e) => clearError(e.target)}>
        {children}
      </form>
    </StatusCtx.Provider>
  )
}

/** Μήνυμα επιτυχίας / σφάλματος της φόρμας, όπου μπει μέσα σε αυτήν */
export function FormStatus() {
  const status = useContext(StatusCtx)
  return (
    <div className={`form-status${status ? ` is-${status.type}` : ''}`} role="status" aria-live="polite">
      {status?.msg}
    </div>
  )
}

/** Το κουτάκι συγκατάθεσης που έχουν όλες οι φόρμες */
export function Consent({ id }: { id: string }) {
  return (
    <div className="field">
      <label className="check" htmlFor={id}>
        <input type="checkbox" id={id} name="consent" value="Ναι" data-label="Συγκατάθεση" required />
        <span>
          Συμφωνώ να χρησιμοποιηθούν τα στοιχεία μου αποκλειστικά για την επικοινωνία μαζί μου σχετικά με το αίτημά
          μου. <span className="req">*</span>
        </span>
      </label>
    </div>
  )
}

/** «Τα πεδία με * είναι υποχρεωτικά» και το κουμπί αποστολής */
export function FormActions({ label }: { label: string }) {
  return (
    <div className="form-actions">
      <p className="form-note">
        Τα πεδία με <span className="req">*</span> είναι υποχρεωτικά.
      </p>
      <button className="btn btn--primary" type="submit">
        {label} <Icon name="arrow" />
      </button>
    </div>
  )
}

/** Η λίστα κατηγοριών των φορμών Ανάθεσης και Ζήτησης */
export function CategorySelect({ id }: { id: string }) {
  return (
    <select id={id} name="category" required defaultValue="">
      <option value="">Επιλέξτε…</option>
      {CATEGORY_KEYS.map((k) => (
        <option key={k}>{CATEGORIES[k].label}</option>
      ))}
    </select>
  )
}

/** Ονοματεπώνυμο, τηλέφωνο και email, όπως σε όλες τις φόρμες */
export function ContactFields({ prefix, emailRequired }: { prefix: string; emailRequired: boolean }) {
  return (
    <>
      <div className="field field--full">
        <label htmlFor={`${prefix}-name`}>
          Ονοματεπώνυμο <span className="req">*</span>
        </label>
        <input id={`${prefix}-name`} name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor={`${prefix}-phone`}>
          Τηλέφωνο <span className="req">*</span>
        </label>
        <input
          id={`${prefix}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          pattern={PHONE_PATTERN}
          placeholder="π.χ. 69xx xxx xxx"
          required
        />
      </div>
      <div className="field">
        <label htmlFor={`${prefix}-email`}>
          Email{emailRequired && <> <span className="req">*</span></>}
        </label>
        <input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required={emailRequired} />
      </div>
    </>
  )
}
