import { useParams, Link } from 'react-router-dom';
import { getCard } from '../data/cards';
import { isFavorite, toggleFavorite } from '../lib/storage';
import { getNote, setNote } from '../lib/storage';
import { useState } from 'react';

export default function CardDetail() {
  const { id } = useParams();
  const card = getCard(id || '');
  const [fav, setFav] = useState(isFavorite(id || ''));
  const [note, setNoteState] = useState(getNote(id || ''));
  if (!card) return <div className="text-cream">Card not found. <Link to="/cards" className="text-gold underline">Back</Link></div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={card.image} alt={card.name} className="w-48 md:w-64 rounded-xl border border-gold/40 shadow-lg mx-auto" />
        <div className="flex-1">
          <h1 className="font-display text-4xl text-gold-soft">{card.name}</h1>
          <p className="text-cream/60 mt-1">{card.arcana === 'major' ? 'Major Arcana' : `${card.suit} · ${card.rank}`} · {card.element} · {card.astrology}</p>
          <button onClick={() => { toggleFavorite(card.id); setFav(!fav); }} className="mt-3 px-3 py-1 rounded border border-gold/30 text-sm text-cream/80 hover:bg-violet/20">
            {fav ? '★ Favorited' : '☆ Favorite'}
          </button>
          <p className="text-cream/80 mt-4">{card.general}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {card.keywords.map(k => <span key={k} className="text-xs px-2 py-1 rounded bg-violet/20 text-gold-soft">{k}</span>)}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="bg-deep/60 border border-gold/20 rounded-xl p-4">
          <h3 className="font-display text-gold-soft mb-2">Upright</h3>
          <p className="text-cream/80 text-sm">{card.upright}</p>
        </div>
        <div className="bg-deep/60 border border-gold/20 rounded-xl p-4">
          <h3 className="font-display text-gold-soft mb-2">Reversed</h3>
          <p className="text-cream/80 text-sm">{card.reversed}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {[
          { title: 'Love & Relationships', text: card.love },
          { title: 'Career', text: card.career },
          { title: 'Money', text: card.money },
          { title: 'Personal Growth', text: card.growth },
        ].map(b => (
          <div key={b.title} className="bg-deep/60 border border-gold/20 rounded-xl p-4">
            <h3 className="font-display text-gold-soft mb-2">{b.title}</h3>
            <p className="text-cream/80 text-sm">{b.text}</p>
          </div>
        ))}
      </div>

      <div className="bg-deep/60 border border-gold/20 rounded-xl p-4 mt-4">
        <h3 className="font-display text-gold-soft mb-2">Symbols</h3>
        <p className="text-cream/80 text-sm">{card.symbols}</p>
        <h3 className="font-display text-gold-soft mt-4 mb-2">Related cards</h3>
        <div className="flex flex-wrap gap-2">
          {card.related.map(r => {
            const c = getCard(r);
            return c ? <Link key={r} to={`/cards/${r}`} className="text-sm text-gold-soft underline">{c.name}</Link> : null;
          })}
        </div>
      </div>

      <div className="bg-deep/60 border border-gold/20 rounded-xl p-4 mt-4">
        <h3 className="font-display text-gold-soft mb-2">Your notes</h3>
        <textarea value={note} onChange={e => { setNoteState(e.target.value); setNote(card.id, e.target.value); }} rows={4} className="w-full bg-night/60 border border-gold/20 rounded p-2 text-cream text-sm" />
      </div>
    </div>
  );
}