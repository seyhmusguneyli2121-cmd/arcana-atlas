import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CARDS } from '../data/cards';
import { getSpread } from '../data/spreads';
import { interpret } from '../lib/interpret';
import type { Drawn } from '../lib/interpret';
import { addJournal } from '../lib/storage';
import Card from '../components/Card';

function shuffle<T>(arr: T[]): T[] { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export default function SpreadRun() {
  const { id } = useParams();
  const navigate = useNavigate();
  const spread = getSpread(id || '');
  const [customPositions, setCustomPositions] = useState<string[]>([]);
  const [deck, setDeck] = useState<string[]>(() => shuffle(CARDS.map(c => c.id)));
  const [selected, setSelected] = useState<{ cardId: string; reversed: boolean }[]>([]);
  const [speed, setSpeed] = useState(1);
  const [sound, setSound] = useState(false);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => { setDeck(shuffle(CARDS.map(c => c.id))); setSelected([]); setSaved(false); }, [id]);

  const count = id === 'custom' ? customPositions.length : (spread?.count || 0);
  const positions = id === 'custom'
    ? customPositions.map((l, i) => ({ key: 'c' + i, label: l, hint: '' }))
    : (spread?.positions || []);

  const drawn: Drawn[] = selected.map((s, i) => ({
    position: positions[i]?.key || 'pos',
    card: CARDS.find(c => c.id === s.cardId)!,
    reversed: s.reversed,
  }));

  const interpretation = useMemo(() => {
    if (selected.length < count || count === 0) return '';
    const sp = spread || { id: 'custom', name: 'Custom Spread', description: '', count, positions };
    return interpret(sp as any, drawn, spread?.topic || 'general');
  }, [selected, count]);

  function pick(cardId: string) {
    if (selected.length >= count) return;
    setDeck(d => d.filter(x => x !== cardId));
    setSelected(s => [...s, { cardId, reversed: Math.random() < 0.5 }]);
    if (sound) beep();
  }
  function reset() {
    setDeck(shuffle(CARDS.map(c => c.id)));
    setSelected([]);
    setSaved(false);
  }
  function undo() {
    if (!selected.length) return;
    const last = selected[selected.length - 1];
    setSelected(s => s.slice(0, -1));
    setDeck(d => shuffle([...d, last.cardId]));
  }

  function save() {
    if (!interpretation) return;
    addJournal({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      spreadId: id || 'custom',
      spreadName: spread?.name || 'Custom Spread',
      cards: selected.map((s, i) => ({ position: positions[i]?.key || 'pos', cardId: s.cardId, reversed: s.reversed })),
      interpretation,
      note,
    });
    setSaved(true);
  }

  if (!spread && id !== 'custom') {
    return <div className="text-cream">Spread not found. <button onClick={() => navigate('/spreads')} className="text-gold underline">Back</button></div>;
  }

  // custom setup
  if (id === 'custom' && customPositions.length === 0) {
    return (
      <div>
        <h1 className="font-display text-3xl text-gold-soft mb-4">Custom Spread</h1>
        <p className="text-cream/70 mb-4">Define positions (one per line), then draw.</p>
        <textarea className="w-full bg-deep border border-gold/30 rounded p-3 text-cream" rows={6}
          placeholder="Past&#10;Present&#10;Future&#10;Advice"
          onChange={e => setCustomPositions(e.target.value.split('\n').map(s => s.trim()).filter(Boolean))} />
        <p className="text-xs text-cream/50 mt-2">{customPositions.length} positions defined. Start typing above.</p>
      </div>
    );
  }

  const fanCount = deck.length;

  return (
    <div>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h1 className="font-display text-2xl md:text-3xl text-gold-soft">{spread?.name || 'Custom Spread'}</h1>
        <div className="flex items-center gap-3 text-sm">
          <label className="flex items-center gap-1 text-cream/70">Speed
            <input type="range" min={0.5} max={2} step={0.5} value={speed} onChange={e => setSpeed(Number(e.target.value))} />
          </label>
          <label className="flex items-center gap-1 text-cream/70">
            <input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> Sound
          </label>
          <button onClick={undo} className="px-3 py-1 rounded border border-gold/30 text-cream/80 hover:bg-violet/20">Undo</button>
          <button onClick={reset} className="px-3 py-1 rounded border border-gold/30 text-cream/80 hover:bg-violet/20">Reset</button>
        </div>
      </div>
      <p className="text-cream/60 mb-4">{spread?.description}</p>

      {/* positions */}
      <div className="grid gap-3 mb-6" style={{ gridTemplateColumns: `repeat(${Math.min(positions.length, 6)}, minmax(0,1fr))` }}>
        {positions.map((pos, i) => {
          const d = selected[i];
          return (
            <div key={pos.key} className="flex flex-col items-center gap-1">
              <div className="text-xs text-gold/80 text-center">{pos.label}</div>
              {d ? (
                <div style={{ transition: `all ${0.6 / speed}s ease` }}>
                  <Card card={CARDS.find(c => c.id === d.cardId)!} reversed={d.reversed} size="sm" flipped />
                </div>
              ) : (
                <div className="w-20 h-32 rounded-xl border-2 border-dashed border-gold/30 flex items-center justify-center text-gold/30 text-2xl">?</div>
              )}
            </div>
          );
        })}
      </div>

      {/* fan */}
      {selected.length < count && (
        <div className="relative h-40 md:h-48 mb-6 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 flex justify-center">
            {deck.map((cid, i) => {
              const angle = (i / (fanCount - 1 || 1) - 0.5) * 70;
              const lift = Math.abs(angle) * 0.3;
              return (
                <button key={cid} onClick={() => pick(cid)}
                  className="absolute bottom-0 transition-transform hover:-translate-y-6"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-${lift}px)`,
                    transformOrigin: 'bottom center',
                    left: `calc(50% + ${(i - fanCount / 2) * 1.6}px)`,
                    zIndex: i,
                  }}>
                  <div className="w-12 h-20 md:w-16 md:h-24 rounded-lg border border-gold/40 bg-gradient-to-br from-violet/40 to-night shadow flex items-center justify-center text-gold/60 text-lg">✦</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <p className="text-center text-cream/50 text-sm mb-6">
        {selected.length < count ? `Pick ${count - selected.length} more card(s) from the fan.` : 'All cards drawn.'}
      </p>

      {/* interpretation */}
      {interpretation && (
        <div className="bg-deep/60 border border-gold/20 rounded-xl p-5 mb-6">
          <pre className="whitespace-pre-wrap font-sans text-cream/90 text-sm leading-relaxed">{interpretation}</pre>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={save} disabled={saved} className="px-4 py-2 rounded bg-violet/40 border border-gold/30 text-gold-soft hover:bg-violet/60 disabled:opacity-50">
              {saved ? 'Saved to journal' : 'Save reading'}
            </button>
            <button onClick={() => {
              const blob = new Blob([interpretation], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a'); a.href = url; a.download = 'reading.txt'; a.click(); URL.revokeObjectURL(url);
            }} className="px-4 py-2 rounded border border-gold/30 text-cream/80 hover:bg-violet/20">Export text</button>
          </div>
          <div className="mt-3">
            <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Your notes..." className="w-full bg-night/60 border border-gold/20 rounded p-2 text-cream text-sm" rows={3} />
          </div>
        </div>
      )}
    </div>
  );
}

function beep() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 660; g.gain.value = 0.05;
    o.start(); o.stop(ctx.currentTime + 0.08);
  } catch {}
}