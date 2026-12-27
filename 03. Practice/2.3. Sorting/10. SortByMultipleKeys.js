// Sort Objects by Multiple Keys (Easy)
//
// 1. IN PLAIN WORDS
//   Rows are { name, status, date }. Return a new list sorted by status in the order open, hold, done.
//   On a tie, newest date first. If that ties as well, name from A to Z.
//
// 2. EXAMPLES
//   Dev done 03-12, Amy open 03-09, Bob done 03-12, Eve open 03-09  -> Amy, Eve, Bob, Dev
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow. The trap is thinking of three sorts at the same time.
//
// 4. THE PROPERTY
//   "Then by" only matters when everything before it is a tie. So compare key by key and return
//   at the first difference.

// ---------------------------------------------------------------
// WAY 1 · Several sorts, last key first
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
// sort() is stable: ties keep their order. So sort by the LEAST important key first.
const STATUS_ORDER = { open: 0, hold: 1, done: 2 };

function sortRowsStable(rows) {
  const copy = [...rows];
  copy.sort((a, b) => a.name.localeCompare(b.name));
  copy.sort((a, b) => b.date.localeCompare(a.date)); // b before a = newest first
  copy.sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);

  return copy;
}

// ---------------------------------------------------------------
// WAY 2 · One comparator (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function sortRows(rows) {
  const copy = [...rows]; // sort() would change the original

  copy.sort((a, b) => {
    // Key 1: business order, so turn the words into numbers
    const byStatus = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];

    if (byStatus !== 0) {
      return byStatus;
    }

    // Key 2: ISO dates sort correctly as text. b first = descending
    const byDate = b.date.localeCompare(a.date);

    if (byDate !== 0) {
      return byDate;
    }

    // Key 3
    return a.name.localeCompare(b.name);
  });

  return copy;
}

// COMPARE
//   way                             time         space   right when
//   Several sorts, last key first   O(n log n)   O(n)    seeing what "stable" means
//   One comparator                  O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Return at the first key that differs. Swap a and b to reverse one key only.

module.exports = { sortRowsStable, sortRows };
