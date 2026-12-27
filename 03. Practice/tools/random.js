// Small random helpers for making test inputs
const int = (low, high) => low + Math.floor(Math.random() * (high - low + 1));
const list = (length, low, high) => Array.from({ length }, () => int(low, high));
const word = (length, letters) =>
  Array.from({ length }, () => letters[int(0, letters.length - 1)]).join("");

module.exports = { int, list, word };
