import PostCard from '@/components/PostCard';
import SectionHeading from '@/components/SectionHeading';
import { getPosts } from '@/lib/data';

export const metadata = {
  title: 'Blog'
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Blog & SEO" title="Un blog pensé pour le référencement local" text="Ajoutez vos conseils dentaires, réponses aux questions fréquentes et actualités de la clinique depuis votre admin." />
        <div className="grid three-grid">
          {posts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  );
}
