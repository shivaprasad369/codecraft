import { ProjectCard } from '../../components/ProjectCard';
import { images, projects } from '../../lib/content';

export const metadata = {
  title: 'Portfolio | Codecrafter.js',
  description:
    'Explore Codecrafter.js portfolio concepts for SaaS, ecommerce, healthtech, and fintech websites with responsive design and SEO-ready structure.',
};

export default function PortfolioPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">Portfolio</p>
        <h1>Project concepts designed to show range, polish, and client-ready thinking.</h1>
        <p>
          These starter case studies keep the website professional while real client projects are being built. Each card is structured so it can become a full case study later.
        </p>
        <div className="page-image-row">
          <img src={images.code} alt="Laptop with development workspace" />
          <img src={images.studio} alt="Team reviewing a digital project" />
        </div>
      </section>
      <section className="container section section--topless">
        <div className="portfolio-spotlight">
          <div>
            <p className="eyebrow">Showcase wall</p>
            <h2>Every project gets a visual story, not just a card.</h2>
          </div>
          <div className="spotlight-strip">
            {projects.flatMap((project) => [project.image, ...project.gallery.slice(0, 2)]).slice(0, 8).map((image, index) => (
              <img key={`${image}-${index}`} src={image} alt="" loading="lazy" />
            ))}
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
