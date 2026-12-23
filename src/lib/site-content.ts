export const SOCIAL = { github: 'https://github.com/deeppunj', linkedin: 'https://www.linkedin.com/in/deeppunj/', tableau: 'https://public.tableau.com/app/profile/deep.punj', scholar: 'https://scholar.google.com/citations?user=aYAGHRoAAAAJ&hl=en' };
export const SHARE_IMAGE = 'https://punjdeep.com/og-image.png';
export const WRITING = {
  text: 'A LinkedIn series that explains one data idea at a time through optics and measurement. The data is simulated, so the true answer is known and you can see how close each method gets.',
  code: 'https://github.com/deeppunj/light-and-data',
  titles: ['Averaging noisy scans: standard error', 'Fourier transform: how OCT sees depth', 'When averaging fails: speckle'],
  codeRows: [
    { title: 'Nyquist: why slow sampling invents a signal', href: 'https://github.com/deeppunj/light-and-data/tree/main/04-nyquist' },
    { title: 'Error bars: SD, SE and the 95% interval', href: 'https://github.com/deeppunj/light-and-data/tree/main/05-error-bars' },
    { title: 'Least squares: what one bad reading does to a fit', href: 'https://github.com/deeppunj/light-and-data/tree/main/06-least-squares' },
  ],
};
export const PERSON_JSON_LD = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Deep Punj', honorificSuffix: 'PhD',
  jobTitle: 'Optical Engineer and Data Scientist', url: 'https://punjdeep.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Ghent', addressCountry: 'BE' },
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Aix-Marseille Université' }, { '@type': 'CollegeOrUniversity', name: 'Cochin University of Science and Technology' }],
  sameAs: ['https://www.linkedin.com/in/deeppunj/', 'https://github.com/deeppunj', 'https://public.tableau.com/app/profile/deep.punj', 'https://scholar.google.com/citations?user=aYAGHRoAAAAJ&hl=en'],
};
export const CV_LINK = {
  href: '/deep-punj-cv.pdf',
  download: 'Deep_Punj_CV.pdf',
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;
export const HERO_PROOF = [
  { value: '10+ years', label: 'lasers, imaging and measurement data' },
  { value: '6 projects', label: 'personal projects, code on GitHub' },
  { value: '20 papers', label: 'h-index 13 on Google Scholar' },
];
export const HERO_AVAILABILITY =
  'Based in Ghent · open to roles in Belgium, the Netherlands, the rest of Europe and India';
export const ABOUT = [
  "I'm a physicist who builds optical instruments. At Ghent University I designed and built an in vivo retinal imaging system, and I run the lab's laser setups. Before that I worked in nano-optics labs in Marseille, Saudi Arabia, California, Chennai and Leiden.",
  "Experiments taught me to distrust a number until I know how it was measured. I now bring that habit to data work, and I'm looking for a role as a data scientist, data analyst or optical engineer.",
];
export const ABOUT_SERIES = {
  intro: 'I also write Light meets Data, a short LinkedIn series that explains data ideas through optics:',
  posts: [
    { label: 'Standard error', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7521910693827264514' },
    { label: 'Fourier transforms in OCT', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7523538152041402369' },
    { label: 'Speckle', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7525337359144484864' },
  ],
};
export const EXPERIENCE: { dates: string; role: string; org: string; text?: string }[] = [
  {
    dates: 'Apr 2022 – present',
    role: 'Optical Engineer / Researcher',
    org: 'Ghent University',
    text: 'Independently designed and built an in vivo retinal system that combines a Thorlabs OCT system with two nanosecond lasers, installed in the UZ Gent Animalarium core facility. I write the Python programs for instrument control, image analysis and routine laser checks, co-managed the move of the whole lab, and train PhD students and postdocs.',
  },
  {
    dates: 'Nov 2021',
    role: 'Data Mining Intern (virtual)',
    org: 'World Development Organization',
    text: 'Wrote Python scrapers to collect NGO funding data from several websites, then cleaned and merged it with pandas.',
  },
  {
    dates: 'Jun 2019 – Mar 2022',
    role: 'Postdoctoral Researcher, Single-Molecule Optics',
    org: 'Leiden University',
    text: 'Measured and analysed the fluorescence of single molecules near gold nanorod dimers, with one- and two-photon excitation, and ran COMSOL simulations. Mentored a PhD student day to day.',
  },
  {
    dates: '2015 – 2019',
    role: 'Postdoctoral Researcher',
    org: 'IIT Madras, UC Irvine, KAUST',
    text: 'High-resolution imaging with plasmonics-assisted ptychography, nanofabrication with a focused ion beam and electron microscope, and Lumerical FDTD modelling.',
  },
  {
    dates: '2012 – 2015',
    role: 'PhD, Nano-Optics',
    org: 'Institut Fresnel (CNRS), Aix-Marseille Université',
    text: 'Modelled gold nanoantennas and measured them with fluorescence correlation spectroscopy. First-author paper in Nature Nanotechnology.',
  },
  {
    dates: '2006 – 2011',
    role: 'Integrated M.Sc., Photonics',
    org: 'Cochin University of Science and Technology',
  },
];
export const PUBLICATIONS: {
  intro: string;
  items: { title: string; journal: string; year: string; role: string; href?: string }[];
} = {
  intro: '21 journal papers, 4 as first author. h-index 13, about 1,100 citations.',
  items: [
    { title: "A plasmonic 'antenna-in-box' platform for enhanced single-molecule analysis at micromolar concentrations", journal: 'Nature Nanotechnology', year: '2013', role: 'first author', href: 'https://doi.org/10.1038/nnano.2013.98' },
    { title: 'Self-assembled nanoparticle dimer antennas for plasmonic-enhanced single-molecule fluorescence detection at micromolar concentrations', journal: 'ACS Photonics', year: '2015', role: 'first author' },
    { title: 'Nanosecond time scale transient optoplasmonic detection of single proteins', journal: 'Science Advances', year: '2022', role: 'co-author' },
    { title: 'Two-photon-excited single-molecule fluorescence enhanced by gold nanorod dimers', journal: 'Nano Letters', year: '2022', role: 'co-author' },
    { title: 'Photodisruption of the inner limiting membrane promotes retinal engraftment of stem-cell derived retinal ganglion cells', journal: 'Investigative Ophthalmology & Visual Science', year: '2026', role: 'co-author' },
    { title: 'Photothermal transport for guiding nanoparticles through the vitreous humor', journal: 'Advanced Science', year: '2026', role: 'co-author', href: 'https://doi.org/10.1002/advs.202516534' },
  ],
};
export const CERTIFICATES: { label: string; href?: string; linkLabel?: string; role?: string }[] = [
  { label: 'Google Data Analytics Professional Certificate (SQL, R, Tableau, data cleaning)' },
  { label: 'IBM: Python for Data Science, AI and Development (Coursera, 2021)' },
  { label: 'First Order Optical System Design, University of Colorado Boulder (Coursera, 2021)' },
  { label: 'Deloitte Australia Data Analytics Job Simulation (Forage, Oct 2026)' },
  { label: 'Databricks Data Engineer Associate: Practical Guide (Packt, Coursera, 2026), a course certificate', href: 'https://github.com/deeppunj/databricks-capstone-project', linkLabel: 'taxi trip capstone on GitHub' },
  { label: 'Tableau Public: 6 visualisations', href: 'https://public.tableau.com/app/profile/deep.punj' },
];
export const TEACHING: string[] = [
  'Teach in the annual Specialist Microscopy course at Ghent University and train PhD students and postdocs on the lab’s setups.',
  'Earlier: Physical Experiment 1 at Leiden University and the Europhotonics Master lab course in single-molecule spectroscopy in Marseille.',
];
export type ExpertiseProject = string | { slug: string; label: string };
export const EXPERTISE: { title: string; description: string; projects: ExpertiseProject[] }[] = [
  { title: 'Computer vision', description: 'Object detection and image classification, with tests that show where a model fails.', projects: ['aerial-vehicle-detection', 'laser-weld-defect-inspection'] },
  { title: 'Data analysis & reporting', description: 'SQL and PostgreSQL, Power BI with DAX measures, KPI definitions and data-quality checks.', projects: ['pilot-line-production-reporting', 'fda-drug-shortages-analytics', 'cookie-cats-ab-test'] },
  { title: 'Machine learning & forecasting', description: 'scikit-learn models, validation split by group or by time, baselines, and results with their limits stated.', projects: ['laser-weld-defect-inspection', 'healthcare-risk-prioritisation', { slug: 'belgian-electricity-prices', label: 'Battery Dispatch' }, 'storm-loss-model'] },
  { title: 'Python & data pipelines', description: 'pandas, ETL from raw files to database tables, automated tests and MLflow tracking.', projects: ['healthcare-risk-prioritisation', 'laser-weld-defect-inspection'] },
  { title: 'Optical engineering & imaging', description: 'Lasers, OCT, microscopy, instrument control in Python and photonics simulation.', projects: ['photonic-coupling-assembly-tolerance', 'optical-design-lab', 'laser-weld-defect-inspection'] },
];
export function pageHead(title: string, description: string, path: string, _image?: string) {
  return { meta: [
    { title }, { name: 'description', content: description }, { property: 'og:title', content: title },
    { property: 'og:description', content: description }, { property: 'og:type', content: path.startsWith('/projects/') ? 'article' : 'website' },
    { property: 'og:url', content: `https://punjdeep.com${path}` }, { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { property: 'og:image', content: SHARE_IMAGE }, { property: 'og:image:width', content: '1200' }, { property: 'og:image:height', content: '630' }, { name: 'twitter:image', content: SHARE_IMAGE },
  ], links: [{ rel: 'canonical', href: `https://punjdeep.com${path}` }] };
}
