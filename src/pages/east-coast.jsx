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
      <title>{'East Coast Package - Golden Island Tours'}</title>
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
      <Header active="tours" dropdownActive="other" />
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/EAST%20COAST%20PACKAGE%20background%20image.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">OTHER PACKAGE</span>
          <h1>EAST COAST PACKAGE</h1>
          <p className="tour-subtitle-hero">
            Year-round 10-day 9-night east coast journey with beaches, history, wildlife, and relaxing coastal stays.
          </p>
        </div>
      </section>
      <section className="tour-body">
        <div className="container tour-grid">
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>10-DAY EAST COAST ITINERARY</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 | NEGOMBO (1 NIGHT)" icon open>
                <p>
                  Begin your journey in Negombo with a sunset walk at the beach, a relaxing lagoon boat ride, and visits
                  to Muthurajawela Wetlands, the Dutch canal, and the lively fish market.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 02 & DAY 03 | SIGIRIYA (2 NIGHTS)" icon>
                <p>
                  Travel to Sigiriya for a cultural and scenic stay. Visit Sigiriya Rock Fortress, explore Dambulla Cave
                  Temple, and enjoy a village experience or safari at nearby Minneriya National Park for possible
                  elephant sightings.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 04 & DAY 05 | TRINCOMALEE (2 NIGHTS)" icon>
                <p>
                  Continue to Trincomalee for beautiful beaches and clear waters. Relax at Nilaveli or Uppuveli Beach,
                  and enjoy Pigeon Island National Park for snorkeling or seasonal whale and dolphin watching.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 06 & DAY 07 | PASIKUDAH (2 NIGHTS)" icon>
                <p>
                  Travel to Pasikudah, known for shallow calm waters and long sandy beaches. Enjoy a quiet luxury beach
                  stay with time to swim, relax, and enjoy the peaceful coastline.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 08 & DAY 09 | ARUGAM BAY (2 NIGHTS)" icon>
                <p>
                  Continue to Arugam Bay, one of Sri Lanka’s best surfing destinations. Enjoy surfing, bird watching,
                  lagoon boat rides, and the laid-back beach atmosphere that combines adventure and relaxation.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 10 | RETURN TO NEGOMBO (DEPARTURE)" icon>
                <p>
                  Return to Negombo for your departure and enjoy your final moments in Sri Lanka after an unforgettable
                  east coast journey.
                </p>
              </AccordionItem>
            </ItineraryAccordion>
            <div className="tour-section-header" style={{ marginTop: '1.35rem' }}>
              <h2>HIGHLIGHT SLIDESHOW</h2>
              <div className="section-line"></div>
            </div>
            <p className="honeymoon-bubble-copy">
              A quick moving preview of the east coast beaches, cultural stops, and relaxed moments in this route.
            </p>
            <FeatureSlider id="eastCoastFeatureSlider" aria-label="East Coast slideshow">
              <div
                className="kandy-slide active"
                style={{
                  backgroundImage: "url('assets/images/Other%20packages/East%20Coast%20Package/135-1024x683.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/East%20Coast%20Package/70195243-Frescoes-the-Sigiriya-Damsels-Sigiriya-Sri-Lanka-Fresco-girls-from-Sigiriya.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/East%20Coast%20Package/DSC_4720-1024x683.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/East%20Coast%20Package/negombo-fishing-port_orig,webp.jpg')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/East%20Coast%20Package/resort-highlightsirf.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/East%20Coast%20Package/Sri_Lanka__Trincomalee.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/East%20Coast%20Package/surf-n-sun-arugam-bay-luxury-eco-hotel-surf-camp-arugam-bay-east-coast-sri-lanka-surf-trip-3-1.webp')",
                }}
              ></div>
            </FeatureSlider>
            <div className="tour-section-header" style={{ marginTop: '1.5rem' }}>
              <h2>GALLERY PREVIEW</h2>
              <div className="section-line"></div>
            </div>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/East%20Coast%20Package/gellary%20preview/Negombo%20lagoon%20views%20at%20the%20beginning%20and%20end%20of%20the%20journey.webp"
                  alt="Negombo lagoon views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Negombo lagoon views at the beginning and end of the journey</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/East%20Coast%20Package/gellary%20preview/Trincomalee%20beach%20and%20calm%20coastal%20views.webp"
                  alt="Trincomalee coastal scenery"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Trincomalee beach and calm coastal views</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/East%20Coast%20Package/gellary%20preview/Pasikudah%20shoreline%20with%20calm%20shallow%20waters.webp"
                  alt="Pasikudah beach views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Pasikudah shoreline with calm shallow waters</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/East%20Coast%20Package/gellary%20preview/Sigiriya%20Rock%20Fortress%20above%20the%20plains.webp"
                  alt="Sigiriya Rock Fortress"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Sigiriya Rock Fortress above the plains</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/East%20Coast%20Package/gellary%20preview/Dambulla%20Cave%20Temple%20and%20cultural%20heritage.webp"
                  alt="Dambulla cave temple"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Dambulla Cave Temple and cultural heritage</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/East%20Coast%20Package/gellary%20preview/Arugam%20Bay%20surf%20beach%20and%20relaxed%20atmosphere.webp.webp"
                  alt="Arugam Bay surf beach"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Arugam Bay surf beach and relaxed atmosphere</figcaption>
              </figure>
            </div>
          </div>
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="East Coast route map with tour stops">
                  <RouteMap id="eastCoastRouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">EXPERIENCE HIGHLIGHTS</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Explore iconic Sigiriya and cultural sites</p>
                  </div>
                  <div className="note-item">
                    <p>Relax on Sri Lanka’s most beautiful east coast beaches</p>
                  </div>
                  <div className="note-item">
                    <p>Enjoy snorkeling, whale watching, and surfing</p>
                  </div>
                  <div className="note-item">
                    <p>Experience nature, wildlife, and local culture</p>
                  </div>
                  <div className="note-item">
                    <p>Stay in comfortable beachside hotels and resorts</p>
                  </div>
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">NAVIGATION</h4>
                <a href="other-packages.html" className="btn-primary">
                  Back To Other Packages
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
