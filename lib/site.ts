const DEFAULT_SITE_URL = 'https://wwworkout.vercel.app';

export const SITE_NAME = 'WWWorkout';

export const SITE_DESCRIPTION =
  'Pick a muscle, get every exercise that hits it: exercises tagged by muscle group, movement pattern and mechanics.';

export function parseSiteUrl(value: string | undefined): URL {
  const raw = value?.trim() || DEFAULT_SITE_URL;
  if (!URL.canParse(raw)) {
    throw new Error(`SITE_URL must be an absolute URL, got "${raw}"`);
  }

  const url = new URL(raw);
  if (url.username || url.password) {
    throw new Error('SITE_URL must not contain credentials');
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`SITE_URL must use http or https, got "${url.protocol}"`);
  }
  if (url.pathname !== '/' || url.search || url.hash) {
    throw new Error(`SITE_URL must be a bare origin such as ${DEFAULT_SITE_URL}, got "${url.href}"`);
  }
  return new URL(url.origin);
}

export const siteUrl = parseSiteUrl(process.env.SITE_URL);

export function absoluteUrl(path: string, base: URL = siteUrl): string {
  return new URL(path, base).toString();
}
