import SelectableTourCard from '../components/SelectableTourCard.jsx';
import Header from '../components/Header.jsx';
import Splash from '../components/Splash.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, shrink-to-fit=no" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <title>{'5-Tour Package - Golden Island Tours'}</title>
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
      <Header active="tours" dropdownActive="five" />
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/anuradhapura/anuradhapura-whatsapp.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">PACKAGE CHOOSER</span>
          <h1>5-TOUR PACKAGE</h1>
          <p className="tour-subtitle-hero">
            Choose one of the five tours below. Each button opens the full itinerary, route map, and all package details
            on its own page.
          </p>
          <p className="price-note">
            Discount tag applies to the full package. Full package price: $700. Children join free.
          </p>
        </div>
      </section>
      <section className="tour-body">
        <div className="container">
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
      <footer className="footer" id="contact">
        <div className="footer-background"></div>
        <div className="footer-container">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <a href="/">HOME</a>
            <a href="tours.html">TOURS</a>
            <a href="transport.html">TRANSPORT</a>
            <a href="inquire.html">INQUIRE</a>
            <a href="contact.html">CONTACT US</a>
          </div>
          <div className="footer-column">
            <h4>Tour Packages</h4>
            <a href="tours.html">Annual Tour</a>
            <a href="five-tour-package.html">5-Tour Package</a>
            <a href="honeymoon-packages.html">Honeymoon Packages</a>
            <a href="other-packages.html">Other Packages</a>
          </div>
          <div className="footer-column footer-contact">
            <h4>Contact Us</h4>
            <p className="contact-line">
              <a href="tel:+393314886545">+39 3314886545</a>
            </p>
            <p className="contact-line">
              <a href="tel:+94764734460">+94 76 473 4460</a>
            </p>
            <p className="contact-line">
              <a href="mailto:goldenislandtours26@gmail.com">goldenislandtours26@gmail.com</a>
            </p>
            <div className="social-icons">
              <a
                href="https://www.tiktok.com/@golden.island.tou"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="TikTok"
              >
                <i className="fa-brands fa-tiktok" aria-hidden="true"></i>
              </a>
              <a
                href="https://www.facebook.com/people/Golden-Island-Tours/61589062685512/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f" aria-hidden="true"></i>
              </a>
              <a
                href="https://www.instagram.com/goldenislandtours_lk?hvrq=eHR3MGhsZnBiem80&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Copyrights reserved by Golden Island Tours - © 2026</p>
        </div>
      </footer>
      <WhatsAppButton />
    </>
  );
}
