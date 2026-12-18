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
      <title>{'Tour 1 — 12 Days / 11 Nights | Golden Island Tours'}</title>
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
          style={{ backgroundImage: "url('assets/images/anuradhapura/anuradhapura-whatsapp.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">Tour 1</span>
          <h1>CLASSIC SRI LANKA CIRCUIT — 12 DAYS / 11 NIGHTS</h1>
          <p className="tour-subtitle-hero">
            A private 12-day journey through Sri Lanka’s ancient cities, misty tea country and sun-kissed southern
            beaches — culture, wildlife and coastal relaxation.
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
              <AccordionItem title="DAY 01 | AIRPORT to NEGOMBO" open>
                <p>
                  Arrival at Bandaranaike International Airport and transfer to Negombo for an overnight stay and
                  recovery from the flight.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 02 | NEGOMBO to ANURADHAPURA">
                <p>
                  Drive to the ancient city of Anuradhapura. Explore stupas, the sacred Bodhi tree and archaeological
                  ruins.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 03 | ANURADHAPURA to SIGIRIYA">
                <p>Transfer to Sigiriya. Optional climb to the Sigiriya Rock Fortress and visit local village sites.</p>
              </AccordionItem>
              <AccordionItem title="DAY 04 | SIGIRIYA to POLONNARUWA">
                <p>
                  Drive to Polonnaruwa and tour the medieval capital by bike or tuk-tuk, visiting Gal Vihara and
                  Parakrama Samudra.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 05 | POLONNARUWA to KANDY">
                <p>Travel to Kandy. In the evening visit the Temple of the Tooth and stroll the Kandy Lake precinct.</p>
              </AccordionItem>
              <AccordionItem title="DAY 06 | KANDY to NUWARA ELIYA">
                <p>Journey into tea country. Visit a tea factory and enjoy cool hill-station air in Nuwara Eliya.</p>
              </AccordionItem>
              <AccordionItem title="DAY 07 | NUWARA ELIYA to ELLA">
                <p>Scenic travel to Ella; optional hikes to Little Adam's Peak or Nine Arch Bridge.</p>
              </AccordionItem>
              <AccordionItem title="DAY 08 | ELLA to YALA">
                <p>Drive south to Yala National Park for an afternoon/evening safari to spot leopards and elephants.</p>
              </AccordionItem>
              <AccordionItem title="DAY 09 | YALA to MIRISSA">
                <p>Transfer to Mirissa for beach time; optional whale-watching (seasonal) or relax on the sand.</p>
              </AccordionItem>
              <AccordionItem title="DAY 10 | MIRISSA to GALLE / UNAWATUNA">
                <p>Short drive to Galle Fort and Unawatuna; explore the historic ramparts and nearby beaches.</p>
              </AccordionItem>
              <AccordionItem title="DAY 11 | GALLE to NEGOMBO">
                <p>Return north to Negombo for an overnight near the airport and a leisurely evening by the lagoon.</p>
              </AccordionItem>
              <AccordionItem title="DAY 12 | NEGOMBO to AIRPORT">
                <p>Transfer to Bandaranaike International Airport for departure.</p>
              </AccordionItem>
            </ItineraryAccordion>
          </div>
          {/* Right Column: Route Map + Notes */}
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="Tour 1 route map with stops">
                  <RouteMap id="tour1RouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">GOOD TO KNOW</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Pack light layers for hill country; temperatures vary.</p>
                  </div>
                  <div className="note-item">
                    <p>Temples require modest dress; remove shoes before entering.</p>
                  </div>
                  <div className="note-item">
                    <p>Wildlife sightings are never guaranteed — be patient and arrive early for safaris.</p>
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
