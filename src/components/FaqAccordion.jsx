import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-ink/12 border-y border-ink/12">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;
        return (
          <article key={item.question} className="py-5 sm:py-6">
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? -1 : index)} className="flex w-full items-start justify-between gap-5 text-left">
                <span className="flex items-start gap-4 text-base font-semibold leading-7 sm:text-lg"><span className="mt-1 text-xs font-bold text-coral">0{index + 1}</span>{item.question}</span>
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? 'bg-coral text-white' : 'bg-ink/5 text-ink'}`} aria-hidden="true">
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
            </h3>
            {isOpen && <div id={answerId} className="max-w-3xl pb-2 pl-8 pt-4 text-sm leading-7 text-muted sm:pl-10 sm:text-base">{item.answer}</div>}
          </article>
        );
      })}
    </div>
  );
}
