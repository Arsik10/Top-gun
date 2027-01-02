// Secret combinations. The moves are arrow keys on PC and swipes on a phone (U up, D down, L left, R right).
// Every one needs at least two up or down moves: left-right swiping only turns the jet in the hangar.
export const COMBOS = {
  TALONMASTER: 'UUDDLRLR',
  ALLJETS: 'URDLURDL',
  ALLMISSIONS: 'RRRUUU',
  INFINITECASH: 'UDUDRR',
  ARSENAL: 'LLRRUU',
  MAXHANGAR: 'UUUURR',
  IRONHIDE: 'DDLLUU',
  WINCHESTER: 'DUDURL',
  REPAIR: 'LDRULDRU',
  BONUS50K: 'DRDRDR',
  NOCHEATS: 'DLDLDL',
};
const PAUSE = 2500; // ms without a move: start over
export const arrows = (c) => [...c].map((d) => ({ U: '↑', D: '↓', L: '←', R: '→' }[d])).join(' ');

export class ComboReader {
  constructor() { this.moves = ''; this.letters = ''; this.at = 0; }
  take(key, x, now, find) {
    if (now - this.at > PAUSE) this.moves = this.letters = '';
    this.at = now; this[key] = (this[key] + x).slice(-16);
    const code = find(this[key]) || null; if (code) this.moves = this.letters = '';
    return code;
  }
  push(dir, now) { return this.take('moves', dir, now, (s) => Object.keys(COMBOS).find((c) => s.endsWith(COMBOS[c]))); }
  type(ch, now) { return this.take('letters', ch.toUpperCase(), now, (s) => Object.keys(COMBOS).find((c) => s.endsWith(c))); }
}
