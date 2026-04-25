'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import { clearAdminSession, getAdminSession, setAdminSession, verifyAdminCredentials } from '@/lib/auth';
import { hasDatabase } from '@/lib/data';
import { slugify } from '@/lib/utils';

function checkboxValue(formData, name) {
  return formData.get(name) === 'on';
}

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  return session;
}

function assertDatabase() {
  if (!hasDatabase) {
    throw new Error('Database not configured.');
  }
}

export async function loginAction(_prevState, formData) {
  assertDatabase();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '').trim();

  if (!email || !password) {
    return { ok: false, message: 'Veuillez saisir vos identifiants.' };
  }

  const admin = await verifyAdminCredentials(email, password);
  if (!admin) {
    return { ok: false, message: 'Identifiants incorrects.' };
  }

  await setAdminSession(admin);
  redirect('/admin');
}

export async function logoutAction() {
  await clearAdminSession();
  redirect('/admin/login');
}

export async function saveSettingsAction(formData) {
  await requireAdmin();
  assertDatabase();

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {
      clinicName: String(formData.get('clinicName') || ''),
      tagline: String(formData.get('tagline') || ''),
      city: String(formData.get('city') || ''),
      country: String(formData.get('country') || ''),
      phone: String(formData.get('phone') || ''),
      whatsapp: String(formData.get('whatsapp') || ''),
      email: String(formData.get('email') || ''),
      address: String(formData.get('address') || ''),
      openingHours: String(formData.get('openingHours') || ''),
      heroTitle: String(formData.get('heroTitle') || ''),
      heroSubtitle: String(formData.get('heroSubtitle') || ''),
      aboutTitle: String(formData.get('aboutTitle') || ''),
      aboutText: String(formData.get('aboutText') || ''),
      mapEmbedUrl: String(formData.get('mapEmbedUrl') || ''),
      seoTitle: String(formData.get('seoTitle') || ''),
      seoDescription: String(formData.get('seoDescription') || '')
    },
    create: {
      id: 1,
      clinicName: String(formData.get('clinicName') || ''),
      tagline: String(formData.get('tagline') || ''),
      city: String(formData.get('city') || ''),
      country: String(formData.get('country') || ''),
      phone: String(formData.get('phone') || ''),
      whatsapp: String(formData.get('whatsapp') || ''),
      email: String(formData.get('email') || ''),
      address: String(formData.get('address') || ''),
      openingHours: String(formData.get('openingHours') || ''),
      heroTitle: String(formData.get('heroTitle') || ''),
      heroSubtitle: String(formData.get('heroSubtitle') || ''),
      aboutTitle: String(formData.get('aboutTitle') || ''),
      aboutText: String(formData.get('aboutText') || ''),
      mapEmbedUrl: String(formData.get('mapEmbedUrl') || ''),
      seoTitle: String(formData.get('seoTitle') || ''),
      seoDescription: String(formData.get('seoDescription') || '')
    }
  });

  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/contact');
  revalidatePath('/admin/settings');
}

export async function saveServiceAction(formData) {
  await requireAdmin();
  assertDatabase();

  const id = Number(formData.get('id') || 0);
  const title = String(formData.get('title') || '').trim();
  const slugInput = String(formData.get('slug') || '').trim();
  const slug = slugify(slugInput || title);

  if (!title || !slug) return;

  const data = {
    title,
    slug,
    excerpt: String(formData.get('excerpt') || ''),
    content: String(formData.get('content') || ''),
    benefits: String(formData.get('benefits') || ''),
    indications: String(formData.get('indications') || ''),
    steps: String(formData.get('steps') || ''),
    faqs: String(formData.get('faqs') || ''),
    heroImage: String(formData.get('heroImage') || ''),
    icon: String(formData.get('icon') || ''),
    order: Number(formData.get('order') || 0),
    published: checkboxValue(formData, 'published')
  };

  if (id) {
    await prisma.service.update({ where: { id }, data });
  } else {
    await prisma.service.create({ data });
  }

  revalidatePath('/');
  revalidatePath('/services');
  revalidatePath(`/services/${slug}`);
  revalidatePath('/admin/services');
}

export async function deleteServiceAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.service.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/services');
  revalidatePath('/admin/services');
}

export async function saveDoctorAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const fullName = String(formData.get('fullName') || '').trim();
  const slugInput = String(formData.get('slug') || '').trim();
  const slug = slugify(slugInput || fullName);
  if (!fullName || !slug) return;

  const data = {
    fullName,
    slug,
    specialty: String(formData.get('specialty') || ''),
    bio: String(formData.get('bio') || ''),
    yearsExperience: Number(formData.get('yearsExperience') || 0) || null,
    photo: String(formData.get('photo') || ''),
    order: Number(formData.get('order') || 0),
    published: checkboxValue(formData, 'published')
  };

  if (id) {
    await prisma.doctor.update({ where: { id }, data });
  } else {
    await prisma.doctor.create({ data });
  }

  revalidatePath('/');
  revalidatePath('/team');
  revalidatePath('/admin/doctors');
}

export async function deleteDoctorAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.doctor.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/team');
  revalidatePath('/admin/doctors');
}

export async function saveFaqAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const question = String(formData.get('question') || '').trim();
  const answer = String(formData.get('answer') || '').trim();
  if (!question || !answer) return;

  const data = {
    question,
    answer,
    order: Number(formData.get('order') || 0),
    published: checkboxValue(formData, 'published')
  };

  if (id) {
    await prisma.faqItem.update({ where: { id }, data });
  } else {
    await prisma.faqItem.create({ data });
  }

  revalidatePath('/');
  revalidatePath('/contact');
  revalidatePath('/admin/faqs');
}

export async function deleteFaqAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.faqItem.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/admin/faqs');
}

export async function saveGalleryAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const title = String(formData.get('title') || '').trim();
  const imageUrl = String(formData.get('imageUrl') || '').trim();
  if (!title || !imageUrl) return;

  const data = {
    title,
    imageUrl,
    altText: String(formData.get('altText') || ''),
    category: String(formData.get('category') || ''),
    order: Number(formData.get('order') || 0),
    published: checkboxValue(formData, 'published')
  };

  if (id) {
    await prisma.galleryItem.update({ where: { id }, data });
  } else {
    await prisma.galleryItem.create({ data });
  }

  revalidatePath('/');
  revalidatePath('/gallery');
  revalidatePath('/admin/gallery');
}

export async function deleteGalleryAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.galleryItem.delete({ where: { id } });
  revalidatePath('/gallery');
  revalidatePath('/admin/gallery');
}

export async function saveTestimonialAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const name = String(formData.get('name') || '').trim();
  const quote = String(formData.get('quote') || '').trim();
  if (!name || !quote) return;

  const data = {
    name,
    role: String(formData.get('role') || ''),
    quote,
    rating: Number(formData.get('rating') || 5),
    order: Number(formData.get('order') || 0),
    published: checkboxValue(formData, 'published')
  };

  if (id) {
    await prisma.testimonial.update({ where: { id }, data });
  } else {
    await prisma.testimonial.create({ data });
  }

  revalidatePath('/');
  revalidatePath('/admin/testimonials');
}

export async function deleteTestimonialAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.testimonial.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/admin/testimonials');
}

export async function savePostAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const title = String(formData.get('title') || '').trim();
  const slugInput = String(formData.get('slug') || '').trim();
  const slug = slugify(slugInput || title);
  if (!title || !slug) return;

  const data = {
    title,
    slug,
    excerpt: String(formData.get('excerpt') || ''),
    content: String(formData.get('content') || ''),
    coverImage: String(formData.get('coverImage') || ''),
    featured: checkboxValue(formData, 'featured'),
    published: checkboxValue(formData, 'published'),
    publishedAt: checkboxValue(formData, 'published') ? new Date() : null
  };

  if (id) {
    await prisma.post.update({ where: { id }, data });
  } else {
    await prisma.post.create({ data });
  }

  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/admin/posts');
}

export async function deletePostAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.post.delete({ where: { id } });
  revalidatePath('/blog');
  revalidatePath('/admin/posts');
}

export async function updateAppointmentStatusAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const status = String(formData.get('status') || 'new');
  if (!id) return;
  await prisma.appointment.update({ where: { id }, data: { status } });
  revalidatePath('/admin/appointments');
}

export async function deleteAppointmentAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.appointment.delete({ where: { id } });
  revalidatePath('/admin/appointments');
}

export async function updateMessageStatusAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  const status = String(formData.get('status') || 'new');
  if (!id) return;
  await prisma.contactMessage.update({ where: { id }, data: { status } });
  revalidatePath('/admin/messages');
}

export async function deleteMessageAction(formData) {
  await requireAdmin();
  assertDatabase();
  const id = Number(formData.get('id') || 0);
  if (!id) return;
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath('/admin/messages');
}
