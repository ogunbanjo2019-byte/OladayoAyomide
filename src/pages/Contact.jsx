import { useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import ContactCTA, { whatsappUrl } from '../components/ContactCTA.jsx';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const text = `Hello Ogunbanjo, my name is ${name}. ${message}`;
    window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main id="main-content">
      <section className="page-wrap pb-20 pt-16 sm:pb-28 sm:pt-24">
        <p className="eyebrow">Contact</p>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <h1 className="display-title max-w-4xl">Tell me what you need. <span className="serif-accent">Let’s talk.</span></h1>
          <p className="body-copy max-w-xl lg:justify-self-end">I’m open to full-stack roles, freelance work, and collaborations in Nigeria or remotely. Tell me what you’re working on.</p>
        </div>
      </section>

      <section className="page-wrap pb-24">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="section-label"><span>01</span> / WhatsApp</p>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-.05em]">Message me <span className="serif-accent">directly.</span></h2>
            <p className="mt-5 max-w-md leading-7 text-muted">Send a few lines about the role or project and when you need help. I’ll reply so we can talk through it.</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coral"><MessageCircle size={18} aria-hidden="true" /> Open WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 block text-sm font-semibold text-ink transition hover:text-coral">+234 906 453 2176</a>
            <div className="mt-10 flex gap-3 border-t border-line pt-7"><Check className="mt-0.5 shrink-0 text-coral" size={18} aria-hidden="true" /><p className="text-sm leading-7 text-muted">I’m interested in engineering, project writing, design, and work that brings more than one of those together.</p></div>
          </div>

          <div className="bg-white p-6 shadow-card sm:p-10">
            <p className="section-label"><span>02</span> / A message to start</p>
            <h2 className="font-display text-2xl font-semibold tracking-[-.04em] sm:text-3xl">What should I know?</h2>
            <p className="mt-3 text-sm leading-7 text-muted">Your note will open in WhatsApp, ready for you to review and send. This site doesn’t store it.</p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold text-ink">Your name</label>
                <input id="contact-name" name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className="w-full border border-line bg-paper px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-coral focus:ring-1 focus:ring-coral" />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold text-ink">Your message</label>
                <textarea id="contact-message" name="message" required rows="5" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="A few details about the role, project, or collaboration…" className="w-full resize-y border border-line bg-paper px-4 py-3.5 text-sm leading-7 text-ink outline-none transition placeholder:text-muted/70 focus:border-coral focus:ring-1 focus:ring-coral" />
              </div>
              <button type="submit" className="button-primary w-full sm:w-auto">Continue to WhatsApp <Send size={15} aria-hidden="true" /></button>
            </form>
          </div>
        </div>
      </section>

      <section className="section-pad bg-mist">
        <div className="page-wrap">
          <SectionHeading number="03" label="What happens next" title={<>A simple <span className="serif-accent">first conversation.</span></>}>
            We can talk about what needs doing, when you need it, and whether my experience suits the work.
          </SectionHeading>
          <div className="grid gap-0 border-y border-ink/10 md:grid-cols-3 md:divide-x md:divide-ink/10">
            {[['01', 'You send a message', 'Share the role or project and a little context.'], ['02', 'We talk through it', 'We discuss the goal, scope, and timing.'], ['03', 'We agree on next steps', 'If it feels right, we decide how to proceed.']].map(([number, title, text]) => (
              <article key={number} className="py-8 md:px-7 md:first:pl-0 md:last:pr-0"><span className="text-xs font-bold text-coral">{number}</span><h3 className="mt-5 font-display text-xl font-semibold">{title}</h3><p className="mt-2 text-sm leading-7 text-muted">{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
