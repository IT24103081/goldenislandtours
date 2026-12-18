const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};
const PIN = (
  <>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </>
);
const PHONE = (
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
);
const MAIL = (
  <>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </>
);

const ContactLine = ({ icon, children }) => (
  <p className="contact-line">
    <span className="contact-icon" aria-hidden="true">
      <svg {...ICON_PROPS}>{icon}</svg>
    </span>
    {children}
  </p>
);

const DESTINATIONS = [
  'Galle',
  'Mirissa',
  'Yala',
  'Anuradhapura',
  'Sigiriya',
  'Kandy',
  'Ella',
  'Haputhale',
  'Balangoda',
];
const SOCIAL = [
  ['https://www.tiktok.com/@golden.island.tou', 'TikTok', 'fa-tiktok'],
  ['https://www.facebook.com/people/Golden-Island-Tours/61589062685512/', 'Facebook', 'fa-facebook-f'],
  ['https://www.instagram.com/goldenislandtours_lk?hvrq=eHR3MGhsZnBiem80&utm_source=qr', 'Instagram', 'fa-instagram'],
];

// Site footer. id="contact" on most pages; contact, inquire and the legal pages render it without an id.
export default function Footer({ id }) {
  return (
    <footer className="footer" id={id}>
      <div className="footer-background"></div>
      <div className="footer-container">
        <div className="footer-column">
          <h4>Quick Links</h4>
          <a href="/">HOME</a>
          <a href="tours.html">TOURS</a>
          <a href="transport.html">TRANSPORT</a>
          <a href="inquire.html">INQUIRE</a>
          <a href="contact.html">CONTACT US</a>
        </div>
        <div className="footer-column">
          <h4>Tour Packages</h4>
          <a href="tours.html">Annual Tour</a>
          <a href="honeymoon-packages.html">Honeymoon Packages</a>
          <a href="other-packages.html">Other Packages</a>
        </div>
        <div className="footer-column">
          <h4>Destinations</h4>
          {DESTINATIONS.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <div className="footer-column footer-contact">
          <h4>Contact Us</h4>
          <ContactLine icon={PIN}>
            <span>Via Berera 29, Milano, 20121 (MI), Italy</span>
          </ContactLine>
          <ContactLine icon={PIN}>
            <span>No 105D, Mathara Road, Pettigalawatta, Sri Lanka</span>
          </ContactLine>
          <ContactLine icon={PHONE}>
            <a href="tel:+393314886545">+39 3314886545</a>
          </ContactLine>
          <ContactLine icon={PHONE}>
            <a href="tel:+94764734460">+94 76 473 4460</a>
          </ContactLine>
          <ContactLine icon={MAIL}>
            <a href="mailto:goldenislandtours26@gmail.com">goldenislandtours26@gmail.com</a>
          </ContactLine>
          <div className="social-icons">
            {SOCIAL.map(([href, label, icon]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label={label}
              >
                <i className={`fa-brands ${icon}`} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyrights reserved by Golden Island Tours - © 2026</p>
        <div className="footer-bottom-links">
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms-conditions.html">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
