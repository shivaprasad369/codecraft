import type { Project } from '../lib/content';
import Link from 'next/link';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-card--${project.accent}`} aria-labelledby={`${project.slug}-title`}>
      <div className="project-card__preview">
        <img src={project.image} alt="" loading="lazy" />
        <div className="project-card__label">{project.industry}</div>
      </div>
      <div className="card-content">
        <div className="card-meta">
          <span>{project.industry}</span>
          <span>{project.result}</span>
        </div>
        <h3 id={`${project.slug}-title`} className="card-title">
          {project.title}
        </h3>
        <p className="card-description">{project.description}</p>
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <Link className="card-link" href={`/portfolio/${project.slug}`}>
          View case study
        </Link>
      </div>
    </article>
  );
}
