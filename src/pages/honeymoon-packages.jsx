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
      <title>{'Honeymoon Packages - Golden Island Tours'}</title>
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
      <Header active="tours" dropdownActive="honeymoon" />
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/HONEYMOON%20PACKAGES%20background.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">ROMANTIC COLLECTION</span>
          <h1>HONEYMOON PACKAGES</h1>
          <p className="tour-subtitle-hero">
            Celebrate your love with two beautiful honeymoon journeys across Sri Lanka, each offering the perfect blend
            of romance, nature, and unforgettable moments together.
          </p>
        </div>
      </section>
      <section className="tour-body">
        <div className="container trip-details-grid">
          <article className="trip-card">
            <h2>Honeymoon Package 1</h2>
            <p className="trip-plan">
              10-day 9-night romantic escape with beaches, nature, and coastal adventures—perfect for couples seeking
              the ultimate beach honeymoon.
            </p>
            <div className="trip-plan" style={{ marginTop: '0.8rem' }}>
              <ul>
                <li>Negombo, Bentota, Galle/Unawatuna beaches</li>
                <li>Rainforest waterfalls and peaceful mountain scenery</li>
                <li>Romantic boat rides, wildlife, and leisure experiences</li>
              </ul>
            </div>
            <p style={{ marginTop: '0.95rem' }}>
              <a href="honeymoon-1.html" className="btn-primary">
                Open Honeymoon Package 1
              </a>
            </p>
          </article>
          <article className="trip-card">
            <h2>Honeymoon Package 2</h2>
            <p className="trip-plan">
              10-day 9-night romance, nature &amp; scenic escape combining golden beaches, wildlife adventures, misty
              mountains, and cultural experiences.
            </p>
            <div className="trip-plan" style={{ marginTop: '0.8rem' }}>
              <ul>
                <li>Negombo, Tangalle, Udawalawe, Ella, Kandy journey</li>
                <li>Elephant safari, scenic mountain views, and waterfall adventures</li>
                <li>Cultural sites, peaceful retreats, and romantic escapes</li>
              </ul>
            </div>
            <p style={{ marginTop: '0.95rem' }}>
              <a href="honeymoon-2.html" className="btn-primary">
                Open Honeymoon Package 2
              </a>
            </p>
          </article>
          <article className="trip-card">
            <h2>Need A Custom Honeymoon?</h2>
            <p className="trip-plan">
              You can customize either package or combine elements from both into one uniquely tailored honeymoon
              experience.
            </p>
            <p style={{ marginTop: '0.95rem' }}>
              <a href="inquire.html" className="btn-primary">
                Request Custom Honeymoon
              </a>
            </p>
          </article>
        </div>
      </section>
      {/* Footer */}
      <Footer id="contact" />
      <WhatsAppButton />
    </>
  );
}
