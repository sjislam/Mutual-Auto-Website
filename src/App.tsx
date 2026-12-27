import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Clock3, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import shopLogo from "@/assets/shop-logo.png";
import { getShopStatus, shopHours, shopStatusLabels } from "@/lib/shop-hours";
import type { ShopStatus } from "@/lib/shop-hours";

const SHOP_NAME = "Mutual Auto & Tire Service";
const PHONE_LABEL = "(206) 877-3642";
const PHONE_HREF = "tel:+12068773642";
const EMAIL = "mutualautoservice@gmail.com";
const ADDRESS_STREET = "14120 Tukwila International Blvd";
const ADDRESS_CITY = "Tukwila, WA 98168";
const ADDRESS = `${ADDRESS_STREET}, ${ADDRESS_CITY}`;
const MAP_HREF = "https://maps.app.goo.gl/y9jWs5M8vunfPdJ18";
const APPLE_MAP_HREF = "https://maps.apple/p/pv02-vmLncj5Uv";

const navLinks = [
  { label: "Our Services", href: "#services" },
  { label: "Why Choose Us", href: "#about" },
  { label: "Visit Us", href: "#contact" },
];

const services = [
  "Oil Changes",
  "Tune-Ups Service",
  "New & Used Tires",
  "Tire Rotation and Balancing",
  "Brake Inspection and Repair",
  "Battery Testing and Replacement",
  "Check Engine Light Diagnostics",
  "Water Pump",
  "Shocks & Struts",
  "Hub Bearing",
  "Hybrid Battery",
  "Lights",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopStatus, setShopStatus] = useState<ShopStatus | null>(null);

  useEffect(() => {
    const update = () => setShopStatus(getShopStatus(new Date()));
    update();
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);

  return (
    <div className="shop-page" id="top">
      <div className="location-bar">
        <div className="site-width">
          <a className="top-address" href="#contact">
            <MapPin size={20} />
            <span>{ADDRESS}</span>
          </a>
          <a className="top-phone" href={PHONE_HREF}>
            <Phone size={18} />
            {PHONE_LABEL}
          </a>
        </div>
      </div>

      <header className="site-header site-width">
        <a className="brand" href="#home" aria-label={`${SHOP_NAME} home`}>
          <img className="brand-symbol" src={shopLogo} width="48" height="48" alt="" />
          <span className="brand-name">{SHOP_NAME}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <main>
        <section className="hero site-width" id="home">
          <img
            className="hero-image"
            src={heroBanner}
            alt="Mechanic working under the open hood of a silver car beside three stacked tires and one leaning tire, with coral-red accents"
            width="2000"
            height="666"
            fetchPriority="high"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <h1>
              Welcome to Mutual
              <br />
              <span className="hero-brand-highlight">Auto &amp; Tire</span> Service
            </h1>
            <p>We are committed to providing exceptional service and care for your vehicle.</p>
          </div>
        </section>

        <section className="services-section site-width" id="services">
          <h2>Our Services</h2>
          <ul className="service-list">
            {services.map((service) => (
              <li key={service}>
                <Check size={20} />
                {service}
              </li>
            ))}
          </ul>
          <p className="additional-services">And many other automotive services!</p>
        </section>

        <section className="about-section" id="about">
          <div className="site-width">
            <h2>Why Choose Us?</h2>
            <div className="about-copy">
              <p>
                With years of experience and a team of dedicated professionals, {SHOP_NAME} is your
                trusted partner for auto maintenance and repair. We pride ourselves on exceptional
                customer service and top-notch workmanship. Our skilled technicians are trained to
                handle a wide range of automotive issues.
              </p>
              <p>
                We use high-quality parts, modern tools, and equipment to give your vehicle the care
                it deserves. We keep up with industry advancements and the latest technologies and
                techniques in auto repair.
              </p>
              <p>
                Customer satisfaction is our top priority. We strive to exceed your expectations
                with a hassle-free experience and affordable prices. Whether you need a simple fix
                or a major repair, you can trust us to get the job done.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-section site-width" id="contact">
          <h2>Visit Us</h2>
          <div className="visit-panels">
            <div className="panel contact-details">
              <div>
                <MapPin />
                <span>
                  <strong>Address</strong>
                  <span className="contact-address">
                    {ADDRESS_STREET},
                    <br />
                    {ADDRESS_CITY}
                  </span>
                  <span className="map-links">
                    <a href={MAP_HREF} target="_blank" rel="noopener noreferrer">
                      Google Maps <ArrowUpRight size={14} />
                    </a>
                    <a href={APPLE_MAP_HREF} target="_blank" rel="noopener noreferrer">
                      Apple Maps <ArrowUpRight size={14} />
                    </a>
                  </span>
                </span>
              </div>
              <div>
                <Phone />
                <span>
                  <strong>Phone</strong>
                  <a href={PHONE_HREF}>{PHONE_LABEL}</a>
                </span>
              </div>
              <div>
                <Mail />
                <span>
                  <strong>Email</strong>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </span>
              </div>
            </div>

            <div className="panel">
              <div className="hours-heading">
                <Clock3 size={28} />
                <h3>Opening Hours</h3>
              </div>
              <dl className="weekly-hours">
                <dt>{shopHours.days}</dt>
                <dd>{shopHours.hours}</dd>
              </dl>
              <p className={`shop-status ${shopStatus ?? ""}`} role="status">
                {shopStatus ? shopStatusLabels[shopStatus] : "Checking current hours…"}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-width footer-inner">
          <strong>{SHOP_NAME.toUpperCase()}</strong>
          <small>
            © {new Date().getFullYear()} {SHOP_NAME}.
          </small>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
