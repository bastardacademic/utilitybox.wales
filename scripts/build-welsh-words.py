#!/usr/bin/env python3
"""Build public/data/welsh-words.json for the Welsh word unscrambler.

Source: Lecsicon Cymraeg Bangor (CC0 1.0), released by the Language Technologies Unit,
Bangor University: https://github.com/techiaith/lecsicon-cymraeg-bangor
Download lecsicon_cc0.zip from that repository, unzip it, and run:

    python3 scripts/build-welsh-words.py path/to/lecsicon_cc0.txt

The list keeps only:
- base forms: rows with no Mutation tag (so "galwad" stays, "alwad" and "ngalwad" do not),
- words in lower-case letters only (accents allowed), so no names, numbers or punctuation,
- parts of speech other than proper nouns, punctuation, symbols, numbers and "other".
Words listed in scripts/welsh-blocklist.txt (one per line, # for comments) are removed.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'data' / 'welsh-words.json'
BLOCKLIST = ROOT / 'scripts' / 'welsh-blocklist.txt'

LETTERS = re.compile(r"[a-zâêîôûŵŷäëïöüẅÿáéíóúẃýàèìòùẁỳ]+")
SKIP_POS = {'PROPN', 'PUNCT', 'SYM', 'NUM', 'X'}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit('Usage: python3 scripts/build-welsh-words.py path/to/lecsicon_cc0.txt')
    blocked = set()
    if BLOCKLIST.exists():
        for line in BLOCKLIST.read_text(encoding='utf-8').splitlines():
            line = line.split('#', 1)[0].strip().lower()
            if line:
                blocked.add(line)

    words = set()
    with open(sys.argv[1], encoding='utf-8') as f:
        for line in f:
            cols = line.rstrip('\n').split('\t')
            if len(cols) != 4:
                continue
            form, _lemma, pos, feats = cols
            if pos in SKIP_POS or 'Mutation=' in feats or not LETTERS.fullmatch(form):
                continue
            words.add(form)

    removed = len(words & blocked)
    words -= blocked
    OUT.write_text(json.dumps(sorted(words), ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {len(words)} words to {OUT.relative_to(ROOT)} ({removed} removed by the blocklist)')


if __name__ == '__main__':
    main()
