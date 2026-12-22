import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'

interface Props {
  title?: string
  text?: string
  eyebrow?: string
}

export default function NotFound({
  title = 'Η σελίδα δεν βρέθηκε',
  text = 'Η σελίδα που ψάχνετε δεν υπάρχει ή έχει μετακινηθεί.',
  eyebrow = 'ΣΦΑΛΜΑ 404',
}: Props) {
  return (
    <>
      <Seo title={title} />
      <PageHero crumbs={[{ label: title }]} eyebrow={eyebrow} title={title}>
        <p>{text}</p>
      </PageHero>
      <section className="section section--tight">
        <div className="container">
          <div className="empty">
            <div className="empty__icon">
              <Icon name="search" />
            </div>
            <h3>Ας σας βοηθήσουμε να βρείτε αυτό που θέλετε</h3>
            <p>Δείτε όλα τα διαθέσιμα ακίνητα ή γυρίστε στην αρχική σελίδα.</p>
            <div className="empty__actions">
              <Link className="btn btn--primary" to="/akinita">
                Όλες οι αγγελίες <Icon name="arrow" />
              </Link>
              <Link className="btn btn--outline" to="/">
                Αρχική σελίδα
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
