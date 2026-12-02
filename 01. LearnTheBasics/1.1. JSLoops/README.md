# 1.1. Loops in JavaScript

Every way to loop in JS, one file each. Run any file directly to see it in action,
e.g. `node "1. ForLoop.js"`.

| # | Loop | Iterates over | Can `break`? | Use it for |
| :- | :-- | :-- | :-- | :-- |
| 1 | `for (let i = 0; i < n; i++)` | a counter | yes | index access, custom steps, going backwards, two pointers |
| 2 | `while (cond)` | until the condition is false | yes | unknown iteration count: digits, binary search |
| 3 | `do { } while (cond)` | the same, but runs at least once | yes | when the body must run once (digits of 0) |
| 4 | `for (const x of iterable)` | values of arrays, strings, Map, Set, generators | yes | the default for walking a collection |
| 5 | `for (const k in obj)` | string keys of an object | yes | plain objects only, never arrays |
| 6 | `forEach` / `map` / `filter` / `reduce` / `some` / `every` / `find` | array items | no (`some`/`every`/`find` stop early) | transforming data, chaining |
| 7 | `break` / `continue` / `label:` | controls any loop above | n/a | early exit, skipping, leaving nested loops |
| 8 | `for await (const x of asyncIterable)` | async iterables | yes | streams, paginated APIs; `forEach` ignores `await` |

## Things that trip people up

- `for...in` on an array gives string indexes (`"0"`) and extra properties. Use `for...of`.
- Plain objects aren't iterable. Use `Object.keys`, `Object.values` or `Object.entries` with `for...of`.
- `forEach` can't be stopped with `break`, and it doesn't wait for `async` callbacks.
- `let` in a for loop creates a new binding each iteration; `var` shares one (see `closuresWithLet` / `closuresWithVar`).
- `new Array(r).fill(new Array(c))` shares one inner array. Use `Array.from({ length: r }, () => new Array(c).fill(0))`.
- Nested loops over the same input are O(n²). Two separate loops one after another are still O(n).
