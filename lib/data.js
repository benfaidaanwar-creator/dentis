import prisma from '@/lib/prisma';
import {
  demoDoctors,
  demoFaqs,
  demoGallery,
  demoPosts,
  demoServices,
  demoSiteSettings,
  demoTestimonials
} from '@/lib/demo-data';

export const hasDatabase = Boolean(process.env.DATABASE_URL);

async function safeQuery(queryFn, fallback) {
  if (!hasDatabase) return fallback;
  try {
    return await queryFn();
  } catch (error) {
    console.error(error);
    return fallback;
  }
}

export async function getSiteSettings() {
  return safeQuery(
    async () => (await prisma.siteSettings.findUnique({ where: { id: 1 } })) || demoSiteSettings,
    demoSiteSettings
  );
}

export async function getServices(limit) {
  const data = await safeQuery(
    async () => prisma.service.findMany({ where: { published: true }, orderBy: [{ order: 'asc' }, { title: 'asc' }] }),
    demoServices
  );
  return typeof limit === 'number' ? data.slice(0, limit) : data;
}

export async function getServiceBySlug(slug) {
  const fallback = demoServices.find((service) => service.slug === slug) || null;
  return safeQuery(async () => prisma.service.findUnique({ where: { slug } }), fallback);
}

export async function getDoctors(limit) {
  const data = await safeQuery(
    async () => prisma.doctor.findMany({ where: { published: true }, orderBy: [{ order: 'asc' }, { fullName: 'asc' }] }),
    demoDoctors
  );
  return typeof limit === 'number' ? data.slice(0, limit) : data;
}

export async function getFaqs(limit) {
  const data = await safeQuery(
    async () => prisma.faqItem.findMany({ where: { published: true }, orderBy: [{ order: 'asc' }, { id: 'asc' }] }),
    demoFaqs
  );
  return typeof limit === 'number' ? data.slice(0, limit) : data;
}

export async function getGallery(limit) {
  const data = await safeQuery(
    async () => prisma.galleryItem.findMany({ where: { published: true }, orderBy: [{ order: 'asc' }, { id: 'asc' }] }),
    demoGallery
  );
  return typeof limit === 'number' ? data.slice(0, limit) : data;
}

export async function getTestimonials(limit) {
  const data = await safeQuery(
    async () => prisma.testimonial.findMany({ where: { published: true }, orderBy: [{ order: 'asc' }, { id: 'asc' }] }),
    demoTestimonials
  );
  return typeof limit === 'number' ? data.slice(0, limit) : data;
}

export async function getPosts(limit) {
  const data = await safeQuery(
    async () => prisma.post.findMany({ where: { published: true }, orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }, { createdAt: 'desc' }] }),
    demoPosts
  );
  return typeof limit === 'number' ? data.slice(0, limit) : data;
}

export async function getPostBySlug(slug) {
  const fallback = demoPosts.find((post) => post.slug === slug) || null;
  return safeQuery(async () => prisma.post.findUnique({ where: { slug } }), fallback);
}

export async function getAdminCounts() {
  return safeQuery(
    async () => {
      const [services, doctors, faqs, posts, appointments, messages] = await Promise.all([
        prisma.service.count(),
        prisma.doctor.count(),
        prisma.faqItem.count(),
        prisma.post.count(),
        prisma.appointment.count(),
        prisma.contactMessage.count()
      ]);
      return { services, doctors, faqs, posts, appointments, messages };
    },
    { services: demoServices.length, doctors: demoDoctors.length, faqs: demoFaqs.length, posts: demoPosts.length, appointments: 0, messages: 0 }
  );
}
