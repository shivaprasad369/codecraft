import type { BlogPost } from '../lib/content';
import Link from 'next/link';

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="blog-card" aria-labelledby={`${post.slug}-title`}>
      <img className="blog-card__image" src={post.image} alt="" loading="lazy" />
      <div className="card-content">
        <div className="card-meta">
          <span>{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <h3 id={`${post.slug}-title`} className="card-title">
          {post.title}
        </h3>
        <p className="card-description">{post.excerpt}</p>
        <Link className="card-link" href={`/blog/${post.slug}`}>
          Read article
        </Link>
      </div>
    </article>
  );
}
