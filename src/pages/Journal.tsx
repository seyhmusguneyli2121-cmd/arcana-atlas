import { useState } from 'react';
import { getJournal, removeJournal } from '../lib/storage';
import { getCard } from '../data/cards';
import { useSettings } from '../lib/settings';

export default function Journal() {
  const { t } = useSettings();
  const [entries, setEntries] = useState(getJournal());
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft mb-4">{t('Tarot Journal', 'Tarot Günlüğü')}</h1>
      {entries.length === 0 && <p className="text-cream/60">No saved readings yet.</p>}
      <div className="space-y-4">
        {entries.map(e => (
          <div key={e.id} className="bg-deep/60 border border-gold/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="font-display text-gold-soft">{e.spreadName}</div>
              <div className="text-xs text-cream/50">{new Date(e.date).toLocaleString()}</div>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {e.cards.map(c => {
                const card = getCard(c.cardId);
                return card ? <span key={c.position} className="text-xs px-2 py-1 rounded bg-violet/20 text-cream/80">{card.name}{c.reversed ? ' (rev)' : ''}</span> : null;
              })}
            </div>
            <pre className="whitespace-pre-wrap text-xs text-cream/70 max-h-40 overflow-auto">{e.interpretation}</pre>
            {e.note && <p className="text-sm text-cream/60 mt-2 italic">{e.note}</p>}
            <button onClick={() => { removeJournal(e.id); setEntries(getJournal()); }} className="mt-2 text-xs text-red-300/70 hover:text-red-300">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}