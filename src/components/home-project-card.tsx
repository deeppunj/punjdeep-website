import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { HomeProjectCard as Card } from '@/lib/projects';
import { cn } from '@/lib/utils';

type Layout = 'feature' | 'medium' | 'row';

function ProjectLinks({ project: p, className }: { project: Card; className?: string }) {
  const action = 'h-auto min-h-10 min-w-0 justify-start whitespace-normal p-0 text-left text-sm leading-relaxed';
  return <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-1', className)}>
    <Button asChild variant="link" className={action}><Link to="/projects/$slug" params={{ slug: p.slug }}>Case study</Link></Button>
    <Button asChild variant="ghost" className={cn(action, 'text-muted-foreground')}><a href={p.links.github} target="_blank" rel="noopener noreferrer">Code</a></Button>
    {p.links.demo && <Button asChild variant="link" className={action}><a href={p.links.demo} target="_blank" rel="noopener noreferrer">Live dashboard</a></Button>}
  </div>;
}

function ProjectTools({ project: p, className }: { project: Card; className?: string }) {
  return <ul className={cn('flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted-foreground', className)}>{p.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

function ProjectTitle({ project: p, className }: { project: Card; className?: string }) {
  return <h3 className={cn('text-2xl font-medium leading-tight', className)}><Link to="/projects/$slug" params={{ slug: p.slug }} className="hover:text-primary">{p.title}</Link></h3>;
}

function ProjectImage({ project: p, layout }: { project: Card; layout: Layout }) {
  const feature = layout === 'feature';
  return <div className={cn('min-w-0', layout === 'row' && 'w-full md:w-60')}>
    <Link to="/projects/$slug" params={{ slug: p.slug }} aria-label={`Case study: ${p.title}`} className={cn(
      'block overflow-hidden bg-plot-surface',
      feature ? 'aspect-[4/3] rounded-md' : 'aspect-[16/10] border border-border',
      layout === 'medium' && 'rounded-t-md border-b-0 p-3',
      layout === 'row' && 'p-1',
    )}>
      <img src={p.image} alt={p.alt} className={cn('h-full w-full', feature ? 'object-cover' : 'object-contain object-center')} loading="lazy" width="800" height={feature ? '600' : '500'} />
    </Link>
    {p.credit && <p className="mt-2 text-sm text-muted-foreground">{p.credit}</p>}
  </div>;
}

export function HomeProjectCard({ project: p, layout = 'row' }: { project: Card; layout?: Layout }) {
  if (layout === 'feature') return <article className="grid min-w-0 gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-10">
    <ProjectImage project={p} layout={layout} />
    <div className="min-w-0">
      <p className="section-label">{p.provenance}</p>
      <ProjectTitle project={p} className="mt-3 text-3xl sm:text-4xl" />
      <p className="mt-5 text-base leading-relaxed text-muted-foreground">{p.description}</p>
      <ProjectTools project={p} className="mt-5" />
      <ProjectLinks project={p} className="mt-5" />
    </div>
  </article>;

  if (layout === 'medium') return <article className="flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card transition-[transform,border-color] duration-200 hover:border-primary motion-safe:hover:-translate-y-[3px] motion-reduce:transform-none motion-reduce:transition-none">
    <ProjectImage project={p} layout={layout} />
    <div className="flex flex-1 flex-col p-6">
      <p className="section-label">{p.provenance}</p>
      <ProjectTitle project={p} className="mt-3" />
      <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">{p.description}</p>
      <ProjectTools project={p} className="mt-5" />
      <ProjectLinks project={p} className="mt-5 border-t border-border pt-4" />
    </div>
  </article>;

  return <article className="grid min-w-0 gap-5 border-t border-border py-6 md:grid-cols-[240px_minmax(0,1fr)_minmax(150px,auto)] md:items-center md:gap-6">
    <ProjectImage project={p} layout={layout} />
    <div className="min-w-0">
      <p className="section-label">{p.provenance}</p>
      <ProjectTitle project={p} className="mt-2 text-xl" />
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.description}</p>
    </div>
    <div className="min-w-0 md:w-44">
      <ProjectTools project={p} />
      <ProjectLinks project={p} className="mt-3" />
    </div>
  </article>;
}
