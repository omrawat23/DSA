// Return [most frequent, least frequent] element; ties go to the smaller value.
// JS concept: Map plays the role of Python's Counter. Unlike a plain object, its keys stay numbers.
function getFrequencies(v) {
  const count = new Map();
  for (const x of v) count.set(x, (count.get(x) ?? 0) + 1);

  let high = null;
  let low = null;
  for (const [num, c] of count) {
    if (high === null || c > count.get(high) || (c === count.get(high) && num < high)) high = num;
    if (low === null || c < count.get(low) || (c === count.get(low) && num < low)) low = num;
  }
  return [high, low];
}

module.exports = { getFrequencies };

// Link: https://www.codingninjas.com/studio/problems/k-most-occurrent-numbers_625382
