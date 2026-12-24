import type { MetadataRoute } from 'next';
import type { Exercise } from './exerciseDb.ts';
import { exerciseDetailPath } from './exerciseLinks.ts';
import { exerciseTraits } from './exerciseSummary.ts';
import { absoluteUrl, SITE_NAME } from './site.ts';

type IndexedExercise = Pick<
  Exercise,
  'id' | 'name' | 'mechanics' | 'movement_pattern' | 'muscle_groups' | 'updated_at'
>;

const SITE_PAGES = [
  {
    path: '/',
    title: 'Home',
    summary: 'a body map, a muscle × movement matrix and an index of every exercise by movement pattern',
  },
  {
    path: '/exercises',
    title: 'Exercise browser',
    summary: 'search and filter exercises by name, muscle group, category, mechanics and movement pattern',
  },
] as const;

function exerciseUpdatedAt(exercise: IndexedExercise): Date {
  const updatedAt = new Date(Number(exercise.updated_at));
  if (!/^\d+$/.test(exercise.updated_at) || Number.isNaN(updatedAt.getTime())) {
    throw new Error(
      `Exercise ${exercise.id} has an invalid updated_at "${exercise.updated_at}"; expected epoch milliseconds`,
    );
  }
  return updatedAt;
}

function latest(dates: readonly Date[]): Date | undefined {
  if (dates.length === 0) {
    return undefined;
  }
  return new Date(Math.max(...dates.map((date) => date.getTime())));
}

function exerciseUrl(exercise: IndexedExercise, base: URL): string {
  return absoluteUrl(exerciseDetailPath(exercise.id), base);
}

function escapeLinkText(text: string): string {
  return text.replace(/[\\[\]]/g, '\\$&');
}

export function buildSitemap(exercises: readonly IndexedExercise[], base: URL): MetadataRoute.Sitemap {
  const exerciseEntries = exercises.map((exercise) => ({
    url: exerciseUrl(exercise, base),
    lastModified: exerciseUpdatedAt(exercise),
  }));
  const catalogueUpdatedAt = latest(exerciseEntries.map((entry) => entry.lastModified));

  return [
    ...SITE_PAGES.map((page) => ({ url: absoluteUrl(page.path, base), lastModified: catalogueUpdatedAt })),
    ...exerciseEntries,
  ];
}

export function buildLlmsTxt(exercises: readonly IndexedExercise[], base: URL): string {
  const exerciseLinks = exercises
    .toSorted((a, b) => a.name.localeCompare(b.name))
    .map(
      (exercise) => `- [${escapeLinkText(exercise.name)}](${exerciseUrl(exercise, base)}): ${exerciseTraits(exercise)}`,
    );

  return [
    `# ${SITE_NAME}`,
    '',
    `> An exercise catalogue of ${exercises.length} exercises, each tagged with the muscle groups it works, its movement pattern and whether it is a compound or isolation lift. People browse it on the site; apps read the same data as JSON.`,
    '',
    '## API',
    '',
    `- [Exercises](${absoluteUrl('/api/exercises', base)}): JSON list of every exercise with its category, movement_pattern, mechanics, muscle_groups, detail_url and video_url; narrow it with the query parameters q, category, muscleGroup, mechanics and pattern`,
    `- [Filter vocabulary](${absoluteUrl('/api/exercises?filters=true', base)}): the valid values of category, muscleGroup, mechanics and pattern`,
    `- [Statistics](${absoluteUrl('/api/exercises?stats=true', base)}): exercise counts by category, mechanics and movement pattern`,
    '',
    '## Pages',
    '',
    ...SITE_PAGES.map((page) => `- [${page.title}](${absoluteUrl(page.path, base)}): ${page.summary}`),
    '',
    '## Optional',
    '',
    ...exerciseLinks,
    '',
  ].join('\n');
}
