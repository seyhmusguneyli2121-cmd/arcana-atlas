import { useState } from 'react';
import { useSettings } from '../lib/settings';

const articles = [
  { title: 'What is Tarot?', body: 'Tarot is a deck of 78 cards used for reflection, storytelling and self-inquiry. It is not a fixed prediction system; it is a mirror for your inner state.' },
  { title: 'Major vs Minor Arcana', body: 'The 22 Major Arcana describe big life themes and archetypes. The 56 Minor Arcana describe everyday situations across four suits: Wands, Cups, Swords and Pentacles.' },
  { title: 'The Four Suits', body: 'Wands (fire) — action, passion, creativity. Cups (water) — emotion, love, intuition. Swords (air) — thought, conflict, truth. Pentacles (earth) — body, money, craft.' },
  { title: 'Reversed Cards', body: 'A reversed card is not "bad". It can mean the energy is blocked, internalized, or needs a different approach. Read it as a question, not a verdict.' },
  { title: 'How to Read for Yourself', body: 'Set an intention, shuffle with focus, draw without overthinking, and journal your impressions before looking up meanings. Your first instinct matters.' },
  { title: 'Ethics of Tarot', body: 'Tarot should empower, not frighten. Avoid fatalistic claims, health diagnoses or financial guarantees. Offer possibilities and questions.' },
];

export default function Learn() {
  const { t } = useSettings();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft mb-4">{t('Learning Center', 'Öğrenme Merkezi')}</h1>
      <div className="space-y-3">
        {articles.map((a, i) => (
          <div key={a.title} className="bg-deep/60 border border-gold/20 rounded-xl">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left px-4 py-3 font-display text-gold-soft">
              {a.title}
            </button>
            {open === i && <p className="px-4 pb-4 text-cream/80 text-sm">{a.body}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}