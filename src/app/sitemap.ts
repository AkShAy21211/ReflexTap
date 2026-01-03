import { MetadataRoute } from 'next';

const BASE_URL = 'https://reflextap.devluz.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/play'].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return [...routes];
}
