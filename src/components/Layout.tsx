import { Outlet, NavLink } from 'react-router-dom';
import { Moon, Sun, Globe } from 'lucide-react';
import { useSettings } from '../lib/settings';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/daily', label: 'Daily' },
  { to: '/spreads', label: 'Spreads' },
  { to: '/cards', label: 'Cards' },
  { to: '/learn', label: 'Learn' },
  { to: '/tests', label: 'Tests' },
  { to: '/journal', label: 'Journal' },
];

export default function Layout() {
  const { theme, lang, toggleTheme, toggleLang } = useSettings();
  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="starfield" />
      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 backdrop-blur bg-night/70 border-b border-gold/20">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <NavLink to="/" className="flex items-center gap-2">
              <span className="text-2xl">✦</span>
              <span className="font-display text-xl text-gold-soft tracking-wide">Arcana Atlas</span>
            </NavLink>
            <nav className="hidden md:flex gap-1">
              {navItems.map(n => (
                <NavLink key={n.to} to={n.to}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-md text-sm transition ${isActive ? 'bg-violet/30 text-gold-soft' : 'text-cream/80 hover:text-gold-soft'}`}>
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button onClick={toggleLang} className="p-2 rounded-md hover:bg-violet/20 text-cream/80" aria-label="language">
                <Globe size={18} /> <span className="text-xs ml-1">{lang.toUpperCase()}</span>
              </button>
              <button onClick={toggleTheme} className="p-2 rounded-md hover:bg-violet/20 text-cream/80" aria-label="theme">
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6 pb-24 md:pb-6">
          <Outlet />
        </main>

        <footer className="border-t border-gold/10 py-6 text-center text-xs text-cream/50">
          Arcana Atlas — symbolic, entertainment and personal reflection only. Not medical, legal or financial advice.
        </footer>

        {/* mobile bottom nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 backdrop-blur bg-night/80 border-t border-gold/20 flex justify-around py-2">
          {navItems.slice(0,5).map(n => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) =>
              `flex flex-col items-center text-xs ${isActive ? 'text-gold-soft' : 'text-cream/60'}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}