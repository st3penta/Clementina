import './App.css'

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

const features = [
  {
    number: '01',
    title: 'One page',
    description: 'Keep the story in a clear, vertical flow from top to bottom.',
  },
  {
    number: '02',
    title: 'Clear navigation',
    description: 'Jump straight to each section without leaving the page.',
  },
  {
    number: '03',
    title: 'Ready to grow',
    description: 'Replace the starter copy as your idea takes shape.',
  },
] as const

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#home">
          Clementina<span aria-hidden="true">.</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <ul>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="section hero" id="home" aria-labelledby="home-title">
          <div className="content-width">
            <p className="eyebrow">A one-page starting point</p>
            <h1 id="home-title">Your next idea starts here.</h1>
            <p className="hero-copy">
              A mobile-first foundation for the story you want to tell.
            </p>
            <a className="button" href="#features">
              Explore the page <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="section" id="features" aria-labelledby="features-title">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">01 / Features</p>
              <h2 id="features-title">Everything on one page.</h2>
              <p className="section-copy">
                Use these starter sections as a simple structure for your content.
              </p>
            </div>
            <div className="feature-grid">
              {features.map(({ number, title, description }) => (
                <article className="feature-card" key={number}>
                  <p className="feature-number">{number}</p>
                  <h3>{title}</h3>
                  <p className="feature-description">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="about" aria-labelledby="about-title">
          <div className="content-width about-layout">
            <div>
              <p className="eyebrow">02 / About</p>
              <h2 id="about-title">A foundation, not a finished product.</h2>
            </div>
            <p className="section-copy">
              Replace this starter copy with your story. The sections stay in one
              simple vertical flow on every screen size.
            </p>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="content-width contact-content">
            <p className="eyebrow">03 / Contact</p>
            <h2 id="contact-title">Make this page your own.</h2>
            <p className="section-copy">
              Add your preferred contact details or next step here when they are
              ready.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-content">
          <a className="brand footer-brand" href="#home">
            Clementina<span aria-hidden="true">.</span>
          </a>
          <a className="back-to-top" href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
