import { useState } from 'react';

export const goToInquire = () => {
  window.location.href = 'inquire.html';
};

const NAV = [
  ['home', '/', 'HOME'],
  ['tours', 'tours.html', 'TOURS'],
  ['transport', 'transport.html', 'TRANSPORT'],
  ['inquire', 'inquire.html', 'INQUIRE'],
  ['contact', 'contact.html', 'CONTACT US'],
];

const DROPDOWN = [
  ['tours', 'tours.html', 'Annual Tour'],
  ['five', 'five-tour-package.html', '5-Tour Package'], // listed only on the 5-tour package page
  ['honeymoon', 'honeymoon-packages.html', 'Honeymoon Packages'],
  ['other', 'other-packages.html', 'Other Packages'],
];

/**
 * active: highlighted top link ('home' | 'tours' | 'transport' | 'inquire' | 'contact'), none on legal pages.
 * dropdownActive: highlighted tours sub-link ('tours' | 'five' | 'honeymoon' | 'other').
 * logoLink: wrap the logo in a home link. cta: show the INQUIRE NOW button. phone2: second phone [href, label].
 */
export default function Header({
  active,
  dropdownActive,
  logoLink = false,
  cta = true,
  phone2 = ['tel:+94764734460', '+94 76 473 4460'],
}) {
  const [open, setOpen] = useState(false);
  // Mobile drawer only: the tours sub-menu stays closed until TOURS is tapped.
  const [toursOpen, setToursOpen] = useState(false);

  const toggleMenu = () => {
    const next = !open;
    setOpen(next);
    setToursOpen(false);
    document.body.classList.toggle('nav-open', next);
    document.body.style.overflow = next ? 'hidden' : '';
  };
  // Any nav link click closes the menu and unlocks scrolling, open or not.
  const closeMenu = () => {
    setOpen(false);
    document.body.classList.remove('nav-open');
    document.body.style.overflow = '';
  };

  // In the open drawer, TOURS opens/closes its sub-menu instead of leaving the page ("Annual Tour" goes there).
  const onToursClick = (event) => {
    if (!open) return closeMenu();
    event.preventDefault();
    setToursOpen(!toursOpen);
  };

  const logo = <img src="assets/headerlogo.webp" className="header-logo" alt="Golden Island Tours" />;
  const linkClass = (base, isActive) => (isActive ? `${base} active` : base);
  const navLink = ([key, href, label], onClick = closeMenu, extra = {}) => (
    <a key={key} href={href} className={linkClass('nav-link', active === key)} onClick={onClick} {...extra}>
      {label}
    </a>
  );

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-container">
          <div className="header-contact">
            <a href="tel:+393314886545" className="contact-item">
              +39 3314886545
            </a>
            <span className="divider">|</span>
            <a href={phone2[0]} className="contact-item">
              {phone2[1]}
            </a>
            <span className="divider">|</span>
            <a href="mailto:goldenislandtours26@gmail.com" className="contact-item">
              goldenislandtours26@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div className="header-main">
        <div className="header-container">
          <div className="logo-section">
            {logoLink ? (
              <a href="/" style={{ textDecoration: 'none' }}>
                {logo}
              </a>
            ) : (
              logo
            )}
          </div>
          <nav className={open ? 'nav open' : 'nav'}>
            {navLink(NAV[0])}
            <div className={toursOpen ? 'nav-item nav-item-dropdown expanded' : 'nav-item nav-item-dropdown'}>
              {navLink(NAV[1], onToursClick, { 'aria-expanded': open ? toursOpen : undefined })}
              <div className="nav-dropdown" aria-label="Tour categories">
                {DROPDOWN.filter(([key]) => key !== 'five' || dropdownActive === 'five').map(([key, href, label]) => (
                  <a
                    key={key}
                    href={href}
                    className={linkClass('nav-dropdown-link', dropdownActive === key)}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            {NAV.slice(2).map((item) => navLink(item))}
          </nav>
          {cta && (
            <button className="header-cta" onClick={goToInquire}>
              INQUIRE NOW
            </button>
          )}
          <button
            className={open ? 'mobile-menu-btn open' : 'mobile-menu-btn'}
            id="mobileMenuBtn"
            aria-label="Toggle Menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
      <div className="header-bottom-border"></div>
    </header>
  );
}
