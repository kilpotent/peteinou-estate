import { Lines } from '../components/Blocks'
import { Consent, ContactFields, Form, FormActions, FormStatus } from '../components/Form'
import { Icon } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'
import { fullAddress, mapsQuery, SITE } from '../data/site'
import { telHref } from '../lib/format'

export default function Contact() {
  return (
    <>
      <Seo title="Επικοινωνία" />
      <PageHero crumbs={[{ label: 'Επικοινωνία' }]} eyebrow="ΠΛΗΡΟΦΟΡΙΕΣ" title="Επικοινωνία">
        <p>
          Είμαστε εδώ για κάθε ερώτηση. Καλέστε μας, στείλτε μας email ή συμπληρώστε τη φόρμα και θα σας απαντήσουμε
          το συντομότερο.
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="contact-cards reveal">
            <div className="contact-card">
              <Icon name="phone" />
              <span>ΤΗΛΕΦΩΝΟ</span>
              <strong>
                <a href={telHref(SITE.mobile.tel)}>{SITE.mobile.display}</a>
                <br />
                <a href={telHref(SITE.phone.tel)}>{SITE.phone.display}</a>
              </strong>
            </div>
            <a className="contact-card" href={`mailto:${SITE.email}`}>
              <Icon name="mail" />
              <span>EMAIL</span>
              <strong>{SITE.email}</strong>
            </a>
            <div className="contact-card">
              <Icon name="pin" />
              <span>ΔΙΕΥΘΥΝΣΗ</span>
              <strong>{fullAddress}</strong>
            </div>
            <div className="contact-card">
              <Icon name="clock" />
              <span>ΩΡΑΡΙΟ</span>
              <strong>
                <Lines lines={SITE.hours} />
              </strong>
            </div>
          </div>

          <div className="contact-layout">
            <Form className="form-section form" subject="Μήνυμα από την ιστοσελίδα">
              <h2 className="form-section__title" style={{ marginBottom: '6px' }}>
                Στείλτε μας μήνυμα
              </h2>
              <div className="form-grid">
                <ContactFields prefix="c" emailRequired />
                <div className="field field--full">
                  <label htmlFor="c-subject">Θέμα</label>
                  <select id="c-subject" name="subject">
                    <option>Γενική ερώτηση</option>
                    <option>Ενδιαφέρον για αγορά</option>
                    <option>Ενδιαφέρον για ενοικίαση</option>
                    <option>Ανάθεση ακινήτου</option>
                    <option>Στεγαστικό δάνειο</option>
                    <option>Άλλο</option>
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="c-msg">
                    Μήνυμα <span className="req">*</span>
                  </label>
                  <textarea id="c-msg" name="message" required></textarea>
                </div>
              </div>
              <Consent id="c-consent" />
              <FormActions label="Αποστολή μηνύματος" />
              <FormStatus />
            </Form>

            <div className="map reveal">
              <iframe
                title="Χάρτης — τοποθεσία γραφείου"
                src={`https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
