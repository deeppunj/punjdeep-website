import laser from '@/assets/laser.webp.asset.json';
import photonics from '@/assets/photonics.webp.asset.json';
import healthcare from '@/assets/healthcare.webp.asset.json';
import fda from '@/assets/fda.webp.asset.json';

export const CATEGORIES = ['All', 'Computer vision', 'Machine learning', 'Analytics', 'Optics'] as const;
export type Category = typeof CATEGORIES[number];
export type StudyFigure = { image: string; alt: string; caption: string };
export type StudyTable = { headers: string[]; rows: string[][] };
export type StudySection = {
  title: string; paragraphs: string[]; items?: string[]; table?: StudyTable; afterTable?: string[];
  subheading?: string; subheadingParagraphs?: string[]; figure?: StudyFigure;
};
export type Project = {
  slug: string; seoTitle?: string; seoDescription?: string; category: Exclude<Category, 'All'>; title: string; description: string;
  stack: string[]; image: string; alt: string; caption: string;
  links: { github: string; demo?: string; article?: string }; sections: StudySection[];
  /** False for repository-only cards: no case-study page, no sitemap entry. */
  hasCaseStudy?: boolean;
  label?: string; demoLabel?: string;
  glance?: { label: string; text: string }[];
  figures?: StudyFigure[];
};
export const PROJECTS: Project[] = [
  {
    slug: 'laser-weld-defect-inspection', label: 'Personal project · public lab data', glance: [{ label: 'Problem', text: 'can thermal imagery reveal when a laser butt weld becomes unsound, and explain what drove the prediction?' }, { label: 'What it contains', text: 'a Python pipeline that extracts seven physics-motivated features from each thermal frame, a Random Forest validated with weld-grouped nested cross-validation, SHAP explanations and a local Streamlit dashboard.' }, { label: 'Result', text: 'The model gives a frame-level ROC AUC of 0.974 ± 0.007 on held-out welds.' }], category: 'Machine learning', title: 'Laser Weld Defect Inspection',
    description: 'A Random Forest on 16,362 real thermal camera frames of laser welds catches 91% of defective frames at 5.6% false alarms, with weld-grouped validation.',
    stack: ['Python', 'Image Analysis', 'scikit-learn', 'SHAP'], image: laser.url,
    alt: 'Six thermal camera frames comparing sound and unsound phases of weld 001-020.',
    caption: 'Thermal-frame comparison from the project repository. Figure: Deep Punj; underlying dataset: Walther et al. (2025), CC BY 4.0, as attributed in the repository.',
    links: { github: 'https://github.com/deeppunj/laser-defect-inspection-ml' },
    sections: [
      { title: 'Problem', paragraphs: ['Can thermal imagery reveal when a laser butt weld becomes unsound—and explain what drove the prediction? The study investigates a discontinuity developing as the metal sheets move apart, connecting scientific imaging with interpretable classification.'] },
      { title: 'Data or modelled system', paragraphs: ['The repository describes 16,362 labelled 32 × 32 long-wave infrared frames at 30 Hz from 97 welds, drawn from 100 recordings at two welding speeds. Frames are labelled Beginning, Sound or Unsound. The model uses thermal-image features, not the inductive probes also recorded in the source dataset.', 'The externally hosted data is attributed to Walther et al. (2025). The repository documents its download rather than bundling the raw dataset.'] },
      { title: 'Implementation', paragraphs: ['Python scripts handle data inspection, feature extraction and Random Forest training with scikit-learn. SHAP provides feature-level explanations. A locally launched Streamlit dashboard displays predictions over time, frames, the first alarm and the first unsound label.'] },
      { title: 'Approach / workflow', paragraphs: ['Extract seven physics-motivated, label-free features from each frame, normalized against the first 15 labelled frames of its weld. This baseline requires an acquisition window; startup-frame features can include later frames within that window, so immediate causal online inference is not established. Keep complete welds together during nested cross-validation and select decision thresholds using training welds only.', 'Grouping matters: neighbouring frames from the same weld are correlated. Random frame splits could put almost identical experimental conditions into both training and testing and overstate generalisation.'] },
      { title: 'Evaluation', paragraphs: ['The thermal-feature model is compared with a weld-position-only baseline. That baseline reaches similarly high discrimination but needs knowledge of the weld position/end; it is treated as a “cheating” baseline, not a deployable predictor.', 'Nested cross-validation measures ROC AUC, balanced accuracy and unsound-class F1 on held-out welds.'] },
      { title: 'Results', paragraphs: ['The model gives a frame-level ROC AUC of 0.974 ± 0.007 (mean ± standard deviation across five outer weld-grouped folds). ROC AUC measures ranking discrimination across thresholds, not 97.4% accuracy or weld-level detection success.', 'Balanced accuracy is 0.927 ± 0.012 (mean recall of the two classes) and unsound-class F1 of 0.900 ± 0.016 (harmonic mean of precision and recall), with the same fold-SD convention. SHAP explanations and the local dashboard make individual predictions inspectable; no production deployment is claimed.'] },
      { title: 'Limitations', paragraphs: [], items: ['Labels progress from Beginning to Sound to Unsound in 93 of 97 welds, so hot-band position may partly reflect temporal drift rather than a defect-specific mechanism.', 'Evaluation covers one dataset and welding setup; transfer to other materials, speeds or cameras remains untested.', 'The first-15-frame baseline requires a warm-up window, so strictly causal real-time prediction is not established.'] },
      { title: 'Repository and reproducibility', paragraphs: ['The public repository contains scripts, tests, report figures and commands for downloading data, extracting features, training and launching Streamlit. Follow its documented environment and pytest instructions.'] },
    ],
  },
  {
    slug: 'photonic-coupling-assembly-tolerance', label: 'Personal project · simulation', glance: [{ label: 'Problem', text: 'an edge coupler cannot be judged by nominal coupling alone: alignment and process variation affect whether it can be assembled reliably.' }, { label: 'What it contains', text: 'a scalar finite-difference mode solver with overlap, angular-spectrum propagation and Monte Carlo assembly-yield calculations for a modelled SiN inverse taper at 1550 nm.' }, { label: 'Result', text: 'The best modelled UHNA7 fibre-coupling loss is 0.43 dB at a 250 nm tip, with a 1 dB lateral misalignment radius of about 0.7 µm.' }], category: 'Optics', title: 'Photonic Coupling & Assembly Tolerance',
    description: 'A Python simulation study connecting SiN edge-coupler mode design, optical coupling, alignment tolerance and assembly yield.',
    stack: ['Photonics', 'Numerical Modelling', 'Monte Carlo', 'Python'], image: photonics.url,
    alt: 'Simulated optical intensity mode profile for a 250 nanometre SiN tip, plotted across micrometre coordinates.',
    caption: 'Simulated mode profile, 250 nm tip. Figure: Deep Punj / sipho-coupler-study. Scalar model, not an experimental measurement.',
    links: { github: 'https://github.com/deeppunj/sipho-coupler-study' },
    sections: [
      { title: 'Problem', paragraphs: ['An edge coupler cannot be judged by nominal coupling alone: alignment and process variation affect whether it can be assembled reliably. This study connects mode design to fibre-to-chip and chip-to-chip packaging trade-offs.'] },
      { title: 'Data or modelled system', paragraphs: ['A modelled silicon-nitride inverse taper in silica cladding is studied at 1550 nm. The reference setup uses 300 nm SiN thickness and refractive index 1.98. Tip width, placement offset, chip gap and process variation are simulation inputs, not measurements of fabricated devices.'] },
      { title: 'Implementation', paragraphs: ['A scalar finite-difference mode solver calculates guided modes. Overlap calculations estimate fibre coupling, angular-spectrum propagation estimates chip-to-chip sensitivity, and Monte Carlo sampling explores assembly yield. A Gaussian-process surrogate explores tip-width and thickness variation.', 'Separate scripts investigate an expanded-beam micro-optic relay and generate a test-chip design-of-experiments layout. The layout is a design output, not evidence of fabrication.'] },
      { title: 'Approach / workflow', paragraphs: ['Check the mode solver against an exact slab solution; sweep taper tips to examine mode size and coupling; vary lateral offset and gap; then sample placement and process assumptions to connect nominal design with packaging tolerance.', 'Explore a micro-optic relay as an alternative coupling arrangement. Its ray-based spot metrics must not be treated as a direct single-mode coupling-loss measurement.'] },
      { title: 'Evaluation', paragraphs: ['Repository tests compare selected calculations with analytical or known physics results. This offers numerical checks within the chosen model, not full-vector or experimental validation.', 'All loss and yield values are simulated under stated assumptions. Process distributions are illustrative and are not foundry characterisation data.'] },
      { title: 'Results', paragraphs: ['The best modelled UHNA7 fibre-coupling loss is 0.43 dB at a 250 nm tip. For two such tips, the simulated 1 dB lateral misalignment radius is about 0.7 µm.', 'Illustrative Monte Carlo assembly yield at a 1 dB specification is 96%, 56% and 19% for independent Gaussian placement offsets with standard deviations of 0.25, 0.5 and 1 µm per axis respectively (20,000 draws per setting). Yield is the fraction of simulated assemblies meeting the 1 dB coupling-loss limit. These are simulated yields, not measured manufacturing outcomes.', 'The coupler also sits at both ends of a small circuit, a Mach-Zehnder interferometer drawn with the open CORNERSTONE silicon nitride kit in gdsfactory and simulated in SAX. The simulated peaks are 12.06 and 12.25 nm apart, against 12.21 nm from the formula. The best transmission is -1.55 dB, and 0.86 dB of that loss comes from the two couplers. The circuit is laid out and simulated, not fabricated.'] },
      { title: 'Limitations', paragraphs: [], items: ['The scalar model omits full-vector polarisation effects, Fresnel reflections, substrate leakage, taper-transition loss and facet roughness.', 'Predictions near cutoff, especially below a 170 nm tip, are uncertain.', 'Process assumptions are illustrative; fabrication and measurement remain future work.', 'In this first version of the circuit the taper is narrower than the kit allows for part of its length, so the layout needs a correction before it could be made.'] },
      { title: 'Repository and reproducibility', paragraphs: ['The MIT-licensed public repository provides the environment, solver and study commands, tests, figures, layout generation and relay exploration. Its documented workflow includes Python 3.10+ and automated checks on Python 3.10 and 3.12.'] },
    ],
  },
  {
    slug: 'optical-design-lab', seoTitle: 'Optical Design Lab — Deep Punj, PhD',
    seoDescription: 'A small lens design tool that shows the physics behind each step.',
    category: 'Optics', title: 'Optical Design Lab', label: 'Personal project · simulation',
    description: 'A small lens design tool that shows the physics behind each step.',
    stack: ['Python', 'SciPy', 'PySide6'],
    image: 'https://raw.githubusercontent.com/deeppunj/optical-design-lab/main/demo_chromatic.png',
    alt: 'Focus position against wavelength for a single lens and a two-glass lens',
    caption: 'Focus position against wavelength for a single lens and a two-glass lens',
    links: { github: 'https://github.com/deeppunj/optical-design-lab' },
    sections: [
      { title: 'Problem', paragraphs: ['Glass bends blue light more than red, so a simple lens focuses each colour at a different distance. Lens designers correct this by combining glasses and then adjusting the curves until the image is sharp.'] },
      { title: 'Data', paragraphs: ['No measurements. The refractive index of each glass comes from its Sellmeier equation, for example N-BK7 and N-F2.'] },
      { title: 'Approach', paragraphs: ["The tool starts with paraxial matrices for focal length, image position and beam expanders. It then traces exact rays through each surface with Snell's law, which shows the aberrations that the matrices miss. An optimiser changes the radii and thicknesses to shrink the spot, while keeping the glass thick enough to be made. A desktop window lets you edit a lens and see the result."] },
      { title: 'Results', paragraphs: ['In the example, the focus of a single N-BK7 lens moves by 2.3 mm between 450 and 700 nm. Adding an N-F2 element reduces this to 0.2 mm. The ray tracer is checked against the open-source package Optiland, and 85 automated tests cover the calculations.'] },
      { title: 'Limits', paragraphs: [], items: ['Spherical surfaces only.', 'The optimiser finds the nearest good design, so it needs a sensible starting point.', 'It is a learning tool and does not replace commercial lens design software.'] },
      { title: 'Tools', paragraphs: ['Python (NumPy, SciPy, Matplotlib), PySide6, pytest, Optiland.'] },
    ],
  },
  {
    slug: 'healthcare-risk-prioritisation', label: 'Personal project · synthetic health records', glance: [{ label: 'Problem', text: 'when review capacity is limited, can historical records help prioritise patients who later receive a first chronic kidney disease diagnosis?' }, { label: 'What it contains', text: 'SQL cohorts and features in PostgreSQL on Synthea records, logistic regression and gradient boosting in scikit-learn with a time split, MLflow tracking and a local Streamlit dashboard.' }, { label: 'Result', text: 'on synthetic 2024–2025 test snapshots, the top 10% by risk score captures 37 of 75 future cases (≈ 49.3%).' }], category: 'Machine learning', title: 'Healthcare Risk Prioritisation',
    description: 'SQL cohorts and machine learning on synthetic health records: the top 10% of patients by risk score holds 49% of next year’s kidney-disease cases.',
    stack: ['PostgreSQL', 'SQL', 'scikit-learn', 'MLflow'], image: healthcare.url,
    alt: 'Study design showing two-year past-only feature windows, one-year outcomes, and earlier training versus later test snapshots.',
    caption: 'Temporal study design from Deep Punj / patient-finding-synthea. Records and evaluation are synthetic; not clinical validation.',
    links: { github: 'https://github.com/deeppunj/patient-finding-synthea' },
    sections: [
      { title: 'Problem', paragraphs: ['When review capacity is limited, can historical records help prioritise patients who later receive a first chronic kidney disease diagnosis? This is a synthetic-data ranking study, not a diagnostic system.'] },
      { title: 'Data or modelled system', paragraphs: ['Synthea-generated health records are loaded into PostgreSQL. SQL constructs annual snapshots for adults without prior CKD who visited in the preceding two years.', 'Each snapshot uses only the preceding two years for features; the outcome is a first CKD diagnosis in the following 12 months. No real patient records are used.'] },
      { title: 'Implementation', paragraphs: ['SQL builds cohorts and features; Python and scikit-learn fit logistic regression and gradient boosting; MLflow records experiments. A local Streamlit dashboard communicates ranking performance and review-capacity trade-offs.'] },
      { title: 'Approach / workflow', paragraphs: ['Construct snapshots from 2019–2025. Restrict predictors to information available before each snapshot, train on 2019–2023, and test on 2024–2025. The repository includes a no-leakage test.', 'Compare a transparent linear baseline with gradient boosting, then evaluate how many future cases fall within a feasible top-ranked review fraction.'] },
      { title: 'Evaluation', paragraphs: ['Rare outcomes make accuracy misleading. The evaluation uses precision–recall AUC, ROC AUC and case capture at fixed review capacity. The test data contains 13,769 snapshots and only 75 future diagnoses.', 'Average precision (called “PR-AUC” in the repository) is 0.030 for logistic regression and 0.028 for gradient boosting, against a 0.005 random baseline. This summarizes precision across recall levels; it is not necessarily trapezoidal PR-curve area.'] },
      { title: 'Results', paragraphs: ['On pooled synthetic 2024–2025 test snapshots, the top 10% (1,376 of 13,769 patient snapshots) captures 37 of 75 positive snapshots. Precision is 37 / 1,376 ≈ 2.7%; case capture is 37 / 75 ≈ 49.3%. These are snapshot-level counts, not necessarily distinct patients.', 'This illustrates a review-capacity versus case-capture trade-off. It does not establish clinical benefit, diagnose disease or provide calibrated clinical probabilities.'] },
      { title: 'Limitations', paragraphs: [], items: ['Synthetic records are cleaner and rule-generated; real-world transfer is unverified and no clinical validation is claimed.', 'Patients can recur across annual snapshots and time-split groups, so this is not an unseen-patient evaluation.', 'Model selection uses the reported test set, so it is not an untouched final holdout, and few positive outcomes add uncertainty.'] },
      { title: 'Repository and reproducibility', paragraphs: ['The public repository documents Synthea generation settings and seeds, PostgreSQL setup, a one-command pipeline, model tracking, dashboard launch and tests. Reproduction requires generated input data and the documented environment.'] },
    ],
  },
  {
    slug: 'fda-drug-shortages-analytics', label: 'Personal project · public FDA data', glance: [{ label: 'Problem', text: 'which therapeutic categories and manufacturers have the most FDA-listed US drug shortages, and how long have current listings been open?' }, { label: 'What it contains', text: 'a Power BI dashboard with Power Query preparation and separate DAX measures for active listings, affected drugs and days open, saved in the versionable Power BI Project format.' }, { label: 'Result', text: 'the dashboard compares categories, manufacturers, availability and posting years for an October 2026 public openFDA snapshot.' }], category: 'Analytics', title: 'FDA Drug Shortages Analytics',
    description: 'A Power BI dashboard of 1,141 active US drug-shortage listings (69 drugs) by category, manufacturer and how long they have been open.',
    stack: ['Power BI', 'Power Query', 'DAX', 'Data Visualisation'], image: fda.url,
    alt: 'Repository Power BI dashboard showing shortage listings by category, manufacturer, availability and posting year.',
    caption: 'Repository dashboard, October 2026 snapshot as reported by the author. Figure: Deep Punj; data: FDA/openFDA (public domain). Listings, distinct drugs and category-expanded rows are different counts. Days open depends on report refresh date.',
    links: { github: 'https://github.com/deeppunj/powerbi_fda_drug_shortages' },
    sections: [
      { title: 'Problem', paragraphs: ['Which therapeutic categories and manufacturers have the most FDA-listed US drug shortages, and how long have current listings been open? This descriptive dashboard organises a public snapshot into a readable analytical view.'] },
      { title: 'Data or modelled system', paragraphs: ['The repository describes an October 2026 openFDA Drug Shortages snapshot: 1,582 source records flattened into 2,386 rows, one per therapeutic category. The underlying FDA/openFDA data is public domain.', 'Category expansion means row totals are not distinct shortage listings. A listing is also not the same thing as a distinct drug.'] },
      { title: 'Implementation', paragraphs: ['Power Query handles loading and types. Preparation converts dates to ISO format, corrects availability typos and labels missing values as “Not reported”. The Power BI Project format keeps the report and semantic model in versionable text files.'] },
      { title: 'Approach / workflow', paragraphs: ['Use separate DAX measures: distinct shortage_id values filtered to Current for active listings; distinct generic_name values for affected drugs; and an average of days since initial posting across current shortage IDs.', 'Top N views compare categories and manufacturers, while availability and posting-year views provide context. The README describes a DataFolder parameter, but the shipped Power Query source uses a local path; users must edit that source path to load the included CSV.'] },
      { title: 'Evaluation', paragraphs: ['This is descriptive analytics, not predictive modelling. Interpretation depends on correct counting definitions, filtering and snapshot context and no forecast performance is claimed.', 'The days-open measure uses DATEDIFF with TODAY(), so it changes with report refresh date even when the CSV snapshot is unchanged. It measures the age of currently listed shortages, not their final resolved duration.'] },
      { title: 'Results', paragraphs: ['The implemented dashboard provides category, manufacturer, availability and posting-year comparisons, alongside distinct listing and drug counts. The genuine repository screenshot is retained with its October 2026 snapshot context.', 'Numerical screenshot values are snapshot outputs, not live totals. No numerical finding is presented here as a current real-time statistic.'] },
      { title: 'Limitations', paragraphs: [], items: ['FDA removes resolved shortages after approximately six months, so complete resolution times cannot be measured from this snapshot.', 'A drug may appear in multiple categories and listings, so category totals must not be summed as distinct drugs or listings.', 'The report is not a real-time shortage monitor.'] },
      { title: 'Repository and reproducibility', paragraphs: ['The public repository includes a CSV snapshot, Power BI report and model definitions, DAX measures and setup instructions. Open the PBIP in Power BI Desktop on Windows and edit the Shortages Power Query source path to your local included CSV; the README’s DataFolder parameter is not implemented in the shipped source.', 'A date table, star-schema model and drill-through detail page are documented next steps, not completed features. Source: open.fda.gov/apis/drug/drugshortages/.'] },
    ],
  },
  {
    slug: 'pilot-line-production-reporting', seoTitle: 'Pilot-Line Production Reporting: SQL, Power BI and Data Quality — Deep Punj, PhD', seoDescription: 'Case study: data-quality rules, a PostgreSQL star schema, SQL KPIs and a Power BI report for a simulated semiconductor pilot line of 609 lots.', category: 'Analytics', title: 'Pilot-Line Production Reporting', label: 'Personal project · simulated data',
    description: 'A reporting solution for a semiconductor pilot line, built the way a reporting business analyst works: from the business problem to KPIs, a star schema, data-quality checks, SQL, a Power BI report and a live dashboard.',
    stack: ['Power BI', 'SQL', 'PostgreSQL', 'Data quality', 'Streamlit'],
    image: 'https://raw.githubusercontent.com/deeppunj/fab-reporting-ba/main/docs/powerbi_report.png',
    alt: 'Power BI line overview report for the simulated pilot line.',
    caption: 'Power BI report: line overview. Simulated data.',
    links: { github: 'https://github.com/deeppunj/fab-reporting-ba', demo: 'https://fab-reporting-ba.streamlit.app' }, demoLabel: 'Live dashboard',
    glance: [
      { label: 'Problem', text: 'each team built its own Excel report from production exports, and nobody could say with confidence when lots would be ready.' },
      { label: 'What it contains', text: 'a business brief, a KPI dictionary with 12 KPIs, a Kimball star schema, Python data-quality rules, SQL KPI queries, a Power BI report with DAX measures and a Streamlit dashboard.' },
      { label: 'Result', text: 'the analysis finds the bottleneck (lithography) and a drifting etch tool, and logs all 89 faulty source records instead of dropping them.' },
    ],
    figures: [
      { image: 'https://raw.githubusercontent.com/deeppunj/fab-reporting-ba/main/docs/dashboard.png', alt: 'Streamlit dashboard for the simulated pilot line.', caption: 'Streamlit dashboard (live at fab-reporting-ba.streamlit.app). Simulated data.' },
      { image: 'https://raw.githubusercontent.com/deeppunj/fab-reporting-ba/main/docs/powerbi_report.png', alt: 'Power BI line overview report for the simulated pilot line.', caption: 'Power BI report: line overview. Simulated data.' },
    ],
    sections: [
      { title: 'Problem', paragraphs: ['Each team built its own Excel report from production (MES) exports: operations counted lots out per week, equipment tracked tool downtime and yield engineering kept its own list. Partners kept asking when their lots would be ready, and the line could not answer with confidence.'] },
      { title: 'Data', paragraphs: ['Real production data from a fab is never public, so the project simulates 609 lots with the structure of a real line: re-entrant routes, tool groups, planned and unplanned downtime, hot lots, holds and lot yield. The source export also contains deliberate data-quality problems that the pipeline has to catch.'] },
      { title: 'What the project contains', paragraphs: [], items: ['Business brief with stakeholders and user stories.', 'KPI dictionary (12 KPIs with formula, owner and target).', 'Kimball star schema with the grain of each table and a source-to-target mapping.', 'Python data-quality rules.', 'SQL KPI queries with CTEs and window functions.', 'Power BI report with relationships and DAX measures, including semi-additive WIP and time intelligence.', 'Streamlit dashboard.', 'Test plan that reconciles the dashboard with the SQL.'] },
      { title: 'What the reports show', paragraphs: ['Both problems below were planted in the simulated data, so the reports can be checked against a known answer.'], items: ['Lithography is the bottleneck: it causes 45% of all lot waiting time, at 75% utilization (the next highest tool group is at 51%).', 'Lots etched on ETCH-03 at step Etch 04 between 6 Jul and 2 Aug yielded 75.8%, against 86.1% for all other lots, while the other three etch tools stayed normal.', 'On-time delivery is 72.9% against an 85% target, with an average X-factor of 3.9: lots spend most of their time waiting, not being processed.', 'The source export had 89 bad rows (duplicates, unknown tools, impossible timestamps). All are logged on the dashboard.'] },
      { title: 'Recommendations', paragraphs: [], items: ['Protect lithography capacity first (maintenance outside peak arrival days, priority staffing).', 'Review ETCH-03 at Etch 04 and add a weekly per-tool yield check at that step.', 'Fix missing tool IDs and timestamp errors in the export at the source.'] },
      { title: 'Tools', paragraphs: ['Python (pandas, NumPy), PostgreSQL, SQL, Power BI (DAX), Streamlit, GitHub.'] },
    ],
  },
  {
    slug: 'belgian-electricity-prices', seoTitle: 'Belgian Electricity Price Forecast and Battery Dispatch — Deep Punj, PhD', seoDescription: 'Case study: a pipeline of ten years of Belgian prices and grid load, a day-ahead forecast that cuts error from 23.2 to 17.2 EUR/MWh, and a battery schedule.', category: 'Machine learning', title: 'Belgian Electricity Prices: Pipeline, Forecast and Battery', label: 'Personal project · public data',
    description: 'A data pipeline and a price forecast on ten years of Belgian electricity data, used to plan when a battery should charge and discharge.',
    stack: ['SQL', 'Databricks', 'Power BI', 'Forecasting', 'Python'],
    image: 'https://raw.githubusercontent.com/deeppunj/battery-dispatch-be/main/results/representative_dispatch_day.png',
    alt: 'Representative dispatch day: forecast Belgian day-ahead prices with the scheduled battery charge and discharge.',
    caption: 'One day of the battery schedule in the 2024 test.',
    links: { github: 'https://github.com/deeppunj/battery-dispatch-be' },
    glance: [
      { label: 'Problem', text: 'a battery earns money by charging when electricity is cheap and selling when it is expensive, but the plan has to be made before the prices are known.' },
      { label: 'What it contains', text: 'an extract-load-transform pipeline in PostgreSQL and the same pipeline in Databricks, a Power BI report, a machine-learning price forecast and a daily battery schedule.' },
      { label: 'Result', text: 'the forecast error drops from 23.2 to 17.2 EUR/MWh against a same-hour-yesterday forecast, tested on 2024 prices the model never saw.' },
    ],
    figures: [
      { image: 'https://raw.githubusercontent.com/deeppunj/battery-dispatch-be/main/powerBi/battery_dispatch_report.png', alt: 'Power BI report on hourly Belgian electricity price and grid load, 2015 to 2024.', caption: 'Power BI report on hourly Belgian price and grid load, 2015 to 2024. Data: ENTSO-E and Elia.' },
      { image: 'https://raw.githubusercontent.com/deeppunj/battery-dispatch-be/main/results/representative_dispatch_day.png', alt: 'Representative dispatch day: forecast Belgian day-ahead prices with the scheduled battery charge and discharge.', caption: 'One day of the battery schedule in the 2024 test.' },
    ],
    sections: [
      { title: 'Problem', paragraphs: ['A battery earns money by charging when electricity is cheap and selling when it is expensive, but the plan has to be made before the prices are known.'] },
      { title: 'Data', paragraphs: ['Belgian day-ahead hourly prices 2015 to 2024 from the ENTSO-E Transparency Platform (87,577 hourly records, no missing values or duplicate hours after cleaning) and Elia open data on the total load of the Belgian grid. About 500,000 rows in all.'] },
      { title: 'Pipeline', paragraphs: ['Python loads the raw price and load files into PostgreSQL unchanged; SQL builds clean hourly price and load tables and a joined table; a check compares the result with the file the notebooks use (87,577 rows, same first and last hour, same price total).', 'The same steps run in Databricks SQL as bronze, silver and gold tables, and the same check passes.', 'A one-page Power BI report reads the gold table: four key figures, average price by month and by hour, grid load against price, and negative-price hours by year.'] },
      { title: 'Forecast and battery', paragraphs: ['A gradient-boosting model forecasts tomorrow\'s prices from calendar features and past prices. Data split by time: train 2015 to 2022, validate 2023, test 2024.', 'Each day a linear optimiser plans a 2 MWh / 1 MW battery from the forecast only, and the plan is then settled at the real prices.'] },
      { title: 'Results', paragraphs: [], items: ['Price forecast error (mean absolute error) in 2024: 17.18 EUR/MWh, against 23.19 for the same-hour-yesterday forecast.', "All 366 daily battery plans in 2024 were solved and stayed within the battery's limits.", 'The PostgreSQL and Databricks pipelines both pass the same check: 87,577 hours, same first and last hour, same price total.'] },
      { title: 'Tools', paragraphs: ['Python (pandas, scikit-learn), PostgreSQL, SQL, Databricks SQL, Power BI (DAX), Git.'] },
    ],
  },
  {
    slug: 'aerial-vehicle-detection', seoTitle: 'Aerial Vehicle Detection — Deep Punj, PhD',
    seoDescription: 'Finding planes, ships and large vehicles in aerial photos, and measuring what happens when the camera flies higher.',
    category: 'Computer vision', title: 'Aerial Vehicle Detection', label: 'Personal project · public data',
    description: 'Finding planes, ships and large vehicles in aerial photos, and measuring what happens when the camera flies higher.',
    stack: ['Python', 'Ultralytics YOLO11', 'OpenCV', 'Streamlit', 'Google Colab'],
    image: 'https://raw.githubusercontent.com/deeppunj/aerial-vehicle-detection/main/results/09_predictions/P0170_1024_441.jpg',
    alt: 'Parked planes in an aerial photo, each with a detection box and a confidence score',
    caption: 'DOTA dataset, Wuhan University, academic use.',
    links: { github: 'https://github.com/deeppunj/aerial-vehicle-detection' },
    sections: [
      { title: 'Problem', paragraphs: ['Aerial photos are thousands of pixels wide and the objects in them are small. A detector has to find them, and it helps to know how coarse the pixels can get before it starts to miss them.'] },
      { title: 'Data', paragraphs: ['DOTA v1.0, a public set of aerial photos with hand-drawn boxes: 1,411 training photos and 458 validation photos. Three of its 15 classes are used: plane, ship and large vehicle.'] },
      { title: 'Approach', paragraphs: ['The photos are cut into 640 x 640 pixel tiles with 128 pixels of overlap, split by photo so that tiles from one photo never land in both training and validation. YOLO11n, the smallest YOLO11 model, is fine-tuned from its COCO weights on a Colab GPU. For a full photo the tiles are put back together and duplicate boxes are removed.'] },
      {
        title: 'Results', paragraphs: [],
        table: { headers: ['Class', 'Precision', 'Recall', 'mAP50'], rows: [['plane', '0.929', '0.912', '0.950'], ['ship', '0.924', '0.928', '0.966'], ['large vehicle', '0.889', '0.820', '0.895'], ['all', '0.914', '0.887', '0.937']] },
        afterTable: ['Validation tiles at confidence 0.25. Each tile takes 8.1 ms on a Colab GPU.'],
        subheading: 'What coarser pixels cost',
        figure: { image: 'https://raw.githubusercontent.com/deeppunj/aerial-vehicle-detection/main/results/12_pixel_size.png', alt: 'What coarser pixels cost', caption: 'What coarser pixels cost.' },
        subheadingParagraphs: ['Flying twice as high doubles the ground size of a pixel. On the same 300 tiles, recall drops by 1.4 points at twice the pixel size and by 9.0 points at four times (95% interval 6.1 to 12.5). Large vehicles suffer most, with a drop of 16 points at four times.'],
      },
      { title: 'Limits', paragraphs: [], items: ['The best model was picked on the validation photos and there is no separate test set, so the scores are a little optimistic.', 'The experiment only averages pixels. A real coarser camera adds blur and noise, so real losses could be larger.', 'Small objects are hard: recall for planes between 16 and 32 pixels is 0.42.'] },
      { title: 'Tools', paragraphs: ['Python, Ultralytics YOLO11, OpenCV, Streamlit, Google Colab.'] },
    ],
  },
  {
    slug: 'cookie-cats-ab-test', seoTitle: 'Cookie Cats A/B Test — Deep Punj, PhD',
    seoDescription: 'A mobile game moved its first waiting point. Did players still come back?',
    category: 'Analytics', title: 'Cookie Cats A/B Test', label: 'Personal project · public data',
    description: 'A mobile game moved its first waiting point. Did players still come back?',
    stack: ['Python', 'pandas', 'SciPy', 'Matplotlib', 'Streamlit'],
    image: 'https://raw.githubusercontent.com/deeppunj/cookie-cats-ab-test/main/results/retention_difference.png',
    alt: 'Difference in return rate after 1 day and 7 days, with 95% intervals',
    caption: 'Difference in return rate after 1 day and 7 days, with 95% intervals.',
    links: { github: 'https://github.com/deeppunj/cookie-cats-ab-test' },
    sections: [
      { title: 'Problem', paragraphs: ['In Cookie Cats, players reach gates where they must wait or pay to go on. The game company tested moving the first gate from level 30 to level 40.'] },
      { title: 'Data', paragraphs: ['90,189 players, assigned at random to one of the two versions: 44,700 with the gate at level 30 and 45,489 at level 40. Public data from the DataCamp project on Cookie Cats, a game by Tactile Entertainment.'] },
      { title: 'Approach', paragraphs: ['First the data is checked for missing values, duplicate players and an uneven split. Then the return rates are compared with a 95% interval and a two-proportion z-test, and checked a second way by shuffling the version labels 2,000 times.'] },
      {
        title: 'Results', paragraphs: [],
        table: { headers: ['Return after', 'Gate at 30', 'Gate at 40', 'Difference', '95% interval'], rows: [['1 day', '44.82%', '44.23%', '−0.59 points', '−1.24 to +0.06'], ['7 days', '19.02%', '18.20%', '−0.82 points', '−1.33 to −0.31']] },
        afterTable: ['After a week, about 373 fewer players came back with the later gate. The shuffle test agrees with the z-test (p = 0.0015 and p = 0.0016). For keeping players, the gate should stay at level 30.'],
      },
      { title: 'Limits', paragraphs: [], items: ['The split is slightly uneven (50.44% against 49.56%), more than chance would usually give. The data cannot show why, so it is reported next to the result.', 'There is no revenue data, so the test says nothing about income.'] },
      { title: 'Tools', paragraphs: ['Python (pandas, SciPy, Matplotlib), Streamlit.'] },
    ],
  },
  {
    slug: 'storm-loss-model', seoTitle: 'Tornado Losses in Texas — Deep Punj, PhD',
    seoDescription: 'How bad is a 1-in-100 tornado year, and can a small language model read the storm reports?',
    category: 'Machine learning', title: 'Tornado Losses in Texas', label: 'Personal project · public NOAA data',
    description: 'How bad is a 1-in-100 tornado year, and can a small language model read the storm reports?',
    stack: ['Python', 'pandas', 'SciPy', 'Monte Carlo simulation', 'Llama 3.2 through Ollama', 'Streamlit'],
    image: 'https://raw.githubusercontent.com/deeppunj/storm-loss-model/main/results/loss_curve.png',
    alt: 'Yearly tornado loss in Texas against return period, two model versions and 25 real years',
    caption: 'Yearly tornado loss in Texas against return period, two model versions and 25 real years.',
    links: { github: 'https://github.com/deeppunj/storm-loss-model' },
    sections: [
      { title: 'Problem', paragraphs: ['Most tornado years are mild and a few are very expensive. With only 25 years of records, the rare years have to be simulated.'] },
      { title: 'Data', paragraphs: ['NOAA Storm Events records for Texas, 2000 to 2024: 533 storm days with damage, $3.76 billion in total, not adjusted for inflation.'] },
      { title: 'Approach', paragraphs: ['The model draws the number of storm days in a year, draws the damage of each one, and repeats this for 100,000 years. Damage comes either from a fitted lognormal curve or from real storm days.'] },
      {
        title: 'Results', paragraphs: ['The two versions agree up to about a 1-in-5 year and then split. The fitted curve puts a 1-in-100 year at $374 million, while drawing real storm days gives $2,038 million. The reason is a single day: 20 October 2019 caused 53% of all the damage in 25 years.'],
        subheading: 'Reading 500 storm reports with a language model',
        subheadingParagraphs: ['Llama 3.2 3B runs locally and answers whether anyone was injured. The first prompt raised 104 false alarms. After 15 of them were read by hand, a stricter second prompt cut that to 2 and still found 124 of the 126 injuries written in the text.'],
      },
      { title: 'Limits', paragraphs: [], items: ['This is not an insurance catastrophe model: it has no buildings, policies or insurance terms.', 'The 1-in-100 value from real storm days is one event repeated, so it should not be read as an estimate.'] },
      { title: 'Tools', paragraphs: ['Python (pandas, SciPy), Monte Carlo simulation, Llama 3.2 through Ollama, Streamlit.'] },
    ],
  },
];
export const getProject = (slug: string) => PROJECTS.find(p => p.slug === slug);
/** Projects with a full case-study page; repository-only cards are excluded. */
export const CASE_STUDIES = PROJECTS.filter(p => p.hasCaseStudy !== false);
/** Old addresses from the previous site, permanently redirected to the matching study. */
export const LEGACY_PROJECT_SLUGS: Record<string, string> = {
  'project-two': 'photonic-coupling-assembly-tolerance',
  'battery-dispatch-belgian-electricity-prices': 'belgian-electricity-prices',
};
export const filterProjects = (category: Category) => category === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === category);

/** Homepage presentation overrides leave existing case studies and URLs unchanged. */
export type HomeProjectCard = Project & {
  provenance: string;
  categories: Exclude<Category, 'All'>[];
  credit?: string;
};
const HOME_CARD_ORDER = [
  'aerial-vehicle-detection',
  'laser-weld-defect-inspection',
  'pilot-line-production-reporting',
  'belgian-electricity-prices',
  'photonic-coupling-assembly-tolerance',
  'optical-design-lab',
  'cookie-cats-ab-test',
  'storm-loss-model',
  'healthcare-risk-prioritisation',
  'fda-drug-shortages-analytics',
];
const HOME_CARD_DETAILS: Record<string, Partial<Project> & { provenance: string; categories: Exclude<Category, 'All'>[]; credit?: string }> = {
  'aerial-vehicle-detection': {
    provenance: 'Public data', categories: ['Computer vision', 'Machine learning'],
    description: 'A small YOLO model finds planes, ships and large vehicles in aerial photos. It finds 89% of the objects in the validation photos, and 91% of its boxes are right. A second experiment measures how many objects it loses when the camera flies higher and the pixels get coarser.',
    stack: ['Python', 'YOLO11', 'OpenCV'], credit: 'Photo: DOTA dataset, Wuhan University',
  },
  'laser-weld-defect-inspection': {
    provenance: 'Public lab data', categories: ['Computer vision', 'Machine learning', 'Optics'],
    description: 'A thermal camera watches 97 real laser welds. The model catches 91% of the bad frames with 5.6% false alarms, and it is always tested on welds it has never seen.',
    stack: ['Python', 'scikit-learn', 'SHAP'],
  },
  'pilot-line-production-reporting': {
    provenance: 'Simulated data', categories: ['Analytics'],
    description: '609 simulated wafer lots with two problems planted in them: a lithography bottleneck and a weak etch tool. SQL measures, a Power BI report and a live dashboard show where the time and the yield go.',
    stack: ['SQL', 'PostgreSQL', 'Power BI'],
  },
  'belgian-electricity-prices': {
    provenance: 'Public data', categories: ['Machine learning', 'Analytics'], title: 'Belgian Electricity Prices',
    description: "Ten years of hourly Belgian prices go through a SQL pipeline into a next-day forecast, which then plans when a battery should charge. The average price error falls from 23.2 to 17.2 EUR/MWh compared with copying yesterday's prices.",
    stack: ['SQL', 'Databricks', 'Python'],
  },
  'photonic-coupling-assembly-tolerance': {
    provenance: 'Simulation', categories: ['Optics'], title: 'Photonic Coupling and Assembly Tolerance',
    description: 'How precisely does a photonic chip have to be placed? At 0.25 µm scatter 96% of the simulated chips pass. At 1 µm only 19% do. The case study lets you move the slider yourself.',
    stack: ['Python', 'Mode solver', 'Monte Carlo'],
  },
  'optical-design-lab': {
    provenance: 'Simulation', categories: ['Optics'],
    description: 'A lens design tool in Python with exact ray tracing, real glass data and an automatic optimiser. It shows how a second type of glass cuts the colour error of a lens from 2.3 mm to 0.2 mm.',
    stack: ['Python', 'SciPy', 'PySide6'],
  },
  'cookie-cats-ab-test': {
    provenance: 'Public data', categories: ['Analytics'],
    description: 'A mobile game moved its first waiting point from level 30 to level 40. Across 90,189 players, fewer came back after a week: 18.2% against 19.0%.',
    stack: ['Python', 'SciPy', 'Streamlit'],
  },
  'storm-loss-model': {
    provenance: 'Public NOAA data', categories: ['Machine learning', 'Analytics'],
    description: 'A simulation of 100,000 years estimates how bad a rare tornado year can be. A small language model, run locally, reads 500 storm reports, and its answers are checked against the official records.',
    stack: ['Python', 'Monte Carlo', 'Llama 3.2'],
  },
  'healthcare-risk-prioritisation': {
    provenance: 'Synthetic health records', categories: ['Machine learning'],
    description: 'If a clinic can only review one patient in ten, who should it be? The top 10% by risk score holds 49% of the kidney disease cases diagnosed in the following year.',
    stack: ['SQL', 'scikit-learn', 'MLflow'],
  },
  'fda-drug-shortages-analytics': {
    provenance: 'Public FDA data', categories: ['Analytics'], title: 'FDA Drug Shortages',
    description: 'A Power BI dashboard of 1,141 active US shortage listings, by drug category, manufacturer and how long each has been open.',
    stack: ['Power BI', 'DAX', 'Power Query'],
  },
};
export const HOME_PROJECT_CARDS: HomeProjectCard[] = HOME_CARD_ORDER.flatMap(slug => {
  const project = getProject(slug);
  const details = HOME_CARD_DETAILS[slug];
  return project && details ? [{ ...project, ...details, stack: (details.stack ?? project.stack).slice(0, 3) }] : [];
});
export const filterHomeProjectCards = (category: Category) => HOME_PROJECT_CARDS.filter(p => category === 'All' || p.categories.includes(category));
