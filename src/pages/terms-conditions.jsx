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
      <title>{'Terms & Conditions - Golden Island Tours'}</title>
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
      <Header logoLink cta={false} />
      <section className="tour-hero">
        <div className="tour-hero-bg" style={{ backgroundImage: "url('assets/images/tourimage.webp')" }}></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">LEGAL</span>
          <h1>TERMS &amp; CONDITIONS</h1>
          <p className="tour-subtitle-hero">
            Terms for using our website, sending inquiries, and booking tour services.
          </p>
        </div>
      </section>
      <section className="form-section">
        <div className="container">
          <div className="form-container" style={{ margin: '0 auto', maxWidth: '980px', padding: '2.5rem' }}>
            <p style={{ color: 'var(--ink-700)', marginBottom: '1.25rem' }}>Last updated: April 18, 2026</p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>1. Acceptance of Terms</h3>
            <p style={{ marginBottom: '1rem' }}>
              By using this website or submitting an inquiry, you agree to these Terms &amp; Conditions. If you do not
              agree, please do not use the site.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>2. Service Scope</h3>
            <p style={{ marginBottom: '0.8rem' }}>
              Golden Island Tours provides travel planning and private tour support in Sri Lanka. Website content is for
              information and inquiry purposes.
            </p>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Tour pages describe sample itineraries and experiences</li>
              <li>Final itineraries, hotel categories, and rates are confirmed directly with our team</li>
              <li>Availability may change due to season, weather, and partner operations</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>3. Inquiries and Communication</h3>
            <p style={{ marginBottom: '1rem' }}>
              When you submit forms or contact us by phone/email, you confirm that the information provided is accurate
              and that you are authorized to share it.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>4. Booking, Pricing, and Payment</h3>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Pricing and inclusions are confirmed in your final quotation</li>
              <li>Rates may vary by travel season, room category, and third-party supplier changes</li>
              <li>Payment terms and deadlines are provided at the time of confirmation</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>5. Changes and Cancellations</h3>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Any itinerary changes requested by guests may affect total cost</li>
              <li>Cancellation fees may apply based on supplier and timing rules</li>
              <li>
                Force majeure events (weather, strikes, natural events, government restrictions) may require schedule
                adjustments
              </li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>6. Traveler Responsibilities</h3>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Ensure valid travel documents, visas, and health requirements</li>
              <li>Follow local laws, site rules, and safety instructions</li>
              <li>Respect cultural and religious guidelines during visits</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>7. Limitation of Liability</h3>
            <p style={{ marginBottom: '1rem' }}>
              Golden Island Tours coordinates services through hotels, transport providers, and activity operators. We
              are not liable for delays, closures, or losses caused by third-party providers or events beyond reasonable
              control.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>8. Intellectual Property</h3>
            <p style={{ marginBottom: '1rem' }}>
              Website content, branding, text, and media belong to Golden Island Tours or respective owners and may not
              be reused commercially without permission.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>9. Contact Information</h3>
            <p style={{ marginBottom: '0.8rem' }}>For questions about these terms, contact us:</p>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Email: goldenislandtours26@gmail.com</li>
              <li>Phone: +39 3314886545, +94 76 473 4460</li>
              <li>Address: No 105D, Mathara Road, Pettigalawatta, Sri Lanka</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>10. Updates to Terms</h3>
            <p>
              We may update these terms from time to time. Revised versions will be published on this page with a new
              last-updated date.
            </p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer />
      <WhatsAppButton />
    </>
  );
}
