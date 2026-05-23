import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services } from '../../../lib/content';

type ServiceDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServiceDetailPageProps) {
  const service = services.find((item) => item.slug === params.slug);

  if (!service) {
    return {
      title: 'Service Not Found | Codecrafter.js',
    };
  }

  return {
    title: `${service.title} | Codecrafter.js Services`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const service = services.find((item) => item.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <section className="service-detail-hero">
        <img src={service.image} alt="" />
        <div className="service-detail-hero__shade" />
        <div className="container service-detail-hero__content">
          <p className="eyebrow">{service.accent}</p>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <div className="button-row">
            <Link href="/contact" className="btn btn--primary">
              Start this service
            </Link>
            <Link href="/services" className="btn btn--ghost">
              All services
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="service-detail-grid">
          <article className="service-detail-panel service-detail-panel--large">
            <p className="eyebrow">Deliverables</p>
            <h2>What gets built</h2>
            <div className="service-chip-grid">
              {service.deliverables.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
          <article className="service-detail-panel">
            <p className="eyebrow">Stack</p>
            <h2>Tools</h2>
            <div className="service-chip-grid">
              {service.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
          <article className="service-detail-panel service-detail-panel--dark">
            <p className="eyebrow">Outcomes</p>
            <h2>Why it matters</h2>
            <div className="service-outcome-list">
              {service.outcomes.map((item, index) => (
                <div key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="container section section--topless">
        <div className="service-motion-board">
          <div>
            <span>01</span>
            <strong>Map the workflow</strong>
          </div>
          <div>
            <span>02</span>
            <strong>Design the interface</strong>
          </div>
          <div>
            <span>03</span>
            <strong>Build the system</strong>
          </div>
          <div>
            <span>04</span>
            <strong>Deploy and improve</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
