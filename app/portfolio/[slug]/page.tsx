import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '../../../lib/content';

type ProjectDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectDetailPageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return {
      title: 'Project Not Found | Codecrafter.js',
    };
  }

  return {
    title: `${project.title} | Codecrafter.js Portfolio`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <section className={`detail-hero detail-hero--${project.accent}`}>
        <div className="container detail-hero__grid">
          <div>
            <p className="eyebrow">{project.industry} case study</p>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="detail-device" aria-hidden="true">
            <img src={project.image} alt="" />
            <div className="detail-device__badge">{project.result}</div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="project-gallery-intro">
          <div>
            <p className="eyebrow">Visual direction</p>
            <h2>Project images, interaction states, and launch-ready atmosphere.</h2>
          </div>
          <p>
            Each concept uses a richer image system so the showcase feels like a real case study instead of a text-only portfolio page.
          </p>
        </div>
        <div className="project-gallery">
          <figure className="gallery-tile gallery-tile--wide">
            <img src={project.image} alt="" />
            <figcaption>{project.title}</figcaption>
          </figure>
          {project.gallery.map((image, index) => (
            <figure key={image} className={index === 1 ? 'gallery-tile gallery-tile--tall' : 'gallery-tile'}>
              <img src={image} alt="" loading="lazy" />
              <figcaption>{project.sections[index] || project.result}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="metric-grid">
          {project.metrics.map((metric) => (
            <div key={metric} className="metric-card">
              <span>Impact</span>
              <strong>{metric}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="container section section--topless">
        <div className="case-grid">
          <article>
            <span>Challenge</span>
            <p>{project.challenge}</p>
          </article>
          <article>
            <span>Solution</span>
            <p>{project.solution}</p>
          </article>
          <article>
            <span>Outcome</span>
            <p>{project.outcome}</p>
          </article>
        </div>
      </section>

      <section className="container section section--topless">
        <div className="detail-panel">
          <div>
            <p className="eyebrow">Page system</p>
            <h2>Sections planned for a complete launch.</h2>
          </div>
          <div className="detail-list">
            {project.sections.map((section, index) => (
              <div key={section}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{section}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section section--topless">
        <div className="interaction-showcase">
          <div className="interaction-card interaction-card--primary">
            <img src={project.gallery[0]} alt="" loading="lazy" />
            <div>
              <span>Hover state</span>
              <strong>Cards lift, images zoom, and the project result stays visible.</strong>
            </div>
          </div>
          <div className="interaction-card">
            <img src={project.gallery[2]} alt="" loading="lazy" />
            <div>
              <span>Responsive state</span>
              <strong>Mobile keeps the visual story first, then moves into proof and details.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="container section section--topless">
        <div className="project-build-map">
          <div className="project-build-map__copy">
            <p className="eyebrow">Build anatomy</p>
            <h2>Strategy, interface, automation, and deployment treated as one system.</h2>
          </div>
          <div className="build-map-grid">
            {['Discovery', 'UX system', 'Automation layer', 'Cloud launch'].map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{item}</strong>
                <p>{project.sections[index] || project.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container final-cta">
        <div>
          <p className="eyebrow">Need this style?</p>
          <h2>Turn your company offer into a polished project showcase.</h2>
        </div>
        <Link href="/contact" className="btn btn--primary">
          Start your project
        </Link>
      </section>
    </main>
  );
}
