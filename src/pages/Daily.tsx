import { useMemo } from 'react';
import { CARDS } from '../data/cards';
import { useSettings } from '../lib/settings';
import Card from '../components/Card';

export default function Daily() {
  const { t } = useSettings();
  const card = useMemo(() => {
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    return CARDS[seed % CARDS.length];
  }, []);
  const reversed = useMemo(() => {
    const d = new Date();
    return (d.getDate() + d.getMonth()) % 2 === 0;
  }, []);
  return (
    <div className="max-w-xl mx-auto text-center">
      <h1 className="font-display text-3xl text-gold-soft mb-2">{t('Card of the Day', 'Günün Kartı')}</h1>
      <p className="text-cream/60 mb-6">{new Date().toDateString()}</p>
      <div className="flex justify-center mb-4">
        <Card card={card} reversed={reversed} size="lg" flipped />
      </div>
      <h2 className="font-display text-2xl text-gold-soft">{card.name}{reversed ? ' (reversed)' : ''}</h2>
      <p className="text-cream/80 mt-3">{reversed ? card.reversed : card.upright}</p>
      <div className="bg-deep/60 border border-gold/20 rounded-xl p-4 mt-4 text-left text-sm text-cream/80">
        <div><strong>Love:</strong> {card.love}</div>
        <div className="mt-2"><strong>Career:</strong> {card.career}</div>
        <div className="mt-2"><strong>Advice:</strong> {card.growth}</div>
      </div>
    </div>
  );
}