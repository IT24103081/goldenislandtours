import RouteMap from '../components/RouteMap.jsx';
import ItineraryAccordion, { AccordionItem } from '../components/ItineraryAccordion.jsx';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import Splash from '../components/Splash.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

// VIEW TOUR opens that day's trip details.
const viewTour = (event) => {
  const day = event.currentTarget.dataset.day || '01';
  window.location.href = `trip-details.html?day=${encodeURIComponent(day)}`;
};

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, shrink-to-fit=no" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <title>{'Sri Lanka Splendors Tour - Golden Island Tours'}</title>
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
      <Header active="tours" dropdownActive="tours" />
      {/* Tour Hero Cover */}
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/SRI%20LANKA%20SPLENDORS%20background.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">SIGNATURE TOUR</span>
          <h1>SRI LANKA SPLENDORS</h1>
          <p className="tour-subtitle-hero">
            Discover the splendors of Sri Lanka, its beautiful landscapes, rich history, and incredible wildlife!
          </p>
          <div className="tour-quick-facts">
            <div className="fact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <div>
                <span className="fact-label">DURATION</span>
                <span className="fact-value">14-Day Private Tour</span>
              </div>
            </div>
            <div className="fact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <div>
                <span className="fact-label">GROUP SIZE</span>
                <span className="fact-value">Private Tour</span>
              </div>
            </div>
            <div className="fact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <div>
                <span className="fact-label">TOUR TYPE</span>
                <span className="fact-value">Culture &amp; Wildlife</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Tour Body Layout */}
      <section className="tour-body">
        <div className="container tour-grid">
          {/* Left Column: Itinerary */}
          <div className="tour-left">
            <div className="tour-section-header">
              <h2>TOUR ITINERARY</h2>
              <div className="section-line"></div>
            </div>
            <ItineraryAccordion>
              <AccordionItem title="DAY 01 | GALLE" icon open>
                <p>
                  2 nights in Galle with a 5-star villa stay, breakfast at the villa, Galle Fort, Unawatuna Beach or
                  Jungle Beach, Japanese Peace Pagoda, Habaraduwa Turtle Hatchery, Koggala Lake safari, and traditional
                  stilt fishing.
                </p>
                <button type="button" className="view-tour-btn" data-day="01" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 02 | UDAWALAWE" icon>
                <p>
                  Morning safari in Udawalawe, one night near the park, breakfast and lunch from the villa, and dinner
                  out.
                </p>
                <button type="button" className="view-tour-btn" data-day="02" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 03 | YALA" icon>
                <p>Leopard-focused safari in Yala, eco stay near the park, and all meals from the villa.</p>
                <button type="button" className="view-tour-btn" data-day="03" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 04 | ARUGAM BAY" icon>
                <p>Surfing and lagoon experience in Arugam Bay with a cabana stay and meals from a 5-star hotel.</p>
                <button type="button" className="view-tour-btn" data-day="04" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 05 | POLONNARUWA" icon>
                <p>
                  Travel to the historic city of Polonnaruwa with sacred Polonnaruwa Vatadage, impressive rock-carved
                  Buddha statues at Gal Vihara, expansive Parakrama Samudra ancient reservoir, and evening wildlife
                  safari at Minneriya or Kaudulla National Park for elephant gatherings. Breakfast, Lunch &amp; Dinner
                  at selected 5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="05" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 06 | HABARANA" icon>
                <p>
                  Travel to Habarana for a peaceful village experience with lakes, rural life, and all meals at selected
                  5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="06" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 07 | SIGIRIYA & DAMBULLA" icon>
                <p>
                  Sigiriya Rock Fortress and Dambulla Cave Temple with ancient frescoes, gardens, and all meals at
                  selected 5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="07" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 08 | ANURADHAPURA" icon>
                <p>
                  Visit Ruwanwelisaya, Jaya Sri Maha Bodhi, Thuparamaya, Jetavanaramaya, and Tissa Wewa with all meals
                  at selected 5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="08" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 09 | KANDY" icon>
                <p>
                  Temple of the Sacred Tooth Relic and Royal Botanic Gardens, Peradeniya, with breakfast and lunch at
                  selected 5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="09" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 10 | NUWARA ELIYA" icon>
                <p>
                  Little England scenery with Horton Plains, Gregory Lake, and tea plantations, with all meals at
                  selected 5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="10" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 11 | ELLA" icon>
                <p>Nine Arch Bridge and Little Adam’s Peak in Ella with a selected 5-star rated or boutique stay.</p>
                <button type="button" className="view-tour-btn" data-day="11" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 12 | ELLA ADVENTURE" icon>
                <p>
                  Ella Rock, Ravana Cave, Ravana Falls, and Flying Ravana Adventure Park with all meals at selected
                  5-star rated hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="12" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 13 | HAPUTALE & BALANGODA" icon>
                <p>
                  Scenic hill-country viewpoints through Haputale and Balangoda with meals at selected 5-star rated
                  hotels.
                </p>
                <button type="button" className="view-tour-btn" data-day="13" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
              <AccordionItem title="DAY 14 | NEGOMBO" icon>
                <p>Final transfer to Negombo for departure and a relaxed end to the tour by the coast.</p>
                <button type="button" className="view-tour-btn" data-day="14" onClick={viewTour}>
                  VIEW TOUR
                </button>
              </AccordionItem>
            </ItineraryAccordion>
          </div>
          {/* Right Column: Sidebar */}
          <aside className="tour-right">
            <div className="sticky-sidebar">
              {/* Route Map Widget */}
              <div className="sidebar-widget">
                <h4 className="widget-title">ROUTE MAP</h4>
                <div className="tour-map-container" aria-label="Sri Lanka route map with tour stops">
                  <RouteMap id="tourRouteMap" className="tour-route-map" />
                </div>
              </div>
              {/* Additional Notes as widget */}
              <div className="sidebar-widget">
                <h4 className="widget-title">GOOD TO KNOW</h4>
                <div className="tour-notes">
                  <div className="note-item">
                    <svg
                      className="check-icon"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--brand-red)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <p>Dress respectfully in temples (shoulders &amp; knees covered).</p>
                  </div>
                  <div className="note-item">
                    <svg
                      className="check-icon"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--brand-red)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <p>Bring extra socks for temple visits since footwear is forbidden.</p>
                  </div>
                  <div className="note-item">
                    <svg
                      className="check-icon"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--brand-red)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <p>Beach destinations vary by season and weather.</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
      {/* Footer */}
      {/* Footer */}
      <Footer id="contact" />
      <WhatsAppButton />
    </>
  );
}
