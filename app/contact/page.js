import AppointmentForm from '@/components/AppointmentForm';
import ContactForm from '@/components/ContactForm';
import SectionHeading from '@/components/SectionHeading';
import { getServices, getSiteSettings } from '@/lib/data';

export const metadata = {
  title: 'Contact'
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);

  return (
    <section className="section">
      <div className="container split-grid contact-page-grid">
        <div>
          <SectionHeading eyebrow="Contact" title="Parlons de votre futur site clinique ou de vos rendez-vous" text="Le formulaire de contact et le formulaire de rendez-vous alimentent directement le back-office admin." />
          <div className="contact-info-stack">
            <div className="card compact-card"><strong>Téléphone</strong><span>{settings.phone}</span></div>
            <div className="card compact-card"><strong>Email</strong><span>{settings.email}</span></div>
            <div className="card compact-card"><strong>Adresse</strong><span>{settings.address}</span></div>
          </div>
          <div className="map-embed card">
            <iframe src={settings.mapEmbedUrl} title="Localisation de la clinique" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <div className="stack-gap">
          <ContactForm />
          <AppointmentForm services={services} />
        </div>
      </div>
    </section>
  );
}
