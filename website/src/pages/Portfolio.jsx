import { useMemo, useState } from "react";
import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ClosingCta from "../components/ClosingCta.jsx";
import { projectCategories, projects } from "../data/projects.js";

const spanPattern = ["wide", "tall", "", "", "", "tall", "wide", "half", "half"];

export default function Portfolio() {
  const [active, setActive] = useState("All Projects");

  const filtered = useMemo(
    () =>
      active === "All Projects"
        ? projects
        : projects.filter((project) => project.category === active),
    [active],
  );

  const countFor = (category) =>
    category === "All Projects"
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  return (
    <>
      <PageMeta
        title="Portfolio"
        description="Selected residential, commercial, retail, hospitality, office and landscape projects by Cutting Edge Century in Muscat, Oman."
      />

      <PageHead
        index="03"
        eyebrow="Portfolio"
        title={
          <>
            Selected work, <em>quietly</em> resolved.
          </>
        }
        intro="Villas, interiors, workplaces and hospitality environments — each one designed around its site and detailed for the way it will be used."
        meta={`${projects.length} projects · ${Math.min(
          ...projects.map((project) => Number(project.year)),
        )}—${Math.max(...projects.map((project) => Number(project.year)))}`}
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" aria-label="Filter projects by category">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                className={`filter-chip ${active === category ? "is-active" : ""}`}
                onClick={() => setActive(category)}
              >
                {category}
                <span className="filter-count">{countFor(category)}</span>
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="empty-state">
              No projects in this category yet — new work is added as it
              completes.
            </p>
          ) : (
            <div className="work-grid">
              {filtered.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant={spanPattern[index % spanPattern.length]}
                />
              ))}
            </div>
          )}

          <p className="portfolio-note">
            Project names, locations and narratives are editable placeholders
            until the studio&rsquo;s confirmed portfolio is published.
          </p>
        </div>
      </section>

      <ClosingCta
        eyebrow="Your project"
        title="The next project could be yours."
        text="Tell us what you are planning — a new villa, a fit-out, a workplace or a garden."
      />
    </>
  );
}
