import InquiryForm from '../components/InquiryForm.jsx';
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
      <title>{'Inquire Now - Golden Island Tours'}</title>
      <link rel="icon" href="assets/favicon.ico" type="image/x-icon" />
      <link rel="stylesheet" href="css/styles.css" />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/intl-tel-input@25.12.2/build/css/intlTelInput.min.css"
      />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <style>
        {
          '\n        .iti {\n            width: 100%;\n        }\n\n        .form-help-text {\n            display: block;\n            margin-top: 0.45rem;\n            font-size: 0.85rem;\n            color: #5f6368;\n        }\n    '
        }
      </style>
    </>
  );
}

export function Scripts() {
  return (
    <>
      <script src="https://cdn.jsdelivr.net/npm/intl-tel-input@25.12.2/build/js/intlTelInput.min.js"></script>
    </>
  );
}

export default function Page() {
  return (
    <>
      <Splash />
      {/* Header/Navigation */}
      <Header active="inquire" logoLink cta={false} />
      {/* Page Hero */}
      <section className="tour-hero">
        <div
          className="tour-hero-bg"
          style={{ backgroundImage: "url('assets/images/INQUIRE%20NOW%20background%20image.webp')" }}
        ></div>
        <div className="tour-hero-overlay"></div>
        <div className="container tour-hero-content">
          <span className="tour-badge">PLAN YOUR JOURNEY</span>
          <h1>INQUIRE NOW</h1>
          <p className="tour-subtitle-hero">
            Start planning your dream Sri Lanka getaway with our specialized travel consultants.
          </p>
        </div>
      </section>
      {/* Inquiry Form Body */}
      <section className="form-section">
        <div className="container">
          <div className="form-container">
            <InquiryForm />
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
