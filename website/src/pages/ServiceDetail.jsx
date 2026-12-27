import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import NotFound from "./NotFound.jsx";
import { ArrowRight } from "../components/Icons.jsx";
import { services } from "../data/site.js";
import { getProject } from "../data/projects.js";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <NotFound />;

  const related = service.related
    .map((projectSlug) => getProject(projectSlug))
    .filter(Boolean);

  return (
    <>
      <PageMeta
        title={service.title}
        description={`${service.short} Cutting Edge Century, Muscat, Oman.`}
      />

      <section className="detail-hero">
        <div className="container">
          <div className="page-head__top" style={{ paddingTop: "clamp(20px, 3vw, 36px)" }}>
            <p className="eyebrow">
              <span className="eyebrow__index">{service.number}</span>
              Services — {service.title}
            </p>
            <Link to="/services" className="text-link">
              All services
              <ArrowRight />
            </Link>
          </div>

          <div className="page-head__grid" style={{ paddingBottom: "clamp(24px, 3.4vw, 44px)" }}>
            <h1 className="h1">{service.title}</h1>
            <div className="page-head__aside">
              <p className="lede">{service.short}</p>
            </div>
          </div>

          <div className="detail-hero__media">
            <div className="media media--ratio-219">
              <img src={service.image} alt={service.imageAlt} />
            </div>
            <p className="caption-row">
              <span>{service.title}</span>
              <span>Muscat · Oman</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-body">
            <Reveal className="detail-body__main">
              <p className="eyebrow eyebrow--muted">Overview</p>
              {service.intro.map((paragraph) => (
                <p className="lede" key={paragraph} style={{ marginTop: 18 }}>
                  {paragraph}
                </p>
              ))}

              <div className="scope-list">
                <p className="micro" style={{ paddingBottom: 14 }}>
                  Scope of work
                </p>
                {service.scope.map((item, index) => (
                  <div className="scope-item" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal as="aside" className="detail-body__aside" delay={1}>
              <div className="aside-block">
                <p className="aside-block__title">Key benefits</p>
                <ul>
                  {service.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>

              <div className="aside-block">
                <p className="aside-block__title">Related projects</p>
                <ul>
                  {related.map((project) => (
                    <li key={project.slug}>
                      <Link to={`/portfolio/${project.slug}`}>
                        {project.name} — {project.location}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="aside-block">
                <p className="aside-block__title">Start a conversation</p>
                <p className="body-copy" style={{ marginBottom: 18 }}>
                  Tell us about the project and we will advise on scope, stages
                  and fees.
                </p>
                <Link to="/contact" className="btn btn--outline btn--sm">
                  Get in touch
                  <ArrowRight />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--muted">Related work</p>
                <h2 className="h2">
                  Projects shaped by this <em>service</em>.
                </h2>
              </div>
            </div>
            <div className="work-grid">
              {related.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ClosingCta
        eyebrow={service.title}
        title="Let's discuss your project."
        text="Share the site, the brief and the timing — we will come back with a considered response."
      />
    </>
  );
}
