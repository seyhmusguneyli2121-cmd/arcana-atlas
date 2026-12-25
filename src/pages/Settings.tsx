import { useSettings } from '../lib/settings';

export default function Settings() {
  const { theme, lang, toggleTheme, toggleLang } = useSettings();
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl text-gold-soft mb-4">Settings</h1>
      <div className="bg-deep/60 border border-gold/20 rounded-xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-cream/80">Theme</span>
          <button onClick={toggleTheme} className="px-3 py-1 rounded border border-gold/30 text-cream/80">{theme}</button>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-cream/80">Language</span>
          <button onClick={toggleLang} className="px-3 py-1 rounded border border-gold/30 text-cream/80">{lang}</button>
        </div>
        <p className="text-xs text-cream/50">Data is stored locally in your browser. Clearing site data resets everything.</p>
      </div>
    </div>
  );
}