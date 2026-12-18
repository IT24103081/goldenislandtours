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
      <title>{'Privacy Policy - Golden Island Tours'}</title>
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
        <div className="tour-hero-bg" style={{ backgroundImage: "url('assets/images/contact.webp')" }}></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">LEGAL</span>
          <h1>PRIVACY POLICY</h1>
          <p className="tour-subtitle-hero">How Golden Island Tours collects, uses, and protects your information.</p>
        </div>
      </section>
      <section className="form-section">
        <div className="container">
          <div className="form-container" style={{ margin: '0 auto', maxWidth: '980px', padding: '2.5rem' }}>
            <p style={{ color: 'var(--ink-700)', marginBottom: '1.25rem' }}>Last updated: April 18, 2026</p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>1. Who We Are</h3>
            <p style={{ marginBottom: '1rem' }}>
              Golden Island Tours (PVT) LTD operates this website and related travel inquiry services.
            </p>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Address 1 (Italy): Via Berera 29, Milano, 20121 (MI), Italy</li>
              <li>Address 3 (Sri Lanka): No 105D, Mathara Road, Pettigalawatta</li>
              <li>Email: goldenislandtours26@gmail.com</li>
              <li>Phone: +39 3314886545, +94 76 473 4460</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>2. Information We Collect</h3>
            <p style={{ marginBottom: '0.8rem' }}>
              When you submit an inquiry or subscribe to updates, we may collect:
            </p>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Name and contact details (email, phone/WhatsApp)</li>
              <li>Travel preferences (dates, group size, destination interests, message details)</li>
              <li>
                Basic technical data needed for website operation (for example, session data for splash-screen behavior)
              </li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>3. How We Use Your Information</h3>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>To respond to your inquiry and design your itinerary</li>
              <li>To share tour details, pricing, and travel support</li>
              <li>To improve customer service and website experience</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>4. Information Sharing</h3>
            <p style={{ marginBottom: '1rem' }}>
              We do not sell personal information. We only share data when needed to deliver your trip services (for
              example, hotels, transport partners, or activity providers) or when required by law.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>5. Data Retention</h3>
            <p style={{ marginBottom: '1rem' }}>
              We keep your information for as long as necessary to handle inquiries, provide services, support travel
              planning, and meet legal/accounting requirements.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>6. Security</h3>
            <p style={{ marginBottom: '1rem' }}>
              We apply reasonable administrative and technical safeguards to protect your data. No online platform can
              guarantee absolute security, but we continuously follow best practices to reduce risk.
            </p>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>7. Your Rights</h3>
            <p style={{ marginBottom: '0.8rem' }}>
              You may request to access, update, or remove your personal information by contacting us:
            </p>
            <ul style={{ margin: '0 0 1.2rem 1.2rem' }}>
              <li>Email: goldenislandtours26@gmail.com</li>
              <li>Phone: +39 3314886545 / +94 76 473 4460</li>
            </ul>
            <h3 style={{ color: 'var(--navy-900)', marginBottom: '0.7rem' }}>8. Policy Updates</h3>
            <p>
              We may update this Privacy Policy from time to time. Any updates will be posted on this page with a
              revised last-updated date.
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
