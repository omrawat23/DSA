// Is the number a palindrome? Run with input on stdin, like the Coding Ninjas version.
// JS concept: strings have no reverse(), so split -> reverse -> join.
function isPalindromeNumber(n) {
  const s = String(n);
  return s === s.split("").reverse().join("");
}

module.exports = { isPalindromeNumber };

if (require.main === module) {
  const n = Number(require("fs").readFileSync(0, "utf8").trim());
  console.log(isPalindromeNumber(n) ? "true" : "false");
}

// Link: https://www.codingninjas.com/studio/problems/palindrome-number_624662
