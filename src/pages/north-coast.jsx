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
      <title>{'North Coast Package - Golden Island Tours'}</title>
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
          style={{ backgroundImage: "url('assets/images/NORTH%20COAST%20PACKAGE%20background%20image.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">OTHER PACKAGE</span>
          <h1>NORTH COAST PACKAGE</h1>
          <p className="tour-subtitle-hero">
            Year-round 10-day 9-night north coast journey with quiet beaches, rich culture, wildlife, and peaceful
            coastal escapes.
          </p>
        </div>
      </section>
      <section className="tour-body">
        <div className="container tour-grid">
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>10-DAY NORTH COAST ITINERARY</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 | NEGOMBO (1 NIGHT)" icon open>
                <p>
                  Begin your journey in Negombo with a sunset beach walk, a lagoon boat ride, and visits to
                  Muthurajawela Wetlands, the Dutch canal, and the fish market.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 02 & DAY 03 | KALPITIYA (2 NIGHTS)" icon>
                <p>
                  Travel to Kalpitiya for quiet beaches, dolphin watching, kite surfing, and relaxing lagoon boat rides
                  in one of Sri Lanka’s best dolphin-viewing regions.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 04 & DAY 05 | WILPATTU (2 NIGHTS)" icon>
                <p>
                  Continue to Wilpattu National Park for an exciting safari among villus and wildlife, with chances to
                  spot leopards, elephants, sloth bears, deer, and birds.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 06 & DAY 07 | MANNAR (2 NIGHTS)" icon>
                <p>
                  Travel to Mannar to explore Adam’s Bridge, Mannar Fort, and peaceful landscapes, with excellent bird
                  watching during migration seasons.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 08, DAY 09 & DAY 10 | JAFFNA (3 NIGHTS)" icon>
                <p>
                  Continue to Jaffna for cultural exploration, visiting Nallur Kandaswamy Kovil, Jaffna Fort, nearby
                  islands, quiet beaches, and traditional northern cuisine.
                </p>
              </AccordionItem>
              <AccordionItem title="RETURN TO NEGOMBO | DEPARTURE" icon>
                <p>
                  Return to Negombo for your departure and relax before your flight after an unforgettable north coast
                  journey.
                </p>
              </AccordionItem>
            </ItineraryAccordion>
            <div className="tour-section-header" style={{ marginTop: '1.35rem' }}>
              <h2>HIGHLIGHT SLIDESHOW</h2>
              <div className="section-line"></div>
            </div>
            <p className="honeymoon-bubble-copy">
              A moving preview of beaches, wildlife, and northern heritage stops along the route.
            </p>
            <FeatureSlider id="northCoastFeatureSlider" aria-label="North Coast slideshow">
              <div
                className="kandy-slide active"
                style={{
                  backgroundImage: "url('assets/images/Other%20packages/North%20Coast%20Package/1177370146.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/North%20Coast%20Package/A27I6016-Custom-scaled.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage:
                    "url('assets/images/Other%20packages/North%20Coast%20Package/cde7fd34-hero-23-1068x601-1-1024x576.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage: "url('assets/images/Other%20packages/North%20Coast%20Package/DSC81411.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Other%20packages/North%20Coast%20Package/ro.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage: "url('assets/images/Other%20packages/North%20Coast%20Package/wilpttu.webp')",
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
                  src="assets/images/Other%20packages/North%20Coast%20Package/gellary%20preview/Negombo%20beach%20and%20lagoon%20views.webp"
                  alt="Negombo beach and lagoon views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Negombo beach and lagoon views</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/North%20Coast%20Package/gellary%20preview/Wildlife%20safari%20moments%20in%20Wilpattu-style%20country.webp"
                  alt="Wildlife safari landscape"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Wildlife safari moments in Wilpattu-style country</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/North%20Coast%20Package/gellary%20preview/Cultural%20heritage%20and%20sacred%20northern%20sites.webp"
                  alt="Cultural heritage and sacred site"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Cultural heritage and sacred northern sites</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/North%20Coast%20Package/gellary%20preview/Quiet%20coastline%20and%20ocean%20views.webp"
                  alt="Quiet coastline and ocean views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Quiet coastline and ocean views</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/North%20Coast%20Package/gellary%20preview/Historic%20travel%20scenery%20across%20the%20north.webp"
                  alt="Historic travel scenery"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Historic travel scenery across the north</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Other%20packages/North%20Coast%20Package/gellary%20preview/Coastal%20departure%20views%20at%20the%20end%20of%20the%20journey.webp"
                  alt="Coastal departure views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Coastal departure views at the end of the journey</figcaption>
              </figure>
            </div>
          </div>
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="North Coast route map with tour stops">
                  <RouteMap id="northCoastRouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">EXPERIENCE HIGHLIGHTS</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Dolphin watching and beach relaxation in Kalpitiya</p>
                  </div>
                  <div className="note-item">
                    <p>Safari adventure in Wilpattu National Park</p>
                  </div>
                  <div className="note-item">
                    <p>Unique landscapes and birdlife in Mannar</p>
                  </div>
                  <div className="note-item">
                    <p>Cultural exploration in Jaffna</p>
                  </div>
                  <div className="note-item">
                    <p>A peaceful and less crowded travel experience</p>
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
