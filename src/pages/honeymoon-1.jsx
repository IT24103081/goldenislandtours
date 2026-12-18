import RouteMap from '../components/RouteMap.jsx';
import FeatureSlider from '../components/FeatureSlider.jsx';
import ItineraryAccordion, { AccordionItem } from '../components/ItineraryAccordion.jsx';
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
      <title>{'Honeymoon Package 1 - Golden Island Tours'}</title>
      <link rel="icon" href="assets/favicon.ico" type="image/x-icon" />
      <link rel="stylesheet" href="css/styles.css" />
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />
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
      <Header active="tours" dropdownActive="honeymoon" />
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/honeymoon%20package1%20background.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">ROMANTIC ESCAPE</span>
          <h1>HONEYMOON PACKAGE 1</h1>
          <p className="tour-subtitle-hero">
            Enjoy an unforgettable honeymoon journey with beaches, nature, adventure, and peaceful moments together.
          </p>
          <div className="tour-quick-facts">
            <div className="fact-item">
              <div>
                <span className="fact-label">DURATION</span>
                <span className="fact-value">10 Days / 9 Nights</span>
              </div>
            </div>
            <div className="fact-item">
              <div>
                <span className="fact-label">STYLE</span>
                <span className="fact-value">Romantic, Nature &amp; Coastal</span>
              </div>
            </div>
            <div className="fact-item">
              <div>
                <span className="fact-label">STATUS</span>
                <span className="fact-value">Updated Itinerary</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tour-body">
        <div className="container tour-grid">
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>ROMANTIC SRI LANKA GETAWAY</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 & DAY 02 | NEGOMBO (2 NIGHTS)" icon open>
                <p>
                  Begin your honeymoon in Negombo, a charming coastal gateway. Explore Negombo Beach with romantic
                  sunset walks, take a peaceful boat ride through Negombo Lagoon surrounded by birdlife, discover the
                  tranquil beauty of Muthurajawela Wetlands, and visit the historic Dutch Canal and vibrant fish market.
                  Perfect for a gentle romantic start to your journey together.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 03 & DAY 04 | BENTOTA (2 NIGHTS)" icon>
                <p>
                  Travel to Bentota for golden beaches and coastal luxury. Enjoy Bentota Beach, take a romantic Madu
                  River safari through mangrove forests, visit the Kosgoda Turtle Hatchery to witness conservation
                  efforts, explore the lush Brief Garden and elegant Lunuganga Estate. Optional water sports add
                  adventure for couples seeking thrills by the ocean.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 05, DAY 06 & DAY 07 | GALLE / UNAWATUNA (3 NIGHTS)" icon>
                <p>
                  Continue to Unawatuna for extended romantic beach escapades. Relax at Unawatuna Beach and Jungle
                  Beach, hand-in-hand walks through historic Galle Fort, capture perfect moments at Dalawella Beach with
                  its iconic palm swings. Enjoy snorkeling, diving, and seasonal whale watching nearby. Three nights
                  allow for unhurried beach time and adventure.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 08 & DAY 09 | RAINFOREST ESCAPE (2 NIGHTS)" icon>
                <p>
                  Escape to the misty mountains near Sinharaja Rainforest for nature's romance. Hike through lush
                  greenery and encounter exotic birds and wildlife. Visit cascading waterfalls including Duvili Ella and
                  Bramana Ella. Relax with stunning tea estate views, soak in river baths, enjoy lodge privacy, and
                  savor mountain air. A peaceful conclusion before departure.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 10 | RETURN TO AIRPORT" icon>
                <p>
                  Transfer to the airport for your departure, carrying with you beautiful memories of your unforgettable
                  10-day honeymoon across Sri Lanka's most romantic destinations.
                </p>
              </AccordionItem>
            </ItineraryAccordion>
            <div className="tour-section-header" style={{ marginTop: '1.35rem' }}>
              <h2>HONEYMOON MOMENTS</h2>
              <div className="section-line"></div>
            </div>
            <p className="honeymoon-bubble-copy">
              Two hearts, one island, and a thousand sunset memories made together.
            </p>
            <FeatureSlider id="honeymoon1FeatureSlider" aria-label="Honeymoon package 1 slideshow">
              <div
                className="kandy-slide active"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/ben.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/bentota-beach.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Honeymoon%20package1/group-sinharaja-forest-reserve-rainforest-sri-lanka-12.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage: "url('assets/images/Honeymoon%20package1/kazden-cattapan-471259-unsplash.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/negombo.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Honeymoon%20package1/rainforest-eco-lodge-sinharaja-sri-lanka-7.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Honeymoon%20package1/shashank-hudkar-ZGhyszyGNRk-unsplash.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/un2a.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/una.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/unawatuna4.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/water.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package1/wijaya-beach-1080x675.webp')" }}
              ></div>
            </FeatureSlider>
            <div className="tour-section-header" style={{ marginTop: '1.35rem' }}>
              <h2>GALLERY PREVIEW</h2>
              <div className="section-line"></div>
            </div>
            <p className="trip-plan" style={{ marginBottom: '1rem' }}>
              A quick look at beaches, romantic escapes, and scenic nature moments from this honeymoon route.
            </p>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package1/gellary%20preview/Calm%20Negombo%20beachfront%20to%20begin%20your%20honeymoon.webp"
                  alt="Negombo beach moment"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Calm Negombo beachfront to begin your honeymoon</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package1/gellary%20preview/Peaceful%20lagoon%20and%20coastal%20views%20around%20Negombo.webp"
                  alt="Lagoon and coastal vibes"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Peaceful lagoon and coastal views around Negombo</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package1/gellary%20preview/Golden%20southern%20beaches%20around%20Bentota%20and%20Galle.webp"
                  alt="Southern beach views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Golden southern beaches around Bentota and Galle</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package1/gellary%20preview/Romantic%20old-world%20charm%20near%20Galle%20Fort.webp"
                  alt="Galle fort and coast"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Romantic old-world charm near Galle Fort</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package1/gellary%20preview/Misty%20hill%20country%20and%20rainforest-edge%20scenery.webp"
                  alt="Misty rainforest landscape"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Misty hill country and rainforest-edge scenery</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package1/gellary%20preview/Nature%20retreat%20mood%20with%20waterfall-region%20landscapes.webp"
                  alt="Waterfall and nature retreat"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Nature retreat mood with waterfall-region landscapes</figcaption>
              </figure>
            </div>
          </div>
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="Honeymoon package route map with tour stops">
                  <RouteMap id="honeymoonRouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">EXPERIENCE HIGHLIGHTS</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Romantic beach stays and sunset walks</p>
                  </div>
                  <div className="note-item">
                    <p>Luxury hotels and private, peaceful environments</p>
                  </div>
                  <div className="note-item">
                    <p>Nature experiences with waterfalls and rainforest adventures</p>
                  </div>
                  <div className="note-item">
                    <p>Cultural visits and unique local experiences</p>
                  </div>
                  <div className="note-item">
                    <p>Perfect mix of relaxation, adventure, and romance</p>
                  </div>
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">NEXT STEP</h4>
                <a href="inquire.html" className="btn-primary">
                  Request Honeymoon Quote
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
      {/* Footer */}
      <Footer id="contact" />
      <WhatsAppButton />
    </>
  );
}
