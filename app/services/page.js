import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import { getServices } from '@/lib/data';

export const metadata = {
  title: 'Services'
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Soins & spécialités" title="Une architecture parfaite pour présenter tous vos traitements" text="Chaque service dispose d’une page dédiée, optimisée pour le SEO et facilement modifiable depuis l’admin." />
        <div className="grid three-grid">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </div>
    </section>
  );
}
