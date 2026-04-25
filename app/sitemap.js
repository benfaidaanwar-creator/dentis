import { getPosts, getServices } from '@/lib/data';

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const [services, posts] = await Promise.all([getServices(), getPosts()]);
  const staticRoutes = ['', '/about', '/services', '/team', '/gallery', '/blog', '/contact'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(service.updatedAt || Date.now())
  }));

  const postRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || Date.now())
  }));

  return [...staticRoutes, ...serviceRoutes, ...postRoutes];
}
