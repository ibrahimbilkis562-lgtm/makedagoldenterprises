// ===== LOGO SVG =====
const LOGO_SVG = `<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="2" fill="#0A0A0A"/>
  <!-- Outer gold diamond frame -->
  <polygon points="22,3 41,22 22,41 3,22" fill="none" stroke="#D4AF37" stroke-width="1.2"/>
  <!-- Inner green diamond -->
  <polygon points="22,10 35,22 22,34 9,22" fill="#2D4A3E" stroke="#D4AF37" stroke-width="0.8"/>
  <!-- Center M letterform -->
  <text x="22" y="27" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="14" font-weight="600" fill="#D4AF37">M</text>
  <!-- Gold corner accents -->
  <circle cx="22" cy="3" r="1.5" fill="#D4AF37"/>
  <circle cx="41" cy="22" r="1.5" fill="#D4AF37"/>
  <circle cx="22" cy="41" r="1.5" fill="#D4AF37"/>
  <circle cx="3" cy="22" r="1.5" fill="#D4AF37"/>
</svg>`;

// ===== NAV HTML =====
function renderNav(activePage = '') {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'services.html', label: 'Services' },
    { href: 'portfolio.html', label: 'Portfolio' },
    { href: 'testimonials.html', label: 'Testimonials' },
    { href: 'contact.html', label: 'Contact' },
  ];
  return `
  <nav>
    <a href="index.html" class="nav-logo">
      ${LOGO_SVG}
      <span>Makedagold</span>
    </a>
    <ul class="nav-links">
      ${pages.map(p => `<li><a href="${p.href}" class="${activePage === p.href ? 'active' : ''}">${p.label}</a></li>`).join('')}
      <li><a href="payment.html" class="nav-cta btn">Book Now</a></li>
    </ul>
    <button class="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="mobile-menu">
    ${pages.map(p => `<a href="${p.href}">${p.label}</a>`).join('')}
    <a href="payment.html" style="color:var(--gold-light)">Book a Service</a>
  </div>`;
}

// ===== FOOTER HTML =====
function renderFooter() {
  return `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="nav-logo" style="margin-bottom:16px">
          ${LOGO_SVG}
          <div>
            <div style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">Makedagold Enterprise</div>
            <div style="font-size:0.6rem;letter-spacing:0.2em;color:var(--gold);margin-top:2px">CRAFTING VALUE. INSPIRING EXCELLENCE.</div>
          </div>
        </div>
        <p>A premium multi-industry brand delivering elegance, excellence, and lasting impact across creative design, beauty, fashion, and beyond.</p>
      </div>
      <div class="footer-col">
        <h4>Navigate</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="portfolio.html">Portfolio</a></li>
          <li><a href="testimonials.html">Testimonials</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">Creative Branding</a></li>
          <li><a href="services.html">Business Solutions</a></li>
          <li><a href="services.html">Interior Design</a></li>
          <li><a href="services.html">Beauty & Cosmetics</a></li>
          <li><a href="services.html">Fashion Atelier</a></li>
          <li><a href="services.html">Tomato Manufacturing</a></li>
        </ul>
      </div>
      <div class="footer-col footer-contact">
        <h4>Contact</h4>
        <p>
          No. 10 Hilltop Road<br>Karu FHA, Abuja, Nigeria<br><br>
          <a href="tel:+2347031336476">+234 703 133 6476</a><br>
          <a href="mailto:makedagoldent@gmail.com">makedagoldent@gmail.com</a>
        </p>
        <div class="social-links" style="margin-top:20px">
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="LinkedIn">LI</a>
          <a href="#" aria-label="Twitter">TW</a>
          <a href="#" aria-label="WhatsApp">WA</a>
        </div>
      </div>
    </div>
    <div class="gold-line"></div>
    <div class="footer-bottom" style="margin-top:40px">
      <p>&copy; 2025 Makedagold Enterprise. All rights reserved.</p>
      <p style="font-family:var(--font-display);font-style:italic;color:rgba(212,175,55,0.5);font-size:0.85rem">"Crafting Value. Inspiring Excellence."</p>
      <p>Designed with precision & purpose</p>
    </div>
  </footer>`;
}

// ===== CHATBOT HTML =====
function renderChatbot() {
  return `
  <button class="chatbot-trigger" aria-label="Open chat">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.07L2 22l4.93-1.37A9.944 9.944 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.66 0-3.21-.46-4.54-1.26l-.32-.19-3.31.92.92-3.31-.19-.32A7.943 7.943 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.5-6h-9a.5.5 0 0 1 0-1h9a.5.5 0 0 1 0 1zm0-3h-9a.5.5 0 0 1 0-1h9a.5.5 0 0 1 0 1z"/>
    </svg>
  </button>
  <div class="chatbot-window">
    <div class="chat-header">
      <div class="chat-avatar">✦</div>
      <div class="chat-header-info">
        <h4>Makedagold Assistant</h4>
        <p>● Online — here to help</p>
      </div>
      <button class="chat-close">✕</button>
    </div>
    <div class="chat-messages"></div>
    <div class="chat-input-area">
      <input type="text" class="chat-input" placeholder="Ask anything about our services…">
      <button class="chat-send">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
      </button>
    </div>
  </div>`;
}

// ===== CURSOR HTML =====
function renderCursor() {
  return `<div class="cursor"></div><div class="cursor-follower"></div>`;
}

// ===== PRELOADER HTML =====
function renderPreloader() {
  return `
  <div class="preloader">
    <div class="preloader-logo">Makedagold</div>
    <div class="preloader-bar"><div class="preloader-fill"></div></div>
    <div style="font-size:0.6rem;letter-spacing:0.3em;color:rgba(212,175,55,0.6);text-transform:uppercase">Crafting Value. Inspiring Excellence.</div>
  </div>`;
}
