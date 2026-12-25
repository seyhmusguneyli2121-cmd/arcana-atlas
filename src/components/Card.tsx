import { useState } from 'react';
import type { TarotCard } from '../data/cards';

export default function Card({ card, reversed = false, size = 'md', flipped: controlled, onFlip }: {
  card: TarotCard;
  reversed?: boolean;
  size?: 'sm' | 'md' | 'lg';
  flipped?: boolean;
  onFlip?: () => void;
}) {
  const [internal, setInternal] = useState(false);
  const isFlipped = controlled !== undefined ? controlled : internal;
  const dims = size === 'sm' ? 'w-20 h-32' : size === 'lg' ? 'w-44 h-72' : 'w-28 h-44';

  return (
    <div className={`card-3d ${dims} cursor-pointer`} onClick={() => { if (controlled === undefined) setInternal(v => !v); onFlip?.(); }}>
      <div className={`card-inner relative w-full h-full ${isFlipped ? 'flipped' : ''}`}>
        <div className="card-face w-full h-full rounded-xl overflow-hidden border border-gold/40 shadow-lg bg-deep">
          <div className="w-full h-full flex items-center justify-center text-gold/40 text-3xl">✦</div>
        </div>
        <div className={`card-face w-full h-full rounded-xl overflow-hidden border border-gold/40 shadow-lg ${reversed ? 'rotate-180' : ''}`}>
          <img src={card.image} alt={card.name} loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}

export function CardBack({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'sm' ? 'w-20 h-32' : size === 'lg' ? 'w-44 h-72' : 'w-28 h-44';
  return (
    <div className={`${dims} rounded-xl border border-gold/40 shadow-lg bg-gradient-to-br from-violet/40 to-night flex items-center justify-center`}>
      <span className="text-gold text-3xl">✦</span>
    </div>
  );
}