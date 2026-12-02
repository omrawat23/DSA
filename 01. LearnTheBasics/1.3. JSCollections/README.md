# 1.3. JS Collections (the JavaScript "STL")

The original repo points Python users at `collections`, `heapq`, `functools` and `itertools`.
These are the JavaScript equivalents used throughout this folder.

| Python | JavaScript | Notes |
| :-- | :-- | :-- |
| `list` | `Array` | `push`/`pop` are O(1); `shift`/`unshift` are O(n) |
| `dict` | `Map` | keeps key types (`1` stays a number); plain objects turn keys into strings |
| `set` | `Set` | `has`, `add`, `delete` are O(1) average |
| `Counter(arr)` | `for (const x of arr) m.set(x, (m.get(x) ?? 0) + 1)` | see `1.6. LearnBasicHashing/2. HighLowFreq.js` |
| `deque` | none built in | use an array plus a head index, or write a linked list |
| `heapq` | none built in | write a binary heap (comes up later in the sheet) |
| `//` integer division | `Math.floor(a / b)` or `Math.trunc(a / b)` | `trunc` rounds toward zero, like C++ |
| `s[::-1]` | `s.split("").reverse().join("")` | strings are immutable and have no `reverse()` |
| big ints | `BigInt` (`10n ** 30n`) | `Number` is exact only up to `2 ** 53 - 1` |
| `sorted(nums)` | `[...nums].sort((a, b) => a - b)` | the default `sort()` compares as strings |
| `functools.lru_cache` | a `Map` memo | see `1.5. LearnBasicRecursion/FibonacciLeet.js` |

See `collections.js` for runnable examples.
