import SectionHeading from '@/components/SectionHeading';
import { getGallery } from '@/lib/data';

export const metadata = {
  title: 'Galerie'
};

export default async function GalleryPage() {
  const gallery = await getGallery();

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Galerie" title="Photos de la clinique et de l’environnement de soin" text="Remplacez facilement les visuels de démonstration par vos vraies photos depuis le panneau d’administration." />
        <div className="gallery-grid large">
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
  );
}
