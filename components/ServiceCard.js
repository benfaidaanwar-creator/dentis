import Link from 'next/link';

export default function ServiceCard({ service }) {
  return (
    <article className="card service-card">
      <div className="card-icon">✦</div>
      <h3>{service.title}</h3>
      <p>{service.excerpt}</p>
      <Link href={`/services/${service.slug}`} className="text-link">Découvrir le soin</Link>
    </article>
  );
}
