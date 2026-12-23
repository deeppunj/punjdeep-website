import { describe, expect, it } from 'vitest';
import { CASE_STUDIES, HOME_PROJECT_CARDS, filterHomeProjectCards } from '@/lib/projects';

describe('homepage project selection', () => {
  it('uses the requested ten-project order', () => {
    expect(HOME_PROJECT_CARDS.map(p => p.slug)).toEqual([
      'aerial-vehicle-detection', 'laser-weld-defect-inspection',
      'pilot-line-production-reporting', 'belgian-electricity-prices',
      'photonic-coupling-assembly-tolerance', 'optical-design-lab', 'cookie-cats-ab-test',
      'storm-loss-model', 'healthcare-risk-prioritisation',
      'fda-drug-shortages-analytics',
    ]);
  });
  it('limits every card to three tools and uses the requested electricity tools', () => {
    expect(HOME_PROJECT_CARDS.every(p => p.stack.length <= 3)).toBe(true);
    expect(HOME_PROJECT_CARDS[3]?.stack).toEqual(['SQL', 'Databricks', 'Python']);
  });
  it('gives all ten projects a case-study page', () => {
    expect(CASE_STUDIES).toHaveLength(10);
    expect(CASE_STUDIES.map(p => p.slug)).toEqual(expect.arrayContaining(HOME_PROJECT_CARDS.map(p => p.slug)));
  });
  it('uses the supplied Optical Design Lab card content and destination', () => {
    expect(HOME_PROJECT_CARDS[5]).toMatchObject({
      slug: 'optical-design-lab', title: 'Optical Design Lab', provenance: 'Simulation',
      image: 'https://raw.githubusercontent.com/deeppunj/optical-design-lab/main/demo_chromatic.png',
      alt: 'Focus position against wavelength for a single lens and a two-glass lens',
      description: 'A lens design tool in Python with exact ray tracing, real glass data and an automatic optimiser. It shows how a second type of glass cuts the colour error of a lens from 2.3 mm to 0.2 mm.',
      stack: ['Python', 'SciPy', 'PySide6'], links: { github: 'https://github.com/deeppunj/optical-design-lab' },
    });
  });
  it('offers the supplied live dashboard only on the pilot-line card', () => {
    expect(HOME_PROJECT_CARDS.filter(p => p.links.demo).map(p => p.links.demo)).toEqual(['https://fab-reporting-ba.streamlit.app']);
  });
  it('matches projects across every requested filter in homepage order', () => {
    expect(filterHomeProjectCards('Analytics').map(p => p.slug)).toEqual(['pilot-line-production-reporting', 'belgian-electricity-prices', 'cookie-cats-ab-test', 'storm-loss-model', 'fda-drug-shortages-analytics']);
    expect(filterHomeProjectCards('Computer vision').map(p => p.slug)).toEqual(['aerial-vehicle-detection', 'laser-weld-defect-inspection']);
    expect(filterHomeProjectCards('Optics').map(p => p.slug)).toEqual(['laser-weld-defect-inspection', 'photonic-coupling-assembly-tolerance', 'optical-design-lab']);
  });
});
