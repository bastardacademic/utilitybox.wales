/**
 * Welsh word unscrambler. The word list (public/data/welsh-words.json) is built from Lecsicon
 * Cymraeg Bangor by scripts/build-welsh-words.py.
 *
 * In "Welsh tiles" mode, the Welsh double letters (ch, dd, ff, ng, ll, ph, rh, th) are single
 * letters, as in the Welsh alphabet. Some words can be read more than one way (the "ng" in
 * "dangos" could be one letter or n + g), so a word matches if any reading fits the tiles.
 * Accented letters (â, ŵ, ŷ ...) are separate letters from their plain forms.
 */

export const DIGRAPHS = ['ch', 'dd', 'ff', 'ng', 'll', 'ph', 'rh', 'th'];

export type Rack = Map<string, number>;

/**
 * Splits typed letters into tiles. In Welsh-tiles mode a double letter typed together (ll) is one
 * tile; separate the letters with a space, comma or hyphen (l-l) to keep them as two tiles.
 * Upper case is folded to lower case. Anything that is not a letter is ignored.
 */
export function parseTiles(input: string, welshTiles: boolean): string[] {
  const tiles: string[] = [];
  for (const chunk of input.toLowerCase().split(/[^\p{L}]+/u)) {
    let i = 0;
    while (i < chunk.length) {
      const pair = chunk.slice(i, i + 2);
      if (welshTiles && DIGRAPHS.includes(pair)) {
        tiles.push(pair);
        i += 2;
      } else {
        tiles.push(chunk[i]);
        i += 1;
      }
    }
  }
  return tiles;
}

export function toRack(tiles: string[]): Rack {
  const rack: Rack = new Map();
  for (const t of tiles) rack.set(t, (rack.get(t) ?? 0) + 1);
  return rack;
}

/**
 * Every number of tiles the word could use from the rack: one entry for each reading of its double
 * letters that the tiles allow. Empty if the word cannot be made.
 */
export function tileCounts(word: string, rack: Rack, welshTiles: boolean): Set<number> {
  const counts = new Set<number>();
  const walk = (i: number, used: number): void => {
    if (i === word.length) {
      counts.add(used);
      return;
    }
    if (welshTiles) {
      const pair = word.slice(i, i + 2);
      if (DIGRAPHS.includes(pair) && (rack.get(pair) ?? 0) > 0) {
        rack.set(pair, rack.get(pair)! - 1);
        walk(i + 2, used + 1);
        rack.set(pair, rack.get(pair)! + 1);
      }
    }
    const ch = word[i];
    if ((rack.get(ch) ?? 0) > 0) {
      rack.set(ch, rack.get(ch)! - 1);
      walk(i + 1, used + 1);
      rack.set(ch, rack.get(ch)! + 1);
    }
  };
  walk(0, 0);
  return counts;
}

export interface WelshMatch {
  word: string;
  /** Number of tiles the word uses (its shortest reading, unless every tile must be used). */
  tiles: number;
}

/** Every word that can be made from the tiles, longest first, then alphabetical (Welsh collation). */
export function unscrambleWelsh(input: string, words: string[], options: { welshTiles: boolean; useAll: boolean }): WelshMatch[] {
  const tiles = parseTiles(input, options.welshTiles);
  if (tiles.length === 0) return [];
  const rack = toRack(tiles);
  // Quick reject: every single letter of the word must be available somewhere in the tiles.
  const letters = new Map<string, number>();
  for (const t of tiles) for (const ch of t) letters.set(ch, (letters.get(ch) ?? 0) + 1);
  const totalLetters = tiles.join('').length;

  const out: WelshMatch[] = [];
  for (const word of words) {
    if (word.length > totalLetters) continue;
    const need = new Map<string, number>();
    let ok = true;
    for (const ch of word) {
      const n = (need.get(ch) ?? 0) + 1;
      if (n > (letters.get(ch) ?? 0)) { ok = false; break; }
      need.set(ch, n);
    }
    if (!ok) continue;
    const counts = tileCounts(word, rack, options.welshTiles);
    if (counts.size === 0) continue;
    if (options.useAll) {
      if (counts.has(tiles.length)) out.push({ word, tiles: tiles.length });
    } else {
      // Show the word in the group for its shortest reading.
      out.push({ word, tiles: Math.min(...counts) });
    }
  }
  const collator = new Intl.Collator('cy');
  return out.sort((a, b) => b.tiles - a.tiles || collator.compare(a.word, b.word));
}
