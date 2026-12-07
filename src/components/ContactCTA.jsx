import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const whatsappUrl = 'https://wa.me/2349064532176';

export default function ContactCTA({ compact = false }) {
  if (compact) {
    return <Link to="/contact" className="button-primary">Contact me <ArrowUpRight size={16} aria-hidden="true" /></Link>;
  }

  return (
    <section className="bg-ink py-16 text-white sm:py-20">
      <div className="page-wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow mb-5 text-coral">Get in touch</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl">Have a role or project <span className="font-serif font-medium italic text-coral">in mind?</span></h2>
          <p className="mt-5 max-w-xl leading-7 text-white/70">Send me a WhatsApp message with a few details and I’ll get back to you.</p>
        </div>
        <a className="inline-flex shrink-0 items-center gap-3 rounded-full bg-coral px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-ink" href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp me <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper py-8">
      <div className="page-wrap flex flex-col gap-4 text-xs font-medium text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Ogunbanjo Oladayo Ayomide.</p>
        <p>Full-stack engineer · Project writer · Graphic designer</p>
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="font-semibold text-ink transition hover:text-coral">WhatsApp: +234 906 453 2176</a>
      </div>
    </footer>
  );
}
