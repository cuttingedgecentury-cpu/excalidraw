import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import TestimonialCarousel from "../components/TestimonialCarousel.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import {
  ArrowRight,
  ArrowUpRight,
  ServiceIcon,
  processIcons,
} from "../components/Icons.jsx";
import { coreServices, principles, processSteps } from "../data/site.js";
import { projects } from "../data/projects.js";

const featured = projects.slice(0, 5);
const variants = ["wide", "tall", "", "", ""];

export default function Home() {
  return (
    <>
      <PageMeta description="Cutting Edge Century designs and delivers exceptional architecture, interiors and design-build projects in Muscat, Oman — from first concept to final handover." />

      {/* 01 — Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero__top">
            <p className="eyebrow">
              <span className="eyebrow__index">01</span>
              Architecture &amp; design — Muscat, Oman
            </p>
            <p className="micro">Designing spaces. Building experiences.</p>
          </div>

          <div className="hero__grid">
            <div className="hero__lead">
              <h1 className="hero__title">
                Spaces.
                <br />
                Designed with
                <br />
                <em>Purpose.</em>
              </h1>

              <div className="hero__aside">
                <p className="lede">
                  We design and deliver exceptional spaces through thoughtful
                  architecture, refined interiors and precision-driven
                  execution.
                </p>
                <div className="hero__actions">
                  <Link to="/portfolio" className="btn btn--solid">
                    Explore our work
                    <ArrowUpRight className="btn__arrow" />
                  </Link>
                  <Link to="/about" className="btn btn--outline">
                    Discover our studio
                  </Link>
                </div>
              </div>
            </div>

            <figure className="hero__figure">
              <div className="media media--ratio-43">
                <img
                  src="/images/hero-villa.jpg"
                  alt="Contemporary concrete villa at dusk with warm interior light and a reflecting pool"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="caption-row">
                <span>Contemporary villa — Muscat</span>
                <span>Architecture · Interiors · Landscape</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 02 — Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">02</span>
                What we do
              </p>
              <h2 className="h2">
                Four disciplines, <em>one</em> line of thinking.
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={1}>
              <p className="body-copy">
                Architecture, interiors, design-build and project management are
                practised by one team, so the idea survives every stage between
                the drawing and the finished room.
              </p>
            </Reveal>
          </div>

          <div className="service-grid">
            {coreServices.map((service, index) => (
              <Reveal
                key={service.slug}
                as="article"
                className="service-item"
                delay={index % 4}
              >
                <div className="service-item__top">
                  <span className="service-item__number">{service.number}</span>
                  <ServiceIcon name={service.icon} className="service-item__icon" />
                </div>
                <h3 className="service-item__title">{service.title}</h3>
                <p className="service-item__text">{service.short}</p>
                <Link
                  to={`/services/${service.slug}`}
                  className="service-item__link"
                >
                  Explore
                  <ArrowRight />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Selected projects */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">03</span>
                Selected projects
              </p>
              <h2 className="h2">
                Spaces that inspire <em>everyday</em> life.
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={1}>
              <p className="body-copy">
                A selection of residential, commercial and hospitality work —
                each one shaped by its site, its light and the people who use it.
              </p>
            </Reveal>
          </div>

          <div className="work-grid">
            {featured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                variant={variants[index]}
              />
            ))}
          </div>

          <div className="work-foot">
            <p className="micro">Portfolio — selected work, 2023–2025</p>
            <Link to="/portfolio" className="text-link">
              View all projects
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* 04 — Philosophy */}
      <section className="section" id="philosophy">
        <div className="container">
          <div className="philosophy">
            <Reveal className="philosophy__media">
              <div className="media media--ratio-45">
                <img
                  src="/images/detail-stone.jpg"
                  alt="Travertine surface with hand-thrown ceramic bowls in afternoon light"
                  loading="lazy"
                />
              </div>
              <p className="caption-row">
                <span>Material study</span>
                <span>Travertine · Lime plaster</span>
              </p>
            </Reveal>

            <Reveal className="philosophy__body" delay={1}>
              <p className="eyebrow">
                <span className="eyebrow__index">04</span>
                Our philosophy
              </p>
              <h2 className="h2" style={{ marginTop: 18 }}>
                We believe good design should be <em>timeless</em> and personal.
              </h2>
              <p className="lede">
                Every project begins with an understanding of how people live,
                work and experience their surroundings. Our approach combines
                creative thinking, practical functionality, material sensitivity
                and careful execution.
              </p>

              <div className="principle-list">
                {principles.map((principle, index) => (
                  <div className="principle" key={principle.title}>
                    <span className="principle__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="principle__title">{principle.title}</h3>
                      <p className="principle__text">{principle.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 — Process */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">05</span>
                Our process
              </p>
              <h2 className="h2">
                A clear process.
                <br />
                <em>Exceptional</em> results.
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={1}>
              <p className="body-copy">
                Five stages, each with defined deliverables and a decision point.
                You always know where the project is, what comes next and what is
                required from you.
              </p>
              <Link
                to="/process"
                className="text-link"
                style={{ marginTop: 22 }}
              >
                The full process
                <ArrowRight />
              </Link>
            </Reveal>
          </div>

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <Reveal
                key={step.number}
                as="article"
                className="process-step"
                delay={index % 3}
              >
                <span className="process-step__number">{step.number}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.short}</p>
                <span className="process-step__icon" aria-hidden="true">
                  <ServiceIcon name={processIcons[index]} />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Testimonials */}
      <TestimonialCarousel />

      {/* 07 — Closing CTA */}
      <ClosingCta />
    </>
  );
}
