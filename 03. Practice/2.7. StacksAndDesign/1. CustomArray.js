// Array From Scratch (Easy)
//
// 1. IN PLAIN WORDS
//   Build push(value), pop(), shift(), get(index) and delete(index) on top of a plain object.
//   pop, shift and delete return what they removed, or undefined.
//
// 2. EXAMPLES
//   push("a"), push("b"), push("c"), delete(1) -> "b", get(1) -> "c"
//
// 3. WHY THE FIRST IDEA IS SLOW
//   This shows WHY some array operations are slow: shift and delete move every later item.
//
// 4. THE PROPERTY
//   An array is numbered slots plus a length. Work at the end moves nothing: O(1).
//   Work at the front renumbers everything: O(n).
//
// FROM YOUR NOTION
//   on your page, pop() and shift() on an EMPTY array made length -1. The guards below fix that.

// ---------------------------------------------------------------
// WAY 1 · Built-in array, for comparison
// time: end O(1), front O(n)   space: O(n)
// ---------------------------------------------------------------
class BuiltInArray {
  constructor() {
    this.items = [];
  }

  push(value) {
    return this.items.push(value);
  }

  pop() {
    return this.items.pop();
  }

  shift() {
    return this.items.shift();
  }

  get(index) {
    return this.items[index];
  }

  delete(index) {
    return this.items.splice(index, 1)[0];
  }
}

// ---------------------------------------------------------------
// WAY 2 · Object + length (write this one)
// time: end O(1), front O(n)   space: O(n)
// ---------------------------------------------------------------
class CustomArray {
  constructor() {
    this.length = 0;
    this.data = {};
  }

  push(value) {
    this.data[this.length] = value;
    this.length++;

    return this.length;
  }

  pop() {
    return this.delete(this.length - 1); // nothing comes after it, so no shifting
  }

  shift() {
    return this.delete(0); // everything comes after it
  }

  get(index) {
    return this.data[index];
  }

  delete(index) {
    if (index < 0 || index >= this.length) {
      return undefined;
    }

    const removed = this.data[index];

    // Close the gap: each later item moves one place to the left
    for (let i = index; i < this.length - 1; i++) {
      this.data[i] = this.data[i + 1];
    }

    // The last slot is now a spare copy
    delete this.data[this.length - 1];
    this.length--;
    //> deleted: index, removed, length: this.length

    return removed;
  }
}

// DRY RUN of CustomArray   (your own input: npm run dry custom-array ...)
//   input: push("a"), push("b"), push("c"), delete(1), get(1), shift(), pop(), pop(), push("z")
//
//   deleted | removed | length
//   --------|---------|-------
//   1       | b       | 2
//   0       | a       | 1
//   0       | c       | 0

// COMPARE
//   way                              time                   space   right when
//   Built-in array, for comparison   end O(1), front O(n)   O(n)    real code
//   Object + length                  end O(1), front O(n)   O(n)    understanding arrays
//
// REMEMBER
//   push and pop are O(1). shift, unshift and splice are O(n): keep them out of loops.

module.exports = { BuiltInArray, CustomArray };
