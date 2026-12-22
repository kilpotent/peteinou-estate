import { Link } from 'react-router'
import { AgentPhoto, CtaBand } from '../components/Blocks'
import { Icon, type IconName } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'
import { SITE } from '../data/site'

const VALUES: [IconName, string, string][] = [
  [
    'shield',
    'Ειλικρίνεια',
    'Σας λέμε την αλήθεια για την αξία και την κατάσταση κάθε ακινήτου, ακόμη κι όταν δεν είναι αυτό που θα θέλατε να ακούσετε.',
  ],
  [
    'clock',
    'Συνέπεια',
    'Τηρούμε όσα συμφωνούμε και σας ενημερώνουμε σε κάθε στάδιο, χωρίς να χρειάζεται να μας κυνηγάτε.',
  ],
  [
    'users',
    'Προσωπική φροντίδα',
    'Κάθε πελάτης έχει έναν άνθρωπο να απευθυνθεί — που γνωρίζει την περίπτωσή του από την αρχή.',
  ],
  [
    'trend',
    'Γνώση της αγοράς',
    'Παρακολουθούμε συνεχώς τις τιμές και τις τάσεις, ώστε οι αποφάσεις σας να στηρίζονται σε πραγματικά δεδομένα.',
  ],
]

const SERVICES: [IconName, string, string][] = [
  ['home', 'Αγοραπωλησίες ακινήτων', 'Κατοικίες, επαγγελματικοί χώροι, οικόπεδα και αγροτεμάχια.'],
  ['key', 'Μισθώσεις', 'Εύρεση κατάλληλου μισθωτή ή ακινήτου, σύνταξη και καταχώρηση μισθωτηρίου.'],
  ['trend', 'Εκτίμηση αξίας', 'Ρεαλιστική εκτίμηση με βάση συγκριτικά στοιχεία της αγοράς.'],
  ['camera', 'Επαγγελματική προβολή', 'Φωτογράφιση και παρουσίαση του ακινήτου στα κατάλληλα κανάλια.'],
  ['scale', 'Νομικός & τεχνικός έλεγχος', 'Συντονισμός με δικηγόρους, συμβολαιογράφους και μηχανικούς.'],
  ['calc', 'Στεγαστικά δάνεια', 'Καθοδήγηση στη διαδικασία χρηματοδότησης και στα δικαιολογητικά.'],
  ['building', 'Επενδυτικά ακίνητα', 'Εντοπισμός ευκαιριών με σταθερή απόδοση.'],
  ['chat', 'Συμβουλευτική', 'Απαντήσεις σε κάθε ερώτηση πριν πάρετε οποιαδήποτε απόφαση.'],
]

export default function Company() {
  return (
    <>
      <Seo title="Η Εταιρεία" />
      <PageHero crumbs={[{ label: 'Εταιρεία' }]} eyebrow="Η ΕΤΑΙΡΕΙΑ" title={SITE.name}>
        <p>Ένα μεσιτικό γραφείο με προσωπικό χαρακτήρα, που βάζει τον άνθρωπο πάνω από τη συναλλαγή.</p>
      </PageHero>

      <section className="section">
        <div className="container split">
          <AgentPhoto />
          <div className="split__body prose reveal">
            <span className="eyebrow">ΛΙΓΑ ΛΟΓΙΑ ΓΙΑ ΕΜΑΣ</span>
            <h2>Ακίνητα με προσωπική φροντίδα</h2>
            <p>
              Η {SITE.name} δημιουργήθηκε από τη {SITE.agent} με έναν απλό στόχο: να προσφέρει ολοκληρωμένες υπηρεσίες
              ακινήτων με ειλικρίνεια, συνέπεια και σεβασμό προς κάθε πελάτη.
            </p>
            <p>
              Η αγορά, η πώληση ή η ενοικίαση ενός ακινήτου είναι από τις σημαντικότερες αποφάσεις στη ζωή κάθε
              ανθρώπου. Γι’ αυτό δεν βλέπουμε τους πελάτες μας ως «συναλλαγές», αλλά ως ανθρώπους με ανάγκες, όνειρα και
              ανησυχίες, που αξίζουν σωστή καθοδήγηση.
            </p>
            <p>
              Με γνώση της τοπικής αγοράς και ένα αξιόπιστο δίκτυο συνεργατών — δικηγόρων, συμβολαιογράφων, μηχανικών
              και πιστωτικών ιδρυμάτων — φροντίζουμε κάθε συναλλαγή να γίνεται με ασφάλεια, από την αρχή μέχρι το τέλος.
            </p>
            <Link className="btn btn--primary" to="/epikoinonia" style={{ marginTop: '12px' }}>
              Επικοινωνήστε μαζί μας <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow eyebrow--light">ΟΙ ΑΞΙΕΣ ΜΑΣ</span>
              <h2 style={{ color: '#fff' }}>Τι μας χαρακτηρίζει</h2>
            </div>
          </div>
          <div className="values reveal">
            {VALUES.map(([icon, title, text]) => (
              <div key={title} className="value">
                <Icon name={icon} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">ΥΠΗΡΕΣΙΕΣ</span>
              <h2>Τι προσφέρουμε</h2>
            </div>
            <p>Ολοκληρωμένη υποστήριξη για ιδιοκτήτες, αγοραστές, ενοικιαστές και επενδυτές.</p>
          </div>
          <ul className="service-list reveal">
            {SERVICES.map(([icon, title, text]) => (
              <li key={title}>
                <Icon name={icon} />
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
