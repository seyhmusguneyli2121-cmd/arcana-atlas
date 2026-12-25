import { Link } from 'react-router-dom';
import { CARDS } from '../data/cards';
import { useSettings } from '../lib/settings';

export default function Home() {
  const { t } = useSettings();
  const featured = CARDS[0];
  return (
    <div>
      <section className="text-center py-10">
        <h1 className="font-display text-5xl md:text-6xl text-gold-soft mb-3">Arcana Atlas</h1>
        <p className="text-cream/70 text-lg max-w-2xl mx-auto">
          {t('A modern tarot platform for reflection, storytelling and self-inquiry. 78 cards, 16 spreads, no paid APIs.',
             'Yansıma, hikaye anlatımı ve öz sorgulama için modern bir tarot platformu. 78 kart, 16 açılım, ücretli API yok.')}
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link to="/daily" className="px-5 py-2.5 rounded-lg bg-violet/40 border border-gold/40 text-gold-soft hover:bg-violet/60">Daily Card</Link>
          <Link to="/spreads" className="px-5 py-2.5 rounded-lg border border-gold/40 text-cream/90 hover:bg-violet/20">Explore Spreads</Link>
          <Link to="/cards" className="px-5 py-2.5 rounded-lg border border-gold/40 text-cream/90 hover:bg-violet/20">Card Encyclopedia</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-4 mt-6">
        {[
          { title: '78 Cards', desc: 'Full Rider-Waite-Smith deck with meanings, keywords and symbolism.' },
          { title: '16 Spreads', desc: 'From a single daily card to the Celtic Cross and beyond.' },
          { title: 'Private', desc: 'Your readings stay in your browser. No account required.' },
        ].map(f => (
          <div key={f.title} className="bg-deep/60 border border-gold/20 rounded-xl p-5">
            <div className="font-display text-xl text-gold-soft">{f.title}</div>
            <p className="text-sm text-cream/70 mt-2">{f.desc}</p>
          </div>
        ))}
      </section>
      <section className="mt-10 text-center">
        <h2 className="font-display text-2xl text-gold-soft mb-3">Card of the moment</h2>
        <div className="inline-block">
          <img src={featured.image} alt={featured.name} className="w-32 rounded-lg border border-gold/40" />
          <div className="mt-2 text-cream/80">{featured.name}</div>
        </div>
      </section>
    </div>
  );
}