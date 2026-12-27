import { Link } from "react-router-dom";
import { ArrowUpRight } from "./Icons.jsx";

export default function ProjectCard({ project, variant = "", ratio = "" }) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className={`project-card ${variant ? `project-card--${variant}` : ""}`}
    >
      <div className={`media media-hover project-card__media ${ratio}`}>
        <img
          src={project.hero}
          alt={project.heroAlt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-card__body">
        <div>
          <p className="project-card__name">{project.name}</p>
          <p className="project-card__meta">
            <span>{project.category}</span>
            <span>{project.location}</span>
            <span>{project.year}</span>
          </p>
        </div>
        <span className="project-card__arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}
