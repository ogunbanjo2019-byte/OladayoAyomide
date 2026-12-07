import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion.jsx';
import ContactCTA from '../components/ContactCTA.jsx';
import { faqs } from '../data/faqs.js';

export default function FAQ() {
  return (
    <main id="main-content">
      <section className="page-wrap pb-14 pt-16 sm:pb-20 sm:pt-24">
        <p className="eyebrow">FAQ</p>
        <div className="mt-7 grid gap-7 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
          <h1 className="display-title max-w-4xl">Before you send me <span className="serif-accent">a message.</span></h1>
          <p className="body-copy max-w-xl lg:justify-self-end">A few answers about the work I do, the tools I use, and how we can get started.</p>
        </div>
      </section>
      <section className="page-wrap section-pad pt-8 sm:pt-12">
        <div className="grid gap-12 lg:grid-cols-[.62fr_1.38fr] lg:gap-24">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-label"><span>01</span> / Questions</p>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-.05em]">Looking for a particular answer?</h2>
            <p className="mt-4 text-sm leading-7 text-muted">If your question isn’t listed, send it to me on WhatsApp.</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:text-coral">Contact me <ArrowRight size={15} aria-hidden="true" /></Link>
          </aside>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <section className="section-pad bg-white"><div className="page-wrap grid gap-10 md:grid-cols-2 md:items-center"><div><p className="section-label"><span>02</span> / Something else?</p><h2 className="font-display text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Ask me directly.</h2></div><div><p className="leading-7 text-muted">Tell me what you’re considering — a job, a collaboration, or a project — and I’ll reply with what you need to know.</p><Link to="/contact" className="button-primary mt-6">Go to Contact <ArrowRight size={16} aria-hidden="true" /></Link></div></div></section>
      <ContactCTA />
    </main>
  );
}
