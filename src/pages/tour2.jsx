import RouteMap from '../components/RouteMap.jsx';
import ItineraryAccordion, { AccordionItem } from '../components/ItineraryAccordion.jsx';
import Header from '../components/Header.jsx';
import Splash from '../components/Splash.jsx';

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, shrink-to-fit=no" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <title>{'Tour 2 — 6 Days / 5 Nights | Golden Island Tours'}</title>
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
      <Header active="tours" />
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/ella/Gemini_Generated_Image_1f27zh1f27zh1f27.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">Tour 2</span>
          <h1>COAST TO HILL CIRCUIT — 6 DAYS / 5 NIGHTS</h1>
          <p className="tour-subtitle-hero">
            A compact Sri Lanka journey from ancient Sigiriya and Kandy to Ella, Mirissa and Bentota, ending back at the
            airport.
          </p>
        </div>
      </section>
      <section className="tour-body">
        <div
          className="container tour-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}
        >
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>TOUR ITINERARY</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 | AIRPORT to SIGIRIYA" open>
                <p>
                  Arrive in Sri Lanka and travel directly to Sigiriya for your first overnight stay near the Cultural
                  Triangle.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 02 | SIGIRIYA to KANDY">
                <p>
                  Visit Sigiriya and continue to Kandy for an evening among the hill-country capital’s cultural
                  highlights.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 03 | KANDY to ELLA">
                <p>Journey through tea country to Ella and enjoy the scenic mountain setting on arrival.</p>
              </AccordionItem>
              <AccordionItem title="DAY 04 | ELLA to MIRISSA">
                <p>Travel down to the southern coast and settle into Mirissa for beach time and relaxation.</p>
              </AccordionItem>
              <AccordionItem title="DAY 05 | MIRISSA to BENTOTA">
                <p>Continue along the coast to Bentota for river, beach and leisure experiences.</p>
              </AccordionItem>
              <AccordionItem title="DAY 06 | BENTOTA to AIRPORT">
                <p>Transfer to the airport for departure after your 6-day, 5-night Sri Lanka journey.</p>
              </AccordionItem>
            </ItineraryAccordion>
          </div>
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container">
                  <RouteMap id="tour2RouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">GOOD TO KNOW</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Pack layers for hill country.</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <a href="/">HOME</a>
            <a href="tours.html">TOURS</a>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <a href="mailto:goldenislandtours26@gmail.com">goldenislandtours26@gmail.com</a>
          </div>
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
        <div className="footer-bottom">
          <p>Copyrights reserved by Golden Island Tours - © 2026</p>
        </div>
      </footer>
    </>
  );
}
