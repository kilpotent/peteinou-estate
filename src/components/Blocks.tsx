import { Fragment } from 'react'
import { Link } from 'react-router'
import { SITE } from '../data/site'
import { telHref } from '../lib/format'
import { Icon } from './Icon'

/** Μπάντα «Ας μιλήσουμε για το ακίνητό σας» στο κάτω μέρος των σελίδων */
export function CtaBand() {
  return (
    <section className="cta">
      <div className="cta__bg">
        <img src="/images/cta.jpg" alt="" loading="lazy" width="1800" height="900" />
      </div>
      <div className="container">
        <div>
          <span className="eyebrow eyebrow--light">ΕΠΙΚΟΙΝΩΝΙΑ</span>
          <h2>Ας μιλήσουμε για το ακίνητό σας</h2>
          <p>
            Θέλετε να πουλήσετε, να αγοράσετε ή να νοικιάσετε; Καλέστε μας ή στείλτε μας μήνυμα — θα χαρούμε να σας
            εξυπηρετήσουμε.
          </p>
        </div>
        <div className="cta__actions">
          <a className="btn btn--silver" href={telHref(SITE.mobile.tel)}>
            <Icon name="phone" /> {SITE.mobile.display}
          </a>
          <Link className="btn btn--outline-light" to="/epikoinonia">
            Φόρμα επικοινωνίας
          </Link>
        </div>
      </div>
    </section>
  )
}

/** Μήνυμα όταν δεν υπάρχουν αποτελέσματα */
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty">
      <div className="empty__icon">
        <Icon name="search" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="empty__actions">
        <Link className="btn btn--primary" to="/zitisi">
          Καταχωρήστε ζήτηση <Icon name="arrow" />
        </Link>
        <Link className="btn btn--outline" to="/akinita">
          Όλες οι αγγελίες
        </Link>
      </div>
    </div>
  )
}

/** Η αλλαγή γραμμής «Σάββατο: κατόπιν ραντεβού» κτλ. σε κείμενο με <br> */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  )
}

/** Φωτογραφία με την ετικέτα «Μαρία Πετεινού» (αρχική και Εταιρεία) */
export function AgentPhoto() {
  return (
    <div className="split__media reveal">
      <img src="/images/about.jpg" alt="Σύγχρονη λευκή κατοικία" width="1000" height="1200" loading="lazy" />
      <div className="split__media-tag">
        <img src="/images/logo-mark.png" alt="" width="46" height="46" />
        <div>
          <strong>{SITE.agent}</strong>
          <span>{SITE.agentTitle}</span>
        </div>
      </div>
    </div>
  )
}

export function CheckItem({ title, text }: { title: string; text: string }) {
  return (
    <li>
      <Icon name="check" />
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </li>
  )
}
