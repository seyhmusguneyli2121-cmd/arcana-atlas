import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CARDS } from '../data/cards';
import { useSettings } from '../lib/settings';

export default function Encyclopedia() {
  const { t } = useSettings();
  const [q, setQ] = useState('');
  const [suit, setSuit] = useState('all');
  const [arcana, setArcana] = useState('all');

  const filtered = useMemo(() => {
    return CARDS.filter(c => {
      if (suit !== 'all' && c.suit !== suit) return false;
      if (arcana !== 'all' && c.arcana !== arcana) return false;
      if (q && !c.name.toLowerCase().includes(q.toLowerCase()) && !c.keywords.join(' ').toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, suit, arcana]);

  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft mb-4">{t('Card Encyclopedia', 'Kart Ansiklopedisi')}</h1>
      <div className="flex flex-wrap gap-2 mb-4">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('Search cards...', 'Kart ara...')} className="flex-1 min-w-[200px] bg-deep border border-gold/30 rounded px-3 py-2 text-cream" />
        <select value={arcana} onChange={e => setArcana(e.target.value)} className="bg-deep border border-gold/30 rounded px-3 py-2 text-cream">
          <option value="all">All arcana</option>
          <option value="major">Major</option>
          <option value="minor">Minor</option>
        </select>
        <select value={suit} onChange={e => setSuit(e.target.value)} className="bg-deep border border-gold/30 rounded px-3 py-2 text-cream">
          <option value="all">All suits</option>
          <option value="wands">Wands</option>
          <option value="cups">Cups</option>
          <option value="swords">Swords</option>
          <option value="pentacles">Pentacles</option>
        </select>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filtered.map(c => (
          <Link key={c.id} to={`/cards/${c.id}`} className="block bg-deep/40 border border-gold/20 rounded-lg p-2 hover:border-gold/50 transition text-center">
            <img src={c.image} alt={c.name} loading="lazy" className="w-full rounded" />
            <div className="text-xs text-cream/80 mt-1">{c.name}</div>
          </Link>
        ))}
      </div>
      <p className="text-cream/40 text-xs mt-4">{filtered.length} cards</p>
    </div>
  );
}