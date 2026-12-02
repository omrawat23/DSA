// 5. The `for...in` loop: iterates over the KEYS (property names) of an object, as strings.
// Use it for plain objects. Avoid it for arrays: keys come back as strings ("0", "1", ...),
// and it also walks inherited and extra properties.

function keysOf(obj) {
  const keys = [];
  for (const key in obj) keys.push(key);
  return keys;
}

// Counting with a plain object (a common hashing pattern in interviews).
function letterFrequency(s) {
  const freq = {};
  for (const ch of s) freq[ch] = (freq[ch] ?? 0) + 1;
  let best = null;
  for (const ch in freq) {
    if (best === null || freq[ch] > freq[best]) best = ch;
  }
  return { freq, mostCommon: best };
}

// Only own properties: for...in also walks the prototype chain, so filter with Object.hasOwn.
function ownKeys(obj) {
  const keys = [];
  for (const key in obj) {
    if (Object.hasOwn(obj, key)) keys.push(key);
  }
  return keys;
}

// Why not for arrays: the index is a string, and extra properties sneak in.
function forInOnArray() {
  const arr = [10, 20];
  arr.extra = "oops";
  const seen = [];
  for (const i in arr) seen.push(i);
  return seen; // ["0", "1", "extra"]: strings, plus the extra property
}

module.exports = { keysOf, letterFrequency, ownKeys, forInOnArray };

if (require.main === module) {
  console.log("keys:", keysOf({ a: 1, b: 2 }));
  console.log("letter frequency:", letterFrequency("banana"));
  const child = Object.create({ inherited: true });
  child.own = 1;
  console.log("all keys:", keysOf(child), "own keys:", ownKeys(child));
  console.log("for...in on an array:", forInOnArray());
}
