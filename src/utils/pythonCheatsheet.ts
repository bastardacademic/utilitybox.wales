/** Reference data for the Python cheatsheet. Python 3; entries that need a newer version say so. */
import type { CheatSheetEntry } from './cheatsheet';

export const PYTHON_CHEATSHEET: CheatSheetEntry[] = [
  { term: 'print()', category: 'Basics', description: 'Write values to the screen. sep sets the text between values and end sets what goes after them.', example: "print('Total:', 42)\nprint('a', 'b', sep='-', end='!\\n')" },
  { term: 'f-strings', category: 'Basics', description: 'Put expressions inside a string. Add a format after a colon, such as decimal places or thousands separators.', example: "name = 'Ada'\nprice = 1234.5\nprint(f'{name} paid £{price:,.2f}')  # Ada paid £1,234.50" },
  { term: 'Variables and types', category: 'Basics', description: 'Variables need no declaration. Common types are int, float, str, bool and None. type() shows the type of a value.', example: "count = 3\nratio = 0.5\nname = 'Ada'\nready = True\nprint(type(ratio))  # <class 'float'>" },
  { term: 'int() / float() / str()', category: 'Basics', description: 'Convert between types. int() fails on text that is not a whole number.', example: "age = int('42')\nprice = float('9.99')\nlabel = str(42)" },
  { term: 'input()', category: 'Basics', description: 'Read a line of text typed by the user. It always returns a string.', example: "name = input('Your name: ')" },
  { term: '# and docstrings', category: 'Basics', description: '# starts a comment. A string as the first line of a function, class or module is its docstring, shown by help().', example: 'def area(w, h):\n    """Return the area of a rectangle."""\n    return w * h  # width times height' },
  { term: '// % **', category: 'Basics', description: '// is floor division, % is the remainder and ** is the power. / always gives a float.', example: '7 // 2   # 3\n7 % 2    # 1\n2 ** 10  # 1024\n7 / 2    # 3.5' },

  { term: 'Slicing', category: 'Strings', description: 'Take part of a string or list with [start:stop:step]. stop is not included, and negative numbers count from the end.', example: "s = 'utilitybox'\ns[0:4]   # 'util'\ns[-3:]   # 'box'\ns[::-1]  # reversed" },
  { term: 'split() / join()', category: 'Strings', description: 'split breaks a string into a list; join puts a list of strings back together.', example: "parts = 'a,b,c'.split(',')   # ['a', 'b', 'c']\n'-'.join(parts)               # 'a-b-c'" },
  { term: 'strip() / replace()', category: 'Strings', description: 'strip removes spaces (or given characters) from both ends. replace swaps every match.', example: "'  hi  '.strip()          # 'hi'\n'a-b-c'.replace('-', '/') # 'a/b/c'" },
  { term: 'lower() / upper() / title()', category: 'Strings', description: 'Change the case of a string. Strings never change in place, so keep the result.', example: "'Hello'.lower()  # 'hello'" },
  { term: 'in / startswith() / endswith()', category: 'Strings', description: 'Test whether a string contains, starts with or ends with some text.', example: "'box' in 'utilitybox'           # True\n'file.txt'.endswith('.txt')     # True" },
  { term: 'Multi-line strings', category: 'Strings', description: 'Triple quotes keep line breaks.', example: "text = '''Line one\nLine two'''" },

  { term: 'Lists', category: 'Lists, tuples and sets', description: 'An ordered, changeable collection. append adds one item and extend adds several.', example: "items = [3, 1, 2]\nitems.append(4)\nitems.extend([5, 6])\nlen(items)  # 6" },
  { term: 'sorted() vs .sort()', category: 'Lists, tuples and sets', description: 'sorted returns a new sorted list; .sort() sorts the list in place and returns None. Both take key= and reverse=.', example: "names = ['bo', 'Ada', 'cy']\nsorted(names, key=str.lower)\nnames.sort(reverse=True)" },
  { term: 'List comprehension', category: 'Lists, tuples and sets', description: 'Build a list from another in one line, with an optional filter.', example: 'squares = [n * n for n in range(10) if n % 2 == 0]' },
  { term: 'enumerate()', category: 'Lists, tuples and sets', description: 'Loop with both the index and the item.', example: "for i, name in enumerate(['a', 'b'], start=1):\n    print(i, name)" },
  { term: 'zip()', category: 'Lists, tuples and sets', description: 'Loop over several lists side by side. It stops at the shortest.', example: "for name, score in zip(names, scores):\n    print(name, score)" },
  { term: 'Tuples and unpacking', category: 'Lists, tuples and sets', description: 'A tuple is an ordered collection that cannot change. Unpacking assigns its items to several names at once.', example: 'point = (3, 4)\nx, y = point\na, b = b, a  # swap two variables' },
  { term: 'Sets', category: 'Lists, tuples and sets', description: 'An unordered collection with no duplicates. Fast for "is this in it?" and for unions and intersections.', example: "seen = {1, 2, 3}\nseen.add(2)        # still {1, 2, 3}\n{1, 2} | {2, 3}    # {1, 2, 3}\n{1, 2} & {2, 3}    # {2}" },

  { term: 'Dictionaries', category: 'Dictionaries', description: 'Key-value pairs. Keys must be unchangeable types, such as strings, numbers or tuples.', example: "user = {'name': 'Ada', 'age': 36}\nuser['email'] = 'ada@example.com'" },
  { term: '.get()', category: 'Dictionaries', description: 'Read a key without an error if it is missing, with an optional default.', example: "user.get('phone')          # None\nuser.get('phone', 'n/a')   # 'n/a'" },
  { term: '.items() / .keys() / .values()', category: 'Dictionaries', description: 'Loop over the pairs, keys or values.', example: 'for key, value in user.items():\n    print(key, value)' },
  { term: 'Dict comprehension', category: 'Dictionaries', description: 'Build a dictionary in one line.', example: "lengths = {word: len(word) for word in ['a', 'abc']}" },
  { term: 'del / .pop()', category: 'Dictionaries', description: 'Remove a key. pop also returns the value, and takes a default if the key may be missing.', example: "del user['age']\nemail = user.pop('email', None)" },
  { term: 'collections.Counter', category: 'Dictionaries', description: 'Count how often each item appears.', example: "from collections import Counter\nCounter('mississippi').most_common(2)  # [('i', 4), ('s', 4)]" },

  { term: 'if / elif / else', category: 'Control flow', description: 'Run code only when a condition is true. Indentation marks the block.', example: "if score >= 70:\n    grade = 'A'\nelif score >= 50:\n    grade = 'B'\nelse:\n    grade = 'C'" },
  { term: 'Conditional expression', category: 'Control flow', description: 'A one-line if/else that gives a value.', example: "label = 'adult' if age >= 18 else 'child'" },
  { term: 'for and range()', category: 'Control flow', description: 'Loop over any collection. range(start, stop, step) gives numbers up to, but not including, stop.', example: 'for n in range(1, 11):\n    print(n)' },
  { term: 'while', category: 'Control flow', description: 'Loop while a condition is true.', example: 'while attempts < 3:\n    attempts += 1' },
  { term: 'break / continue', category: 'Control flow', description: 'break leaves the loop; continue skips to the next turn.', example: 'for line in lines:\n    if not line:\n        continue\n    if line == "END":\n        break' },
  { term: 'match (3.10+)', category: 'Control flow', description: 'Structural pattern matching: compare a value against several patterns. _ matches anything.', example: "match command:\n    case 'start':\n        start()\n    case 'stop' | 'quit':\n        stop()\n    case _:\n        print('Unknown command')" },
  { term: 'any() / all()', category: 'Control flow', description: 'True if any item, or every item, is true.', example: 'any(n < 0 for n in numbers)\nall(n > 0 for n in numbers)' },

  { term: 'def', category: 'Functions', description: 'Define a function. Parameters can have default values.', example: "def greet(name, greeting='Hello'):\n    return f'{greeting}, {name}!'" },
  { term: '*args and **kwargs', category: 'Functions', description: '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dictionary.', example: 'def log(*args, **kwargs):\n    print(args, kwargs)\n\nlog(1, 2, level="info")' },
  { term: 'lambda', category: 'Functions', description: 'A small one-line function without a name, often used as a sort key.', example: "people.sort(key=lambda p: p['age'])" },
  { term: 'Type hints', category: 'Functions', description: 'Note the expected types. Python does not enforce them, but editors and tools such as mypy check them. list[float] needs Python 3.9 or later; older versions use List[float] from typing.', example: 'def total(prices: list[float]) -> float:\n    return sum(prices)' },
  { term: 'Mutable default arguments', category: 'Functions', description: 'A default value is created once, not on every call, so a default list is shared between calls. Use None instead.', example: 'def add(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items' },

  { term: 'try / except', category: 'Errors and files', description: 'Handle an error. else runs if there was no error; finally always runs. Catch the specific error, not everything.', example: "try:\n    value = int(text)\nexcept ValueError:\n    value = 0\nelse:\n    print('Parsed')\nfinally:\n    print('Done')" },
  { term: 'raise', category: 'Errors and files', description: 'Signal an error yourself.', example: "if amount < 0:\n    raise ValueError('amount must not be negative')" },
  { term: 'with open()', category: 'Errors and files', description: 'Open a file and close it automatically, even after an error. Give the encoding for text files.', example: "with open('notes.txt', encoding='utf-8') as f:\n    for line in f:\n        print(line.rstrip())" },
  { term: 'Writing a file', category: 'Errors and files', description: "'w' replaces the file and 'a' adds to the end.", example: "with open('out.txt', 'w', encoding='utf-8') as f:\n    f.write('Hello\\n')" },
  { term: 'pathlib', category: 'Errors and files', description: 'Work with file paths as objects. It handles Windows and Unix separators for you.', example: "from pathlib import Path\npath = Path('data') / 'report.csv'\nif path.exists():\n    text = path.read_text(encoding='utf-8')\nfor p in Path('.').glob('*.py'):\n    print(p.name)" },
  { term: 'json', category: 'Errors and files', description: 'Convert between JSON text and Python dictionaries and lists.', example: "import json\ndata = json.loads('{\"a\": 1}')\ntext = json.dumps(data, indent=2)" },
  { term: 'csv', category: 'Errors and files', description: 'Read CSV files as dictionaries, one per row. Open the file with newline=\'\'.', example: "import csv\nwith open('people.csv', newline='', encoding='utf-8') as f:\n    for row in csv.DictReader(f):\n        print(row['name'])" },

  { term: 'class', category: 'Classes', description: 'Define your own type. __init__ sets up a new object, and self is the object itself.', example: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount' },
  { term: '@dataclass', category: 'Classes', description: 'Write __init__, __repr__ and comparison methods for you, from the class fields.', example: 'from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: float\n    y: float' },
  { term: '__str__ / __repr__', category: 'Classes', description: '__str__ is the readable text for print(); __repr__ is the unambiguous text for debugging.' },
  { term: 'is vs ==', category: 'Classes', description: '== compares values; "is" checks whether two names point to the same object. Use "is" only for None, True and False.', example: 'if result is None:\n    ...' },

  { term: 'import', category: 'Modules and environment', description: 'Use code from another module.', example: 'import math\nfrom datetime import date\nimport numpy as np' },
  { term: "if __name__ == '__main__'", category: 'Modules and environment', description: 'Run code only when the file is run directly, not when it is imported.', example: "def main():\n    ...\n\nif __name__ == '__main__':\n    main()" },
  { term: 'venv', category: 'Modules and environment', description: 'Create a virtual environment, so each project has its own packages. On Windows, activate with .venv\\Scripts\\activate.', example: 'python -m venv .venv\nsource .venv/bin/activate' },
  { term: 'pip install', category: 'Modules and environment', description: 'Install a package into the active environment. A requirements.txt file lists a project\'s packages.', example: 'python -m pip install requests\npython -m pip install -r requirements.txt\npython -m pip freeze > requirements.txt' },
  { term: 'sys.argv / argparse', category: 'Modules and environment', description: 'sys.argv lists the command-line arguments. argparse builds a proper command-line interface with help text.', example: "import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument('path')\nargs = parser.parse_args()" },
  { term: 'os.environ', category: 'Modules and environment', description: 'Read environment variables, with a default if one is not set.', example: "import os\ntoken = os.environ.get('API_TOKEN', '')" },
  { term: 'subprocess.run()', category: 'Modules and environment', description: 'Run another program. Pass the command as a list to avoid shell quoting problems.', example: "import subprocess\nresult = subprocess.run(['git', 'status'], capture_output=True, text=True, check=True)\nprint(result.stdout)" },
  { term: 'datetime', category: 'Modules and environment', description: 'Dates and times. timedelta adds or subtracts time; strftime formats a date as text.', example: "from datetime import datetime, timedelta\nnow = datetime.now()\nnext_week = now + timedelta(days=7)\nnow.strftime('%Y-%m-%d %H:%M')" },
  { term: 're', category: 'Modules and environment', description: 'Regular expressions. Use raw strings (r\'...\') for patterns.', example: "import re\nre.findall(r'\\d+', 'a1 b22 c333')  # ['1', '22', '333']" }
];
