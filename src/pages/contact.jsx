import Web3Form, { SubmitButton } from '../components/Web3Form.jsx';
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
      <title>{'Contact Us - Golden Island Tours'}</title>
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
      {/* Header/Navigation */}
      <Header active="contact" logoLink cta={false} />
      {/* Page Hero */}
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/CONTACT%20US%20background%20image.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">GET IN TOUCH</span>
          <h1>CONTACT US</h1>
          <p className="tour-subtitle-hero">
            Get in touch with our team for general questions, media requests, or support.
          </p>
        </div>
      </section>
      {/* Contact Grid Section */}
      <section className="form-section">
        <div className="container">
          <div className="contact-page-grid">
            {/* Left: Contact Info */}
            <div className="contact-info-card">
              <div className="contact-detail-item">
                <h4>Corporate Office</h4>
                <p>
                  <strong>Address 1 - Italy</strong>
                  <br />
                  Via Berera 29,
                  <br />
                  Milano,
                  <br />
                  20121 (MI), Italy
                </p>
                <p style={{ marginTop: '0.75rem' }}>
                  <strong>Address 2 - Sri Lanka</strong>
                  <br />
                  No 105D,
                  <br />
                  Mathara Road,
                  <br />
                  Pettigalawatta.
                </p>
              </div>
              <div className="contact-detail-item">
                <h4>Phone Number</h4>
                <p>
                  <a href="tel:+393314886545">+39 3314886545</a>
                </p>
                <p>
                  <a href="tel:+94764734460">+94 76 473 4460</a>
                </p>
              </div>
              <div className="contact-detail-item">
                <h4>Email Address</h4>
                <p>
                  <a href="mailto:goldenislandtours26@gmail.com">goldenislandtours26@gmail.com</a>
                </p>
              </div>
              <div className="contact-detail-item">
                <h4>Business Hours</h4>
                <p>Monday - Friday: 08:30 AM - 17:00 PM</p>
                <p>Saturday: 08:30 AM - 12:30 PM</p>
                <p>(GMT +5:30)</p>
              </div>
            </div>
            {/* Right: Quick Contact Form */}
            <div className="form-container" style={{ margin: '0', padding: '3rem 2.5rem', height: '100%' }}>
              <h3
                style={{
                  color: 'var(--navy-900)',
                  fontSize: '1.5rem',
                  marginBottom: '2rem',
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                SEND A MESSAGE
              </h3>
              <Web3Form id="contactForm">
                <input type="hidden" name="access_key" defaultValue="25ce49e8-3285-431c-9b70-ccd280aa516e" />
                <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="form-group full-width">
                    <label className="form-label">Full Name</label>
                    <input type="text" name="name" className="form-control" required placeholder="John Doe" />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Email Address</label>
                    <input type="email" name="email" className="form-control" required placeholder="john@example.com" />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      required
                      placeholder="How can we help?"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Message</label>
                    <textarea
                      name="message"
                      className="form-control"
                      required
                      placeholder="Type your message here..."
                    ></textarea>
                  </div>
                  <div className="form-group full-width" style={{ marginTop: '1rem' }}>
                    <SubmitButton className="btn-primary" style={{ width: '100%' }}>
                      SEND MESSAGE
                    </SubmitButton>
                  </div>
                </div>
              </Web3Form>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      {/* Footer */}
      <Footer />
      <WhatsAppButton />
    </>
  );
}
