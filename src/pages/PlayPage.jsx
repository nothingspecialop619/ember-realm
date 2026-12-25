import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Swords, Shield, Flame, Heart, FlaskConical, Map as MapIcon, Trophy, Lock, CheckCircle2, RotateCcw, Coins, Maximize2, Minimize2 } from 'lucide-react';
import { HERO_CLASSES, CHAPTERS, ALCHEMY_SHOP } from '../lib/rpgData';

const SAVE_KEY = 'ember_realm_save_v1';

function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (raw?.classId) return raw;
  } catch {}
  return null;
}

export function PlayPage() {
  const [save, setSave] = useState(loadSave);
  const [view, setView] = useState(save ? 'map' : 'choose'); // 'choose' | 'map' | 'shop' | 'story' | 'battle' | 'win' | 'lose'
  const [chapter, setChapter] = useState(null);
  const [battle, setBattle] = useState(null);
  const [busy, setBusy] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const shellRef = useRef(null);

  const enterFs = useCallback(() => {
    try {
      const el = shellRef.current;
      if (el && !document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {});
    } catch {}
  }, []);

  const toggleFs = useCallback(() => {
    try {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else enterFs();
    } catch {}
  }, [enterFs]);

  useEffect(() => {
    const fn = () => setIsFs(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', fn);
    return () => document.removeEventListener('fullscreenchange', fn);
  }, []);

  useEffect(() => {
    if (save) localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save]);

  const pickClass = (cl) => {
    const next = {
      classId: cl.id,
      className: cl.name,
      emoji: cl.emoji,
      spellName: cl.spellName,
      spellCost: cl.spellCost,
      spellMult: cl.spellMult,
      level: 1,
      xp: 0,
      maxHp: cl.maxHp,
      maxMp: cl.maxMp,
      atk: cl.atk,
      def: cl.def,
      gold: 85,
      potions: 2,
      unlocked: 1,
      cleared: [],
    };
    setSave(next);
    setView('map');
  };

  const openChapter = (ch) => {
    if (!save || ch.id > save.unlocked) return;
    setChapter(ch);
    setView('story');
  };

  const startBattle = () => {
    enterFs();
    setBattle({
      heroHp: save.maxHp,
      heroMp: save.maxMp,
      monsterHp: chapter.hp,
      monsterMaxHp: chapter.hp,
      guarding: false,
      log: `${chapter.monster} steps forward! Choose your action.`,
      hitMonster: false,
      hitHero: false,
    });
    setView('battle');
  };

  const act = (type) => {
    if (busy || !battle || !chapter) return;
    setBusy(true);
    let hHp = battle.heroHp;
    let hMp = battle.heroMp;
    let mHp = battle.monsterHp;
    let guard = false;
    let msg = '';

    if (type === 'attack') {
      const dmg = Math.max(8, save.atk + Math.floor(Math.random() * 11));
      mHp = Math.max(0, mHp - dmg);
      msg = `Strike hits for ${dmg} damage!`;
    } else if (type === 'spell') {
      if (hMp < save.spellCost) {
        setBattle((p) => ({ ...p, log: `Need ${save.spellCost} MP for ${save.spellName}!` }));
        setBusy(false);
        return;
      }
      hMp -= save.spellCost;
      const dmg = Math.round(save.atk * save.spellMult + Math.floor(Math.random() * 14));
      mHp = Math.max(0, mHp - dmg);
      msg = `${save.spellName} erupts for ${dmg} damage!`;
    } else if (type === 'potion') {
      if (save.potions <= 0) {
        setBattle((p) => ({ ...p, log: 'No Phoenix Tonics left! Visit Alchemy.' }));
        setBusy(false);
        return;
      }
      setSave((p) => ({ ...p, potions: Math.max(0, p.potions - 1) }));
      hHp = Math.min(save.maxHp, hHp + 75);
      msg = 'Phoenix Tonic restores +75 HP!';
    } else if (type === 'guard') {
      guard = true;
      hMp = Math.min(save.maxMp, hMp + 20);
      msg = 'Braced behind ward! +20 MP restored.';
    }

    setBattle((p) => ({ ...p, heroHp: hHp, heroMp: hMp, monsterHp: mHp, guarding: guard, log: msg, hitMonster: type === 'attack' || type === 'spell' }));

    if (mHp <= 0) {
      setTimeout(() => {
        const nextXp = save.xp + chapter.xp;
        const nextLvl = 1 + Math.floor(nextXp / 130);
        const up = nextLvl > save.level;
        setSave((p) => ({
          ...p,
          gold: p.gold + chapter.gold,
          xp: nextXp,
          level: nextLvl,
          maxHp: p.maxHp + (up ? 20 : 0),
          maxMp: p.maxMp + (up ? 10 : 0),
          atk: p.atk + (up ? 5 : 0),
          def: p.def + (up ? 2 : 0),
          unlocked: Math.min(CHAPTERS.length, Math.max(p.unlocked, chapter.id + 1)),
          cleared: Array.from(new Set([...p.cleared, chapter.id])),
        }));
        setBusy(false);
        setView('win');
      }, 550);
      return;
    }

    setTimeout(() => {
      const raw = chapter.atk + Math.floor(Math.random() * 9) - save.def;
      const mDmg = Math.max(4, guard ? Math.round(raw * 0.4) : raw);
      const after = Math.max(0, hHp - mDmg);
      setBattle((p) => ({
        ...p,
        heroHp: after,
        heroMp: Math.min(save.maxMp, hMp + 6),
        hitMonster: false,
        hitHero: true,
        log: `${msg} ${chapter.monster} deals ${mDmg} dmg!`,
      }));
      setTimeout(() => {
        setBattle((p) => (p ? { ...p, hitHero: false } : p));
        setBusy(false);
        if (after <= 0) setView('lose');
      }, 320);
    }, 480);
  };

  const buy = (item) => {
    if (!save || save.gold < item.cost) return;
    setSave((p) => {
      const g = p.gold - item.cost;
      if (item.id === 'potion') return { ...p, gold: g, potions: p.potions + 1 };
      if (item.id === 'blade') return { ...p, gold: g, atk: p.atk + 9 };
      if (item.id === 'armor') return { ...p, gold: g, def: p.def + 4, maxHp: p.maxHp + 22 };
      if (item.id === 'mana') return { ...p, gold: g, maxMp: p.maxMp + 25 };
      return p;
    });
  };

  useEffect(() => {
    const onK = (e) => {
      if (e.code === 'KeyF') toggleFs();
      if (view !== 'battle' || busy) return;
      if (e.code === 'KeyA') act('attack');
      else if (e.code === 'KeyW') act('spell');
      else if (e.code === 'KeyD') act('potion');
      else if (e.code === 'KeyS') act('guard');
    };
    window.addEventListener('keydown', onK);
    return () => window.removeEventListener('keydown', onK);
  });

  return (
    <div
      ref={shellRef}
      className={
        isFs
          ? 'fixed inset-0 z-50 bg-ash flex flex-col p-3 sm:p-5 gap-4 overflow-y-auto'
          : 'mx-auto max-w-6xl px-4 py-8 space-y-6'
      }
    >
      {save && (
        <div className="flex flex-wrap items-center justify-between gap-3 er-card px-4 py-3 border-ember/30">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{save.emoji}</span>
            <div className="text-xs">
              <div className="er-title font-bold text-white">{save.className} • Lv.{save.level}</div>
              <div className="text-amber-200/70">HP {save.maxHp} • MP {save.maxMp} • ATK {save.atk} • DEF {save.def} • Tonics {save.potions}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-lg bg-ember/15 border border-ember/40 px-2.5 py-1 font-bold text-sun">
              <Coins className="w-3.5 h-3.5" /> {save.gold}g
            </span>
            <button type="button" onClick={() => setView('map')} className={view === 'map' ? 'er-btn py-1.5 px-3 text-xs' : 'er-btn-ghost py-1.5 px-3 text-xs'}>
              <MapIcon className="w-3.5 h-3.5" /> Map
            </button>
            <button type="button" onClick={() => setView('shop')} className={view === 'shop' ? 'er-btn py-1.5 px-3 text-xs' : 'er-btn-ghost py-1.5 px-3 text-xs'}>
              <FlaskConical className="w-3.5 h-3.5" /> Alchemy
            </button>
            <button type="button" onClick={toggleFs} className="er-btn-ghost py-1.5 px-2.5 text-xs" aria-label="Fullscreen" title="Fullscreen (F)">
              {isFs ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {view === 'choose' && (
        <div className="space-y-6 text-center">
          <h1 className="er-title text-3xl sm:text-4xl font-extrabold er-gold">Choose Your Champion</h1>
          <div className="grid md:grid-cols-3 gap-5">
            {HERO_CLASSES.map((c) => (
              <button key={c.id} type="button" onClick={() => pickClass(c)} className="er-card p-6 text-left space-y-3 hover:border-sun transition hover:-translate-y-1">
                <div className="text-5xl">{c.emoji}</div>
                <div className="er-title text-xl font-bold text-white">{c.name}</div>
                <div className="text-xs font-semibold" style={{ color: c.color }}>HP {c.maxHp} • MP {c.maxMp} • ATK {c.atk}</div>
                <p className="text-xs text-amber-100/70">{c.desc}</p>
                <div className="er-btn w-full py-2 text-xs">Choose {c.name}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {view === 'map' && save && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHAPTERS.map((ch) => {
            const unlocked = ch.id <= save.unlocked;
            const cleared = save.cleared.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => openChapter(ch)}
                className={`text-left rounded-2xl border p-5 space-y-2.5 bg-gradient-to-br ${ch.bg} transition ${
                  cleared ? 'border-emerald-400/60' : unlocked ? 'border-sun/60 hover:-translate-y-0.5' : 'border-stone opacity-50'
                }`}
              >
                <div className="flex justify-between text-[10px] font-bold uppercase text-sun">
                  <span>Ch. {ch.id}</span>
                  {cleared ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : unlocked ? <Swords className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="text-4xl">{unlocked ? ch.emoji : '🔒'}</div>
                <div className="er-title text-sm font-bold text-white">{ch.title}</div>
                <div className="text-[11px] text-amber-200/75">{ch.monster} • +{ch.gold}g</div>
              </button>
            );
          })}
        </div>
      )}

      {view === 'shop' && save && (
        <div className="grid sm:grid-cols-2 gap-4">
          {ALCHEMY_SHOP.map((it) => (
            <div key={it.id} className="er-card p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{it.emoji}</span>
                <div>
                  <div className="er-title text-sm font-bold text-white">{it.name}</div>
                  <div className="text-xs text-amber-100/70">{it.desc}</div>
                </div>
              </div>
              <button type="button" disabled={save.gold < it.cost} onClick={() => buy(it)} className="er-btn py-2 px-4 text-xs">
                {it.cost}g
              </button>
            </div>
          ))}
        </div>
      )}

      {view === 'story' && chapter && (
        <div className={`er-card p-8 text-center space-y-5 bg-gradient-to-b ${chapter.bg}`}>
          <div className="text-xs font-bold uppercase tracking-widest text-sun">Chapter {chapter.id} • {chapter.biome}</div>
          <div className="text-7xl er-float">{chapter.emoji}</div>
          <h2 className="er-title text-3xl font-bold er-gold">{chapter.monster}</h2>
          <p className="max-w-lg mx-auto text-sm text-amber-50/85 leading-relaxed">{chapter.lore}</p>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => setView('map')} className="er-btn-ghost text-sm">Back</button>
            <button type="button" onClick={startBattle} className="er-btn text-sm"><Swords className="w-4 h-4" /> Fight!</button>
          </div>
        </div>
      )}

      {view === 'battle' && chapter && battle && save && (
        <div className="flex flex-col lg:flex-row gap-4 items-stretch flex-1">
          <div className={`er-card p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-6 bg-gradient-to-b ${chapter.bg}`}>
            <div className="grid grid-cols-2 gap-6 items-center text-center">
              <div className={`space-y-3 transition-transform ${battle.hitHero ? 'translate-x-2' : ''}`}>
                <div className="text-6xl sm:text-8xl">{save.emoji}</div>
                <div className="er-title text-sm sm:text-base font-bold text-sun">{save.className}</div>
                <div className="max-w-[210px] mx-auto space-y-1.5">
                  <div className="h-3 rounded-full bg-ash overflow-hidden border border-emerald-400/40">
                    <div className="h-full bg-emerald-500 transition-all" style={{ width: `${(battle.heroHp / save.maxHp) * 100}%` }} />
                  </div>
                  <div className="text-[11px] font-bold text-emerald-300">HP {battle.heroHp}/{save.maxHp}</div>
                  <div className="h-2 rounded-full bg-ash overflow-hidden border border-purple-400/40">
                    <div className="h-full bg-purple-500 transition-all" style={{ width: `${(battle.heroMp / save.maxMp) * 100}%` }} />
                  </div>
                  <div className="text-[10px] font-bold text-purple-300">MP {battle.heroMp}/{save.maxMp}</div>
                </div>
              </div>

              <div className={`space-y-3 transition-transform ${battle.hitMonster ? '-translate-x-2 scale-95' : ''}`}>
                <div className="text-6xl sm:text-8xl">{chapter.emoji}</div>
                <div className="er-title text-sm sm:text-base font-bold text-rose-200">{chapter.monster}</div>
                <div className="max-w-[210px] mx-auto space-y-1.5">
                  <div className="h-3 rounded-full bg-ash overflow-hidden border border-rose-400/40">
                    <div className="h-full bg-rose-500 transition-all" style={{ width: `${(battle.monsterHp / battle.monsterMaxHp) * 100}%` }} />
                  </div>
                  <div className="text-[11px] font-bold text-rose-200">HP {battle.monsterHp}/{battle.monsterMaxHp}</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-ash/75 border border-ember/30 px-4 py-2.5 text-center text-xs sm:text-sm font-medium text-amber-100">{battle.log}</div>
          </div>

          {/* Side Action Panel (WASD keys, clear of arena!) */}
          <aside className="er-card p-3 lg:w-52 shrink-0 flex flex-row lg:flex-col justify-between gap-2.5">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 w-full">
              <div className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-sun px-1">Actions (WASD)</div>
              <button type="button" disabled={busy} onClick={() => act('attack')} className="er-btn py-3 px-3 text-xs justify-start"><span className="font-mono text-[10px] opacity-80">[A]</span> <Swords className="w-4 h-4" /> Strike</button>
              <button type="button" disabled={busy} onClick={() => act('spell')} className="inline-flex items-center gap-1.5 rounded-xl bg-purple-700 hover:bg-purple-600 py-3 px-3 text-xs font-bold text-white disabled:opacity-45"><span className="font-mono text-[10px] opacity-80">[W]</span> <Flame className="w-4 h-4 text-sun" /> {save.spellName} ({save.spellCost})</button>
              <button type="button" disabled={busy} onClick={() => act('potion')} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 py-3 px-3 text-xs font-bold text-white disabled:opacity-45"><span className="font-mono text-[10px] opacity-80">[D]</span> <Heart className="w-4 h-4" /> Tonic ({save.potions})</button>
              <button type="button" disabled={busy} onClick={() => act('guard')} className="er-btn-ghost py-3 px-3 text-xs justify-start"><span className="font-mono text-[10px] opacity-80">[S]</span> <Shield className="w-4 h-4" /> Guard (+MP)</button>
            </div>
            <div className="hidden lg:block border-t border-stone pt-2 text-[10px] text-amber-200/70">Press <strong>F</strong> for Fullscreen</div>
          </aside>
        </div>
      )}

      {view === 'win' && chapter && (
        <div className="er-card p-8 text-center space-y-4 border-emerald-400/50">
          <Trophy className="w-12 h-12 text-sun mx-auto" />
          <h2 className="er-title text-2xl sm:text-3xl font-bold er-gold">{chapter.id === 8 ? 'Eternal Dawn Restored!' : 'Victory!'}</h2>
          <p className="text-xs text-amber-100/80">Defeated {chapter.monster} • +{chapter.gold} Gold • +{chapter.xp} XP</p>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => setView('shop')} className="er-btn-ghost text-sm">Alchemy Shop</button>
            <button type="button" onClick={() => setView('map')} className="er-btn text-sm">Next Chapter</button>
          </div>
        </div>
      )}

      {view === 'lose' && chapter && (
        <div className="er-card p-8 text-center space-y-4 border-rose-400/40">
          <div className="text-5xl">💀</div>
          <h2 className="er-title text-2xl font-bold text-rose-200">Fallen in Battle</h2>
          <p className="text-xs text-amber-100/75">Forge stronger gear in the Alchemy Shop and strike back!</p>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => setView('shop')} className="er-btn-ghost text-sm">Alchemy</button>
            <button type="button" onClick={startBattle} className="er-btn text-sm"><RotateCcw className="w-4 h-4" /> Retry</button>
          </div>
        </div>
      )}
    </div>
  );
}
