import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'Codecrafter.js | Clean Next.js Company Websites',
  description:
    'Codecrafter.js builds clean, responsive Next.js company websites with smooth animation, portfolio showcases, SEO-ready pages, and blog architecture.',
  metadataBase: new URL('https://codecrafter.js'),
  openGraph: {
    title: 'Codecrafter.js | Clean Next.js Company Websites',
    description:
      'Responsive purple-branded company websites with project showcases, blog content, smooth animation, and SEO foundations.',
    type: 'website',
    url: 'https://codecrafter.js',
    siteName: 'Codecrafter.js',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Codecrafter.js | Clean Next.js Company Websites',
    description: 'Portfolio-rich responsive websites in Next.js with polished animation and SEO-first design.',
  },
};

const siteSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Codecrafter.js',
  url: 'https://codecrafter.js',
  email: 'hello@codecrafter.js',
  description:
    'Modern web development company crafting portfolio-first Next.js websites with premium animation and SEO-driven content.',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@codecrafter.js',
    contactType: 'sales',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
