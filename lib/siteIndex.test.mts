import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildLlmsTxt, buildSitemap } from './siteIndex.ts';

const base = new URL('https://example.test');

const exercise = (id: string, name: string, updated_at: string) => ({
  id,
  name,
  mechanics: 'compound',
  movement_pattern: 'push',
  muscle_groups: ['chest'],
  updated_at,
});

const squat = exercise('squat', 'Squat', '1700000000000');
const bench = exercise('bench', 'Bench Press', '1800000000000');

describe('buildSitemap', () => {
  it('lists the static pages first, then one absolute entry per exercise', () => {
    const sitemap = buildSitemap([squat, bench], base);

    assert.deepEqual(
      sitemap.map((entry) => entry.url),
      [
        'https://example.test/',
        'https://example.test/exercises',
        'https://example.test/exercises/squat',
        'https://example.test/exercises/bench',
      ],
    );
  });

  it('url-encodes exercise ids', () => {
    const sitemap = buildSitemap([exercise('a b/c', 'Odd', '1700000000000')], base);

    assert.equal(sitemap[2]?.url, 'https://example.test/exercises/a%20b%2Fc');
  });

  it('dates each exercise from its updated_at epoch milliseconds', () => {
    const sitemap = buildSitemap([squat], base);

    assert.deepEqual(sitemap[2]?.lastModified, new Date(1700000000000));
  });

  it('dates the static pages with the latest exercise update', () => {
    const sitemap = buildSitemap([bench, squat], base);

    assert.deepEqual(sitemap[0]?.lastModified, new Date(1800000000000));
    assert.deepEqual(sitemap[1]?.lastModified, new Date(1800000000000));
  });

  it('rejects an updated_at that is not epoch milliseconds, naming the exercise', () => {
    const malformed = ['', 'NULL', '2026-10-07', '1.5e12'].map((updatedAt) => exercise('broken', 'Broken', updatedAt));

    const failures = malformed.map((entry) => () => buildSitemap([squat, entry], base));

    for (const failure of failures) {
      assert.throws(failure, /Exercise broken has an invalid updated_at/);
    }
  });

  it('leaves the static pages undated when there are no exercises', () => {
    const sitemap = buildSitemap([], base);

    assert.equal(sitemap.length, 2);
    assert.equal(sitemap[0]?.lastModified, undefined);
    assert.equal(sitemap[1]?.lastModified, undefined);
  });
});

describe('buildLlmsTxt', () => {
  it('starts with the title and a summary line containing the exercise count', () => {
    const lines = buildLlmsTxt([squat, bench], base).split('\n');

    assert.equal(lines[0], '# WWWorkout');
    assert.match(lines[2] ?? '', /^> .*\b2 exercises\b/);
  });

  it('orders the sections API, Pages, Optional', () => {
    const text = buildLlmsTxt([squat], base);

    const positions = ['## API', '## Pages', '## Optional'].map((heading) => text.indexOf(heading));

    assert.ok(positions[0]! > 0);
    assert.ok(positions[0]! < positions[1]!);
    assert.ok(positions[1]! < positions[2]!);
  });

  it('links the API endpoints on the given base', () => {
    const text = buildLlmsTxt([], base);

    assert.ok(text.includes('](https://example.test/api/exercises)'));
    assert.ok(text.includes('](https://example.test/api/exercises?filters=true)'));
    assert.ok(text.includes('](https://example.test/api/exercises?stats=true)'));
  });

  it('lists exercises sorted by name with their traits', () => {
    const text = buildLlmsTxt([squat, bench], base);

    const optional = text
      .slice(text.indexOf('## Optional'))
      .split('\n')
      .filter((line) => line.startsWith('- '));

    assert.deepEqual(optional, [
      '- [Bench Press](https://example.test/exercises/bench): compound push movement for the chest',
      '- [Squat](https://example.test/exercises/squat): compound push movement for the chest',
    ]);
  });

  it('backslash-escapes brackets and backslashes in link text', () => {
    const text = buildLlmsTxt([exercise('x', 'A [b] \\ c', '1')], base);

    assert.ok(text.includes('- [A \\[b\\] \\\\ c](https://example.test/exercises/x)'));
  });

  it('uses only the given base origin', () => {
    const text = buildLlmsTxt([squat], base);

    assert.ok(!text.includes('wwworkout.vercel.app'));
  });
});
