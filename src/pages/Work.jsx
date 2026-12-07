import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ContactCTA from '../components/ContactCTA.jsx';
import { projects } from '../data/projects.js';

export default function Work() {
  return (
    <main id="main-content">
      <section className="page-wrap pb-14 pt-16 sm:pb-20 sm:pt-24">
        <p className="eyebrow">Selected work</p>
        <div className="mt-7 grid gap-7 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <h1 className="display-title max-w-4xl">A few projects and live sites <span className="serif-accent">I want to share.</span></h1>
          <p className="body-copy max-w-xl lg:justify-self-end">Here are the project links in my portfolio. Each opens the live site in a new tab. I’ll keep this list updated as I add more work.</p>
        </div>
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-5 text-[10px] font-bold uppercase tracking-[.18em] text-muted"><span><span className="mr-2 text-coral">05</span>Project links</span><span>Web · Hospitality · Design</span></div>
      </section>

      <section className="page-wrap pb-24">
        <div className="border-t border-ink/15">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
        <p className="mt-8 max-w-2xl text-xs leading-6 text-muted">To change a title, category, description, or URL, edit <code className="rounded bg-mist px-2 py-1 text-ink">src/data/projects.js</code>.</p>
      </section>

      <section className="section-pad bg-mist">
        <div className="page-wrap grid gap-9 md:grid-cols-2 md:items-end">
          <div><p className="section-label"><span>01</span> / A project of your own?</p><h2 className="font-display text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Tell me what you need help with.</h2></div>
          <div><p className="leading-7 text-muted">Whether it is a web build, project writing, graphics, or a mix, start by sharing the goal and timeline.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:text-coral">Get in touch <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
