import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import { ArrowUpRight } from "../components/Icons.jsx";

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page not found" />
      <section className="not-found">
        <div className="container">
          <p className="eyebrow eyebrow--muted">404 — Not found</p>
          <h1 className="h1" style={{ maxWidth: "16ch" }}>
            This page has been <em>replanned</em>.
          </h1>
          <p className="lede">
            The address you followed does not exist. The studio, the work and the
            journal are all one click away.
          </p>
          <div className="hero__actions">
            <Link to="/" className="btn btn--solid">
              Back to home
              <ArrowUpRight className="btn__arrow" />
            </Link>
            <Link to="/portfolio" className="btn btn--outline">
              View the portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
