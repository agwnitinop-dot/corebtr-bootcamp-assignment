const logoUrl =
  'https://cdn.dribbble.com/userupload/47577791/file/25dd269a09491e2a44c8437764fb5473.png';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.35a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"
      />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M21.58 7.19a2.74 2.74 0 0 0-1.93-1.94C17.94 4.8 12 4.8 12 4.8s-5.94 0-7.65.45a2.74 2.74 0 0 0-1.93 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.74 2.74 0 0 0 1.93 1.94c1.71.45 7.65.45 7.65.45s5.94 0 7.65-.45a2.74 2.74 0 0 0 1.93-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.2V8.8l5.33 3.2L10 15.2Z"
      />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section footer-about">
          <div className="footer-logo">
            <a href="/">
              <img src={logoUrl} alt="website logo" />
            </a>
          </div>
          <div className="footer-social">
            <a
              href="https://www.instagram.com/corebtr/"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.youtube.com/@corebtrbyzainabvora"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label="YouTube"
            >
              <YoutubeIcon />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Explore</h3>
          <ul className="footer-links">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/blogs">Blogs</a>
            </li>
            <li>
              <a href="/reviews">Reviews</a>
            </li>
            <li>
              <a href="/gallery">Gallery</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Study Resources</h3>
          <ul className="footer-links">
            <li>
              <a href="/workbooks"> Workbooks & Notes</a>
            </li>
            <li>
              <a href="/pyqs-book"> PYQs Book</a>
            </li>
            <li>
              <a href="/corebtr-offline">CoreBTR Offline</a>
            </li>
            <li>
              <a href="/corebtr-bootcamp">CoreBTR Bootcamp</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Plans & Purchases</h3>
          <ul className="footer-links">
            <li>
              <a href="/solo-plans">Solo Plans</a>
            </li>
            <li>
              <a href="/group-plans">Group Plans</a>
            </li>
            <li>
              <a href="/shipping-delivery">Shipping & Delivery</a>
            </li>
            <li>
              <a href="/cancellation-refund">Cancellation & Refund</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Support</h3>
          <ul className="footer-links">
            <li>
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/faq">FAQ&apos;s</a>
            </li>
            <li>
              <a href="/device-policy">Device Policy</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Legal & Updates</h3>
          <ul className="footer-links">
            <li>
              <a href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms">Terms & Conditions</a>
            </li>
            <li>
              <a href="/fair-usage-policy"> Fair Usage Policy</a>
            </li>
            <li>
              <a href="/newsletter-form">Newsletter</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © 2026 CoreBTR, All rights reserved. | <span>Designed & Managed By:</span> NITIN KUMAR
        </p>
      </div>
    </footer>
  );
}

export default Footer;
