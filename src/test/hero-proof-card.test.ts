import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { CV_LINK } from '@/lib/site-content';

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

describe('homepage hero', () => {
  it('puts the hero actions in the requested order', () => {
    const hero = read('../routes/index.tsx');
    const at = (needle: string) => {
      const index = hero.indexOf(needle);
      expect(index, `missing ${needle}`).toBeGreaterThanOrEqual(0);
      return index;
    };
    const cv = at('{...CV_LINK}');
    const email = at('<ProtectedEmail variant="outline"');
    const linkedin = at('>LinkedIn <');
    const github = at('>GitHub <');
    expect(cv).toBeLessThan(email);
    expect(email).toBeLessThan(linkedin);
    expect(linkedin).toBeLessThan(github);
  });

  it('serves the CV under the unchanged address and filename', () => {
    expect(CV_LINK).toMatchObject({
      href: '/deep-punj-cv.pdf',
      download: 'Deep_Punj_CV.pdf',
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it('drops the retired hero content and keeps the email address hidden', () => {
    const hero = read('../routes/index.tsx');
    expect(hero).not.toContain('HERO_PROOF');
    expect(hero).not.toContain('HERO_AVAILABILITY');
    expect(hero).not.toContain('MapPin');
    expect(hero).not.toContain('mailto:');
  });

  it('uses the requested two-column layout and a reserved client-only scan', () => {
    const hero = read('../routes/index.tsx');
    expect(hero).toContain('lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]');
    expect(hero).toContain('lg:gap-14');
    expect(hero).toContain("lazy(() => import('@/components/OctScan'))");
    expect(hero).toContain('<ClientOnly');
    expect(hero).toContain('<Suspense');
    expect(hero).toContain('min-h-[700px]');
  });
});
