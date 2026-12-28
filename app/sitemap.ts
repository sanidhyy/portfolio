import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL('/', process.env.NEXT_PUBLIC_SITE_URL).href,
    },
    {
      url: new URL('/resume.pdf', process.env.NEXT_PUBLIC_SITE_URL).href,
    },
  ];
}
