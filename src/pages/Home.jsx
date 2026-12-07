import { ArrowDownRight, ArrowRight, ArrowUpRight, Blocks, FileText, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import PortraitFrame from '../components/PortraitFrame.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { faqs } from '../data/faqs.js';
import { projects } from '../data/projects.js';
import ContactCTA from '../components/ContactCTA.jsx';

const disciplines = [
  { icon: Blocks, number: '01', title: 'Web development', text: 'React, Next.js, TypeScript, Tailwind CSS, Node.js, and Express. I work on both interfaces and the applications behind them.' },
  { icon: FileText, number: '02', title: 'Project writing', text: 'Proposals, reports, documentation, and product copy that make the work easier to understand.' },
  { icon: PenTool, number: '03', title: 'Graphic design', text: 'Digital graphics and layouts that help a message come through clearly.' },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="home-hero relative overflow-hidden px-5 py-20 sm:py-28 lg:py-32">
        <div className="page-wrap relative z-10 text-center">
          <p className="mx-auto inline-flex rounded-full border border-ink/10 bg-white/65 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-ink sm:text-xs">Full-stack engineer <span className="mx-2 text-coral">·</span> Project writer <span className="mx-2 text-coral">·</span> Graphic designer</p>
          <h1 className="mx-auto mt-8 max-w-5xl font-display text-5xl font-semibold leading-[.98] tracking-[-.065em] sm:text-7xl lg:text-[6.6rem]">Ogunbanjo<br className="hidden sm:block" /> Oladayo Ayomide</h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-ink/75 sm:text-xl sm:leading-8">I build web apps, write for projects, and design graphics. This is where I share the work and the ways we can work together.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/work" className="button-primary">See selected work <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link to="/contact" className="button-outline border-ink/25 bg-white/50">Contact me <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <p className="mt-6 text-xs font-semibold text-ink/65">Open to opportunities in Nigeria and remote roles internationally.</p>
        </div>
      </section>

      <section className="page-wrap -mt-6 pb-20 sm:-mt-10 sm:pb-24">
        <div className="grid overflow-hidden rounded-2xl bg-ink text-white shadow-card md:grid-cols-[.9fr_1.1fr]">
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/55">A bit about me</p>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">I like working across the whole idea.</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/70">From the first conversation to the finished interface, I bring development, writing, and design into the same room when the project needs it.</p>
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-coral">More about me <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <PortraitFrame className="h-[380px] w-full sm:h-[470px] md:h-full" />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="page-wrap">
          <SectionHeading number="01" label="What I work on" title={<>A mix of skills, <span className="serif-accent">used where they fit.</span></>}>
            The project sets the balance. Sometimes it is mostly code; sometimes the writing or visual design matters just as much.
          </SectionHeading>
          <div className="grid gap-0 border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
            {disciplines.map(({ icon: Icon, number, title, text }) => (
              <article key={number} className="px-0 py-8 md:px-7 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center justify-between"><span className="text-xs font-bold text-coral">{number}</span><Icon size={22} strokeWidth={1.6} className="text-coral" aria-hidden="true" /></div>
                <h3 className="mt-7 font-display text-xl font-semibold tracking-[-.04em] sm:text-2xl">{title}</h3>
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-wrap">
          <SectionHeading number="02" label="Selected work" title={<>A few links to <span className="serif-accent">the live work.</span></>}>
            Here are the project links I wanted to share. Open any one to see the current site.
          </SectionHeading>
          <div className="border-t border-ink/15">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
          <div className="mt-8 flex justify-end"><Link to="/work" className="inline-flex items-center gap-2 border-b border-ink pb-2 text-sm font-semibold transition hover:border-coral hover:text-coral">See the full project list <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section-pad bg-mist">
        <div className="page-wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="section-label"><span>03</span> / How I work</p>
            <h2 className="font-display text-4xl font-semibold leading-[1.07] tracking-[-0.055em] sm:text-5xl">First we talk. <span className="serif-accent">Then I get to work.</span></h2>
            <p className="mt-6 leading-7 text-muted">I start by finding out what you need and who it is for. Then we agree on the useful next step, whether that is a plan, a design, or a build.</p>
            <Link to="/contact" className="button-outline mt-8">Tell me about it <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="space-y-0">
            {[
              ['01', 'Tell me what you need', 'A role, a product idea, a document, or a visual. A short brief is a good start.'],
              ['02', 'We agree on the scope', 'We talk about the goal, timing, and the kind of help that makes sense.'],
              ['03', 'We keep things moving', 'I share progress and next steps as the work takes shape.'],
            ].map(([number, title, text]) => (
              <article key={number} className="grid grid-cols-[48px_1fr] gap-5 border-t border-ink/15 py-7 sm:grid-cols-[74px_1fr]">
                <span className="font-serif text-2xl italic text-coral">{number}</span>
                <div><h3 className="font-display text-xl font-semibold tracking-[-0.04em]">{title}</h3><p className="mt-2 max-w-xl text-sm leading-7 text-muted">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="page-wrap grid gap-10 lg:grid-cols-[.66fr_1.34fr] lg:gap-20">
          <div>
            <p className="section-label"><span>04</span> / FAQs</p>
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">Before you <span className="serif-accent">get in touch.</span></h2>
            <p className="mt-5 leading-7 text-muted">A few practical answers about the work and availability.</p>
            <Link to="/faq" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-coral">All questions <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <FaqAccordion items={faqs.slice(0, 3)} />
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
