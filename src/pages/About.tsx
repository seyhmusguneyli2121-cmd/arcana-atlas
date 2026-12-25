export default function About() {
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl text-gold-soft mb-4">About Arcana Atlas</h1>
      <p className="text-cream/80 mb-3">Arcana Atlas is a free, open-source tarot platform. It runs entirely in your browser. No account, no paid API, no tracking beyond local storage.</p>
      <h2 className="font-display text-xl text-gold-soft mt-4 mb-2">Credits</h2>
      <ul className="text-cream/80 text-sm space-y-1">
        <li>Card images: 1909 Rider-Waite-Smith deck by Pamela Colman Smith — public domain.</li>
        <li>Card data: Taro's Tarot (tarostarot.com), CC BY 4.0.</li>
        <li>Built with React, TypeScript, Vite, Tailwind.</li>
      </ul>
      <h2 className="font-display text-xl text-gold-soft mt-4 mb-2">License</h2>
      <p className="text-cream/80 text-sm">Code: MIT. Card data: CC BY 4.0. Card images: public domain.</p>
      <h2 className="font-display text-xl text-gold-soft mt-4 mb-2">Disclaimer</h2>
      <p className="text-cream/80 text-sm">Tarot is for reflection, entertainment and personal inquiry. It does not predict the future with certainty, diagnose health conditions, or guarantee financial outcomes.</p>
    </div>
  );
}