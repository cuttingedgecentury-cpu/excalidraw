import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import NotFound from "./NotFound.jsx";
import { ArrowRight } from "../components/Icons.jsx";
import { formatDate, getPost, journalPosts } from "../data/journal.js";

export default function JournalPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) return <NotFound />;

  const more = journalPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageMeta title={post.title} description={post.excerpt} />

      <article>
        <header className="page-head">
          <div className="container">
            <div className="page-head__top">
              <p className="eyebrow">
                <span className="eyebrow__index">{post.category}</span>
                Journal
              </p>
              <Link to="/journal" className="text-link">
                All articles
                <ArrowRight />
              </Link>
            </div>

            <div className="page-head__grid">
              <h1 className="h1" style={{ maxWidth: "20ch" }}>
                {post.title}
              </h1>
              <div className="page-head__aside">
                <div className="journal-meta">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readingTime}</span>
                  <span>{post.category}</span>
                </div>
                <p className="lede">{post.excerpt}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container" style={{ paddingTop: "clamp(26px, 3.6vw, 48px)" }}>
          <div className="media media--ratio-219">
            <img src={post.image} alt={post.imageAlt} />
          </div>
        </div>

        <div className="section">
          <div className="container">
            <div className="article-body">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div
                style={{
                  marginTop: 44,
                  paddingTop: 22,
                  borderTop: "1px solid var(--line)",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <span className="micro">Cutting Edge Century — Journal</span>
                <Link to="/journal" className="text-link">
                  More articles
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <p className="eyebrow eyebrow--muted">Keep reading</p>
              <h2 className="h2">
                More from the <em>journal</em>.
              </h2>
            </div>
          </div>
          <div className="journal-grid">
            {more.map((item) => (
              <article className="journal-card" key={item.slug}>
                <Link
                  to={`/journal/${item.slug}`}
                  className="media media-hover media--ratio-43"
                >
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </Link>
                <div className="journal-card__body">
                  <div className="journal-meta">
                    <span>{item.category}</span>
                    <span>{item.readingTime}</span>
                  </div>
                  <h3 className="journal-card__title">
                    <Link to={`/journal/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="journal-card__excerpt">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
