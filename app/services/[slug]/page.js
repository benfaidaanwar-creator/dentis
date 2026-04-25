import Link from 'next/link';
import { notFound } from 'next/navigation';
import AppointmentForm from '@/components/AppointmentForm';
import SectionHeading from '@/components/SectionHeading';
import { getServiceBySlug, getServices } from '@/lib/data';
import { parseFaqLines, parseLines } from '@/lib/utils';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service' };
  return {
    title: service.title,
    description: service.excerpt
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const services = await getServices();

  const benefits = parseLines(service.benefits);
  const indications = parseLines(service.indications);
  const steps = parseLines(service.steps);
  const faqs = parseFaqLines(service.faqs);

  return (
    <>
      <section className="section service-hero">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Service</span>
            <h1>{service.title}</h1>
            <p>{service.excerpt}</p>
            <div className="button-row">
              <a href="#rendez-vous" className="button button-primary">Prendre rendez-vous</a>
              <Link href="/services" className="button button-secondary">Retour aux services</Link>
            </div>
          </div>
          <div className="card">
            <img src={service.heroImage || '/placeholders/service.svg'} alt={service.title} className="feature-image" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <SectionHeading eyebrow="Présentation" title="À propos du traitement" text={service.content} />
          </div>
          <div className="stack-gap">
            <div className="card">
              <h3>Bénéfices</h3>
              <ul className="check-list">
                {benefits.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="card">
              <h3>Indications</h3>
              <ul className="check-list">
                {indications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container split-grid">
          <div className="card">
            <h3>Déroulement</h3>
            <ol className="number-list">
              {steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ du soin" title="Questions fréquentes" text="Chaque page service peut intégrer sa propre FAQ pour rassurer les patients et améliorer le référencement." />
            <div className="faq-list">
              {faqs.map((item, index) => (
                <details key={`${item.question}-${index}`} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <SectionHeading eyebrow="Prise de rendez-vous" title="Convertissez depuis chaque page service" text="Chaque soin dispose de son propre appel à l’action pour capter les leads là où l’intention est la plus forte." />
          </div>
          <AppointmentForm services={services} />
        </div>
      </section>
    </>
  );
}
