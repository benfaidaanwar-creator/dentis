export default function TestimonialCard({ item }) {
  return (
    <article className="card testimonial-card">
      <div className="stars">{'★'.repeat(item.rating || 5)}</div>
      <p className="quote">“{item.quote}”</p>
      <strong>{item.name}</strong>
      <span className="muted">{item.role}</span>
    </article>
  );
}
