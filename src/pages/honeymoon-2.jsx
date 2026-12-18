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
      <title>{'Honeymoon Package 2 - Golden Island Tours'}</title>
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
          style={{ backgroundImage: "url('assets/images/honeymoon%20package2%20background.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">ROMANTIC ESCAPE</span>
          <h1>HONEYMOON PACKAGE 2</h1>
          <p className="tour-subtitle-hero">
            Celebrate your love with a beautiful journey combining golden beaches, wildlife adventures, misty mountains,
            and cultural experiences.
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
                <span className="fact-value">Romance, Nature &amp; Cultural</span>
              </div>
            </div>
            <div className="fact-item">
              <div>
                <span className="fact-label">STATUS</span>
                <span className="fact-value">Complete Journey</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tour-body">
        <div className="container tour-grid">
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>ROMANCE, NATURE &amp; SCENIC ESCAPE</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 | NEGOMBO (1 NIGHT)" icon open>
                <p>
                  Begin your honeymoon in Negombo, a charming coastal town close to the airport. Relax at Negombo Beach
                  and enjoy a romantic sunset walk along the shore. Take a peaceful boat ride through Negombo Lagoon,
                  surrounded by calm waters and birdlife. Explore the natural beauty of Muthurajawela Wetlands, a quiet
                  and scenic wetland rich in wildlife. You can also visit the Dutch canal and the lively fish market to
                  experience local culture together.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 02 & DAY 03 | TANGALLE (2 NIGHTS)" icon>
                <p>
                  Travel to Tangalle, known for its peaceful and less crowded beaches—perfect for couples. Relax on
                  beautiful beaches such as Tangalle Beach and Silent Beach, ideal for quiet moments, sunbathing, and
                  romantic walks. You can also visit nearby lagoons or simply enjoy your time at a luxury beachside
                  resort, surrounded by nature and the sound of the ocean.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 04 | UDAWALAWE (1 NIGHT)" icon>
                <p>
                  Continue to Udawalawe for a unique wildlife experience. Enjoy an exciting safari at Udawalawe National
                  Park, one of the best places to see elephants in their natural habitat. You may also spot deer,
                  buffalo, crocodiles, and many bird species. After the safari, relax at your peaceful villa near the
                  park, surrounded by nature.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 05 & DAY 06 | ELLA (2 NIGHTS)" icon>
                <p>
                  Travel to Ella, a small mountain town known for its breathtaking views and romantic atmosphere. Visit
                  the famous Nine Arches Bridge and enjoy scenic walks in the surrounding greenery. Hike to Little
                  Adam's Peak for stunning sunrise or sunset views. Explore Ravana Falls and Ravana Cave, and enjoy
                  adventurous activities at Flying Ravana Adventure Park. Ella offers a perfect mix of relaxation,
                  adventure, and unforgettable scenery for couples.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 07 & DAY 08 | KANDY (2 NIGHTS)" icon>
                <p>
                  Continue to Kandy, a beautiful city surrounded by hills and culture. Visit the sacred Temple of the
                  Sacred Tooth Relic, an important spiritual site. Enjoy a relaxing walk at Royal Botanic Gardens,
                  Peradeniya, known for its lush greenery and peaceful environment. You can also explore Kandy city,
                  enjoy lake views, and experience local culture together.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 09 | NEGOMBO (1 NIGHT)" icon>
                <p>
                  Return to Negombo for your final night. Relax by the beach, enjoy a romantic dinner, and reflect on
                  your unforgettable honeymoon journey together.
                </p>
              </AccordionItem>
              <AccordionItem title="DAY 10 | DEPARTURE" icon>
                <p>
                  Transfer to the airport for your departure, taking with you beautiful memories of your honeymoon in
                  Sri Lanka.
                </p>
              </AccordionItem>
            </ItineraryAccordion>
            <div className="tour-section-header" style={{ marginTop: '1.35rem' }}>
              <h2>HONEYMOON MOMENTS</h2>
              <div className="section-line"></div>
            </div>
            <p className="honeymoon-bubble-copy">
              From golden shores to misty hills, every stop becomes a shared love story.
            </p>
            <FeatureSlider id="honeymoon2FeatureSlider" aria-label="Honeymoon package 2 slideshow">
              <div
                className="kandy-slide active"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package2/honeymoon22.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package2/negomboc.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{
                  backgroundImage: "url('assets/images/Honeymoon%20package2/istockphoto-2159784931-640x640.webp')",
                }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package2/slhoneymoon.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package2/uda.webp')" }}
              ></div>
              <div
                className="kandy-slide"
                style={{ backgroundImage: "url('assets/images/Honeymoon%20package2/honey.wepb.avif')" }}
              ></div>
            </FeatureSlider>
            <div className="tour-section-header" style={{ marginTop: '1.35rem' }}>
              <h2>GALLERY PREVIEW</h2>
              <div className="section-line"></div>
            </div>
            <p className="trip-plan" style={{ marginBottom: '1rem' }}>
              Small visual highlights from this package: beach romance, safari adventure, mountain views, and cultural
              charm.
            </p>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package2/gellary%20preview/Romantic%20coastal%20sunset%20moments%20in%20Negombo.webp"
                  alt="Negombo romantic sunset"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Romantic coastal sunset moments in Negombo</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package2/gellary%20preview/Ocean%20adventure%20vibes%20for%20your%20beach-leg%20stays.webp"
                  alt="South coast ocean experience"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Ocean adventure vibes for your beach-leg stays</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package2/gellary%20preview/Udawalawe%20safari%20landscapes%20and%20wildlife%20moments.webp"
                  alt="Udawalawe wildlife scene"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Udawalawe safari landscapes and wildlife moments</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package2/gellary%20preview/Misty%20mountain%20views%20and%20scenic%20trails%20in%20Ella.webp"
                  alt="Ella mountain views"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Misty mountain views and scenic trails in Ella</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package2/gellary%20preview/Hill-country%20romance%20with%20dramatic%20railway%20scenery.webp"
                  alt="Nine arches and hill country mood"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Hill-country romance with dramatic railway scenery</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Honeymoon%20package2/gellary%20preview/Cultural%20and%20peaceful%20city%20moments%20in%20Kandy.webp"
                  alt="Kandy cultural stop"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Cultural and peaceful city moments in Kandy</figcaption>
              </figure>
            </div>
          </div>
          <aside className="tour-right">
            <div className="sticky-sidebar">
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="Honeymoon 2 route map with tour stops">
                  <RouteMap id="honeymoon2RouteMap" className="tour-route-map" />
                </div>
              </div>
              <div className="sidebar-widget">
                <h4 className="widget-title">EXPERIENCE HIGHLIGHTS</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <p>Romantic beach stays and quiet coastal escapes</p>
                  </div>
                  <div className="note-item">
                    <p>Wildlife safari with elephants in Udawalawe</p>
                  </div>
                  <div className="note-item">
                    <p>Scenic mountain views and adventures in Ella</p>
                  </div>
                  <div className="note-item">
                    <p>Cultural and peaceful experiences in Kandy</p>
                  </div>
                  <div className="note-item">
                    <p>Perfect balance of relaxation, adventure, and romance</p>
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
