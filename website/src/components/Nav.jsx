import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, site } from "../data/site.js";
import { CloseIcon } from "./Icons.jsx";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-nav__inner">
          <Link to="/" className="brand" aria-label="Cutting Edge Century — home">
            <span>Cutting Edge Century</span>
            <span>Muscat, Oman</span>
          </Link>

          <nav className="site-nav__links" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `site-nav__link ${isActive ? "is-active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-nav__actions">
            <Link to="/contact" className="btn btn--outline btn--sm">
              Let&rsquo;s Create
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <span className="nav-toggle__bars" aria-hidden="true">
                <span />
                <span />
              </span>
              Menu
            </button>
            <Link
              to="/"
              className="site-nav__logo"
              aria-label="Cutting Edge Century — home"
            >
              <img src="/images/logo-mark.png" alt="" width="593" height="570" />
            </Link>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <span className="brand">
              <span>Cutting Edge Century</span>
              <span>Architecture &amp; Design</span>
            </span>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={() => setOpen(false)}
              autoFocus
            >
              Close
              <CloseIcon />
            </button>
          </div>

          <nav className="mobile-menu__links" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? "is-active" : ""}`
                }
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              {site.instagramHandle}
            </a>
            <span>{site.location}</span>
          </div>
        </div>
      )}
    </>
  );
}
