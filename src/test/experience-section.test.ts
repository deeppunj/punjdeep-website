import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { EXPERIENCE } from '@/lib/site-content';

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

describe('home page experience section', () => {
  it('lists the six entries in date order', () => {
    expect(EXPERIENCE.map(e => e.dates)).toEqual([
      'Apr 2022 – present', 'Nov 2021', 'Jun 2019 – Mar 2022',
      '2015 – 2019', '2012 – 2015', '2006 – 2011',
    ]);
    expect(EXPERIENCE[0]).toMatchObject({ role: 'Optical Engineer / Researcher', org: 'Ghent University' });
    expect(EXPERIENCE[5]).toMatchObject({ role: 'Integrated M.Sc., Photonics', org: 'Cochin University of Science and Technology' });
  });

  it('sits after the projects and before Light meets Data, without home About or Expertise', () => {
    const home = read('../routes/index.tsx');
    const projects = home.indexOf('id="projects"');
    const experience = home.indexOf('<ExperienceSection/>');
    const writing = home.indexOf('<WritingSection/>');
    expect(projects).toBeGreaterThanOrEqual(0);
    expect(experience).toBeGreaterThan(projects);
    expect(writing).toBeGreaterThan(experience);
    expect(home).not.toContain('<ExpertiseSection');
    expect(home).not.toContain('<AboutSection');
  });

  it('removes the old numbered labels and keeps the new section headings', () => {
    const content = [read('../routes/index.tsx'), read('../components/portfolio-sections.tsx')].join('\n');
    expect(content).not.toMatch(/0[1-6] \/ (Selected work|Experience|Writing|Connected capabilities|About|Get in touch)/);
    for (const heading of ['Nine projects, all with public code', 'Experience', 'Light meets Data', 'What I work with, and where to see it', 'Hiring for a role like this?']) expect(content).toContain(heading);
  });

  it('uses a timeline of dots on an accent line', () => {
    const section = read('../components/portfolio-sections.tsx');
    expect(section).toContain('id="experience"');
    expect(section).toContain('<ol');
    expect(section).toContain('bg-primary/45');
    expect(section).toContain('rounded-full bg-primary');
  });

  it('offers the CV under the timeline through the shared link', () => {
    const section = read('../components/portfolio-sections.tsx');
    const timeline = section.indexOf('</ol>');
    const cv = section.indexOf('<a {...CV_LINK}>Download CV</a>', timeline);
    expect(timeline).toBeGreaterThanOrEqual(0);
    expect(cv, 'Download CV button missing under the timeline').toBeGreaterThan(timeline);
  });
});
