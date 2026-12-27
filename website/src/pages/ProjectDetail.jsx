import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import NotFound from "./NotFound.jsx";
import { ArrowRight } from "../components/Icons.jsx";
import { getProject, relatedProjects } from "../data/projects.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const related = relatedProjects(project.slug, 3);

  return (
    <>
      <PageMeta
        title={project.name}
        description={`${project.name} — ${project.category} project in ${project.location}. ${project.summary}`}
      />

      <section className="detail-hero">
        <div className="container">
          <div
            className="page-head__top"
            style={{ paddingTop: "clamp(20px, 3vw, 36px)" }}
          >
            <p className="eyebrow">
              <span className="eyebrow__index">{project.year}</span>
              {project.category} — {project.location}
            </p>
            <Link to="/portfolio" className="text-link">
              All projects
              <ArrowRight />
            </Link>
          </div>

          <div
            className="page-head__grid"
            style={{ paddingBottom: "clamp(20px, 3vw, 34px)" }}
          >
            <h1 className="h1">{project.name}</h1>
            <div className="page-head__aside">
              <p className="lede">{project.summary}</p>
            </div>
          </div>

          <div className="project-meta-row">
            <span>{project.category}</span>
            <span>{project.location}</span>
            <span>{project.year}</span>
            {project.facts
              .filter((fact) => fact.label !== "Status")
              .slice(0, 2)
              .map((fact) => (
                <span key={fact.label}>
                  {fact.label}: {fact.value}
                </span>
              ))}
          </div>

          <div className="detail-hero__media">
            <div className="media media--ratio-219">
              <img src={project.hero} alt={project.heroAlt} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-body">
            <Reveal className="detail-body__main">
              <p className="eyebrow eyebrow--muted">Project overview</p>
              {project.overview.map((paragraph) => (
                <p className="lede" key={paragraph} style={{ marginTop: 18 }}>
                  {paragraph}
                </p>
              ))}

              <div className="project-sections" style={{ marginTop: 46 }}>
                <div className="project-section">
                  <p className="project-section__label">Design concept</p>
                  <p className="h3" style={{ fontWeight: 300 }}>
                    {project.concept}
                  </p>
                </div>
              </div>

              <div
                className="grid"
                style={{
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  marginTop: 44,
                }}
              >
                <div>
                  <p className="project-section__label">Challenges</p>
                  <ul className="challenge-list">
                    {project.challenges.map((item, index) => (
                      <li key={item}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="project-section__label">Design solutions</p>
                  <ul className="challenge-list">
                    {project.solutions.map((item, index) => (
                      <li key={item}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ marginTop: 40 }}>
                <p className="project-section__label">Materials &amp; finishes</p>
                <div className="tag-row">
                  {project.materials.map((material) => (
                    <span className="tag" key={material}>
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal as="aside" className="detail-body__aside" delay={1}>
              <div className="aside-block">
                <p className="aside-block__title">Project details</p>
                <dl className="fact-list">
                  {project.facts.map((fact) => (
                    <div className="fact" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="aside-block">
                <p className="aside-block__title">Enquire</p>
                <p className="body-copy" style={{ marginBottom: 18 }}>
                  Interested in a project of this scale? We would be glad to
                  discuss it.
                </p>
                <Link to="/contact" className="btn btn--outline btn--sm">
                  Start a conversation
                  <ArrowRight />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <p className="eyebrow eyebrow--muted">Gallery</p>
              <h2 className="h2">
                Materials, light and <em>detail</em>.
              </h2>
            </div>
          </div>
          <div className="gallery-grid">
            {project.gallery.map((image) => (
              <figure key={image.src}>
                <div className="media media--ratio-43">
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <p className="eyebrow eyebrow--muted">Related projects</p>
              <h2 className="h2">
                Continue through the <em>portfolio</em>.
              </h2>
            </div>
          </div>
          <div className="work-grid">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="Your project"
        title="Let's create something exceptional."
        text="Tell us about your site, your requirements and the life you want the space to support."
      />
    </>
  );
}
