export const HERO_CLASSES = [
  { id: 'pyromancer', name: 'Pyromancer', emoji: '🧙', maxHp: 120, maxMp: 85, atk: 25, def: 6, spellName: 'Solar Flare', spellCost: 20, spellMult: 2.1, color: '#F97316', desc: 'Master of ancient flame wielding devastating arcane fire.' },
  { id: 'paladin', name: 'Dawn Paladin', emoji: '🛡️', maxHp: 155, maxMp: 55, atk: 22, def: 11, spellName: 'Radiant Smite', spellCost: 16, spellMult: 1.75, color: '#FBBF24', desc: 'Armored guardian boasting massive health and sturdy defense.' },
  { id: 'assassin', name: 'Nightblade', emoji: '🗡️', maxHp: 115, maxMp: 65, atk: 30, def: 5, spellName: 'Shadow Strike', spellCost: 18, spellMult: 1.95, color: '#A855F7', desc: 'Swift duelist delivering critical strikes to shatter bosses.' },
];

export const CHAPTERS = [
  { id: 1, title: 'Ashen Village Gate', biome: 'Burning Hamlet', monster: 'Briar Goblin', emoji: '👺', hp: 90, atk: 14, gold: 65, xp: 60, bg: 'from-orange-950/80 to-hearth', lore: 'When the Eternal Brazier dimmed, a horde of Briar Goblins crept past the village gate. Reclaim the entrance to Ember Realm.' },
  { id: 2, title: 'Whispering Pinewood', biome: 'Mist Forest', monster: 'Moss Stalker', emoji: '🐺', hp: 130, atk: 18, gold: 95, xp: 85, bg: 'from-emerald-950/80 to-hearth', lore: 'Moonlit wolves prowl the hollow roads carrying shards of the shattered Sunstone.' },
  { id: 3, title: 'Sunken Belltower', biome: 'Flooded Abbey', monster: 'Drowned Sentinel', emoji: '💀', hp: 170, atk: 22, gold: 130, xp: 110, bg: 'from-sky-950/80 to-hearth', lore: 'Beneath the sunken abbey chimes an ancient knight bound by frost and regret.' },
  { id: 4, title: 'Cinder Foundry', biome: 'Molten Forge', monster: 'Magma Construct', emoji: '🗿', hp: 215, atk: 27, gold: 170, xp: 140, bg: 'from-amber-950/90 to-hearth', lore: 'Runesmiths forged this towering colossus from volcanic iron — now it guards the bridge.' },
  { id: 5, title: 'Amethyst Cavern', biome: 'Crystal Depths', monster: 'Crystal Wyrm', emoji: '🐍', hp: 265, atk: 32, gold: 215, xp: 175, bg: 'from-purple-950/90 to-hearth', lore: 'Deep underground, arcane light refracts through living amethyst scales.' },
  { id: 6, title: 'Frozen Spire', biome: 'Glacier Peak', monster: 'Frost Lich', emoji: '🧛', hp: 320, atk: 37, gold: 270, xp: 210, bg: 'from-cyan-950/90 to-hearth', lore: 'High above the clouds, the Frost Lich siphons warmth from the kingdoms below.' },
  { id: 7, title: 'Obsidian Causeway', biome: 'Volcanic Bridge', monster: 'Ashen Chimera', emoji: '🦁', hp: 390, atk: 42, gold: 340, xp: 260, bg: 'from-red-950/90 to-hearth', lore: 'A three-headed beast bars the final staircase to the Eclipse Throne.' },
  { id: 8, title: 'Eclipse Citadel', biome: 'Final Boss Arena', monster: 'Ignis — Ash Sovereign', emoji: '🐉', hp: 500, atk: 49, gold: 600, xp: 400, bg: 'from-rose-950/95 via-amber-950/60 to-hearth', lore: 'FINAL BOSS! Ignis holds the last ember of the Sun. Defeat the Sovereign to restore Eternal Dawn!' },
];

export const ALCHEMY_SHOP = [
  { id: 'potion', name: 'Phoenix Tonic', desc: 'Restores +75 HP in combat', cost: 45, emoji: '🧪' },
  { id: 'blade', name: 'Sunfire Forging', desc: 'Permanent +9 Attack', cost: 100, emoji: '⚔️' },
  { id: 'armor', name: 'Cinderplate Ward', desc: 'Permanent +4 DEF & +22 Max HP', cost: 95, emoji: '🛡️' },
  { id: 'mana', name: 'Aether Flask', desc: 'Permanent +25 Max MP', cost: 90, emoji: '🔮' },
];
