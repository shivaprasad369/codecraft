import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container navbar">
        <Link href="/" className="navbar__brand" aria-label="Codecrafter.js home">
          <span className="brand-mark">C</span>
          <span>Codecrafter.js</span>
        </Link>
        <nav className="navbar__nav" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="navbar__cta">
          Email us
        </Link>
      </div>
    </header>
  );
}
