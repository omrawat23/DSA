// Print "Coding Ninjas" n times with recursion.
// JS concept: console.log always adds a newline, so build one string instead.
function printNtimes(n) {
  if (n === 0) return "";
  return printNtimes(n - 1) + "Coding Ninjas ";
}

module.exports = { printNtimes };

if (require.main === module) console.log(printNtimes(3));

// Link: https://www.codingninjas.com/studio/problems/-print-n-times_8380707
