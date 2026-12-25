import { Link } from 'react-router-dom';
import { getFavorites } from '../lib/storage';
import { getCard } from '../data/cards';
import { useSettings } from '../lib/settings';

export default function Favorites() {
  const { t } = useSettings();
  const favs = getFavorites().map(getCard).filter(Boolean);
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft mb-4">{t('Favorite Cards', 'Favori Kartlar')}</h1>
      {favs.length === 0 && <p className="text-cream/60">No favorites yet. Star a card in the encyclopedia.</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {favs.map(c => c && (
          <Link key={c.id} to={`/cards/${c.id}`} className="block bg-deep/40 border border-gold/20 rounded-lg p-2 hover:border-gold/50 transition text-center">
            <img src={c.image} alt={c.name} loading="lazy" className="w-full rounded" />
            <div className="text-xs text-cream/80 mt-1">{c.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}