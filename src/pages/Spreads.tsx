import { Link } from 'react-router-dom';
import { SPREADS } from '../data/spreads';
import { useSettings } from '../lib/settings';

export default function Spreads() {
  const { t } = useSettings();
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft mb-2">{t('Spreads', 'Açılımlar')}</h1>
      <p className="text-cream/60 mb-6">{t('Choose a spread to begin your reading.', 'Okumaya başlamak için bir açılım seçin.')}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SPREADS.map(s => (
          <Link key={s.id} to={`/spreads/${s.id}`} className="block bg-deep/60 border border-gold/20 rounded-xl p-4 hover:border-gold/50 transition">
            <div className="font-display text-lg text-gold-soft">{s.name}</div>
            <div className="text-xs text-cream/50 mt-1">{s.count} card{s.count !== 1 ? 's' : ''}</div>
            <div className="text-sm text-cream/70 mt-2">{s.description}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}