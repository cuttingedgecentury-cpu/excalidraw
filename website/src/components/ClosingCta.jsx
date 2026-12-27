import { Link } from "react-router-dom";
import { ArrowUpRight } from "./Icons.jsx";

export default function ClosingCta({
  eyebrow = "Start a project",
  title = "Let\u2019s create something exceptional.",
  text = "Have a project in mind? Tell us about your vision and let\u2019s bring it to life.",
  primaryLabel = "Start your project",
  primaryTo = "/contact",
  secondaryLabel = "Get in touch",
  secondaryTo = "/contact",
}) {
  return (
    <section className="closing">
      <div className="container closing__inner">
        <div>
          <p className="eyebrow eyebrow--muted">{eyebrow}</p>
          <h2 className="closing__title" style={{ marginTop: 18 }}>
            {title}
          </h2>
        </div>
        <div className="closing__aside">
          <p className="lede">{text}</p>
          <div className="closing__actions">
            <Link to={primaryTo} className="btn btn--solid">
              {primaryLabel}
              <ArrowUpRight className="btn__arrow" />
            </Link>
            {secondaryLabel && (
              <Link to={secondaryTo} className="btn btn--outline">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
