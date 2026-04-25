export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { saveSettingsAction } from '@/app/admin/actions';
import { getSiteSettings } from '@/lib/data';

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <AdminShell title="Paramètres globaux" description="Modifiez ici les informations visibles sur tout le site : identité, coordonnées, hero, SEO et carte.">
      <form action={saveSettingsAction} className="card form admin-form-wide">
        <div className="form-grid two-cols">
          <label>Nom de la clinique<input type="text" name="clinicName" defaultValue={settings.clinicName || ''} required /></label>
          <label>Baseline<input type="text" name="tagline" defaultValue={settings.tagline || ''} /></label>
        </div>
        <div className="form-grid three-cols">
          <label>Ville<input type="text" name="city" defaultValue={settings.city || ''} /></label>
          <label>Pays<input type="text" name="country" defaultValue={settings.country || ''} /></label>
          <label>Téléphone<input type="text" name="phone" defaultValue={settings.phone || ''} /></label>
        </div>
        <div className="form-grid three-cols">
          <label>WhatsApp<input type="text" name="whatsapp" defaultValue={settings.whatsapp || ''} /></label>
          <label>Email<input type="email" name="email" defaultValue={settings.email || ''} /></label>
          <label>Adresse<input type="text" name="address" defaultValue={settings.address || ''} /></label>
        </div>
        <label>Horaires<textarea name="openingHours" rows="4" defaultValue={settings.openingHours || ''} /></label>
        <label>Titre hero<textarea name="heroTitle" rows="2" defaultValue={settings.heroTitle || ''} /></label>
        <label>Sous-titre hero<textarea name="heroSubtitle" rows="4" defaultValue={settings.heroSubtitle || ''} /></label>
        <label>Titre à propos<input type="text" name="aboutTitle" defaultValue={settings.aboutTitle || ''} /></label>
        <label>Texte à propos<textarea name="aboutText" rows="5" defaultValue={settings.aboutText || ''} /></label>
        <label>Google Maps embed URL<input type="text" name="mapEmbedUrl" defaultValue={settings.mapEmbedUrl || ''} /></label>
        <div className="form-grid two-cols">
          <label>SEO title<input type="text" name="seoTitle" defaultValue={settings.seoTitle || ''} /></label>
          <label>SEO description<textarea name="seoDescription" rows="3" defaultValue={settings.seoDescription || ''} /></label>
        </div>
        <button type="submit" className="button button-primary">Enregistrer les paramètres</button>
      </form>
    </AdminShell>
  );
}
