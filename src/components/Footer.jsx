export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          {/* Brand */}
          <div>
            <img src="/images/logo.jpeg" alt="The Sweet Escape by Arshnoor" className="footer__brand-logo-img" />
            <p className="footer__brand-desc">
              Handcrafted cakes, cookies, brownies &amp; more — baked with love in Faridabad, Haryana.
              Every creation is a little piece of magic.
            </p>
            <div className="footer__social">
              <a
                href="https://www.instagram.com/thesweetescapebyarshnoor/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
                aria-label="Instagram"
              >📸</a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
                aria-label="WhatsApp"
              >💬</a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="footer__col-title">Quick Links</div>
            <ul className="footer__links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#order">Order Now</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="footer__col-title">Get in Touch</div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              Faridabad, Haryana
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📸</span>
              @thesweetescapebyarshnoor
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">⏰</span>
              2–3 days advance notice for custom orders
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">🚗</span>
              Local delivery &amp; pickup available
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} The Sweet Escape by Arshnoor. All rights reserved.</span>
          <span>Made with <span className="footer__bottom-heart">♥</span> in Chandigarh</span>
        </div>
      </div>
    </footer>
  )
}
