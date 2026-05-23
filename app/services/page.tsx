import { ServiceCard } from '../../components/ServiceCard';
import { images, services, stackItems } from '../../lib/content';

export const metadata = {
  title: 'Services | Codecrafter.js',
  description:
    'Explore Codecrafter.js services for app development, web development, digital marketing, cloud management, Python, RAG systems, deployment, and AI automation.',
};

export default function ServicesPage() {
  return (
    <main>
      <section className="service-index-hero">
        <img src={images.automation} alt="Automation and code workspace" />
        <div className="container service-index-hero__content">
          <p className="eyebrow">Services</p>
          <h1>Creative technology services built like a connected system.</h1>
          <p>
            Pick one service or combine them into a full digital operating layer: product, growth, cloud, automation, and AI assistance.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="service-lab-grid">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="container section section--topless">
        <div className="service-stack-stage">
          <div>
            <p className="eyebrow">Stack</p>
            <h2>Modern delivery across code, cloud, data, and AI.</h2>
          </div>
          <div className="stack-orbit">
            {stackItems.concat(['Python', 'RAG', 'FastAPI', 'Vector DB', 'CI/CD']).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
