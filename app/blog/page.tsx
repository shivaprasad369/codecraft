import { BlogCard } from '../../components/BlogCard';
import { blogPosts, images } from '../../lib/content';

export const metadata = {
  title: 'Blog | Codecrafter.js',
  description:
    'Read Codecrafter.js articles about portfolio structure, Next.js SEO, motion design, and modern company website strategy.',
};

export default function BlogPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">Blog</p>
        <h1>Practical writing for better company websites.</h1>
        <p>
          Articles are structured as SEO-friendly previews now, ready to expand into full posts as the brand grows.
        </p>
        <div className="page-image-row">
          <img src={images.studio} alt="Team planning content strategy" />
          <img src={images.hero} alt="Modern workspace for digital content" />
        </div>
      </section>
      <section className="container section section--topless">
        <div className="blog-grid blog-grid--page">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
