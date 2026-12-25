import React, { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { GoogleSaveButton } from './GoogleSaveButton';

export function Layout({ children }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-stone bg-ash/88 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="Ember Realm" className="h-9 w-9" />
            <div className="leading-none">
              <div className="er-title text-sm sm:text-base font-extrabold tracking-widest er-gold">EMBER REALM</div>
              <div className="text-[10px] tracking-[0.22em] text-amber-200/60 uppercase mt-0.5">Fantasy Story RPG</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/bestiary', label: 'Bestiary' },
              { to: '/lore', label: 'World Lore' },
            ].map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    isActive ? 'bg-ember/20 text-sun border border-ember/40' : 'text-amber-100/75 hover:text-white'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <GoogleSaveButton />
            <Link to="/play" className="er-btn py-2 px-4 text-xs sm:text-sm">
              <Flame className="w-3.5 h-3.5 fill-current" /> Play Free
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-stone bg-hearth/60">
        <div className="mx-auto max-w-7xl px-4 py-10 grid sm:grid-cols-3 gap-8 text-xs text-amber-100/60">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="Ember Realm" className="h-7 w-7" />
              <span className="er-title text-sm font-bold er-gold">EMBER REALM</span>
            </div>
            <p className="leading-relaxed">
              Free-to-play fantasy story RPG in your browser. Zero downloads, zero logins, saved automatically in your browser.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-amber-100 uppercase tracking-wider text-[11px]">Explore</div>
            <div className="flex flex-col gap-1.5">
              <Link to="/play" className="hover:text-sun">Campaign Map</Link>
              <Link to="/bestiary" className="hover:text-sun">Monster Bestiary</Link>
              <Link to="/lore" className="hover:text-sun">World Lore & Strategy</Link>
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-amber-100 uppercase tracking-wider text-[11px]">More Free Games</div>
            <div className="flex flex-col gap-1.5">
              <a href="https://asterion-zone.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-sun">Asterion Zone (Battle Royale) ↗</a>
              <a href="https://dhan-kuber-rummy-live.vercel.app/games" target="_blank" rel="noopener noreferrer" className="hover:text-sun">Dhan Kuber 9-Game Hub ↗</a>
              <Link to="/privacy" className="hover:text-sun pt-1 border-t border-stone">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-sun">Terms of Service</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-stone/60 py-4 text-center text-[11px] text-amber-100/45">
          © {new Date().getFullYear()} Ember Realm • 100% Free Browser RPG • Supported by Google AdSense
        </div>
      </footer>
    </div>
  );
}
