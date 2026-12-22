import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { fullAddress, SITE } from '../data/site'
import { telHref } from '../lib/format'
import { listPath } from '../lib/listings'
import { Lines } from './Blocks'
import { Icon } from './Icon'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src="/images/logo.png" alt={SITE.name} width="600" height="591" loading="lazy" />
          <p>
            Μεσιτικό γραφείο ακινήτων. Αγοραπωλησίες και ενοικιάσεις κατοικιών, επαγγελματικών χώρων και γης, με
            προσωπική εξυπηρέτηση.
          </p>
          <SocialLinks />
        </div>
        <div>
          <h4>ΑΚΙΝΗΤΑ</h4>
          <ul>
            <li><Link to={listPath('rent')}>Ενοικιάσεις</Link></li>
            <li><Link to={listPath('sale')}>Πωλήσεις</Link></li>
            <li><Link to={listPath('sale', 'apartments')}>Διαμερίσματα προς πώληση</Link></li>
            <li><Link to={listPath('sale', 'houses')}>Μονοκατοικίες προς πώληση</Link></li>
            <li><Link to={listPath('sale', 'seaside')}>Παραθαλάσσια</Link></li>
            <li><Link to={listPath('sale', 'investment')}>Επενδυτικά</Link></li>
          </ul>
        </div>
        <div>
          <h4>ΥΠΗΡΕΣΙΕΣ</h4>
          <ul>
            <li><Link to="/anathesi">Ανάθεση ακινήτου</Link></li>
            <li><Link to="/zitisi">Ζήτηση ακινήτου</Link></li>
            <li><Link to="/stegastiko-daneio">Στεγαστικό δάνειο</Link></li>
            <li><Link to="/etaireia">Η εταιρεία</Link></li>
            <li><Link to="/anakoinoseis">Ανακοινώσεις</Link></li>
            <li><Link to="/epikoinonia">Επικοινωνία</Link></li>
          </ul>
        </div>
        <div>
          <h4>ΕΠΙΚΟΙΝΩΝΙΑ</h4>
          <ul className="footer__contact">
            <li><Icon name="pin" /><span>{fullAddress}</span></li>
            <li><Icon name="phone" /><a href={telHref(SITE.mobile.tel)}>{SITE.mobile.display}</a></li>
            <li><Icon name="phone" /><a href={telHref(SITE.phone.tel)}>{SITE.phone.display}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li>
              <Icon name="clock" />
              <span>
                <Lines lines={SITE.hours} />
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>
          © {YEAR} {SITE.name} · {SITE.agent}. Με επιφύλαξη παντός δικαιώματος.
        </span>
        {SITE.gemh && <span>Αρ. Μητρώου ΓΕΜΗ: {SITE.gemh}</span>}
      </div>
    </footer>
  )
}

export function SocialLinks({ style }: { style?: CSSProperties }) {
  return (
    <div className="social" style={style}>
      <a href={SITE.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
        <Icon name="facebook" />
      </a>
      <a href={SITE.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
        <Icon name="instagram" />
      </a>
    </div>
  )
}
