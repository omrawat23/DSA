// 4. The `for...of` loop: iterates over VALUES of any iterable.
// Iterables: arrays, strings, Map, Set, arguments, NodeList, generators. NOT plain objects.

// Arrays: values directly.
function sum(arr) {
  let total = 0;
  for (const x of arr) total += x;
  return total;
}

// Need the index too? Use entries() + destructuring.
function indexOfMax(arr) {
  let best = -1;
  for (const [i, x] of arr.entries()) {
    if (best === -1 || x > arr[best]) best = i;
  }
  return best;
}

// Strings: iterates characters. Unlike s[i], it handles emoji and other surrogate pairs correctly.
function countVowels(s) {
  let count = 0;
  for (const ch of s.toLowerCase()) if ("aeiou".includes(ch)) count++;
  return count;
}

function charCount(s) {
  let count = 0;
  for (const _ of s) count++;
  return count; // "😀".length is 2, but this returns 1
}

// Map: each item is a [key, value] pair.
function invertMap(map) {
  const out = new Map();
  for (const [k, v] of map) out.set(v, k);
  return out;
}

// Set: unique values.
function intersection(a, b) {
  const setB = new Set(b);
  const out = [];
  for (const x of new Set(a)) if (setB.has(x)) out.push(x);
  return out;
}

// Plain objects aren't iterable. Go through Object.keys / values / entries instead.
function sumObjectValues(obj) {
  let total = 0;
  for (const v of Object.values(obj)) total += v;
  return total;
}

// Generators make your own iterables, lazily.
function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}

function rangeToArray(start, end, step) {
  const out = [];
  for (const i of range(start, end, step)) out.push(i);
  return out;
}

module.exports = { sum, indexOfMax, countVowels, charCount, invertMap, intersection, sumObjectValues, range, rangeToArray };

if (require.main === module) {
  console.log("sum [1,2,3]:", sum([1, 2, 3]));
  console.log("index of max in [4,9,2]:", indexOfMax([4, 9, 2]));
  console.log("vowels in 'JavaScript':", countVowels("JavaScript"));
  console.log("'a😀b' length vs chars:", "a😀b".length, charCount("a😀b"));
  console.log("invert:", invertMap(new Map([["a", 1], ["b", 2]])));
  console.log("intersection:", intersection([1, 2, 2, 3], [2, 3, 4]));
  console.log("sum object values:", sumObjectValues({ x: 1, y: 2 }));
  console.log("range(0, 10, 3):", rangeToArray(0, 10, 3));
}
