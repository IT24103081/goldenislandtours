import RouteMap from '../components/RouteMap.jsx';
import ItineraryAccordion, { AccordionItem } from '../components/ItineraryAccordion.jsx';
import Header from '../components/Header.jsx';
import Splash from '../components/Splash.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, shrink-to-fit=no" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <title>{'Tour 3 — 9 Days / 8 Nights | Golden Island Tours'}</title>
      <link rel="stylesheet" href="css/styles.css" />
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />
      <link rel="stylesheet" href="css/styles.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    </>
  );
}

export function Scripts() {
  return (
    <>
      <script
        src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
        crossOrigin=""
      ></script>
    </>
  );
}

export default function Page() {
  return (
    <>
      <Splash />
      {/* Header (same core as tours.html) */}
      <Header active="tours" />
      {/* Tour Hero Cover */}
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/Galle/srilankabeaches6.jpg.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">Tour 3</span>
          <h1>COASTAL BEACH LOOP — 9 DAYS / 8 NIGHTS</h1>
          <p className="tour-subtitle-hero">
            A coastal route from Galle to Arugam Bay, Pasikudah, Nilaveli and Kalpitiya before ending in Negombo and the
            airport.
          </p>
        </div>
      </section>
      {/* Tour Body Layout (matches tours.html core) */}
      <section className="tour-body">
        <div
          className="container tour-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}
        >
          {/* Left Column: Itinerary */}
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>TOUR ITINERARY</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 | AIRPORT to GALLE" open>
                <p>Arrive in Sri Lanka and transfer to Galle for a relaxed coastal start to the journey.</p>
              </AccordionItem>
              <AccordionItem title="DAY 02 | GALLE to MIRISSA">
                <p>Continue along the southern coast to Mirissa for beaches, downtime and ocean views.</p>
              </AccordionItem>
              <AccordionItem title="DAY 03 | MIRISSA to ARUGAMBAY">
                <p>Travel across the island to Arugam Bay for the east coast’s surf and beach atmosphere.</p>
              </AccordionItem>
              <AccordionItem title="DAY 04 | ARUGAMBAY to PASIKUDA">
                <p>Move north along the east coast to Pasikudah for calm shallow waters and a restful stay.</p>
              </AccordionItem>
              <AccordionItem title="DAY 05 | PASIKUDA to NILAVELI">
                <p>Continue to Nilaveli for more coastal scenery and easy access to the Trincomalee area.</p>
              </AccordionItem>
              <AccordionItem title="DAY 06 | NILAVELI to KALPITIYA">
                <p>
                  Travel across the island to Kalpitiya, known for long beaches, lagoons and a peaceful coastal setting.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 07 | KALPITIYA to NEGOMBO">
                <p>Return to Negombo for your final night near the airport and some relaxed time before departure.</p>
              </AccordionItem>
              <AccordionItem title="DAY 08 | NEGOMBO to AIRPORT">
                <p>Transfer to Bandaranaike International Airport for departure.</p>
              </AccordionItem>
            </ItineraryAccordion>
          </div>
          {/* Right Column: Route Map + Notes */}
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="Tour 3 route map with stops">
                  <RouteMap id="tour3RouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">GOOD TO KNOW</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Bring swimwear, light clothing and sun protection for the coastal route.</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
      {/* Footer (same core) */}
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
            <a href="honeymoon-packages.html">Honeymoon Packages</a>
            <a href="other-packages.html">Other Packages</a>
          </div>
          <div className="footer-column">
            <h4>Destinations</h4>
            <span>Galle</span>
            <span>Mirissa</span>
            <span>Yala</span>
            <span>Anuradhapura</span>
            <span>Sigiriya</span>
            <span>Kandy</span>
            <span>Ella</span>
          </div>
          <div className="footer-column footer-contact">
            <h4>Contact Us</h4>
            <p className="contact-line">
              <span>No 105D, Mathara Road, Pettigalawatta, Sri Lanka</span>
            </p>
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
          <div className="footer-bottom-links">
            <a href="privacy-policy.html">Privacy Policy</a>
            <a href="terms-conditions.html">Terms &amp; Conditions</a>
          </div>
        </div>
      </footer>
      <WhatsAppButton />
    </>
  );
}
