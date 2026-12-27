// LeetCode 380 · Insert Delete GetRandom O(1) (Medium, optional)
// https://leetcode.com/problems/insert-delete-getrandom-o1/
//
// 1. IN PLAIN WORDS
//   Build a collection with no repeats and three operations:
//     insert(val)   add it; false if it was already there
//     remove(val)   delete it; false if it wasn't there
//     getRandom()   any stored value, all equally likely
//   Trap: ALL three must be O(1) on average.
//
// 2. EXAMPLE
//   insert(1) -> true    remove(2) -> false   insert(2) -> true
//   getRandom() -> 1 or 2                     remove(1) -> true
//   insert(2) -> false   getRandom() -> 2
//
// 3. WHY ONE STRUCTURE ISN'T ENOUGH
//                 insert    remove    getRandom
//   array only    O(n)      O(n)      O(1)       must search for val
//   Set only      O(1)      O(1)      O(n)       has no positions to pick from
//   Each is slow exactly where the other is fast.
//
// 4. THE PROPERTIES
//   a) "Where is val?" is a lookup -> Map of value -> index in the array.
//   b) Removing from the END of an array is O(1). Order doesn't matter here,
//      so move the last value into the hole, then pop.

// ---------------------------------------------------------------
// WAY 1 · Array only                 insert/remove O(n), getRandom O(1)
// ---------------------------------------------------------------
class RandomizedSetArray {
  constructor() {
    this.values = [];
  }

  insert(val) {
    // A search on every call
    if (this.values.includes(val)) {
      return false;
    }

    this.values.push(val);
    return true;
  }

  remove(val) {
    const index = this.values.indexOf(val);

    if (index === -1) {
      return false;
    }

    this.values.splice(index, 1); // shifts everything after it
    return true;
  }

  getRandom() {
    const index = Math.floor(Math.random() * this.values.length);
    return this.values[index];
  }
}

// ---------------------------------------------------------------
// WAY 2 · Set only                   insert/remove O(1), getRandom O(n)
// ---------------------------------------------------------------
class RandomizedSetSet {
  constructor() {
    this.values = new Set();
  }

  insert(val) {
    if (this.values.has(val)) {
      return false;
    }

    this.values.add(val);
    return true;
  }

  remove(val) {
    return this.values.delete(val); // delete already returns true or false
  }

  getRandom() {
    // A Set has no index, so it must be copied into an array first
    const list = [...this.values];
    const index = Math.floor(Math.random() * list.length);
    return list[index];
  }
}

// ---------------------------------------------------------------
// WAY 3 · Array + Map (write this one)             all O(1) on average
// ---------------------------------------------------------------
class RandomizedSet {
  constructor() {
    this.values = []; // for getRandom
    this.indexOf = new Map(); // value -> its index in values
  }

  insert(val) {
    // Step 1: the Map answers "already here?"
    if (this.indexOf.has(val)) {
      return false;
    }

    // Step 2: its index will be the current length. Record, then push
    this.indexOf.set(val, this.values.length);
    this.values.push(val);
    //> call: `insert(${val})`, values: this.values, indexOf: this.indexOf

    return true;
  }

  remove(val) {
    if (!this.indexOf.has(val)) {
      return false;
    }

    // Step 1: where is the hole, and who is last?
    const hole = this.indexOf.get(val);
    const lastIndex = this.values.length - 1;
    const lastValue = this.values[lastIndex];

    // Step 2: the last value fills the hole, and the Map learns its new index
    this.values[hole] = lastValue;
    this.indexOf.set(lastValue, hole);

    // Step 3: drop the now spare last slot, and forget val.
    // Delete comes AFTER step 2, so it also works when val IS the last value
    this.values.pop();
    this.indexOf.delete(val);
    //> call: `remove(${val})`, values: this.values, indexOf: this.indexOf

    return true;
  }

  getRandom() {
    // Math.random() is 0 up to (not including) 1, so index is always valid
    const index = Math.floor(Math.random() * this.values.length);
    return this.values[index];
  }
}

// DRY RUN of RandomizedSet   (your own input: npm run dry 380 ...)
//   input: insert(10), insert(20), insert(30), remove(10), remove(20)
//
//   call       | values       | indexOf
//   -----------|--------------|-------------------
//   insert(10) | [10]         | {10→0}
//   insert(20) | [10, 20]     | {10→0, 20→1}
//   insert(30) | [10, 20, 30] | {10→0, 20→1, 30→2}
//   remove(10) | [30, 20]     | {20→1, 30→0}
//   remove(20) | [30]         | {30→0}

// COMPARE
//   way          insert   remove   getRandom   right when
//   array        O(n)     O(n)     O(1)        few values
//   Set          O(1)     O(1)     O(n)        getRandom is rare
//   array + Map  O(1)     O(1)     O(1)        the required answer; O(n) space
//
// FOLLOW-UPS
//   Repeats allowed (LC 381)?  Map each value to a Set of indices.
//   JS trap: if (this.indexOf.get(val)) fails for index 0, which is falsy. Use has().
//
// REMEMBER
//   When two structures are slow in opposite places, keep both in sync.
//   Order doesn't matter -> swap with the last item and pop for an O(1) delete.

module.exports = { RandomizedSetArray, RandomizedSetSet, RandomizedSet };
