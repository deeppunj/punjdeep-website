import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OLD_TAGLINE = 'Optical Engineering · Scientific Software · Applied Machine Learning';
const TITLE = 'Deep Punj, PhD | Optical Engineer and Data Scientist';
const read = (relative: string) => readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

describe('homepage metadata and retired wording', () => {
  it('uses the new homepage title', () => {
    expect(read('../routes/index.tsx')).toContain(`pageHead('${TITLE}'`);
  });
  it('removes the tagline from the hero and footer', () => {
    const tagline = 'Optical Engineering · Data Science · Python & Machine Learning';
    expect(read('../routes/index.tsx')).not.toContain(tagline);
    expect(read('../components/portfolio-sections.tsx')).not.toContain(tagline);
  });
  it('never keeps the retired tagline in served copy or assistant grounding', () => {
    for (const file of ['../components/portfolio-sections.tsx', '../routes/index.tsx', '../routes/__root.tsx', '../lib/site-content.ts', '../lib/portfolio-knowledge.ts']) expect(read(file)).not.toContain(OLD_TAGLINE);
  });
  it('gives every page a twitter:title that matches its og:title', () => {
    expect(read('../lib/site-content.ts')).toContain("{ name: 'twitter:title', content: title }");
  });
});
