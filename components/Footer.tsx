import Link from 'next/link';
import { images, projects } from '../lib/content';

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
          <h2>Bring a stronger visual system to every project page.</h2>
          <p>
            The best company website does not hide the work. It turns project images, proof, and interactions into the main story.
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
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer__heading">Contact</p>
          <a href="mailto:hello@codecrafter.js">hello@codecrafter.js</a>
          <span>Next.js websites</span>
          <span>Portfolio systems</span>
          <span>SEO-ready blogs</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>(c) 2026 Codecrafter.js. Clean purple websites, smooth motion, and project-first storytelling.</p>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
