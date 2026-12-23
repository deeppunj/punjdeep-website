import { describe, expect, it } from 'vitest';
import { CASE_STUDIES, CATEGORIES, PROJECTS, filterProjects, getProject } from '@/lib/projects';

describe('Portfolio project rules', () => {
  it('shows all ten projects on initial All selection', () => {
    expect(filterProjects('All').map(p=>p.links.github)).toEqual([
      'https://github.com/deeppunj/laser-defect-inspection-ml',
      'https://github.com/deeppunj/sipho-coupler-study',
      'https://github.com/deeppunj/optical-design-lab',
      'https://github.com/deeppunj/patient-finding-synthea',
      'https://github.com/deeppunj/powerbi_fda_drug_shortages',
      'https://github.com/deeppunj/fab-reporting-ba',
      'https://github.com/deeppunj/battery-dispatch-be',
      'https://github.com/deeppunj/aerial-vehicle-detection',
      'https://github.com/deeppunj/cookie-cats-ab-test',
      'https://github.com/deeppunj/storm-loss-model',
    ]);
  });
  it('filters Optics to the coupling and lens-design studies', () => { expect(filterProjects('Optics').map(p=>p.slug)).toEqual(['photonic-coupling-assembly-tolerance', 'optical-design-lab']); });
  it('filters Machine learning to the four primary machine-learning studies', () => { expect(filterProjects('Machine learning').map(p=>p.slug)).toEqual(['laser-weld-defect-inspection','healthcare-risk-prioritisation','belgian-electricity-prices','storm-loss-model']); });
  it('filters Analytics to FDA shortages, pilot-line reporting and Cookie Cats', () => { expect(filterProjects('Analytics').map(p=>p.slug)).toEqual(['fda-drug-shortages-analytics','pilot-line-production-reporting','cookie-cats-ab-test']); });
  it('includes every project in the case-study system', () => {
    expect(CASE_STUDIES).toHaveLength(10);
    expect(CASE_STUDIES.map(p => p.slug)).toEqual(PROJECTS.map(p => p.slug));
  });
  it('provides no unverified demo or article destinations', () => { expect(PROJECTS.flatMap(p=>[p.links.demo,p.links.article].filter(Boolean))).toEqual(['https://fab-reporting-ba.streamlit.app']); });
  it('does not leave any requested filter empty', () => { for (const c of CATEGORIES) expect(filterProjects(c).length).toBeGreaterThan(0); });
  it.each(PROJECTS.map(p => [p.slug, p.links.github]))('resolves the detail lookup for %s', (slug, github) => {
    expect(getProject(slug)?.links.github).toBe(github);
  });
  it('does not resolve a missing study to another project', () => {
    expect(getProject('missing-study')).toBeUndefined();
  });
});
