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
      <title>{'Transport - Golden Island Tours'}</title>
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
      <Header active="transport" logoLink />
      <section className="tour-hero transport-hero">
        <div className="tour-hero-bg" style={{ backgroundImage: "url('assets/images/kdh.webp')" }}></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">TRANSPORT OPTIONS</span>
          <h1>COMFORTABLE FLEET FOR EVERY GROUP</h1>
          <p className="tour-subtitle-hero">
            Choose the right vehicle for your Sri Lanka journey. We offer a Toyota KDH for smaller private groups and a
            Hino Liesse II bus for bigger, comfortable travel with full AC.
          </p>
          <div className="tour-quick-facts">
            <div className="fact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="22" height="18" rx="2"></rect>
                <path d="M1 9h22"></path>
                <path d="M7 21v-4"></path>
                <path d="M17 21v-4"></path>
              </svg>
              <div>
                <span className="fact-label">AVAILABLE FOR</span>
                <span className="fact-value">Tours, transfers, and airport pickups</span>
              </div>
            </div>
            <div className="fact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 13h18"></path>
                <path d="M5 13V7h14v6"></path>
                <circle cx="7.5" cy="17.5" r="1.5"></circle>
                <circle cx="16.5" cy="17.5" r="1.5"></circle>
              </svg>
              <div>
                <span className="fact-label">VEHICLES</span>
                <span className="fact-value">Toyota KDH and Hino Liesse II</span>
              </div>
            </div>
            <div className="fact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 17h14"></path>
                <path d="M6 17V9l6-4 6 4v8"></path>
                <path d="M9 17v-5h6v5"></path>
              </svg>
              <div>
                <span className="fact-label">COMFORT</span>
                <span className="fact-value">Full AC and spacious seating</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="transport-showcase" id="transport-fleet">
        <div className="container">
          <div className="transport-intro">
            <span className="transport-eyebrow">OUR CURRENT FLEET</span>
            <h2>Simple, comfortable, and practical transport for private travel</h2>
            <p>
              We keep the fleet focused on the vehicles that work best for Sri Lanka tours: a Toyota KDH for smaller
              groups and a Hino Liesse II for medium-sized groups who want more room and easy AC comfort.
            </p>
          </div>
          <div className="transport-grid">
            <article className="transport-card">
              <div className="transport-media">
                <img src="assets/images/kdh.webp" alt="Toyota KDH vehicle" />
              </div>
              <div className="transport-card-body">
                <div className="transport-card-header">
                  <span className="transport-tag">6-8 PASSENGERS</span>
                  <h3>Toyota KDH</h3>
                </div>
                <p>
                  Full AC and full comfortable seating for 6-8 passengers. Ideal for family tours, airport transfers,
                  city trips, and private Sri Lanka journeys.
                </p>
                <ul className="transport-specs">
                  <li>Best for small private groups</li>
                  <li>Full AC comfort</li>
                  <li>Flexible for tours and transfers</li>
                  <li>Good choice for couples and families with luggage</li>
                </ul>
              </div>
            </article>
            <article className="transport-card">
              <div className="transport-media">
                <img src="assets/images/bus.webp" alt="Hino Liesse II bus" />
              </div>
              <div className="transport-card-body">
                <div className="transport-card-header">
                  <span className="transport-tag">20-25 PASSENGERS</span>
                  <h3>Hino Liesse II</h3>
                </div>
                <p>
                  Full AC bus with very comfortable seating for 20-25 passengers. A strong option for group tours, day
                  trips, and longer route travel around Sri Lanka.
                </p>
                <ul className="transport-specs">
                  <li>Comfortable for larger groups</li>
                  <li>Full AC for long-distance travel</li>
                  <li>Great for tours, events, and corporate groups</li>
                  <li>Spacious and easy to travel in</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="transport-benefits">
        <div className="container">
          <div className="transport-intro transport-intro-small">
            <span className="transport-eyebrow">TRAVEL COMFORT</span>
            <h2>Built for smooth transfers and comfortable touring</h2>
          </div>
          <div className="features-grid transport-benefits-grid">
            <div className="feature">
              <h3>Full AC Comfort</h3>
              <p>Both vehicles are air-conditioned to keep journeys cool and comfortable in Sri Lanka weather.</p>
            </div>
            <div className="feature">
              <h3>Right Sized Fleet</h3>
              <p>The KDH suits 6-8 passengers, while the Hino Liesse II handles 20-25 passengers with ease.</p>
            </div>
            <div className="feature">
              <h3>Private Tour Ready</h3>
              <p>Perfect for airport pickups, hotel transfers, sightseeing days, and custom itineraries.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer id="contact" />
      <WhatsAppButton />
    </>
  );
}
