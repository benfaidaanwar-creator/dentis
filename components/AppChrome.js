'use client';

import { usePathname } from 'next/navigation';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

export default function AppChrome({ settings, children }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteHeader settings={settings} />
      <main>{children}</main>
      {settings.whatsapp ? (
        <a className="whatsapp-fab" href={`https://wa.me/${String(settings.whatsapp).replace(/[^\d]/g, '')}`} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      ) : null}
      <SiteFooter settings={settings} />
    </>
  );
}
