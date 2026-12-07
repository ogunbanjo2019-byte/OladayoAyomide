import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PortraitFrame from '../components/PortraitFrame.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ContactCTA from '../components/ContactCTA.jsx';

const toolsets = [
  { title: 'Web development', intro: 'I build across the interface and server side.', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express'] },
  { title: 'Project writing', intro: 'I make project information easier to read and use.', items: ['Project proposals', 'Reports', 'Documentation', 'Product copy'] },
  { title: 'Graphic design', intro: 'I create digital visuals with a clear message.', items: ['Graphic design', 'Layout', 'Visual hierarchy', 'Presentation design'] },
];

export default function About() {
  return (
    <main id="main-content">
      <section className="page-wrap pb-20 pt-16 sm:pb-28 sm:pt-24">
        <p className="eyebrow">About me</p>
        <div className="mt-7 grid items-center gap-12 lg:grid-cols-[1.12fr_.88fr] lg:gap-20">
          <div>
            <h1 className="display-title max-w-4xl">I’m Ogunbanjo Oladayo Ayomide. <span className="serif-accent">Here’s what I do.</span></h1>
            <p className="body-copy mt-7 max-w-2xl">I’m a full-stack engineer, project writer, and graphic designer. I work on web products and the writing and visuals that help make them clear.</p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">I enjoy learning how a project fits together: what it needs to do, what people need to understand, and how it should look and feel. That perspective is why my work spans a few disciplines.</p>
            <Link to="/contact" className="button-primary mt-8">Talk about a role or project <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <PortraitFrame className="h-[390px] w-[75%] max-w-[380px] justify-self-center sm:h-[490px] lg:justify-self-end" />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="page-wrap grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
          <div><p className="section-label"><span>01</span> / A little about my approach</p><h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-.05em] sm:text-5xl">I like to know what the work is <span className="serif-accent">for.</span></h2></div>
          <div className="space-y-6 text-base leading-8 text-muted sm:text-lg">
            <p>Before I start, I want to understand the goal and the people the work is meant to help. That keeps choices around layout, code, language, and visuals connected to something practical.</p>
            <p>Some projects call mainly for engineering. Others need help with a written brief or a graphic. When the work needs more than one of those, I can bring them together.</p>
            <p>I prefer clear plans, regular updates, and honest conversations about what is in scope. If that sounds like the way you like to work, send me a message.</p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-wrap">
          <SectionHeading number="02" label="My toolkit" title={<>The tools and skills I <span className="serif-accent">work with.</span></>}>
            No score bars here. These are the areas I can contribute to; the project determines which ones we use.
          </SectionHeading>
          <div className="grid gap-0 border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
            {toolsets.map(({ title, intro, items }, index) => (
              <article key={title} className="px-0 py-8 md:px-7 md:py-8 md:first:pl-0 md:last:pr-0">
                <span className="text-xs font-bold text-coral">0{index + 1}</span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-.04em] sm:text-2xl">{title}</h3>
                <p className="mt-3 min-h-[56px] text-sm leading-7 text-muted">{intro}</p>
                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2" aria-label={`${title} skills`}>
                  {items.map((item) => <li key={item} className="border-b border-ink/20 py-1 text-xs font-medium text-ink/80">{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink text-white">
        <div className="page-wrap">
          <SectionHeading number="03" label="Working together" title={<>What you can expect <span className="font-serif font-medium italic text-coral">from me.</span></>} inverted>
            Every role and project is different, but a few working basics matter in all of them.
          </SectionHeading>
          <div className="grid gap-0 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-white/15">
            {[['01', 'Clear communication', 'Agree on the brief and keep each other up to date.'], ['02', 'Practical decisions', 'Choose the right level of detail and technology for the need.'], ['03', 'Respect for the work', 'Give the writing, design, and build the attention they each need.']].map(([num, title, text]) => (
              <article key={num} className="py-8 md:px-7 md:first:pl-0 md:last:pr-0"><span className="font-serif text-2xl italic text-coral">{num}</span><h3 className="mt-5 font-display text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-white/65">{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad"><div className="page-wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div className="max-w-3xl"><p className="section-label"><span>04</span> / Next step</p><h2 className="font-display text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Looking for a full-stack engineer or creative collaborator?</h2><p className="mt-4 leading-7 text-muted">Tell me what you are working on and what kind of help you need.</p></div><Link to="/contact" className="button-outline shrink-0">Contact me <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
      <ContactCTA />
    </main>
  );
}
