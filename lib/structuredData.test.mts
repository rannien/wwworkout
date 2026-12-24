import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { breadcrumbJsonLd, serializeJsonLd, websiteJsonLd } from './structuredData.ts';

const base = new URL('https://example.test');

describe('serializeJsonLd', () => {
  it('escapes every "<" so a value cannot close the script tag', () => {
    const json = serializeJsonLd({ name: '</script><script>alert(1)</script>' });

    assert.ok(!json.includes('<'));
    assert.equal(json.split('\\u003c').length - 1, 3);
  });

  it('round-trips to the original data', () => {
    const data = { name: '</script><script>alert(1)</script>', n: [1, 2] };

    const parsed = JSON.parse(serializeJsonLd(data));

    assert.deepEqual(parsed, data);
  });
});

describe('breadcrumbJsonLd', () => {
  it('builds a BreadcrumbList with 1-based positions and label names', () => {
    const ld = breadcrumbJsonLd(
      [
        { label: 'Home', href: '/' },
        { label: 'Exercises', href: '/exercises' },
      ],
      base,
    );

    assert.equal(ld['@type'], 'BreadcrumbList');
    assert.deepEqual(
      ld.itemListElement.map((item) => [item.position, item.name]),
      [
        [1, 'Home'],
        [2, 'Exercises'],
      ],
    );
  });

  it('turns hrefs into absolute item URLs', () => {
    const ld = breadcrumbJsonLd([{ label: 'Exercises', href: '/exercises' }], base);

    assert.equal(ld.itemListElement[0]?.item, 'https://example.test/exercises');
  });

  it('omits the item key when there is no href', () => {
    const ld = breadcrumbJsonLd([{ label: 'Curl' }], base);

    assert.ok(!('item' in (ld.itemListElement[0] ?? {})));
  });
});

describe('websiteJsonLd', () => {
  it('describes a WebSite identified by the origin root', () => {
    const ld = websiteJsonLd(base);

    assert.equal(ld['@type'], 'WebSite');
    assert.equal(ld['@id'], 'https://example.test/#website');
    assert.equal(ld.url, 'https://example.test/');
  });
});
