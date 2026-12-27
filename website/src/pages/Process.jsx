import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../components/Reveal.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import { ArrowRight } from "../components/Icons.jsx";
import { processSteps } from "../data/site.js";

export default function Process() {
  return (
    <>
      <PageMeta
        title="Our Process"
        description="The five-stage design process at Cutting Edge Century: discover, design, plan, build and complete — with defined deliverables at every stage."
      />

      <PageHead
        index="04"
        eyebrow="Our process"
        title={
          <>
            A clear process.
            <br />
            <em>Exceptional</em> results.
          </>
        }
        intro="Five stages, each with defined deliverables and a decision point. The process is the same for a villa, a fit-out or a single room — only the scale changes."
        meta="Five stages · Concept to handover"
      />

      <section className="section">
        <div className="container">
          <div className="process-grid" style={{ marginBottom: 56 }}>
            {processSteps.map((step, index) => (
              <Reveal
                as="div"
                className="process-step"
                key={step.number}
                delay={index % 3}
              >
                <span className="process-step__number">{step.number}</span>
                <h2 className="process-step__title">{step.title}</h2>
                <p className="process-step__text">{step.short}</p>
              </Reveal>
            ))}
          </div>

          <div className="detail-body">
            <Reveal className="detail-body__main">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  style={{
                    paddingBottom: 34,
                    marginBottom: 34,
                    borderBottom: "1px solid var(--line)",
                  }}
                >
                  <p className="eyebrow eyebrow--muted">
                    <span className="eyebrow__index">{step.number}</span>
                    {step.title}
                  </p>
                  <h2 className="h3" style={{ margin: "14px 0 12px" }}>
                    {step.short}
                  </h2>
                  {step.detail.map((paragraph) => (
                    <p className="body-copy" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </Reveal>

            <Reveal as="aside" className="detail-body__aside" delay={1}>
              <div className="aside-block">
                <p className="aside-block__title">Deliverables by stage</p>
                {processSteps.map((step) => (
                  <div key={step.number} style={{ marginBottom: 22 }}>
                    <p className="micro" style={{ marginBottom: 8 }}>
                      {step.number} — {step.title}
                    </p>
                    <ul>
                      {step.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="aside-block">
                <p className="aside-block__title">How decisions are made</p>
                <p className="body-copy">
                  Each stage closes with a review and a written record of what was
                  decided. Nothing moves to site without an approved drawing, and
                  changes are costed before they are instructed.
                </p>
                <Link
                  to="/contact"
                  className="btn btn--outline btn--sm"
                  style={{ marginTop: 20 }}
                >
                  Discuss your project
                  <ArrowRight />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="Begin at stage one"
        title="It starts with a conversation."
        text="Tell us about the site and what you want from it. We will take it from there."
      />
    </>
  );
}
