import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: 'Article' };
  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="section">
      <div className="container article-container">
        <span className="eyebrow">{formatDate(post.publishedAt || post.createdAt)}</span>
        <h1>{post.title}</h1>
        <p className="article-lead">{post.excerpt}</p>
        <img src={post.coverImage || '/placeholders/blog.svg'} alt={post.title} className="article-image" />
        <div className="article-content">
          {(post.content || '').split('\n').filter(Boolean).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
