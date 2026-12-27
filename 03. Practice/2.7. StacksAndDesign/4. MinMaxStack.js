// Min Max Stack (Medium)
// On your AlgoExpert list: number 36
//
// 1. IN PLAIN WORDS
//   A stack with push(value), pop(), peek(), getMin() and getMax(), all in O(1).
//
// 2. EXAMPLES
//   push(5), push(7), push(2): getMin -> 2, getMax -> 7. After pop(): getMin -> 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scanning for the min on each call is O(n). One "min" variable breaks on pop: which value
//   was the min before?
//
// 4. THE PROPERTY
//   A stack's lower part never changes while something is on top. So each item can remember
//   the min and max of everything up to itself.

// ---------------------------------------------------------------
// WAY 1 · Scan when asked
// time: getMin O(n)   space: O(n)
// ---------------------------------------------------------------
class ScanStack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  getMin() {
    return Math.min(...this.items);
  }

  getMax() {
    return Math.max(...this.items);
  }
}

// ---------------------------------------------------------------
// WAY 2 · Each item remembers min and max (write this one)
// time: all O(1)   space: O(n)
// ---------------------------------------------------------------
class MinMaxStack {
  constructor() {
    this.items = []; // { value, min, max }
  }

  push(value) {
    let min = value;
    let max = value;

    if (this.items.length > 0) {
      const top = this.items[this.items.length - 1];
      min = Math.min(value, top.min);
      max = Math.max(value, top.max);
    }

    this.items.push({ value: value, min: min, max: max });
    //> pushed: value, min, max
  }

  pop() {
    return this.items.pop().value; // its min and max leave with it
  }

  peek() {
    return this.items[this.items.length - 1].value;
  }

  getMin() {
    return this.items[this.items.length - 1].min;
  }

  getMax() {
    return this.items[this.items.length - 1].max;
  }
}

// DRY RUN of MinMaxStack   (your own input: npm run dry min-max-stack ...)
//   input: push(5), push(7), push(2), getMin(), getMax(), pop(), getMin(), peek()
//
//   pushed | min | max
//   -------|-----|----
//   5      | 5   | 5
//   7      | 5   | 7
//   2      | 2   | 7

// COMPARE
//   way                               time          space   right when
//   Scan when asked                   getMin O(n)   O(n)    getMin is rarely called
//   Each item remembers min and max   all O(1)      O(n)    the default answer
//
// REMEMBER
//   Store the answer next to each item, so pop brings back the old answer for free.

module.exports = { ScanStack, MinMaxStack };
