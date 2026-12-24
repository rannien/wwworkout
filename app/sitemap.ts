import type { MetadataRoute } from 'next';
import { getAllExercises } from '@/lib/exerciseDb';
import { siteUrl } from '@/lib/site';
import { buildSitemap } from '@/lib/siteIndex';

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap(getAllExercises(), siteUrl);
}
