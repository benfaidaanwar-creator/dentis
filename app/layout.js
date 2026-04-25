import './globals.css';
import AppChrome from '@/components/AppChrome';
import { getSiteSettings } from '@/lib/data';

export const viewport = {
  width: 'device-width',
  initialScale: 1
};

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle || settings.clinicName,
      template: `%s | ${settings.clinicName}`
    },
    description: settings.seoDescription || settings.tagline,
    openGraph: {
      title: settings.seoTitle || settings.clinicName,
      description: settings.seoDescription || settings.tagline,
      url: baseUrl,
      siteName: settings.clinicName,
      locale: 'fr_FR',
      type: 'website'
    }
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'LocalBusiness', 'MedicalBusiness'],
    name: settings.clinicName,
    description: settings.seoDescription || settings.tagline,
    telephone: settings.phone,
    email: settings.email,
    address: settings.address,
    areaServed: [settings.city, settings.country].filter(Boolean).join(', '),
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  };

  return (
    <html lang="fr">
      <body>
        <AppChrome settings={settings}>{children}</AppChrome>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
