import Link from 'next/link';
import { BlogCard } from '../components/BlogCard';
import { ProjectCard } from '../components/ProjectCard';
import { ServiceCard } from '../components/ServiceCard';
import { blogPosts, clients, hero, images, process, projects, reviews, services } from '../lib/content';

export const metadata = {
  title: 'Codecrafter.js | Clean Next.js Company Websites',
  description:
    'Codecrafter.js creates responsive, SEO-ready Next.js company websites with smooth animation, purple branding, blogs, and portfolio-first project showcases.',
};

export default function HomePage() {
  return (
    <main>
      <section className="hero-shell">
        <div className="container hero">
          <div className="hero__copy reveal">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero__text">{hero.description}</p>
            <div className="button-row">
              <Link href="/contact" className="btn btn--primary">
                {hero.cta}
              </Link>
              <Link href="/portfolio" className="btn btn--ghost">
                View projects
              </Link>
            </div>
          </div>
          <div className="hero-showcase reveal reveal--delay">
            <div className="image-stack">
              <img className="image-stack__main" src={images.hero} alt="Modern studio workspace with desks and laptops" />
              <img className="image-stack__float image-stack__float--one" src={images.code} alt="Laptop showing code editor" />
              <img className="image-stack__float image-stack__float--two" src={images.studio} alt="Team collaborating around a table" />
              <div className="image-stack__caption">
                <span>Visual-first websites</span>
                <strong>Less empty text. More proof, previews, and atmosphere.</strong>
              </div>
            </div>
            <div className="floating-stat floating-stat--one">
              <strong>SEO</strong>
              <span>Metadata + semantic structure</span>
            </div>
            <div className="floating-stat floating-stat--two">
              <strong>Motion</strong>
              <span>Smooth, restrained animation</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container trust-band" aria-label="Client style examples">
        <p>Designed for ambitious teams like</p>
        <div>
          {clients.map((client) => (
            <span key={client}>{client}</span>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="image-band image-band--services">
          <img src={images.studio} alt="Creative team planning a website project" loading="lazy" />
          <img src={images.code} alt="Developer workspace with code on laptop" loading="lazy" />
        </div>
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>Everything your company site needs to feel credible.</h2>
          <p>
            The design direction is clean and professional, with purple used as a premium accent instead of visual noise.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2>Project showcases built to sell the quality of the work.</h2>
            </div>
            <p>
              Since there are no real portfolio items yet, these polished concept projects create a professional starting point and can be replaced with live work later.
            </p>
          </div>
          <div className="project-grid project-grid--featured">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="section-action">
            <Link href="/portfolio" className="btn btn--primary">
              Explore portfolio
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="process-panel">
          <div className="section-heading">
            <p className="eyebrow">Process</p>
            <h2>A direct path from idea to launch.</h2>
          </div>
          <div className="process-list">
            {process.map((step, index) => (
              <div key={step} className="process-item">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section section--topless">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2>Client-style feedback for the experience we design toward.</h2>
          </div>
          <p>
            These review blocks are ready for real testimonials once customer projects are live.
          </p>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article key={review.name} className="review-card">
              <div className="review-card__top">
                <img src={review.avatar} alt="" loading="lazy" />
                <div className="review-card__rating">{review.rating}</div>
              </div>
              <p>{review.quote}</p>
              <div>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Blog</p>
            <h2>SEO-ready insights for clients and search engines.</h2>
          </div>
          <Link href="/blog" className="text-link">
            Read all posts
          </Link>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="container final-cta">
        <div>
          <p className="eyebrow">Ready when you are</p>
          <h2>Build a company website that looks sharp before you have a full portfolio.</h2>
        </div>
        <a href="mailto:hello@codecrafter.js" className="btn btn--primary">
          Email hello@codecrafter.js
        </a>
      </section>
    </main>
  );
}
