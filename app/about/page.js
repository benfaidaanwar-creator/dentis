import SectionHeading from '@/components/SectionHeading';
import { getDoctors, getSiteSettings } from '@/lib/data';

export const metadata = {
  title: 'À propos'
};

export default async function AboutPage() {
  const [settings, doctors] = await Promise.all([getSiteSettings(), getDoctors()]);

  return (
    <section className="section">
      <div className="container split-grid">
        <div>
          <SectionHeading eyebrow="La clinique" title={`Bienvenue chez ${settings.clinicName}`} text={settings.aboutText} />
          <p>Cette version du site a été pensée comme une vitrine premium pour une clinique dentaire marocaine moderne : rapide, rassurante, responsive et facile à administrer.</p>
          <p>Vous pouvez modifier le texte, les praticiens, les services, les articles et la galerie depuis l’espace admin sans repasser par WordPress.</p>
        </div>
        <div className="card">
          <img src="/placeholders/gallery.svg" alt="Clinique dentaire moderne" className="feature-image" />
          <div className="stack-top">
            <h3>Nos valeurs</h3>
            <ul className="check-list">
              <li>Écoute et pédagogie</li>
              <li>Soins sur mesure</li>
              <li>Cadre rassurant</li>
              <li>Exigence d’hygiène et de qualité</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container section-top-space">
        <SectionHeading eyebrow="L'équipe" title="Des praticiens présentés de manière claire" text="Chaque profil est modifiable depuis votre interface admin." />
        <div className="grid three-grid">
          {doctors.map((doctor) => (
            <article key={doctor.id} className="card">
              <h3>{doctor.fullName}</h3>
              <p className="muted">{doctor.specialty}</p>
              <p>{doctor.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
