import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import Accordion from "../components/Accordion.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import { faqs } from "../data/site.js";

export default function Faqs() {
  return (
    <>
      <PageMeta
        title="FAQs"
        description="Common questions about working with Cutting Edge Century — scope, timelines, budgets, approvals and design-build delivery in Oman."
      />

      <PageHead
        index="07"
        eyebrow="Information"
        title={
          <>
            Questions, <em>answered</em>.
          </>
        }
        intro="The questions clients ask most often before a project begins. If yours is not here, write to us — we will answer it directly."
        meta="Working with the studio"
      />

      <section className="section">
        <div className="container">
          <div className="detail-body">
            <div className="detail-body__main">
              <Accordion items={faqs} />
            </div>
            <aside className="detail-body__aside">
              <div className="aside-block">
                <p className="aside-block__title">Still deciding?</p>
                <p className="body-copy" style={{ marginBottom: 18 }}>
                  A first conversation costs nothing and usually clarifies the
                  next three decisions.
                </p>
                <Link to="/contact" className="btn btn--outline btn--sm">
                  Ask a question
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="Ready when you are"
        title="Let's talk about the project."
        text="Send the essentials — site, scope, timing — and we will take it from there."
      />
    </>
  );
}
