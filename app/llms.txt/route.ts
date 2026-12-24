import { getAllExercises } from '@/lib/exerciseDb';
import { siteUrl } from '@/lib/site';
import { buildLlmsTxt } from '@/lib/siteIndex';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsTxt(getAllExercises(), siteUrl), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
