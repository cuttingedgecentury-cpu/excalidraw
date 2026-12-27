import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import { ArrowUpRight } from "../components/Icons.jsx";
import {
  formatDate,
  journalCategories,
  journalPosts,
} from "../data/journal.js";

const filters = ["All", ...journalCategories];

export default function Journal() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? journalPosts
        : journalPosts.filter((post) => post.category === active),
    [active],
  );

  const [feature, ...rest] = filtered;

  return (
    <>
      <PageMeta
        title="Journal"
        description="Notes on architecture, interior design, materials and project insight from Cutting Edge Century, Muscat."
      />

      <PageHead
        index="05"
        eyebrow="Journal"
        title={
          <>
            Notes on architecture, materials and <em>making</em>.
          </>
        }
        intro="Occasional writing from the studio: how we think about light, material, process and the projects in between."
        meta={`${journalPosts.length} articles`}
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" aria-label="Filter journal by category">
            {filters.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                className={`filter-chip ${active === category ? "is-active" : ""}`}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {feature ? (
            <>
              <article className="journal-feature">
                <Link to={`/journal/${feature.slug}`} className="media media-hover media--ratio-43">
                  <img
                    src={feature.image}
                    alt={feature.imageAlt}
                    loading="lazy"
                  />
                </Link>
                <div className="journal-feature__body">
                  <div className="journal-meta">
                    <span>{feature.category}</span>
                    <span>{formatDate(feature.date)}</span>
                    <span>{feature.readingTime}</span>
                  </div>
                  <h2 className="h2">
                    <Link to={`/journal/${feature.slug}`}>{feature.title}</Link>
                  </h2>
                  <p className="body-copy">{feature.excerpt}</p>
                  <Link
                    to={`/journal/${feature.slug}`}
                    className="text-link"
                    style={{ marginTop: 24 }}
                  >
                    Read the article
                    <ArrowUpRight />
                  </Link>
                </div>
              </article>

              {rest.length > 0 && (
                <div className="journal-grid">
                  {rest.map((post) => (
                    <article className="journal-card" key={post.slug}>
                      <Link
                        to={`/journal/${post.slug}`}
                        className="media media-hover media--ratio-43"
                      >
                        <img src={post.image} alt={post.imageAlt} loading="lazy" />
                      </Link>
                      <div className="journal-card__body">
                        <div className="journal-meta">
                          <span>{post.category}</span>
                          <span>{post.readingTime}</span>
                        </div>
                        <h3 className="journal-card__title">
                          <Link to={`/journal/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="journal-card__excerpt">{post.excerpt}</p>
                        <Link to={`/journal/${post.slug}`} className="text-link">
                          Read
                          <ArrowUpRight />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="empty-state">
              No articles in this category yet — new writing is added regularly.
            </p>
          )}
        </div>
      </section>

      <ClosingCta
        eyebrow="Studio notes"
        title="Have a question the journal does not answer?"
        text="Ask us directly — we are always glad to talk through an approach before a project begins."
      />
    </>
  );
}
