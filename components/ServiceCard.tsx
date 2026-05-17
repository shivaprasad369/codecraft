import type { Service } from '../lib/content';

export function ServiceCard({ service }: { service: Service }) {
  const titleId = `${service.title.toLowerCase().replace(/\W+/g, '-')}-title`;

  return (
    <article className="service-card" aria-labelledby={titleId}>
      <div className="card-content">
        <p className="service-card__eyebrow">{service.eyebrow}</p>
        <h3 id={titleId} className="card-title">
          {service.title}
        </h3>
        <p className="card-description">{service.description}</p>
      </div>
    </article>
  );
}
