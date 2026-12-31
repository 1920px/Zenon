import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
const notFound = readFileSync(new URL('../src/pages/404.astro', import.meta.url), 'utf8');

describe('header keamanan dan halaman 404', () => {
  it('header keamanan terpasang untuk semua path', () => {
    expect(headers).toContain('/*');
    expect(headers).toContain("default-src 'none'");
    expect(headers).toContain("frame-ancestors 'none'");
    expect(headers).toContain('Strict-Transport-Security: max-age=31536000; includeSubDomains');
    expect(headers).toContain('X-Frame-Options: DENY');
    expect(headers).toContain('X-Content-Type-Options: nosniff');
    expect(headers).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(headers).toContain('Permissions-Policy: camera=(), microphone=(), geolocation=()');
  });

  it('CSP tidak membuka inline script atau eval', () => {
    expect(headers).not.toContain("'unsafe-inline'");
    expect(headers).not.toContain("'unsafe-eval'");
    expect(headers).toContain('https://static.cloudflareinsights.com');
  });

  it('halaman 404 tidak diindeks dan punya jalan pulang', () => {
    expect(notFound).toContain('noindex');
    expect(notFound).toContain('href="/"');
    expect(notFound).toContain('InviteButton');
  });
});

describe('structured data dan CSP', () => {
  it('hash JSON-LD beranda terdaftar di CSP tanpa unsafe-inline', async () => {
    const { createHash } = await import('node:crypto');
    const { homeStructuredData } = await import('../src/lib/schema');
    const hash = createHash('sha256').update(homeStructuredData()).digest('base64');
    expect(headers).toContain(`'sha256-${hash}'`);
    const schema = JSON.parse(homeStructuredData());
    expect(schema['@graph'].map((n: { '@type': string }) => n['@type'])).toEqual(['SoftwareApplication', 'FAQPage']);
    expect(homeStructuredData()).not.toMatch(/aggregateRating|review/i);
  });
});
