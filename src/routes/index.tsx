import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ProtectedEmail } from '@/components/protected-email';
import { ContactSection, ExperienceSection, WritingSection } from '@/components/portfolio-sections';
import { CATEGORIES, filterHomeProjectCards, type Category } from '@/lib/projects';
import { HomeProjectCard } from '@/components/home-project-card';
import { CV_LINK, pageHead, SOCIAL } from '@/lib/site-content';

const OctScan = lazy(() => import('@/components/OctScan'));

function OctScanFallback() {
  return <div className="min-h-[700px] rounded-md bg-card" aria-hidden="true" />;
}

export const Route = createFileRoute('/')({
  staticData: { sitemap: true },
  head: () => pageHead('Deep Punj, PhD | Optical Engineer and Data Scientist', 'Physicist and optical engineer in Ghent. Ten public projects in computer vision, machine learning, SQL and reporting, each with its limits stated.', '/'),
  component: Index,
});
function Index() {
  const [category, setCategory] = useState<Category>('All');
  const projects = filterHomeProjectCards(category);
  const feature = projects[0];
  return <><main id="main">
    <section className="page-width pb-4 pt-8 sm:pb-6 sm:pt-10" aria-labelledby="intro-title">
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <h1 id="intro-title" className="editorial-title max-w-4xl text-balance text-[2.4rem] leading-[1.12] lg:text-[3.25rem] lg:leading-[1.1]">I build optical systems and work out what their data is saying.</h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">I'm Deep Punj, a physicist and optical engineer at Ghent University. I independently designed and built an in vivo retinal photoporation system there, combining an OCT system with two nanosecond lasers, and I write the Python programs that control the lab's cameras and stages and analyze its images.</p>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">My public projects cover computer vision, machine learning, SQL and reporting. I'm looking for data scientist, data analyst and optical engineering roles, and I'm ready to move.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3"><Button asChild size="lg" className="px-5"><a {...CV_LINK}>Download CV</a></Button><ProtectedEmail variant="outline" className="[&>button]:px-5" /><div className="flex shrink-0 items-center gap-3"><a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary">LinkedIn <ArrowUpRight className="size-4" aria-hidden/></a><a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary">GitHub <ArrowUpRight className="size-4" aria-hidden/></a></div></div>
        </div>
        <div className="mt-8 min-h-[700px] min-w-0 lg:mt-0">
          <ClientOnly fallback={<OctScanFallback />}>
            <Suspense fallback={<OctScanFallback />}><OctScan /></Suspense>
          </ClientOnly>
        </div>
      </div>
    </section>
    <section id="projects" className="page-width scroll-mt-28 section-space pt-12 md:pt-16" aria-labelledby="projects-title">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-5 sm:flex sm:justify-between"><div className="min-w-0"><h2 id="projects-title" className="editorial-title mt-4 text-4xl sm:text-5xl">Ten projects, all with public code</h2><p className="mt-5 max-w-[68ch] leading-relaxed text-muted-foreground">Each one is a personal project. The label says where the data comes from, and every case study ends with what the project cannot show.</p></div><span className="shrink-0 text-sm text-muted-foreground" aria-live="polite">{projects.length} projects</span></div>
      <p className="mt-8 text-base text-muted-foreground">Show</p>
      <div className="mb-8 mt-2 flex flex-wrap gap-2" role="group" aria-label="Filter projects by primary discipline">{CATEGORIES.map(c => <Button key={c} variant={category === c ? 'default' : 'ghost'} aria-pressed={category === c} onClick={() => setCategory(c)} className="h-10">{c}</Button>)}</div>
      {category === 'All' ? <div>
        {feature && <HomeProjectCard project={feature} layout="feature" />}
        <div className="mt-10 grid gap-8 md:grid-cols-2">{projects.slice(1, 3).map(p => <HomeProjectCard key={p.slug} project={p} layout="medium" />)}</div>
        <div className="mt-10 border-b border-border">{projects.slice(3).map(p => <HomeProjectCard key={p.slug} project={p} layout="row" />)}</div>
      </div> : <div className="border-b border-border">{projects.map(p => <HomeProjectCard key={p.slug} project={p} layout="row" />)}</div>}
    </section>
    <ExperienceSection/><WritingSection/>
  </main><ContactSection/></>;
}
