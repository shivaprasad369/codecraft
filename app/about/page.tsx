import Link from 'next/link';
import { images, process, services } from '../../lib/content';

export const metadata = {
  title: 'About | Codecrafter.js',
  description:
    'Learn how Codecrafter.js builds apps, websites, cloud systems, digital marketing funnels, Claude/OpenAI assistants, and AI automation workflows.',
};

export default function AboutPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">About</p>
        <h1>Codecrafter.js builds digital systems for companies that want to move faster.</h1>
        <p>
          We combine product design, development, cloud management, digital marketing, and AI automation so your website, app, and operations work together.
        </p>
        <div className="page-image-row">
          <img src={images.footer} alt="Collaborative web development workspace" />
          <img src={images.contact} alt="Team discussing a company website" />
        </div>
      </section>
      <section className="container section section--topless">
        <div className="about-grid">
          <div className="about-copy">
            <h2>Modern execution across product, growth, cloud, and automation.</h2>
            <p>
              Every engagement starts with the business workflow: what customers need, what your team repeats every day, what should be automated, and what digital product needs to exist.
            </p>
            <p>
              The output can be a high-converting website, a custom app, an AI assistant, a cloud deployment, or a connected growth system.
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
