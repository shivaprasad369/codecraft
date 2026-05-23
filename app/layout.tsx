import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'Codecrafter.js | App, Web, Cloud, Marketing & AI Automation',
  description:
    'Codecrafter.js builds modern apps, websites, digital marketing systems, cloud operations, Claude/OpenAI assistants, and AI automation workflows.',
  metadataBase: new URL('https://codecrafter.js'),
  openGraph: {
    title: 'Codecrafter.js | App, Web, Cloud, Marketing & AI Automation',
    description:
      'Modern app development, web development, digital marketing, cloud management, Claude/OpenAI workflows, and AI automation systems.',
    type: 'website',
    url: 'https://codecrafter.js',
    siteName: 'Codecrafter.js',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Codecrafter.js | App, Web, Cloud, Marketing & AI Automation',
    description: 'Modern digital systems for product, growth, cloud, and AI-powered workflows.',
  },
};

const siteSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Codecrafter.js',
  url: 'https://codecrafter.js',
  email: 'hello@codecrafter.js',
  description:
    'Modern technology company building apps, websites, digital marketing systems, cloud operations, and AI automation workflows.',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@codecrafter.js',
    contactType: 'sales',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </body>
    </html>
  );
}
