import Link from 'next/link';
import { formatDate } from '@/lib/utils';

export default function PostCard({ post }) {
  return (
    <article className="card post-card">
      <img src={post.coverImage || '/placeholders/blog.svg'} alt={post.title} className="card-cover" />
      <div className="post-body">
        <span className="eyebrow small">{formatDate(post.publishedAt || post.createdAt)}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="text-link">Lire l'article</Link>
      </div>
    </article>
  );
}
