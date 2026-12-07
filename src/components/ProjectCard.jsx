import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="group border-b border-ink/15">
      <a href={project.url} target="_blank" rel="noreferrer" className="grid gap-4 py-6 transition-colors sm:grid-cols-[68px_1fr_auto] sm:items-center sm:gap-8 sm:py-8" aria-label={`Open ${project.name} in a new tab`}>
        <span className="font-serif text-xl italic text-coral">{project.number}</span>
        <span>
          <span className="block font-display text-2xl font-semibold tracking-[-0.045em] transition group-hover:text-coral sm:text-3xl">{project.name}</span>
          <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">{project.category}</span>
        </span>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition group-hover:text-coral">Open live site <ArrowUpRight size={16} aria-hidden="true" /></span>
      </a>
    </article>
  );
}
