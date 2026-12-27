import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../components/Reveal.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import { ArrowRight } from "../components/Icons.jsx";
import { services } from "../data/site.js";

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Architecture and space planning, interior design, residential and commercial interiors, renovation and fit-out, design-build, landscape, project management and exhibition design in Muscat, Oman."
      />

      <PageHead
        index="02"
        eyebrow="Services"
        title={
          <>
            Design and delivery, <em>end</em> to end.
          </>
        }
        intro="Nine disciplines practised by one studio — so a project can be commissioned as a single appointment, or joined at the stage where you need us most."
        meta="Architecture · Interiors · Design & Build"
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow eyebrow--muted">Capabilities</p>
              <h2 className="h2">
                What we design, detail and <em>deliver</em>.
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={1}>
              <p className="body-copy">
                Each service below has its own scope of work, deliverables and
                typical timeline. Select one to see how it fits into a project.
              </p>
            </Reveal>
          </div>

          <div className="service-rows">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="service-row"
              >
                <span className="service-row__number">{service.number}</span>
                <span className="service-row__title">{service.title}</span>
                <span className="service-row__text">{service.short}</span>
                <span className="service-row__thumb">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                  />
                </span>
                <span className="service-row__arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="statement">
            <Reveal>
              <p className="eyebrow eyebrow--muted">How we engage</p>
              <h2 className="h2">
                Full service, or exactly the part you <em>need</em>.
              </h2>
            </Reveal>
            <Reveal className="statement__aside" delay={1}>
              <p className="body-copy">
                Some clients appoint the studio for the complete journey —
                concept, technical design, procurement and construction. Others
                bring us in for interiors alone, for a technical package, or to
                supervise a contractor already on site.
              </p>
              <p className="body-copy">
                Scope is agreed in writing before work starts, with fees,
                deliverables and decision points set out stage by stage.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="Next step"
        title="Tell us which stage you are at."
        text="Whether you have a plot, a shell, or only a set of ambitions, we can tell you what the next useful step looks like."
      />
    </>
  );
}
