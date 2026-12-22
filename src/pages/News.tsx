import { Link } from 'react-router'
import { CtaBand } from '../components/Blocks'
import { SocialLinks } from '../components/Footer'
import { Icon } from '../components/Icon'
import { PageHero, Seo } from '../components/PageHead'
import { ANNOUNCEMENTS } from '../data/announcements'
import { paragraphs, parseDate, upperGr } from '../lib/format'

export default function News() {
  const items = [...ANNOUNCEMENTS].sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime())

  return (
    <>
      <Seo title="Ανακοινώσεις" />
      <PageHero crumbs={[{ label: 'Ανακοινώσεις' }]} eyebrow="ΠΛΗΡΟΦΟΡΙΕΣ" title="Ανακοινώσεις">
        <p>Νέα του γραφείου, ενημερώσεις και χρήσιμες συμβουλές για την αγορά ακινήτων.</p>
      </PageHero>

      <section className="section section--tight">
        <div className="container two-col two-col--reverse">
          <div className="news" id="news">
            {items.length === 0 && <p>Δεν υπάρχουν ανακοινώσεις αυτή τη στιγμή.</p>}
            {items.map((a) => {
              const dt = parseDate(a.date)
              const mon = upperGr(dt.toLocaleDateString('el-GR', { month: 'short' })).replace('.', '')
              return (
                <article key={a.date + a.title} className="news-item">
                  <time className="news-item__date" dateTime={a.date}>
                    <strong>{dt.getDate()}</strong>
                    <span>
                      {mon} {dt.getFullYear()}
                    </span>
                  </time>
                  <div>
                    {a.tag && <span className="news-item__tag">{upperGr(a.tag)}</span>}
                    <h2>{a.title}</h2>
                    <div className="prose">
                      {paragraphs(a.body).map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <aside className="sticky-side">
            <div className="side-card">
              <h3>Ψάχνετε ακίνητο;</h3>
              <p>
                Πείτε μας τι χρειάζεστε και θα σας ενημερώσουμε πρώτους για νέα ακίνητα που ταιριάζουν στα κριτήριά σας.
              </p>
              <Link className="btn btn--silver btn--block" to="/zitisi" style={{ marginTop: '18px' }}>
                Καταχωρήστε ζήτηση <Icon name="arrow" />
              </Link>
              <hr />
              <p style={{ marginBottom: '10px' }}>Ακολουθήστε μας</p>
              <SocialLinks style={{ marginTop: '0' }} />
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
