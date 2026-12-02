// Count how often each value 1..n appears in arr.
// JS concept: for small integer keys, a plain array is the fastest hash table.
function countFrequency(n, x, arr) {
  const freq = new Array(n).fill(0);
  for (const v of arr) {
    if (v >= 1 && v <= n) freq[v - 1]++;
  }
  return freq;
}

module.exports = { countFrequency };

// Link: https://www.codingninjas.com/studio/problems/count-frequency-in-a-range_8365446
