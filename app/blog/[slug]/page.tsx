import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts } from '../../../lib/content';

type BlogDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogDetailPageProps) {
  const post = blogPosts.find((item) => item.slug === params.slug);

  if (!post) {
    return {
      title: 'Article Not Found | Codecrafter.js',
    };
  }

  return {
    title: `${post.title} | Codecrafter.js Blog`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = blogPosts.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <article className="container article">
        <header className="article__header">
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <div className="article__meta">
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <p>{post.excerpt}</p>
          <img src={post.image} alt="" />
        </header>
        <div className="article__body">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="container final-cta">
        <div>
          <p className="eyebrow">Build with this thinking</p>
          <h2>Use content, SEO, and portfolio structure to make your company easier to trust.</h2>
        </div>
        <Link href="/contact" className="btn btn--primary">
          Plan a website
        </Link>
      </section>
    </main>
  );
}
