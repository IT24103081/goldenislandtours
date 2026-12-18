import ReviewsCarousel from '../components/ReviewsCarousel.jsx';
import RouteMap from '../components/RouteMap.jsx';
import VideoClips from '../components/VideoClips.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import DestSlideshow from '../components/DestSlideshow.jsx';
import FeatureSlider from '../components/FeatureSlider.jsx';
import Footer from '../components/Footer.jsx';
import Header, { goToInquire } from '../components/Header.jsx';
import Splash from '../components/Splash.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, shrink-to-fit=no" />
      <meta
        name="description"
        content="Golden Island Tours - Sri Lanka's leading travel company offering premium tour packages, honeymoon trips, and adventure experiences across Sri Lanka."
      />
      <meta name="theme-color" content="#0f4e92" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="Golden Island Tours" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <meta name="format-detection" content="telephone=no, email=no, address=no" />
      <title>{"Golden Island Tours - Sri Lanka's Pioneer Travel Company"}</title>
      <link rel="icon" href="assets/favicon.ico" type="image/x-icon" />
      <link rel="apple-touch-icon" href="assets/favicon.ico" />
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
      {/* Header/Navigation */}
      <Header active="home" />
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-slider" id="heroSlider">
          <HeroVideo
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Sri Lanka travel highlights video background"
          >
            <source src="assets/videos/homevideo.mp4" type="video/mp4" />
          </HeroVideo>
          <div className="slider-overlay"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-text-box">
            <p className="hero-kicker">Handcrafted Sri Lanka travel experiences</p>
            <h1>Discover Sri Lanka through tours built around your travel style.</h1>
            <p className="hero-lead">
              From the 14-day Sri Lanka Splendors route to honeymoon escapes and east and north coast journeys, we
              design private experiences with trusted local support.
            </p>
            <div className="hero-actions">
              <a href="inquire.html" className="cta-button" onClick={goToInquire}>
                INQUIRE NOW
              </a>
              <a href="tours.html" className="cta-link">
                EXPLORE ANNUAL TOUR
              </a>
            </div>
          </div>
          <div className="hero-metrics">
            <div className="metric-item glass">
              <span>24/7</span>
              <p>On-Tour Support</p>
            </div>
          </div>
        </div>
      </section>
      {/* 5 Tours Slideshow */}
      {/* Featured Tours Showcase */}
      <section className="tour-showcase-section" id="about">
        <div className="container">
          <div className="section-intro">
            <p className="section-eyebrow">Featured Tours</p>
            <h2>EXPLORE OUR TOP 5 TOURS</h2>
            <p className="subtitle">Swipe through the journey styles and open the one that matches your travel mood.</p>
            <p className="price-note">
              Price highlights (full tour prices): 5-Tour Packages $700 • Annual Tour $1,800 • Honeymoon Packages $1,500
              • East/North Coast Packages $1,200 — children join free on all tours.
            </p>
            <p style={{ marginTop: '1rem' }}>
              <a href="other-packages.html#five-tour-package-tab" className="cta-button" onClick={goToInquire}>
                VIEW 5-TOUR PACKAGE
              </a>
            </p>
          </div>
          <FeatureSlider aria-label="Top 5 tours slideshow">
            <a
              href="tour1.html"
              className="kandy-slide active"
              style={{ backgroundImage: "url('assets/images/anuradhapura/anuradhapura-whatsapp.webp')" }}
              aria-label="Open Tour 1"
            >
              <div className="tour-showcase-caption">
                <div className="deal-badge">Super deal now available!</div>{' '}
                <p className="tour-showcase-badge">Tour 1 • 12 Days / 11 Nights</p>
                <h3 className="tour-showcase-title">Classic Sri Lanka Circuit</h3>
                <p className="tour-showcase-desc">Culture, wildlife and coast in one full island route.</p>
                <p className="tour-showcase-price">Full tour price: $700</p>{' '}
                <span className="tour-showcase-cta">Open Tour</span>
              </div>
            </a>
            <a
              href="tour2.html"
              className="kandy-slide"
              style={{ backgroundImage: "url('assets/images/ella/Gemini_Generated_Image_1f27zh1f27zh1f27.webp')" }}
              aria-label="Open Tour 2"
            >
              <div className="tour-showcase-caption">
                <div className="deal-badge">Super deal now available!</div>{' '}
                <p className="tour-showcase-badge">Tour 2 • 6 Days / 5 Nights</p>
                <h3 className="tour-showcase-title">Coast to Hill Circuit</h3>
                <p className="tour-showcase-desc">A shorter route with Sigiriya, Ella and southern beaches.</p>
                <p className="tour-showcase-price">Full tour price: $700</p>{' '}
                <span className="tour-showcase-cta">Open Tour</span>
              </div>
            </a>
            <a
              href="tour3.html"
              className="kandy-slide"
              style={{ backgroundImage: "url('assets/images/Galle/srilankabeaches6.jpg.webp')" }}
              aria-label="Open Tour 3"
            >
              <div className="tour-showcase-caption">
                <div className="deal-badge">Super deal now available!</div>{' '}
                <p className="tour-showcase-badge">Tour 3 • 9 Days / 8 Nights</p>
                <h3 className="tour-showcase-title">Coastal Beach Loop</h3>
                <p className="tour-showcase-desc">South-to-east coastal flow with signature beach towns.</p>
                <p className="tour-showcase-price">Full tour price: $700</p>{' '}
                <span className="tour-showcase-cta">Open Tour</span>
              </div>
            </a>
            <a
              href="tour4.html"
              className="kandy-slide"
              style={{
                backgroundImage: "url('assets/images/anuradhapura/Gemini_Generated_Image_2jewxq2jewxq2jew.webp')",
              }}
              aria-label="Open Tour 4"
            >
              <div className="tour-showcase-caption">
                <div className="deal-badge">Super deal now available!</div>{' '}
                <p className="tour-showcase-badge">Tour 4 • 8 Days / 7 Nights</p>
                <h3 className="tour-showcase-title">Hill and Coast Loop</h3>
                <p className="tour-showcase-desc">Kandy, Sigiriya, Ella and Unawatuna in one balanced route.</p>
                <p className="tour-showcase-price">Full tour price: $700</p>{' '}
                <span className="tour-showcase-cta">Open Tour</span>
              </div>
            </a>
            <a
              href="tour5.html"
              className="kandy-slide"
              style={{
                backgroundImage: "url('assets/images/sigiriya-dambulla/Gemini_Generated_Image_8lee3p8lee3p8lee.webp')",
              }}
              aria-label="Open Tour 5"
            >
              <div className="tour-showcase-caption">
                <div className="deal-badge">Super deal now available!</div>{' '}
                <p className="tour-showcase-badge">Tour 5 • 7 Days / 6 Nights</p>
                <h3 className="tour-showcase-title">Cultural Hill and Coast Loop</h3>
                <p className="tour-showcase-desc">Classic highlights from Sigiriya to Galle.</p>
                <p className="tour-showcase-price">Full tour price: $700</p>{' '}
                <span className="tour-showcase-cta">Open Tour</span>
              </div>
            </a>
          </FeatureSlider>
        </div>
      </section>
      {/* Tour Destination Slideshow */}
      <div className="dest-hero">
        <DestSlideshow>
          <a
            href="tours.html"
            className="dest-slide active"
            style={{ backgroundImage: "url('assets/images/SRI LANKA SPLENDORS background.webp')" }}
            aria-label="Sri Lanka Splendors tour"
          >
            <div className="dest-slide-overlay"></div>
            <div className="dest-slide-content">
              <p className="dest-slide-badge">14 Days • Signature Route</p>{' '}
              <div className="deal-badge">Super deal now available!</div>
              <h2 className="dest-slide-title">Sri Lanka Splendors</h2>
              <p className="dest-slide-desc">
                A complete island journey through heritage cities, safaris, tea country, and beaches.
              </p>
              <p className="dest-slide-price">Full tour price: $1,800</p>{' '}
              <span className="dest-slide-btn">Explore Tour →</span>
            </div>
          </a>
          <a
            href="honeymoon-1.html"
            className="dest-slide"
            style={{ backgroundImage: "url('assets/images/honeymoon package1 background.webp')" }}
            aria-label="Honeymoon Package 1 tour"
          >
            <div className="dest-slide-overlay"></div>
            <div className="dest-slide-content">
              <p className="dest-slide-badge">10 Days • Romance</p>{' '}
              <div className="deal-badge">Super deal now available!</div>
              <h2 className="dest-slide-title">Honeymoon Package 1</h2>
              <p className="dest-slide-desc">
                A romantic escape through scenic highlands, cultural gems, and pristine beaches.
              </p>
              <p className="dest-slide-price">Full package price: $1,500</p>{' '}
              <span className="dest-slide-btn">Explore Tour →</span>
            </div>
          </a>
          <a
            href="honeymoon-2.html"
            className="dest-slide"
            style={{ backgroundImage: "url('assets/images/honeymoon package2 background.webp')" }}
            aria-label="Honeymoon Package 2 tour"
          >
            <div className="dest-slide-overlay"></div>
            <div className="dest-slide-content">
              <p className="dest-slide-badge">10 Days • Romance</p>{' '}
              <div className="deal-badge">Super deal now available!</div>
              <h2 className="dest-slide-title">Honeymoon Package 2</h2>
              <p className="dest-slide-desc">
                A dreamy coastal journey for couples, from wildlife encounters to sunset beaches.
              </p>
              <p className="dest-slide-price">Full package price: $1,500</p>{' '}
              <span className="dest-slide-btn">Explore Tour →</span>
            </div>
          </a>
          <a
            href="east-coast.html"
            className="dest-slide"
            style={{ backgroundImage: "url('assets/images/EAST COAST PACKAGE background image.webp')" }}
            aria-label="East Coast Package tour"
          >
            <div className="dest-slide-overlay"></div>
            <div className="dest-slide-content">
              <p className="dest-slide-badge">10 Days • East Coast</p>{' '}
              <div className="deal-badge">Super deal now available!</div>
              <h2 className="dest-slide-title">East Coast Package</h2>
              <p className="dest-slide-desc">
                Explore Sigiriya, Trincomalee, Pasikudah, and the surf haven of Arugam Bay.
              </p>
              <p className="dest-slide-price">Full package price: $1,200</p>{' '}
              <span className="dest-slide-btn">Explore Tour →</span>
            </div>
          </a>
          <a
            href="north-coast.html"
            className="dest-slide"
            style={{ backgroundImage: "url('assets/images/NORTH COAST PACKAGE background image.webp')" }}
            aria-label="North Coast Package tour"
          >
            <div className="dest-slide-overlay"></div>
            <div className="dest-slide-content">
              <p className="dest-slide-badge">10 Days • North Coast</p>{' '}
              <div className="deal-badge">Super deal now available!</div>
              <h2 className="dest-slide-title">North Coast Package</h2>
              <p className="dest-slide-desc">
                Discover Kalpitiya, Wilpattu National Park, Mannar, and the ancient city of Jaffna.
              </p>
              <p className="dest-slide-price">Full package price: $1,200</p>{' '}
              <span className="dest-slide-btn">Explore Tour →</span>
            </div>
          </a>
        </DestSlideshow>
      </div>
      {/* Video Clips Section */}
      <section className="video-clips-section">
        <div className="container">
          <div className="video-clips-wrapper" id="video-clips">
            <div className="video-clips-intro section-intro">
              <p className="section-eyebrow">Travel Stories</p>
              <h3>VIDEO CLIPS</h3>
            </div>
            <VideoClips>
              <article className="video-clip-card">
                <video
                  className="video-clip-video"
                  playsInline
                  poster="assets/videos/1.webp"
                  preload="none"
                  aria-label="Nasdaily in His Unforgettable Journey Through Sri Lanka"
                >
                  <source src="/assets/videos/1.mp4" type="video/mp4" />
                </video>
                <h4 className="video-clip-title">Nasdaily in His Unforgettable Journey Through Sri Lanka!</h4>
              </article>
              <article className="video-clip-card">
                <video
                  className="video-clip-video"
                  playsInline
                  poster="assets/videos/2.webp"
                  preload="none"
                  aria-label="Why Sri Lanka Should Be on Your 2025 Travel Bucket List? Explore Sri Lanka"
                >
                  <source src="/assets/videos/2.mp4" type="video/mp4" />
                </video>
                <h4 className="video-clip-title">
                  Why Sri Lanka Should Be on Your 2025 Travel Bucket List? Explore Sri Lanka
                </h4>
              </article>
              <article className="video-clip-card">
                <video
                  className="video-clip-video"
                  playsInline
                  poster="assets/videos/3.webp"
                  preload="none"
                  aria-label="Sri Lanka, Your Destination for 2026"
                >
                  <source src="/assets/videos/3.mp4" type="video/mp4" />
                </video>
                <h4 className="video-clip-title">Sri Lanka, Your Destination for 2026</h4>
              </article>
            </VideoClips>
          </div>
        </div>
      </section>
      {/* Annual Tour Preview Section */}
      <section className="annual-preview" id="experiences">
        <div className="container">
          <div className="annual-preview-grid">
            {/* Left: Interactive Route Map */}
            <div className="annual-preview-map-col">
              <RouteMap id="homeRouteMap" className="home-route-map tour-route-map" />
            </div>
            {/* Right: Tour Info */}
            <div className="annual-preview-info-col">
              <p className="section-eyebrow">Annual Tour</p>
              <h2 className="annual-preview-title">Sri Lanka Splendors</h2>
              <span className="annual-preview-badge">14 Days • Signature Route</span>
              <p className="annual-preview-lead">
                Our flagship private tour covers the full island — ancient heritage cities, wildlife safaris, misty tea
                country, and stunning coastal beaches — all in one seamless journey.
              </p>
              <ul className="annual-preview-stops">
                <li>
                  <span className="stop-dot"></span>
                  <strong>Galle</strong>— 5-star villa, Galle Fort &amp; turtle hatchery
                </li>
                <li>
                  <span className="stop-dot"></span>
                  <strong>Yala</strong>— Leopard safari in Sri Lanka's top wildlife park
                </li>
                <li>
                  <span className="stop-dot"></span>
                  <strong>Sigiriya &amp; Dambulla</strong>— Rock fortress &amp; cave temples
                </li>
                <li>
                  <span className="stop-dot"></span>
                  <strong>Anuradhapura</strong>— Ancient sacred Buddhist ruins
                </li>
                <li>
                  <span className="stop-dot"></span>
                  <strong>Kandy</strong>— Temple of the Sacred Tooth Relic
                </li>
                <li>
                  <span className="stop-dot"></span>
                  <strong>Nuwara Eliya</strong>— Tea plantations &amp; highland scenery
                </li>
                <li>
                  <span className="stop-dot"></span>
                  <strong>Ella</strong>— Nine Arch Bridge &amp; mountain adventures
                </li>
              </ul>
              <a href="tours.html" className="annual-preview-cta">
                View Full Itinerary →
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Reviews Section */}
      <section className="reviews-section" id="reviews">
        <div className="container">
          <div className="section-intro">
            <p className="section-eyebrow">Guest Experiences</p>
            <h2>TRAVELER REVIEWS</h2>
            <p className="subtitle">See what our guests say about their Golden Island Tours experience.</p>
          </div>
          <div className="reviews-carousel-wrapper">
            <ReviewsCarousel />
          </div>
        </div>
      </section>
      {/* About Section */}
      <section
        className="about-section"
        style={{ backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_fcotqxfcotqxfcot.webp')" }}
      >
        <div className="about-overlay"></div>
        <div className="container about-inner">
          <div className="about-text-col">
            <p className="section-eyebrow about-eyebrow">Who We Are</p>
            <h2 className="about-title">Golden Island Tours</h2>
            <p className="about-desc">
              We are a Sri Lanka-based travel company with offices in Italy and Sri Lanka, specialising in handcrafted
              private tours for international travellers. From 14-day signature routes to honeymoon escapes and coastal
              journeys, every trip is designed with care, local knowledge, and 24/7 on-the-ground support.
            </p>
            <p className="about-desc">
              Founded on a passion for Sri Lanka's extraordinary diversity — its wildlife, heritage, landscapes, and
              people — we connect travellers with authentic experiences they won't find in a brochure.
            </p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer id="contact" />
      <WhatsAppButton />
    </>
  );
}
