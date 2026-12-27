// LeetCode 981 · Time Based Key-Value Store (Medium)
// https://leetcode.com/problems/time-based-key-value-store/
//
// 1. IN PLAIN WORDS
//   set(key, value, time) stores a value. get(key, time) returns the value with the latest time that is
//   not after the asked time, or "". Times in set always rise.
//
// 2. EXAMPLES
//   set("a", "x", 1), get("a", 3) -> "x", set("a", "y", 4), get("a", 4) -> "y", get("a", 0) -> ""
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scanning all the stored values of a key on each get.
//
// 4. THE PROPERTY
//   Times arrive in rising order, so each key's list is sorted without any work -> binary search for
//   the last time that is <= the asked one.

// ---------------------------------------------------------------
// WAY 1 · Scan the list
// time: get O(n)   space: O(n)
// ---------------------------------------------------------------
class TimeMapBrute {
  constructor() {
    this.entries = [];
  }

  set(key, value, time) {
    this.entries.push({ key: key, value: value, time: time });
  }

  get(key, time) {
    let answer = "";

    for (const entry of this.entries) {
      if (entry.key === key && entry.time <= time) {
        answer = entry.value; // later ones overwrite earlier ones
      }
    }

    return answer;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Sorted list per key (write this one)
// time: set O(1), get O(log n)   space: O(n)
// ---------------------------------------------------------------
class TimeMap {
  constructor() {
    this.history = new Map(); // key -> [{ time, value }], sorted by time
  }

  set(key, value, time) {
    if (!this.history.has(key)) {
      this.history.set(key, []);
    }

    this.history.get(key).push({ time: time, value: value });
  }

  get(key, time) {
    const entries = this.history.get(key) || [];

    // Find the first entry that is too late
    let low = 0;
    let high = entries.length;

    while (low < high) {
      const middle = Math.floor((low + high) / 2);

      if (entries[middle].time > time) {
        high = middle;
      } else {
        low = middle + 1;
      }
    }
    //> key, askedTime: time, storedTimes: entries.map((e) => e.time), firstTooLate: low

    // The one before it is the answer
    if (low === 0) {
      return "";
    }

    return entries[low - 1].value;
  }
}

// DRY RUN of TimeMap   (your own input: npm run dry 981 ...)
//   input: set("a", "x", 1), get("a", 3), set("a", "y", 4), get("a", 4), get("a", 0), get("b", 1)
//
//   key | askedTime | storedTimes | firstTooLate
//   ----|-----------|-------------|-------------
//   a   | 3         | [1]         | 1
//   a   | 4         | [1, 4]      | 2
//   a   | 0         | [1, 4]      | 0
//   b   | 1         | []          | 0

// COMPARE
//   way                   time                     space   right when
//   Scan the list         get O(n)                 O(n)    say it first
//   Sorted list per key   set O(1), get O(log n)   O(n)    the default answer
//
// REMEMBER
//   Data that arrives in order is already sorted. "Last one that is <= x" = one before the first > x.

module.exports = { TimeMapBrute, TimeMap };
