import { useEffect, useRef, useState } from 'react'
import img1 from './assets/1.webp'
import img10 from './assets/10.webp'
import img13 from './assets/13.webp'
import img18 from './assets/18.webp'
import img19 from './assets/19.webp'
import img20 from './assets/20.webp'
import img22 from './assets/22.webp'
import logo from './assets/logo.svg'
import './App.css'

const galleryImages = Object.entries(
  import.meta.glob<string>('./assets/galleria/*.webp', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src)

const GOOGLE_URL = 'https://google.it'
const RSVP_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSepTjLGPwHnQSWkIUgsRNQbT8sB2JCrIGefLEApC_u_dHW1rA/viewform?usp=sharing&ouid=115514990705059685431'

const navigation = [
  { id: 'rsvp', label: 'RSVP' },
  { id: 'programma', label: 'Programma' },
  { id: 'regalo', label: 'Regalo' },
  { id: 'foto', label: 'Foto' },
  { id: 'dettagli', label: 'Dettagli' },
] as const

const programme = [
  { time: 'Ore [???]', title: 'Cerimonia civile' },
  { time: 'Ore [???]', title: 'Cocktail/Aperitivo' },
  { time: 'Ore [???]', title: 'Pranzo' },
  { time: 'Ore [???]', title: 'Taglio della torta' },
  { time: 'Ore [???]', title: 'Party' },
]

const CAHORS_MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d182262.74161990054!2d1.2742041572609408!3d44.45663748259766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12ac8957547d14fb%3A0x406f69c2f3fcea0!2s46000%20Cahors%2C%20Francia!5e0!3m2!1sit!2sit!4v1794672179521!5m2!1sit!2sit'

/** Wraps [???] placeholders in a highlighted <mark> so they are impossible to miss. */
function highlightPlaceholders(text: string) {
  return text.split(/(\[\?\?\?\])/g).map((part, index) =>
    part === '[???]' ? (
      <mark className="placeholder" key={index}>
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

function App() {
  const menuRef = useRef<HTMLDetailsElement>(null)
  const [photoIndex, setPhotoIndex] = useState(0)

  function movePhoto(delta: number) {
    setPhotoIndex(
      (current) =>
        (current + delta + galleryImages.length) % galleryImages.length,
    )
  }

  useEffect(() => {
    function closeMenuOnOutsideClick(event: MouseEvent) {
      const menu = menuRef.current
      if (menu?.open && !menu.contains(event.target as Node)) {
        menu.removeAttribute('open')
      }
    }

    document.addEventListener('click', closeMenuOnOutsideClick)
    return () => document.removeEventListener('click', closeMenuOnOutsideClick)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Salta al contenuto
      </a>
      <header className="site-header">
        <div className="header-bar content-width">
          <a className="brand" href="#home">
            Valentina &amp; Clément
          </a>
          <details className="site-menu" ref={menuRef}>
            <summary className="menu-toggle" aria-controls="primary-navigation">
              Menu
            </summary>
            <nav
              className="site-nav"
              id="primary-navigation"
              aria-label="Navigazione principale"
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
        <section className="section hero-section" id="home" aria-labelledby="hero-title">
          <div className="content-width">
            <p className="eyebrow">15 Maggio 2027</p>
            <h1 id="hero-title" className="hero-title">
              <img
                className="hero-logo"
                src={logo}
                alt="Valentina & Clément"
              />
            </h1>
            <p className="hero-copy">
              Non potevamo perdere l'occasione di celebrare e festeggiare
              assieme a voi la nostra unione. Abbiamo già detto «Sì» il 19
              Settembre 2026, ma niente ci impedisce di ripeterlo circondati
              dalle persone che più amiamo. Per questo...
            </p>
          </div>
        </section>

        <section
          className="section invite-section"
          id="invito"
          aria-labelledby="invite-title"
        >
          <div className="content-width">
            <img className="section-image" src={img1} alt="" />
            <h2 id="invite-title">
              Siamo felici di invitarti al nostro secondo matrimonio
            </h2>
            <p className="invite-names">Valentina &amp; Clement</p>
            <p className="invite-date">Sabato 15 Maggio 2027</p>
            <p className="invite-time">{highlightPlaceholders('Ore [???]')}</p>
            <div className="action-row">
              <a className="btn" href="#programma">
                Cerimonia
              </a>
              <a className="btn" href="#dettagli">
                Location
              </a>
            </div>
          </div>
        </section>

        <section className="section rsvp-section" id="rsvp" aria-labelledby="rsvp-title">
          <div className="content-width">
            <img className="section-image" src={img18} alt="" />
            <div className="section-heading">
              <h2 id="rsvp-title">Parteciperai?</h2>
              <p className="section-copy">
                {highlightPlaceholders(
                  'È gradita gentile conferma entro il [???].',
                )}{' '}
                Clicca{' '}
                <a
                  className="inline-link"
                  href={RSVP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  qui
                </a>{' '}
                per confermare la tua presenza.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section programme-section"
          id="programma"
          aria-labelledby="programme-title"
        >
          <div className="content-width">
            <img className="section-image" src={img19} alt="" />
            <div className="section-heading">
              <h2 id="programme-title">Programma della giornata</h2>
            </div>
            <ol className="timeline">
              {programme.map(({ time, title }) => (
                <li key={title}>
                  <span className="timeline-time">{highlightPlaceholders(time)}</span>
                  <span className="timeline-title">{title}</span>
                </li>
              ))}
            </ol>
            <p className="note">
              <strong>NO DRESS CODE</strong>
            </p>
            <p className="note">
              P.S. Se avete scarpe da ginnastica e un cambio sportivo,
              portatelo.
            </p>
          </div>
        </section>

        <section className="section gift-section" id="regalo" aria-labelledby="gift-title">
          <div className="content-width">
            <img className="section-image" src={img10} alt="" />
            <div className="section-heading">
              <h2 id="gift-title">Un pensiero per il nostro futuro</h2>
              <p className="section-copy">
                La vostra gioia nel festeggiare con noi è il regalo più
                prezioso. Per chi volesse comunque contribuire al nostro
                futuro, ecco un modo per farlo:
              </p>
            </div>
            <details className="gift-details">
              <summary>Mostra le coordinate</summary>
              <dl className="bank-details">
                <dt>IBAN</dt>
                <dd>{highlightPlaceholders('[???]')}</dd>
                <dt>Intestatario</dt>
                <dd>{highlightPlaceholders('[???]')}</dd>
              </dl>
            </details>
          </div>
        </section>

        <section className="section photos-section" id="foto" aria-labelledby="photos-title">
          <div className="content-width">
            <img className="section-image" src={img13} alt="" />
            <div className="section-heading">
              <h2 id="photos-title">Capture the love</h2>
              <p className="section-copy">
                Vorremmo poter rivivere questo meraviglioso giorno attraverso
                i vostri occhi, conservando più ricordi possibili. Clicca
                sulla macchinetta fotografica e condividi con noi i tuoi
                scatti.
              </p>
            </div>
            <div className="upload-placeholder">
              <a
                className="upload-icon"
                href={GOOGLE_URL}
                aria-label="Carica le tue foto"
              >
                📷
              </a>
            </div>
          </div>
        </section>

        <section
          className="section gallery-section"
          id="galleria"
          aria-labelledby="gallery-title"
        >
          <div className="content-width">
            <h2 id="gallery-title">Galleria</h2>
          </div>
          <div className="carousel">
            <button
              className="carousel-arrow"
              type="button"
              onClick={() => movePhoto(-1)}
              aria-label="Immagine precedente"
            >
              ‹
            </button>
            <img
              className="carousel-image"
              src={galleryImages[photoIndex]}
              alt=""
              decoding="async"
            />
            <button
              className="carousel-arrow"
              type="button"
              onClick={() => movePhoto(1)}
              aria-label="Immagine successiva"
            >
              ›
            </button>
          </div>
        </section>

        <section
          className="section details-section"
          id="dettagli"
          aria-labelledby="details-title"
        >
          <div className="content-width">
            <img className="section-image" src={img20} alt="" />
            <div className="section-heading">
              <h2 id="details-title">{highlightPlaceholders('Hotel [???]')}</h2>
              <p className="section-copy">
                {highlightPlaceholders(
                  'Le vostre camere sono prenotate al [???] hotel per le notti del Venerdì 14 e Sabato 15 Maggio. Per arrivi e/o partenze anticipate potete contattare l\u2019hotel al n° [???] o tramite email [???], indicando la prenotazione «Mariaje Vale & Clem».',
                )}
              </p>
              <div className="action-row">
                <a className="btn" href={GOOGLE_URL}>
                  Guarda l'hotel
                </a>
              </div>
            </div>
            <iframe
              className="map-embed"
              src={CAHORS_MAP}
              title="Mappa di Cahors, Francia"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </section>

        <section className="section thanks-section" aria-labelledby="thanks-title">
          <div className="content-width">
            <img className="section-image" src={img22} alt="" />
            <h2 id="thanks-title">Grazie di cuore!</h2>
            <p className="section-copy">
              Avervi accanto in questo giorno è per noi il dono più grande.
              Grazie per l'affetto con cui ci accompagnate da sempre, per le
              risate, i consigli e le spalle su cui ci siamo appoggiati; non
              vediamo l'ora di festeggiare con voi il primo giorno del resto
              della nostra vita.
            </p>
            <p className="thanks-signature">Vale &amp; Clém</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-content">
          <a className="brand footer-brand" href="#home">
            Valentina &amp; Clément
          </a>
          <a className="back-to-top" href="#home">
            Torna su ↑
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
