import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { CERTIFICATES, PUBLICATIONS, TEACHING } from '@/lib/site-content';

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

describe('about page credentials', () => {
  it('states the new publication summary', () => {
    expect(PUBLICATIONS.intro).toBe('21 journal papers, 4 as first author. h-index 13, about 1,100 citations.');
  });

  it('lists the six selected papers in the supplied order with their roles', () => {
    expect(PUBLICATIONS.items.map(p => [p.journal, p.year, p.role])).toEqual([
      ['Nature Nanotechnology', '2013', 'first author'],
      ['ACS Photonics', '2015', 'first author'],
      ['Science Advances', '2022', 'co-author'],
      ['Nano Letters', '2022', 'co-author'],
      ['Investigative Ophthalmology & Visual Science', '2026', 'co-author'],
      ['Advanced Science', '2026', 'co-author'],
    ]);
    expect(PUBLICATIONS.items.every(p => p.title.length > 0)).toBe(true);
  });

  it('keeps only the two supplied DOI links', () => {
    expect(PUBLICATIONS.items.filter(p => p.href).map(p => p.href)).toEqual([
      'https://doi.org/10.1038/nnano.2013.98',
      'https://doi.org/10.1002/advs.202516534',
    ]);
  });

  it('lists the six certificates and the two teaching lines', () => {
    expect(CERTIFICATES.map(c => c.label)).toEqual([
      'Google Data Analytics Professional Certificate (SQL, R, Tableau, data cleaning)',
      'IBM: Python for Data Science, AI and Development (Coursera, 2021)',
      'First Order Optical System Design, University of Colorado Boulder (Coursera, 2021)',
      'Deloitte Australia Data Analytics Job Simulation (Forage, Oct 2026)',
      'Databricks Data Engineer Associate: Practical Guide (Packt, Coursera, 2026), a course certificate',
      'Tableau Public: 6 visualisations',
    ]);
    expect(CERTIFICATES[3]?.role).toBeUndefined();
    expect(CERTIFICATES.find(c => c.label.startsWith('Tableau Public'))?.href).toBe('https://public.tableau.com/app/profile/deep.punj');
    expect(CERTIFICATES.find(c => c.label.startsWith('Databricks'))).toMatchObject({ href: 'https://github.com/deeppunj/databricks-capstone-project', linkLabel: 'taxi trip capstone on GitHub' });
    expect(TEACHING).toHaveLength(2);
  });

  it('shows the three sections on the about page only, above the contact block', () => {
    const about = read('../routes/about.tsx');
    const home = read('../routes/index.tsx');
    expect(about).toContain('<AboutSection standalone/>');
    expect(about.indexOf('<AboutCredentials/>')).toBeGreaterThan(about.indexOf('<AboutSection standalone/>'));
    expect(about.indexOf('</main>')).toBeGreaterThan(about.indexOf('<AboutCredentials/>'));
    expect(about.indexOf('<ContactSection/>')).toBeGreaterThan(about.indexOf('</main>'));
    expect(home).not.toContain('AboutCredentials');
    expect(home).not.toContain('<AboutSection');
  });

  it('renders divided lists and new-tab links with text at least 14 pixels', () => {
    const component = read('../components/portfolio-sections.tsx');
    const credentials = component.slice(component.indexOf('export function AboutCredentials'), component.indexOf('export function ContactSection'));
    for (const name of ['Publications', 'Certificates and training', 'Teaching']) expect(credentials).toContain(`>${name}</h2>`);
    expect(credentials.match(/border-t border-border/g)?.length).toBe(3);
    expect(credentials).toContain('border-b border-border py-3');
    expect(credentials.match(/target="_blank" rel="noopener noreferrer"/g)?.length).toBe(4);
    expect(credentials).toContain('font-mono text-sm text-muted-foreground');
    expect(credentials).not.toContain('text-xs');
    expect(credentials).not.toContain('text-[13px]');
  });
});
