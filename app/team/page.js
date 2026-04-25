import DoctorCard from '@/components/DoctorCard';
import SectionHeading from '@/components/SectionHeading';
import { getDoctors } from '@/lib/data';

export const metadata = {
  title: 'Équipe'
};

export default async function TeamPage() {
  const doctors = await getDoctors();

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Équipe médicale" title="Présentez vos praticiens avec une image premium" text="Chaque fiche praticien se modifie dans l’admin : nom, spécialité, biographie, photo et ordre d’affichage." />
        <div className="grid three-grid">
          {doctors.map((doctor) => <DoctorCard key={doctor.slug} doctor={doctor} />)}
        </div>
      </div>
    </section>
  );
}
