// WORDMELT seeded random — mulberry32, so a game with the same seed plays
// the same words in the same melt order every time. Deterministic on purpose:
// screenshots and playtests are reproducible.
globalThis.WM_RNG = {
  makeRng(seed) {
    let a = seed >>> 0;
    return function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },

  // Fisher-Yates shuffle that consumes the seeded rng, returns a new array.
  shuffled(rng, items) {
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  },

  // Pick one item without repeating the ones in `used` (by value).
  pickFresh(rng, items, used) {
    const fresh = items.filter((w) => !used.has(w));
    const pool = fresh.length > 0 ? fresh : items.slice();
    return pool[Math.floor(rng() * pool.length)];
  },
};
