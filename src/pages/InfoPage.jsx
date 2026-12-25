import React from 'react';

export function InfoPage({ type }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="er-card p-8 space-y-4 text-sm text-amber-100/80 leading-relaxed">
        {type === 'lore' && (
          <>
            <h1 className="er-title text-3xl font-bold er-gold">Chronicles of Ember Realm</h1>
            <p>For ten centuries, the Eternal Brazier atop Eclipse Citadel burned bright, shielding the valley villages from endless winter. When Ignis the Ash Sovereign shattered the Sunstone into eight shards, monsters rose across every road.</p>
            <p>Tip: Upgrade your <strong>Sunfire Forging</strong> early, save <strong>Phoenix Tonics</strong> for Chapters 5–8, and use <strong>Guard</strong> to regenerate Mana before unleashing your signature spell!</p>
          </>
        )}
        {type === 'privacy' && (
          <>
            <h1 className="er-title text-2xl font-bold er-gold">Privacy Policy</h1>
            <p>Ember Realm requires zero signup or personal data. Your campaign progress saves solely in your browser localStorage. Google AdSense may use cookies to serve relevant ads per Google&apos;s policies.</p>
          </>
        )}
        {type === 'terms' && (
          <>
            <h1 className="er-title text-2xl font-bold er-gold">Terms of Service</h1>
            <p>Ember Realm is a 100% free-to-play fantasy RPG for entertainment only. There are no real-money sales, gambling, or monetary prizes.</p>
          </>
        )}
      </div>
    </div>
  );
}
