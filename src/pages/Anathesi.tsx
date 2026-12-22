import { CheckItem } from '../components/Blocks'
import { CategorySelect, Consent, ContactFields, Form, FormActions, FormStatus } from '../components/Form'
import { Icon } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'
import { SITE } from '../data/site'
import { telHref } from '../lib/format'

export default function Anathesi() {
  return (
    <>
      <Seo title="Ανάθεση ακινήτου" />
      <PageHero crumbs={[{ label: 'Ανάθεση' }]} eyebrow="ΓΙΑ ΙΔΙΟΚΤΗΤΕΣ" title="Αναθέστε μας το ακίνητό σας">
        <p>
          Θέλετε να πουλήσετε ή να νοικιάσετε; Συμπληρώστε τη φόρμα και θα επικοινωνήσουμε μαζί σας για να γνωριστούμε
          και να δούμε μαζί το ακίνητο.
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="steps reveal" style={{ marginBottom: '64px' }}>
            <div className="step">
              <h3>Επικοινωνία &amp; γνωριμία</h3>
              <p>Συμπληρώνετε τη φόρμα ή μας καλείτε. Συζητάμε τις ανάγκες, τους στόχους και το χρονοδιάγραμμά σας.</p>
            </div>
            <div className="step">
              <h3>Αυτοψία &amp; εκτίμηση</h3>
              <p>
                Επισκεπτόμαστε το ακίνητο και σας προτείνουμε ρεαλιστική τιμή, με βάση τα πραγματικά δεδομένα της
                αγοράς.
              </p>
            </div>
            <div className="step">
              <h3>Προβολή &amp; διαπραγμάτευση</h3>
              <p>
                Προβάλλουμε το ακίνητο, οργανώνουμε τις επισκέψεις και διαπραγματευόμαστε για λογαριασμό σας μέχρι την
                υπογραφή.
              </p>
            </div>
          </div>

          <div className="two-col">
            <aside className="sticky-side">
              <div className="side-card">
                <h3>Γιατί να μας εμπιστευτείτε</h3>
                <ul className="checklist">
                  <CheckItem title="Σωστή τιμολόγηση" text="Ούτε πολύ χαμηλά, ούτε εκτός αγοράς." />
                  <CheckItem
                    title="Επαγγελματική προβολή"
                    text="Ποιοτικές φωτογραφίες και παρουσίαση στα κατάλληλα κανάλια."
                  />
                  <CheckItem title="Επιλεγμένοι ενδιαφερόμενοι" text="Επισκέψεις μόνο από σοβαρούς υποψήφιους." />
                  <CheckItem title="Πλήρης υποστήριξη" text="Από τα έγγραφα μέχρι το συμβόλαιο." />
                </ul>
                <hr />
                <p style={{ marginBottom: '10px' }}>Προτιμάτε να μιλήσουμε;</p>
                <a className="side-card__phone" href={telHref(SITE.mobile.tel)}>
                  <Icon name="phone" />
                  {SITE.mobile.display}
                </a>
              </div>
            </aside>

            <Form subject="Ανάθεση ακινήτου από την ιστοσελίδα">
              <div className="form-section">
                <h2 className="form-section__title">
                  <span>1</span>Στοιχεία ακινήτου
                </h2>
                <div className="form-grid">
                  <div className="field field--full">
                    <span className="field__label" id="a-deal-label">
                      Τι θέλετε να κάνετε; <span className="req">*</span>
                    </span>
                    <div className="choices" role="radiogroup" aria-labelledby="a-deal-label">
                      <label className="choice">
                        <input type="radio" name="deal" value="Πώληση" required />
                        <span>
                          <Icon name="tag" /> Πώληση
                        </span>
                      </label>
                      <label className="choice">
                        <input type="radio" name="deal" value="Ενοικίαση" required />
                        <span>
                          <Icon name="key" /> Ενοικίαση
                        </span>
                      </label>
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="a-cat">
                      Κατηγορία ακινήτου <span className="req">*</span>
                    </label>
                    <CategorySelect id="a-cat" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-loc">
                      Περιοχή / διεύθυνση <span className="req">*</span>
                    </label>
                    <input id="a-loc" name="location" type="text" required placeholder="π.χ. Κέντρο, οδός…" />
                  </div>
                </div>
                <div className="form-grid form-grid--3" style={{ marginTop: '18px' }}>
                  <div className="field">
                    <label htmlFor="a-area">Εμβαδόν (τ.μ.)</label>
                    <input id="a-area" name="area" type="number" min="0" inputMode="numeric" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-floor">Όροφος</label>
                    <input id="a-floor" name="floor" type="text" placeholder="π.χ. 2ος" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-year">Έτος κατασκευής</label>
                    <input id="a-year" name="year" type="number" min="1900" max="2100" inputMode="numeric" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-bed">Υπνοδωμάτια</label>
                    <input id="a-bed" name="bedrooms" type="number" min="0" inputMode="numeric" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-bath">Μπάνια</label>
                    <input id="a-bath" name="bathrooms" type="number" min="0" inputMode="numeric" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-price">Επιθυμητή τιμή (€)</label>
                    <input id="a-price" name="price" type="number" min="0" inputMode="numeric" />
                  </div>
                </div>
                <div className="field" style={{ marginTop: '18px' }}>
                  <label htmlFor="a-desc">Περιγραφή</label>
                  <textarea
                    id="a-desc"
                    name="description"
                    placeholder="Πείτε μας λίγα λόγια για το ακίνητο: κατάσταση, θέρμανση, θέση στάθμευσης, αποθήκη, θέα…"
                  ></textarea>
                </div>
              </div>

              <div className="form-section">
                <h2 className="form-section__title">
                  <span>2</span>Στοιχεία επικοινωνίας
                </h2>
                <div className="form-grid">
                  <ContactFields prefix="a" emailRequired={false} />
                  <div className="field field--full">
                    <label htmlFor="a-when">Πότε προτιμάτε να σας καλέσουμε;</label>
                    <select id="a-when" name="callTime">
                      <option>Οποιαδήποτε ώρα</option>
                      <option>Πρωί (09:00 – 13:00)</option>
                      <option>Μεσημέρι (13:00 – 17:00)</option>
                      <option>Απόγευμα (μετά τις 17:00)</option>
                    </select>
                  </div>
                </div>
                <div className="form" style={{ marginTop: '22px' }}>
                  <Consent id="a-consent" />
                  <FormActions label="Αποστολή ανάθεσης" />
                  <FormStatus />
                </div>
              </div>
            </Form>
          </div>
        </div>
      </section>
    </>
  )
}
