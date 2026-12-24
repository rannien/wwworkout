import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

const AI_TRAINING_CRAWLERS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'];
const AI_ANSWER_CRAWLERS = ['OAI-SearchBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_TRAINING_CRAWLERS, allow: '/' },
      { userAgent: AI_ANSWER_CRAWLERS, allow: '/' },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
