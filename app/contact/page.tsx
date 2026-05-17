import { ContactForm } from '../../components/ContactForm';
import { images } from '../../lib/content';

export const metadata = {
  title: 'Contact | Codecrafter.js',
  description:
    'Send a project request to Codecrafter.js for a responsive, purple-themed Next.js company website with portfolio showcases, blogs, and SEO foundations.',
};

export default function ContactPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Start with a short project brief.</h1>
        <p>
          Use the form to share your company, website goals, portfolio needs, and timeline. The form uses a dummy SMTP endpoint now and can be connected to a real provider later.
        </p>
      </section>
      <section className="container section section--topless">
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-aside">
            <img src={images.contact} alt="Team discussing a website project" loading="lazy" />
            <span>Direct email</span>
            <strong>hello@codecrafter.js</strong>
            <p>Best for project requests, website redesigns, portfolio planning, and SEO-ready company pages.</p>
            <div className="contact-points">
              <p>Response target: within 1 business day</p>
              <p>Useful details: pages, style references, budget, timeline</p>
              <p>Preferred work: Next.js company sites and project showcases</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
