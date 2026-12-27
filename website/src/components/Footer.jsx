import { Link } from "react-router-dom";
import { services, site } from "../data/site.js";
import { ArrowUpRight, InstagramIcon } from "./Icons.jsx";

const studioLinks = [
  { label: "About Us", to: "/about" },
  { label: "Our Philosophy", to: "/about#philosophy" },
  { label: "Our Process", to: "/process" },
  { label: "Journal", to: "/journal" },
];

const informationLinks = [
  { label: "Portfolio", to: "/portfolio" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="brand">
              <span>Cutting Edge Century</span>
              <span>Architecture &amp; Design</span>
            </span>
            <p className="footer-brand__desc">
              Architecture, interior design, renovation and design-build — a
              studio delivering considered spaces from first concept to final
              handover.
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Studio</p>
            <ul>
              {studioLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Services</p>
            <ul>
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Information</p>
            <ul>
              {informationLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-cta">
          <div className="footer-cta__text">
            <p className="eyebrow eyebrow--muted">Let&rsquo;s create together</p>
            <h2 className="h3" style={{ marginTop: 12 }}>
              Tell us about your project and let&rsquo;s build something
              meaningful.
            </h2>
            <p>
              {site.location} &nbsp;·&nbsp;{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <Link to="/contact" className="btn">
            Get in touch
            <ArrowUpRight className="btn__arrow" />
          </Link>
        </div>
      </div>

      <p className="footer-wordmark" aria-hidden="true">
        Cutting Edge Century
      </p>

      <div className="container">
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </span>
          <div className="footer-bottom__links">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="footer-social"
            >
              <InstagramIcon />
              {site.instagramHandle}
            </a>
            <Link to="/privacy">Privacy</Link>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
