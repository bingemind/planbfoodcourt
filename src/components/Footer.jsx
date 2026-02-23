import { motion } from 'framer-motion'

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer({ onReserve }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand */}
        <div>
          <span className="footer-logo-main">PLAN B</span>
          <span className="footer-logo-sub">— Food Court —</span>
          <p className="footer-tagline">
            Lucknow's finest open-air dining destination. Where every evening
            finds its flavour under the open sky.
          </p>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="WhatsApp">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Navigate */}
        <div>
          <h4 className="footer-col-title">Navigate</h4>
          <ul className="footer-links">
            {[
              { label: 'Home',    href: '#home'    },
              { label: 'About',   href: '#about'   },
              { label: 'Menu',    href: '#menu'    },
              { label: 'Gallery', href: '#gallery' },
              { label: 'Reserve', action: onReserve },
            ].map(item => (
              <li key={item.label}>
                {item.action ? (
                  <a href="#" onClick={e => { e.preventDefault(); item.action() }}>{item.label}</a>
                ) : (
                  <a href={item.href} onClick={e => { e.preventDefault(); scrollTo(item.href) }}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Visit Us */}
        <div>
          <h4 className="footer-col-title">Visit Us</h4>
          <div className="footer-contact-item">
            <span className="footer-contact-icon">📍</span>
            <span>Plan B Food Court<br />Lucknow, Uttar Pradesh<br />India</span>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-icon">📞</span>
            <span>+91 XXXXX XXXXX</span>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-icon">✉</span>
            <span>hello@planbfoodcourt.com</span>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h4 className="footer-col-title">Opening Hours</h4>
          <div className="footer-hours-row">
            <span>Mon – Thu</span>
            <span>5 PM – 11 PM</span>
          </div>
          <div className="footer-hours-row">
            <span>Fri – Sat</span>
            <span>5 PM – 12 AM</span>
          </div>
          <div className="footer-hours-row">
            <span>Sunday</span>
            <span>12 PM – 11 PM</span>
          </div>
          <div style={{ marginTop: '24px' }}>
            <button
              className="btn-primary"
              onClick={onReserve}
              style={{ fontSize: '0.65rem', padding: '10px 22px' }}
            >
              Book A Table
            </button>
          </div>
        </div>

      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p className="footer-copyright">© {year} Plan B Food Court. All rights reserved.</p>

        <p className="footer-demo">
          This is a demonstration website created for design and presentation purposes only.
          It does not represent the official website of Plan B Food Court and has no affiliation
          with the actual business. No means to impersonate the actual business.
        </p>

        <p className="footer-copyright">Built with passion ✦</p>
      </div>
    </footer>
  )
}
