import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../components/Reveal.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import { principles } from "../data/site.js";

// Editable team placeholders.
const team = [
  {
    name: "Studio Principal",
    role: "Design direction",
    focus: "Architecture, concept design and client leadership.",
  },
  {
    name: "Design Lead",
    role: "Interiors",
    focus: "Interior architecture, materials and joinery detailing.",
  },
  {
    name: "Technical Lead",
    role: "Delivery",
    focus: "Technical drawings, consultant coordination and site supervision.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Design",
    text: "Architecture, interiors and landscape developed as one idea — with the plan, the material palette and the lighting resolved together rather than in sequence.",
  },
  {
    number: "02",
    title: "Execution",
    text: "Design-build delivery with the designer on site at the moments that decide quality: setting out, first fix, stone laying and joinery installation.",
  },
  {
    number: "03",
    title: "Stewardship",
    text: "Cost, programme and approvals managed openly, with reporting that tells you where the project actually stands.",
  },
];

const why = [
  {
    title: "One team, one standard",
    text: "The people who draw the project are accountable for how it is built. There is no handover gap where intent quietly disappears.",
  },
  {
    title: "Detail before site",
    text: "Junctions, joinery and lighting are drawn and reviewed before work starts, so decisions are made on paper rather than in a hurry on site.",
  },
  {
    title: "Materials that age well",
    text: "We specify stone, timber and plaster for how they will look in ten years — not only on the day of the photographs.",
  },
  {
    title: "Local knowledge",
    text: "Muscat's climate, authorities, suppliers and craftspeople are part of our daily work, which keeps programmes realistic and details buildable.",
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About the Studio"
        description="Cutting Edge Century is an architecture, interior design and design-build studio in Muscat, Oman, working across residential, commercial and hospitality projects."
      />

      <PageHead
        index="01"
        eyebrow="The studio"
        title={
          <>
            A studio for <em>considered</em> spaces.
          </>
        }
        intro="Cutting Edge Century is an architecture and interior design studio based in Muscat, working across Oman and the wider Gulf. We design, detail and deliver — and we stay involved until the last room is finished."
        meta="Muscat · Sultanate of Oman"
      />

      <section className="section">
        <div className="container">
          <div className="about-intro">
            <Reveal className="about-intro__media">
              <div className="portrait-pair">
                <figure className="portrait">
                  <div className="media media--ratio-45">
                    <img
                      src="/images/pegah-rasouli.jpg"
                      alt="Pegah Rasouli, Architect and Designer at Cutting Edge Century"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    Pegah Rasouli
                    <span>Architect &amp; Designer</span>
                  </figcaption>
                </figure>
                <figure className="portrait">
                  <div className="media media--ratio-45">
                    <img
                      src="/images/hooman-khodadoust.jpg"
                      alt="Hooman Khodadoust, CEO and Manager Director, Designer at Cutting Edge Century"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    Hooman Khodadoust
                    <span>CEO · Manager Director · Designer</span>
                  </figcaption>
                </figure>
              </div>
            </Reveal>

            <Reveal className="about-intro__body" delay={1}>
              <p className="eyebrow eyebrow--muted">
                Architecture | Interior Design | Renovation &amp; Fit-Out |
                Landscape Design
              </p>
              <h2 className="h2">
                Thoughtful design, delivered with technical precision.
              </h2>
              <p className="body-copy">
                CUTTING EDGE CENTURY LLC is a multidisciplinary design and
                execution company specializing in architecture, interior design,
                renovation and fit-out, and landscape solutions. We deliver
                tailored solutions for residential properties, villas,
                commercial spaces, and offices, creating environments that
                combine functionality, quality, and refined aesthetics.
              </p>
              <p className="body-copy">
                Driven by creativity, technical expertise, and a commitment to
                precision, we provide comprehensive, turnkey solutions—from
                initial concept development and design to project execution and
                final handover.
              </p>
              <p className="body-copy">
                Our integrated approach brings design vision and practical
                execution together, ensuring consistency, efficiency, and
                attention to detail at every stage of the project. Through a
                commitment to quality craftsmanship and professional standards,
                we transform ideas into well-designed, functional spaces built to
                meet our clients’ needs and expectations.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="philosophy">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">02</span>
                Philosophy &amp; approach
              </p>
              <h2 className="h2">
                Timeless, personal, <em>buildable</em>.
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={1}>
              <p className="body-copy">
                Good design is not a style applied at the end. It is the result
                of decisions made in order: context, use, proportion, material,
                detail.
              </p>
            </Reveal>
          </div>

          <div className="principle-list">
            {principles.map((principle, index) => (
              <Reveal
                as="div"
                className="principle"
                key={principle.title}
                delay={index % 3}
              >
                <span className="principle__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="principle__title">{principle.title}</h3>
                  <p className="principle__text">{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">03</span>
                Design + execution
              </p>
              <h2 className="h2">
                One studio, from first sketch to <em>handover</em>.
              </h2>
            </Reveal>
          </div>

          <div className="capability-grid">
            {capabilities.map((item, index) => (
              <Reveal
                as="article"
                className="capability"
                key={item.number}
                delay={index}
              >
                <span className="capability__number">{item.number}</span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">04</span>
                Why work with us
              </p>
              <h2 className="h2">
                The difference is in the <em>detail</em>.
              </h2>
            </Reveal>
          </div>

          <div className="why-list">
            {why.map((item, index) => (
              <Reveal as="div" className="why-item" key={item.title} delay={index % 3}>
                <h3 className="why-item__title">{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal className="section-head__text">
              <p className="eyebrow">
                <span className="eyebrow__index">05</span>
                The team
              </p>
              <h2 className="h2">
                A compact studio of designers and <em>detailers</em>.
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={1}>
              <p className="body-copy">
                Names, portraits and biographies are ready to be added here —
                this section is editable studio content.
              </p>
            </Reveal>
          </div>

          <div className="team-list">
            {team.map((member) => (
              <div className="team-row" key={member.name}>
                <span className="team-row__name">{member.name}</span>
                <span className="team-row__role">{member.role}</span>
                <span className="team-row__focus">{member.focus}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="Work with the studio"
        title="Bring us the site, the brief and the ambition."
        text="We will tell you honestly what is possible, what it will take, and how we would approach it."
      />
    </>
  );
}
