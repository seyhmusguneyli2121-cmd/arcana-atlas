import { useState } from 'react';
import { CARDS } from '../data/cards';
import { useSettings } from '../lib/settings';

const questions = [
  { q: 'How many cards are in a tarot deck?', opts: ['52', '78', '108'], a: 1 },
  { q: 'Which suit is associated with fire?', opts: ['Cups', 'Swords', 'Wands'], a: 2 },
  { q: 'What does a reversed card usually suggest?', opts: ['Always bad luck', 'Blocked or internalized energy', 'A misprint'], a: 1 },
  { q: 'Which is a Major Arcana card?', opts: ['Three of Cups', 'The Fool', 'Knight of Swords'], a: 1 },
  { q: 'Celtic Cross uses how many cards?', opts: ['7', '10', '12'], a: 1 },
];

export default function Tests() {
  const { t } = useSettings();
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const score = answers.reduce((s, a, i) => s + (a === questions[i].a ? 1 : 0), 0);

  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft mb-4">{t('Tarot Tests', 'Tarot Testleri')}</h1>
      {!done ? (
        <div className="space-y-4">
          {questions.map((q, qi) => (
            <div key={qi} className="bg-deep/60 border border-gold/20 rounded-xl p-4">
              <p className="text-cream/90 mb-2">{qi + 1}. {q.q}</p>
              <div className="flex flex-wrap gap-2">
                {q.opts.map((o, oi) => (
                  <button key={oi} onClick={() => {
                    const next = [...answers]; next[qi] = oi; setAnswers(next);
                    if (next.filter(x => x !== undefined).length === questions.length) setDone(true);
                  }}
                    className={`px-3 py-1.5 rounded border text-sm ${answers[qi] === oi ? 'bg-violet/40 border-gold/50 text-gold-soft' : 'border-gold/30 text-cream/80 hover:bg-violet/20'}`}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center">
          <h2 className="font-display text-2xl text-gold-soft">Score: {score}/{questions.length}</h2>
          <button onClick={() => { setAnswers([]); setDone(false); }} className="mt-4 px-4 py-2 rounded border border-gold/30 text-cream/80 hover:bg-violet/20">Retry</button>
        </div>
      )}
      <p className="text-cream/40 text-xs mt-6">Deck has {CARDS.length} cards.</p>
    </div>
  );
}