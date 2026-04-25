import Link from 'next/link';
import AppointmentForm from '@/components/AppointmentForm';
import DoctorCard from '@/components/DoctorCard';
import PostCard from '@/components/PostCard';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCard from '@/components/TestimonialCard';
import { getDoctors, getFaqs, getGallery, getPosts, getServices, getSiteSettings, getTestimonials } from '@/lib/data';

export default async function HomePage() {
  const [settings, services, doctors, faqs, gallery, testimonials, posts] = await Promise.all([
    getSiteSettings(),
    getServices(6),
    getDoctors(3),
    getFaqs(4),
    getGallery(6),
    getTestimonials(3),
    getPosts(3)
  ]);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Clinique dentaire premium</span>
            <h1>{settings.heroTitle}</h1>
            <p className="hero-copy">{settings.heroSubtitle}</p>
            <div className="button-row">
              <a href="#rendez-vous" className="button button-primary">Prendre rendez-vous</a>
              <Link href="/services" className="button button-secondary">Voir les services</Link>
            </div>
            <div className="hero-stats">
              <div><strong>12+</strong><span>Soins clés</span></div>
              <div><strong>100%</strong><span>Approche personnalisée</span></div>
              <div><strong>5★</strong><span>Expérience rassurante</span></div>
            </div>
          </div>
          <div className="hero-visual card glass-card">
            <img src="/placeholders/hero.svg" alt="Illustration clinique dentaire" className="hero-illustration" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Nos soins" title="Des spécialités claires, visibles et rassurantes" text="Une structure pensée pour présenter vos soins de manière élégante et convertir plus facilement les visiteurs en rendez-vous." />
          <div className="grid three-grid">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container split-grid">
          <div>
            <SectionHeading eyebrow="À propos" title={settings.aboutTitle} text={settings.aboutText} />
            <ul className="check-list">
              <li>Diagnostic clair et pédagogie à chaque étape</li>
              <li>Design moderne, rapide et pensé pour Vercel</li>
              <li>Base parfaite pour un site clinique haut de gamme</li>
            </ul>
            <Link href="/about" className="button button-secondary">Découvrir la clinique</Link>
          </div>
          <div className="card">
            <img src="/placeholders/gallery.svg" alt="Clinique premium" className="feature-image" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Équipe médicale" title="Présentez vos praticiens avec une image professionnelle" text="Chaque fiche praticien peut être modifiée depuis l’espace admin et mise à jour sans toucher au code." />
          <div className="grid three-grid">
            {doctors.map((doctor) => <DoctorCard key={doctor.slug} doctor={doctor} />)}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="Confiance" title="Des témoignages qui rassurent avant la prise de rendez-vous" text="Une section essentielle pour augmenter la conversion sur un site médical ou dentaire." center />
          <div className="grid three-grid">
            {testimonials.map((item) => <TestimonialCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid faq-grid">
          <div>
            <SectionHeading eyebrow="Questions fréquentes" title="Répondez aux principales objections avant contact" text="Une FAQ claire aide à rassurer les visiteurs et réduit les hésitations avant le premier rendez-vous." />
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.id} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="card callout-card">
            <h3>Pourquoi cette version ?</h3>
            <p>Parce que Vercel fonctionne idéalement avec une application JavaScript moderne. Cette version a donc été pensée en Next.js pour le frontend et l’admin.</p>
            <Link href="/contact" className="button button-primary">Nous contacter</Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="Galerie" title="Un aperçu visuel propre et premium" text="Les images de la galerie se gèrent depuis l’espace admin. Vous pouvez les remplacer par vos vraies photos de clinique." />
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure key={item.id} className="gallery-card">
                <img src={item.imageUrl} alt={item.altText || item.title} />
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.category}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Blog" title="Travaillez aussi votre SEO local" text="Publiez des articles simples pour répondre aux questions des patients et améliorer votre visibilité sur Google." />
          <div className="grid three-grid">
            {posts.map((post) => <PostCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container split-grid contact-grid">
          <div>
            <SectionHeading eyebrow="Rendez-vous" title="Transformez vos visiteurs en patients" text="Le formulaire ci-contre enregistre les demandes dans l’espace admin. Vous pouvez ensuite rappeler, qualifier ou clôturer chaque demande." />
            <div className="contact-boxes">
              <div className="card compact-card">
                <strong>Téléphone</strong>
                <span>{settings.phone}</span>
              </div>
              <div className="card compact-card">
                <strong>Email</strong>
                <span>{settings.email}</span>
              </div>
              <div className="card compact-card">
                <strong>Adresse</strong>
                <span>{settings.address}</span>
              </div>
            </div>
          </div>
          <AppointmentForm services={services} />
        </div>
      </section>
    </>
  );
}
