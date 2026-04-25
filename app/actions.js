'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';
import { hasDatabase } from '@/lib/data';

export async function submitContactAction(_prevState, formData) {
  const payload = {
    name: String(formData.get('name') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    subject: String(formData.get('subject') || '').trim(),
    message: String(formData.get('message') || '').trim()
  };

  if (!payload.name || !payload.message) {
    return { ok: false, message: 'Merci de renseigner votre nom et votre message.' };
  }

  if (!hasDatabase) {
    return { ok: false, message: 'Mode démo : configurez la base de données pour enregistrer les messages.' };
  }

  await prisma.contactMessage.create({ data: payload });
  revalidatePath('/admin/messages');
  return { ok: true, message: 'Merci. Votre message a bien été envoyé.' };
}

export async function submitAppointmentAction(_prevState, formData) {
  const payload = {
    name: String(formData.get('name') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    preferredDate: String(formData.get('preferredDate') || '').trim(),
    preferredService: String(formData.get('preferredService') || '').trim(),
    message: String(formData.get('message') || '').trim()
  };

  if (!payload.name || !payload.phone) {
    return { ok: false, message: 'Merci de renseigner au minimum votre nom et votre téléphone.' };
  }

  if (!hasDatabase) {
    return { ok: false, message: 'Mode démo : configurez la base de données pour enregistrer les rendez-vous.' };
  }

  await prisma.appointment.create({ data: payload });
  revalidatePath('/admin/appointments');
  return { ok: true, message: 'Votre demande de rendez-vous a bien été envoyée.' };
}
