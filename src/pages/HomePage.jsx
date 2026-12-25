import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Swords, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { CHAPTERS, HERO_CLASSES } from '../lib/rpgData';

export function HomePage() {
  return (
    <div className="space-y-20 pb-8">
      <section className="relative overflow-hidden border-b border-stone">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(249,115,22,0.22),transparent_50%),radial-gradient(circle_at_20%_25%,rgba(168,85,247,0.16),transparent_48%)] pointer-events-none" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24 relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-4 py-1.5 text-xs font-semibold text-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-sun" /> 8-Chapter Story RPG • Free • Zero Login
            </span>
            <h1 className="er-title text-4xl sm:text-6xl font-extrabold leading-[1.08] er-gold">
              Rekindle the Eternal Dawn
            </h1>
            <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-amber-100/80 leading-relaxed">
              Choose your class, forge legendary Sunfire blades in the Alchemy Shop, brave 8 atmospheric realms, and overthrow <strong>Ignis — The Ash Sovereign</strong>.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <Link to="/play" className="er-btn px-8 py-3.5 text-base">
                <Swords className="w-5 h-5" /> Begin Adventure
              </Link>
              <Link to="/bestiary" className="er-btn-ghost px-6 py-3.5 text-base">
                View Bestiary
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 er-card p-8 text-center space-y-4 border-ember/40">
            <div className="text-8xl er-float">🐉</div>
            <div className="er-title text-lg font-bold er-gold">Ignis — Ash Sovereign</div>
            <p className="text-xs text-amber-100/65">Final Boss • Eclipse Citadel • 500 HP</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 space-y-8">
        <div className="text-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Choose Your Path</div>
          <h2 className="er-title text-3xl font-bold text-white">3 Heroic Classes</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {HERO_CLASSES.map((c) => (
            <div key={c.id} className="er-card p-6 space-y-3 border-stone hover:border-ember/50 transition">
              <div className="text-4xl">{c.emoji}</div>
              <h3 className="er-title text-lg font-bold text-white">{c.name}</h3>
              <div className="text-xs font-semibold" style={{ color: c.color }}>
                HP {c.maxHp} • MP {c.maxMp} • ATK {c.atk} • {c.spellName}
              </div>
              <p className="text-xs text-amber-100/70 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-ember">The Journey</div>
            <h2 className="er-title text-3xl font-bold text-white">8 Handcrafted Chapters</h2>
          </div>
          <Link to="/play" className="er-btn-ghost text-xs py-2">
            Open World Map <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHAPTERS.map((ch) => (
            <div key={ch.id} className={`rounded-2xl border border-stone bg-gradient-to-b ${ch.bg} p-4 space-y-2`}>
              <div className="text-[10px] font-bold uppercase tracking-wider text-sun">Chapter {ch.id}</div>
              <div className="text-3xl">{ch.emoji}</div>
              <div className="er-title text-sm font-bold text-white">{ch.title}</div>
              <div className="text-[11px] text-amber-200/70">{ch.monster}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
