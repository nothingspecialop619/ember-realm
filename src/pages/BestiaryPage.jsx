import React from 'react';
import { CHAPTERS } from '../lib/rpgData';

export function BestiaryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-ember">Field Guide</span>
        <h1 className="er-title text-3xl sm:text-4xl font-bold er-gold">Monster Bestiary</h1>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {CHAPTERS.map((c) => (
          <div key={c.id} className="er-card p-5 flex gap-4 items-center">
            <span className="text-5xl">{c.emoji}</span>
            <div className="space-y-1">
              <div className="er-title text-base font-bold text-white">{c.monster}</div>
              <div className="text-[11px] text-sun">Ch.{c.id} • {c.biome} • HP {c.hp} • ATK {c.atk}</div>
              <p className="text-xs text-amber-100/70">{c.lore}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
