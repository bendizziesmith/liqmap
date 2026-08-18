import { describe, it, expect } from 'vitest';
import { PRESET_SYMBOLS, DEFAULT_VIEW, INTERVALS, MAP_SCALP_INTERVAL, MAP_SWING_INTERVAL } from './config';

describe('preset symbols', () => {
  it('are all Bybit linear USDT perpetuals', () => {
    for (const s of PRESET_SYMBOLS) expect(s).toMatch(/^[A-Z0-9]+USDT$/);
  });

  it('has no duplicates', () => {
    expect(new Set(PRESET_SYMBOLS).size).toBe(PRESET_SYMBOLS.length);
  });

  it('includes the gold perpetual', () => {
    // XAUTUSDT (Tether Gold) — the liquid gold perp on Bybit. PAXGUSDT exists but
    // turns over roughly a sixth as much, and a thinner book makes the estimate noisier.
    expect(PRESET_SYMBOLS).toContain('XAUTUSDT');
    expect(PRESET_SYMBOLS).not.toContain('PAXGUSDT');
  });

  it('opens on a symbol that is in the preset row', () => {
    expect(PRESET_SYMBOLS).toContain(DEFAULT_VIEW.symbol);
  });

  it('drives the toolbar label by stripping the quote asset', () => {
    // The toolbar renders s.replace('USDT',''), so every preset needs a label that
    // survives that and stays distinct — 'XAUT' must not collide with anything.
    const labels = PRESET_SYMBOLS.map((s) => s.replace('USDT', ''));
    expect(new Set(labels).size).toBe(labels.length);
    expect(labels).toContain('XAUT');
  });
});

describe('map view intervals', () => {
  it('uses intervals the app actually offers, for every symbol alike', () => {
    expect(INTERVALS).toContain(MAP_SCALP_INTERVAL);
    expect(INTERVALS).toContain(MAP_SWING_INTERVAL);
  });
});
