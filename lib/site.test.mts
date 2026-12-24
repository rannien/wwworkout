import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { absoluteUrl, parseSiteUrl } from './site.ts';

const DEFAULT_ORIGIN = 'https://wwworkout.vercel.app';

describe('parseSiteUrl', () => {
  for (const [label, value] of [
    ['undefined', undefined],
    ['an empty string', ''],
    ['whitespace', '   '],
  ] as const) {
    it(`falls back to the default origin for ${label}`, () => {
      const url = parseSiteUrl(value);

      assert.equal(url.origin, DEFAULT_ORIGIN);
    });
  }

  it('accepts an https origin', () => {
    const url = parseSiteUrl('https://example.test');

    assert.equal(url.origin, 'https://example.test');
  });

  it('accepts an http origin', () => {
    const url = parseSiteUrl('http://localhost:3000');

    assert.equal(url.origin, 'http://localhost:3000');
  });

  it('normalizes a trailing slash to the bare origin', () => {
    const url = parseSiteUrl('https://example.test/');

    assert.equal(url.href, 'https://example.test/');
  });

  for (const [label, value] of [
    ['an unparseable string', 'not a url'],
    ['an ftp url', 'ftp://example.test'],
    ['a javascript url', 'javascript:alert(1)'],
    ['a path', 'https://example.test/app'],
    ['a query string', 'https://example.test/?a=1'],
    ['a hash', 'https://example.test/#top'],
    ['a username', 'https://user@example.test'],
    ['a password', 'https://:secret@example.test'],
  ] as const) {
    it(`rejects ${label}`, () => {
      assert.throws(() => parseSiteUrl(value), Error);
    });
  }

  it('keeps credentials out of the error message', () => {
    const value = 'https://admin:hunter2@example.test/app';

    const parse = () => parseSiteUrl(value);

    assert.throws(parse, (error: Error) => !error.message.includes('hunter2') && !error.message.includes('admin'));
  });
});

describe('absoluteUrl', () => {
  it('resolves a path against the given base', () => {
    const url = absoluteUrl('/exercises/abc', new URL('https://example.test'));

    assert.equal(url, 'https://example.test/exercises/abc');
  });
});
