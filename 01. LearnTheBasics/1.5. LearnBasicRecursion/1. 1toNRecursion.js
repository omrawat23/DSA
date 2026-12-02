// Print 1..x with recursion (no loops).
// JS concept: the inner arrow function is a closure, so it can push into `result`.
function printNos(x) {
  const result = [];
  const recur = (i) => {
    if (i > x) return;
    result.push(i);
    recur(i + 1);
  };
  recur(1);
  return result;
}

module.exports = { printNos };

// Link: https://www.codingninjas.com/studio/problems/print-1-to-n_628290
