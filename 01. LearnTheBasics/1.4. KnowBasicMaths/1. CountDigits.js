// Count the digits of n that evenly divide n (zero digits are skipped).
// JS concept: String(n) + for...of iterates characters; Number(ch) converts back.
function countDigits(n) {
  let count = 0;
  for (const ch of String(n)) {
    const d = Number(ch);
    if (d === 0) continue;
    if (n % d === 0) count++;
  }
  return count;
}

module.exports = { countDigits };

// Link: https://www.codingninjas.com/studio/problems/count-digits_8416387
