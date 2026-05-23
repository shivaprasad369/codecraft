import { BlogCard } from '../../components/BlogCard';
import { blogPosts, images } from '../../lib/content';

export const metadata = {
  title: 'Blog | Codecrafter.js',
  description:
    'Read Codecrafter.js articles about AI automation, cloud systems, app development, digital marketing, SEO, and modern workflows.',
};

export default function BlogPage() {
  return (
    <main>
      <section className="container page-hero">
        <p className="eyebrow">Blog</p>
        <h1>Practical writing for modern digital systems.</h1>
        <p>
          Articles are structured as SEO-friendly previews for product, growth, cloud, and AI workflow topics.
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
