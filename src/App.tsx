import './App.css'

const navigation = [
  { id: 'location', label: 'Location' },
  { id: 'stay', label: 'Stay' },
  { id: 'directions', label: 'Directions' },
  { id: 'rsvp', label: 'RSVP' },
  { id: 'photos', label: 'Photo upload' },
] as const

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-bar content-width">
          <a className="brand" href="#location">
            Clementina <span aria-hidden="true">🍊</span>
          </a>
          <details className="site-menu">
            <summary className="menu-toggle" aria-controls="primary-navigation">
              <span className="hamburger-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>Menu</span>
            </summary>
            <nav
              className="site-nav"
              id="primary-navigation"
              aria-label="Main navigation"
            >
              <ul>
                {navigation.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(event) =>
                        event.currentTarget.closest('details')?.removeAttribute('open')
                      }
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section
          className="section location-section"
          id="location"
          aria-labelledby="location-title"
        >
          <div className="content-width">
            <p className="eyebrow">Two people. One extremely good pun.</p>
            <h1>Clem + Tina = Clementina</h1>
            <p className="hero-copy">
              In Italian, a clementina is a mandarin. In our case, it’s two
              people, one wedding, and a citrus pun with excellent commitment.
            </p>
            <article className="detail-card location-card">
              <p className="eyebrow">Location</p>
              <h2 id="location-title">Villa Clementina (working title)</h2>
              <p className="section-copy">123 Via TBD, Somewhere Italy-ish</p>
              <p className="fixture-note">
                Fixture alert: this is a fake address, not a destination. The
                real venue is still being peeled into place.
              </p>
            </article>
          </div>
        </section>

        <section className="section stay-section" id="stay" aria-labelledby="stay-title">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">01 / Stay</p>
              <h2 id="stay-title">Rest up. The dance floor awaits.</h2>
              <p className="section-copy">
                Our lodging fixture is The Grand Tangerine: excellent imaginary
                pillows, a minibar guarded by one suspicious orange.
              </p>
            </div>
            <p className="fixture-note">
              Hotel details and room blocks are TBD. Please don’t book anything
              based on this citrus-based fiction.
            </p>
          </div>
        </section>

        <section
          className="section directions-section"
          id="directions"
          aria-labelledby="directions-title"
        >
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">02 / Directions</p>
              <h2 id="directions-title">We’ll point you the right way. Eventually.</h2>
              <p className="section-copy">
                For now, follow your heart, then turn left at the imaginary
                orange grove. If your GPS says “Sicily,” you may have committed
                a little too hard to the theme.
              </p>
            </div>
            <p className="fixture-note">
              Real address, map, and travel tips will appear once the venue is
              confirmed. No need to navigate by fruit just yet.
            </p>
          </div>
        </section>

        <section className="section rsvp-section" id="rsvp" aria-labelledby="rsvp-title">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">03 / RSVP</p>
              <h2 id="rsvp-title">Can you make it? Our mandarin committee wants to know.</h2>
              <p className="section-copy">
                Fixture replies, pending an actual date and a working form:
              </p>
            </div>
            <ul className="reply-fixtures">
              <li>Yes! Save me a seat near the cake.</li>
              <li>Sorry, I’m a lemon and must stay home.</li>
            </ul>
            <p className="fixture-note">
              These are jokes, not buttons. The real RSVP form is still being
              squeezed into shape.
            </p>
          </div>
        </section>

        <section className="section photos-section" id="photos" aria-labelledby="photos-title">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">04 / Photo upload</p>
              <h2 id="photos-title">Bring on the blurry dance-floor evidence.</h2>
              <p className="section-copy">
                We promise to treasure every photo, even the ones taken while
                enthusiastically singing directly into the camera.
              </p>
            </div>
            <div className="upload-placeholder">
              <span className="upload-icon" aria-hidden="true">📸</span>
              <p className="upload-title">The album is still being peeled.</p>
              <p className="fixture-note">
                Photo uploads aren’t live yet. We’ll add the album once we pick
                a place to keep all that evidence.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-content">
          <a className="brand footer-brand" href="#location">
            Clementina <span aria-hidden="true">🍊</span>
          </a>
          <a className="back-to-top" href="#location">
            Back to the peel ↑
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
