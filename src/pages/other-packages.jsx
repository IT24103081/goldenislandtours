import SelectableTourCard from '../components/SelectableTourCard.jsx';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import Splash from '../components/Splash.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, shrink-to-fit=no" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <title>{'Other Packages - Golden Island Tours'}</title>
      <link rel="icon" href="assets/favicon.ico" type="image/x-icon" />
      <link rel="stylesheet" href="css/styles.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Splash />
      <Header active="tours" dropdownActive="other" />
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/OTHER%20PACKAGES%20background%20image.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">SPECIAL COLLECTION</span>
          <h1>OTHER PACKAGES</h1>
          <p className="tour-subtitle-hero">
            Choose between two year-round 10-day 9-night coastal journeys: North Coast and East Coast, each with unique
            cultural and natural experiences.
          </p>
        </div>
      </section>
      <section className="tour-body">
        <div className="container trip-details-grid">
          <article className="trip-card">
            <h2>North Coast Package</h2>
            <p className="trip-plan">
              Year-round 10-day 9-night journey focused on coastal landscapes, fishing culture, and calm beaches.
            </p>
            <div className="trip-plan" style={{ marginTop: '0.8rem' }}>
              <ul>
                <li>Jaffna and northern coastline sample route</li>
                <li>Culture, beaches, and local experiences</li>
                <li>Placeholder plan ready for your custom edits</li>
              </ul>
            </div>
            <p style={{ marginTop: '0.95rem' }}>
              <a href="north-coast.html" className="btn-primary">
                Open North Coast Package
              </a>
            </p>
          </article>
          <article className="trip-card">
            <h2>East Coast Package</h2>
            <p className="trip-plan">
              Year-round 10-day 9-night route featuring bays, lagoons, marine life, and beach relaxation.
            </p>
            <div className="trip-plan" style={{ marginTop: '0.8rem' }}>
              <ul>
                <li>Trincomalee to Arugam Bay sample flow</li>
                <li>Leisure, snorkeling, and scenic beach stops</li>
                <li>Placeholder plan ready for your custom edits</li>
              </ul>
            </div>
            <p style={{ marginTop: '0.95rem' }}>
              <a href="east-coast.html" className="btn-primary">
                Open East Coast Package
              </a>
            </p>
          </article>
          <article className="trip-card">
            <h2>Need A Custom Mix?</h2>
            <p className="trip-plan">
              You can combine North Coast, East Coast, honeymoon, or your classic route into one tailored package.
            </p>
            <p style={{ marginTop: '0.95rem' }}>
              <a href="inquire.html" className="btn-primary">
                Request Custom Other Package
              </a>
            </p>
          </article>
        </div>
      </section>
      <section className="tour-body" id="five-tour-package-tab">
        <div className="container">
          <div className="section-intro" style={{ marginBottom: '1.5rem' }}>
            <p className="section-eyebrow discounted-package-label">Discounted packages!</p>
            <h2>5-Tour Package - $700</h2>
            <p className="subtitle">
              Choose one of the five tours below. Each Open Tour button shows the full itinerary, map, and package
              details on its own page.
            </p>
            <p className="price-note">Full package price: $700. Children join free.</p>
            <p className="flash-offer-line">Flash offers are now available!</p>
          </div>
          <div className="trip-details-grid">
            <SelectableTourCard
              className="trip-card selectable-tour-card"
              data-tour-link="tour1.html"
              role="link"
              tabIndex="0"
              aria-label="Open Tour 1"
            >
              <h2>Tour 1</h2>
              <p className="trip-plan">
                Classic Sri Lanka circuit with culture, wildlife and coast across a 12-day journey.
              </p>
              <p style={{ marginTop: '0.95rem' }}>
                <a href="tour1.html" className="btn-primary">
                  Open Tour 1
                </a>
              </p>
            </SelectableTourCard>
            <SelectableTourCard
              className="trip-card selectable-tour-card"
              data-tour-link="tour2.html"
              role="link"
              tabIndex="0"
              aria-label="Open Tour 2"
            >
              <h2>Tour 2</h2>
              <p className="trip-plan">Shorter route with Sigiriya, Ella and southern beaches across 6 days.</p>
              <p style={{ marginTop: '0.95rem' }}>
                <a href="tour2.html" className="btn-primary">
                  Open Tour 2
                </a>
              </p>
            </SelectableTourCard>
            <SelectableTourCard
              className="trip-card selectable-tour-card"
              data-tour-link="tour3.html"
              role="link"
              tabIndex="0"
              aria-label="Open Tour 3"
            >
              <h2>Tour 3</h2>
              <p className="trip-plan">Coastal loop through south and east beach towns in a relaxed 9-day flow.</p>
              <p style={{ marginTop: '0.95rem' }}>
                <a href="tour3.html" className="btn-primary">
                  Open Tour 3
                </a>
              </p>
            </SelectableTourCard>
            <SelectableTourCard
              className="trip-card selectable-tour-card"
              data-tour-link="tour4.html"
              role="link"
              tabIndex="0"
              aria-label="Open Tour 4"
            >
              <h2>Tour 4</h2>
              <p className="trip-plan">Hill-and-coast route linking Kandy, Sigiriya, Ella and Unawatuna.</p>
              <p style={{ marginTop: '0.95rem' }}>
                <a href="tour4.html" className="btn-primary">
                  Open Tour 4
                </a>
              </p>
            </SelectableTourCard>
            <SelectableTourCard
              className="trip-card selectable-tour-card"
              data-tour-link="tour5.html"
              role="link"
              tabIndex="0"
              aria-label="Open Tour 5"
            >
              <h2>Tour 5</h2>
              <p className="trip-plan">A balanced 7-day cultural and scenic route from Sigiriya to Galle.</p>
              <p style={{ marginTop: '0.95rem' }}>
                <a href="tour5.html" className="btn-primary">
                  Open Tour 5
                </a>
              </p>
            </SelectableTourCard>
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer id="contact" />
      <WhatsAppButton />
    </>
  );
}
