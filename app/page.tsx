import Link from 'next/link';
import { BlogCard } from '../components/BlogCard';
import { ProjectCard } from '../components/ProjectCard';
import { ServiceCard } from '../components/ServiceCard';
import {
  blogPosts,
  capabilities,
  clients,
  hero,
  images,
  process,
  projects,
  reviews,
  services,
  stackItems,
  workflowSteps,
} from '../lib/content';

export const metadata = {
  title: 'Codecrafter.js | App, Web, Cloud, Marketing & AI Automation',
  description:
    'Codecrafter.js builds modern websites, apps, digital marketing systems, cloud operations, Claude/OpenAI assistants, and AI automation workflows.',
};

export default function HomePage() {
  return (
    <main>
      <section className="creative-hero">
        <img className="creative-hero__bg" src={images.hero} alt="Creative technology studio workspace" />
        <div className="creative-hero__shade" />
        <div className="container creative-hero__content">
          <div className="creative-hero__main reveal">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>
              <span>Codecrafter.js</span>
              Modern digital systems for teams that want leverage.
            </h1>
            <p>{hero.description}</p>
            <div className="button-row">
              <Link href="/contact" className="btn btn--primary">
                {hero.cta}
              </Link>
              <Link href="/portfolio" className="btn btn--ghost">
                View project systems
              </Link>
            </div>
          </div>
          <div className="hero-system reveal reveal--delay">
            <div className="hero-system__screen">
              <img src={images.automation} alt="Automation code interface" />
              <div>
                <span>Live system map</span>
                <strong>Lead to action in 4 connected moves</strong>
              </div>
            </div>
            <div className="hero-system__nodes">
              {services.slice(0, 6).map((service) => (
                <span key={service.title}>{service.title}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="creative-hero__ticker" aria-label="Technology stack">
          <div>
            {stackItems.concat(stackItems).map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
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

      <section className="section command-section">
        <div className="container command-grid">
          <div className="command-visual">
            <img src={images.automation} alt="Developer automation workspace with code" loading="lazy" />
            <div className="command-console" aria-label="Service command center">
              <div>
                <span>01</span>
                <strong>Lead captured</strong>
              </div>
              <div>
                <span>02</span>
                <strong>AI qualifies request</strong>
              </div>
              <div>
                <span>03</span>
                <strong>CRM + cloud task created</strong>
              </div>
              <div>
                <span>04</span>
                <strong>Team gets next action</strong>
              </div>
            </div>
          </div>
          <div className="command-copy">
            <p className="eyebrow">What we actually build</p>
            <h2>A connected digital operating system for your business.</h2>
            <p>
              Your website should not sit alone. We connect apps, marketing, cloud systems, and AI assistants so your team can capture demand, automate follow-up, and ship faster.
            </p>
            <div className="capability-grid">
              {capabilities.map((capability) => (
                <article key={capability.title} className="capability-card">
                  <span>{capability.signal}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="image-band image-band--services">
          <img src={images.studio} alt="Creative team planning a website project" loading="lazy" />
          <img src={images.cloud} alt="Cloud and network technology visual" loading="lazy" />
        </div>
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>One team for product, growth, cloud, and AI execution.</h2>
          <p>
            Inspired by modern AI automation and development studios, the service structure is built around outcomes: launch, grow, automate, and operate.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      <section className="container section section--topless">
        <div className="workflow-panel">
          <div className="workflow-copy">
            <p className="eyebrow">AI in workflow</p>
            <h2>Assistants that work inside your real process.</h2>
            <p>
              We build AI assistance around your existing tools: intake, research, response drafting, document summaries, reporting, routing, and task handoff.
            </p>
          </div>
          <div className="workflow-steps">
            {workflowSteps.map((step, index) => (
              <div key={step} className="workflow-step">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <div className="stack-ribbon" aria-label="Technology stack">
            {stackItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2>Project systems that feel like product launches.</h2>
            </div>
            <p>
              Visual case studies for apps, websites, automation flows, cloud systems, and digital growth work. Each concept is structured to become a full client story.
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
          <h2>Build the digital system your company should be known for.</h2>
        </div>
        <a href="mailto:hello@codecrafter.js" className="btn btn--primary">
          Email hello@codecrafter.js
        </a>
      </section>
    </main>
  );
}
