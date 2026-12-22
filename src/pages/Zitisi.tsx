import { CheckItem } from '../components/Blocks'
import { CategorySelect, Consent, ContactFields, Form, FormActions, FormStatus } from '../components/Form'
import { Icon } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'
import { SITE } from '../data/site'
import { telHref } from '../lib/format'

const FEATURES = [
  'Θέση στάθμευσης',
  'Αποθήκη',
  'Ανελκυστήρας',
  'Αυτόνομη θέρμανση',
  'Κήπος / βεράντα',
  'Επιπλωμένο',
  'Θέα',
  'Νεόδμητο',
  'Κατοικίδια επιτρέπονται',
]

export default function Zitisi() {
  return (
    <>
      <Seo title="Ζήτηση ακινήτου" />
      <PageHero crumbs={[{ label: 'Ζήτηση' }]} eyebrow="ΓΙΑ ΑΓΟΡΑΣΤΕΣ & ΕΝΟΙΚΙΑΣΤΕΣ" title="Πείτε μας τι ψάχνετε">
        <p>
          Δεν βρήκατε αυτό που θέλετε στις αγγελίες μας; Περιγράψτε μας το ακίνητο που αναζητάτε και θα σας ενημερώσουμε
          μόλις βρεθεί κάτι που σας ταιριάζει — συχνά πριν καν δημοσιευθεί.
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container two-col">
          <aside className="sticky-side">
            <div className="side-card">
              <h3>Πώς λειτουργεί</h3>
              <ul className="checklist">
                <CheckItem title="Καταγράφουμε τα κριτήριά σας" text="Περιοχή, τύπος, εμβαδόν, προϋπολογισμός." />
                <CheckItem title="Ψάχνουμε για εσάς" text="Στο χαρτοφυλάκιό μας και στο δίκτυο συνεργατών μας." />
                <CheckItem title="Σας ενημερώνουμε πρώτους" text="Μόλις βρεθεί κάτι κατάλληλο, σας καλούμε." />
              </ul>
              <hr />
              <p style={{ marginBottom: '10px' }}>Θέλετε να μιλήσουμε τώρα;</p>
              <a className="side-card__phone" href={telHref(SITE.mobile.tel)}>
                <Icon name="phone" />
                {SITE.mobile.display}
              </a>
            </div>
          </aside>

          <Form subject="Ζήτηση ακινήτου από την ιστοσελίδα">
            <div className="form-section">
              <h2 className="form-section__title">
                <span>1</span>Τι αναζητάτε
              </h2>
              <div className="form-grid">
                <div className="field field--full">
                  <span className="field__label" id="z-deal-label">
                    Ενδιαφέρομαι για <span className="req">*</span>
                  </span>
                  <div className="choices" role="radiogroup" aria-labelledby="z-deal-label">
                    <label className="choice">
                      <input type="radio" name="deal" value="Αγορά" required />
                      <span>
                        <Icon name="home" /> Αγορά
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
                  <label htmlFor="z-cat">
                    Κατηγορία ακινήτου <span className="req">*</span>
                  </label>
                  <CategorySelect id="z-cat" />
                </div>
                <div className="field">
                  <label htmlFor="z-loc">
                    Περιοχές προτίμησης <span className="req">*</span>
                  </label>
                  <input id="z-loc" name="areas" type="text" required placeholder="π.χ. Κέντρο, Βόρεια Προάστια" />
                </div>
                <div className="field">
                  <span className="field__label">Προϋπολογισμός (€)</span>
                  <div className="range">
                    <input
                      name="budgetMin"
                      type="number"
                      min="0"
                      inputMode="numeric"
                      placeholder="Από"
                      aria-label="Προϋπολογισμός από"
                      data-label="Προϋπολογισμός από (€)"
                    />
                    <input
                      name="budgetMax"
                      type="number"
                      min="0"
                      inputMode="numeric"
                      placeholder="Έως"
                      aria-label="Προϋπολογισμός έως"
                      data-label="Προϋπολογισμός έως (€)"
                    />
                  </div>
                </div>
                <div className="field">
                  <span className="field__label">Εμβαδόν (τ.μ.)</span>
                  <div className="range">
                    <input
                      name="areaMin"
                      type="number"
                      min="0"
                      inputMode="numeric"
                      placeholder="Από"
                      aria-label="Εμβαδόν από"
                      data-label="Εμβαδόν από (τ.μ.)"
                    />
                    <input
                      name="areaMax"
                      type="number"
                      min="0"
                      inputMode="numeric"
                      placeholder="Έως"
                      aria-label="Εμβαδόν έως"
                      data-label="Εμβαδόν έως (τ.μ.)"
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="z-bed">Υπνοδωμάτια</label>
                  <select id="z-bed" name="bedrooms">
                    <option>Αδιάφορο</option>
                    <option>1+</option>
                    <option>2+</option>
                    <option>3+</option>
                    <option>4+</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="z-when">Πότε το χρειάζεστε;</label>
                  <select id="z-when" name="timeframe">
                    <option>Άμεσα</option>
                    <option>Μέσα σε 3 μήνες</option>
                    <option>Μέσα σε 6 μήνες</option>
                    <option>Απλώς ψάχνω</option>
                  </select>
                </div>
                <div className="field field--full">
                  <span className="field__label">Επιθυμητά χαρακτηριστικά</span>
                  <div className="checks">
                    {FEATURES.map((f) => (
                      <label key={f} className="check">
                        <input type="checkbox" name="features" value={f} /> {f}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field field--full">
                  <label htmlFor="z-notes">Σχόλια</label>
                  <textarea id="z-notes" name="notes" placeholder="Οτιδήποτε άλλο θα θέλατε να γνωρίζουμε…"></textarea>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="form-section__title">
                <span>2</span>Στοιχεία επικοινωνίας
              </h2>
              <div className="form-grid">
                <ContactFields prefix="z" emailRequired={false} />
              </div>
              <div className="form" style={{ marginTop: '22px' }}>
                <Consent id="z-consent" />
                <FormActions label="Αποστολή ζήτησης" />
                <FormStatus />
              </div>
            </div>
          </Form>
        </div>
      </section>
    </>
  )
}
