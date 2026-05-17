import Link from 'next/link';
import { images, process, services } from '../../lib/content';

export const metadata = {
  title: 'About | Codecrafter.js',
  description:
    'Learn how Codecrafter.js creates modern Next.js company websites with clean purple branding, responsive layouts, portfolio showcases, and SEO foundations.',
};

export default function AboutPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">About</p>
        <h1>Codecrafter.js builds calm, premium websites for companies that need credibility fast.</h1>
        <p>
          The focus is simple: clear positioning, strong project presentation, smooth interaction, and technical foundations that search engines can understand.
        </p>
        <div className="page-image-row">
          <img src={images.footer} alt="Collaborative web development workspace" />
          <img src={images.contact} alt="Team discussing a company website" />
        </div>
      </section>
      <section className="container section section--topless">
        <div className="about-grid">
          <div className="about-copy">
            <h2>Design that gets out of the way and lets the company look capable.</h2>
            <p>
              Every page is planned around what a visitor needs to decide: what you do, why it is credible, what work you can show, and how to contact you.
            </p>
            <p>
              Purple gives the brand a distinct technology feel, while the layout stays clean enough for professional clients, investors, and partners.
            </p>
            <Link href="/contact" className="btn btn--primary">
              Start a project
            </Link>
          </div>
          <div className="about-panel">
            {services.map((service) => (
              <div key={service.title}>
                <span>{service.eyebrow}</span>
                <strong>{service.title}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container section section--topless">
        <div className="process-list process-list--light">
          {process.map((step, index) => (
            <div key={step} className="process-item">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
