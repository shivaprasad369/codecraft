import Link from 'next/link';
import { images, projects, services } from '../lib/content';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-marquee" aria-hidden="true">
        <div>
          <span>Project-first websites</span>
          <span>Visual case studies</span>
          <span>Smooth interactions</span>
          <span>Next.js builds</span>
        </div>
      </div>
      <div className="container footer-showcase">
        <div className="footer-showcase__copy">
          <p className="eyebrow">Codecrafter.js</p>
          <h2>Build the product, automate the workflow, and grow the channel.</h2>
          <p>
            We connect app development, web, cloud, marketing, and AI assistance into practical systems your team can use every day.
          </p>
          <div className="button-row">
            <Link href="/portfolio" className="btn btn--primary">
              View portfolio
            </Link>
            <Link href="/contact" className="btn btn--ghost">
              Start a project
            </Link>
          </div>
        </div>
        <div className="footer-project-stack">
          {projects.slice(0, 3).map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="footer-project">
              <img src={project.image} alt="" loading="lazy" />
              <span>{project.industry}</span>
              <strong>{project.title}</strong>
            </Link>
          ))}
        </div>
      </div>
      <div className="container footer-nav">
        <img src={images.footer} alt="Collaborative development workspace" loading="lazy" />
        <div>
          <p className="footer__heading">Navigate</p>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer__heading">Services</p>
          {services.slice(4, 10).map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </div>
        <div>
          <p className="footer__heading">Contact</p>
          <a href="mailto:hello@codecrafter.js">hello@codecrafter.js</a>
          <span>App and web development</span>
          <span>Cloud management</span>
          <span>AI automation workflows</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>(c) 2026 Codecrafter.js. App, web, cloud, marketing, and AI automation systems.</p>
        <span>Built with Next.js + Tailwind</span>
      </div>
    </footer>
  );
}
