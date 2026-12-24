import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { pageMetadata } from './pageMetadata.ts';

describe('pageMetadata', () => {
  const input = { title: 'Exercises', description: 'Browse them', path: '/exercises' };

  it('returns the title and description', () => {
    const metadata = pageMetadata(input);

    assert.equal(metadata.title, 'Exercises');
    assert.equal(metadata.description, 'Browse them');
  });

  it('uses the path as the canonical URL', () => {
    const metadata = pageMetadata(input);

    assert.equal(metadata.alternates?.canonical, '/exercises');
  });

  it('mirrors title, description and canonical path in openGraph', () => {
    const metadata = pageMetadata(input);

    assert.deepEqual(metadata.openGraph, {
      title: 'Exercises',
      description: 'Browse them',
      url: '/exercises',
      type: 'website',
      siteName: 'WWWorkout',
      locale: 'en_US',
    });
  });
});
