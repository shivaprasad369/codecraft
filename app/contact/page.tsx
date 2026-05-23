import { ContactForm } from '../../components/ContactForm';
import { images } from '../../lib/content';

export const metadata = {
  title: 'Contact | Codecrafter.js',
  description:
    'Send a project request to Codecrafter.js for app development, web development, digital marketing, cloud management, AI automation, and Claude/OpenAI workflows.',
};

export default function ContactPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Start with the system you want to build or automate.</h1>
        <p>
          Share your app, website, marketing, cloud, or AI workflow requirement. The form uses a dummy SMTP endpoint now and can be connected to a real provider later.
        </p>
      </section>
      <section className="container section section--topless">
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-aside">
            <img src={images.contact} alt="Team discussing a website project" loading="lazy" />
            <span>Direct email</span>
            <strong>hello@codecrafter.js</strong>
            <p>Best for app builds, website redesigns, digital marketing systems, cloud management, AI automation, and assistant workflows.</p>
            <div className="contact-points">
              <p>Response target: within 1 business day</p>
              <p>Useful details: goal, current tools, budget, timeline</p>
              <p>Preferred work: web, app, cloud, marketing, AI workflows</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
