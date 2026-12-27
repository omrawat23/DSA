// Sort Objects by a Key (Easy)
//
// 1. IN PLAIN WORDS
//   Return a new list of objects sorted by the given key. Works for numbers and text.
//   The original list stays as it is, and equal items keep their order.
//
// 2. EXAMPLES
//   [{n: "b", a: 2}, {n: "a", a: 1}], "a"  -> [{n: "a", a: 1}, {n: "b", a: 2}]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow: sort() is O(n log n). The traps are in the comparator.
//
// 4. THE PROPERTY
//   A comparator returns a negative number for "a first", positive for "b first", 0 for a tie.
//
// FROM YOUR NOTION
//   a[key] - b[key] fails on text ("x" - "y" is NaN), and sort() changes the original.
//   Your first version, with < and >, handles both.

// ---------------------------------------------------------------
// WAY 1 · Insertion sort
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function sortByKeyInsertion(items, key) {
  const sorted = [];

  for (const item of items) {
    let position = sorted.length;

    // Move left past strictly bigger items. "Strictly" keeps ties in order
    while (position > 0 && sorted[position - 1][key] > item[key]) {
      position--;
    }

    sorted.splice(position, 0, item);
  }

  return sorted;
}

// ---------------------------------------------------------------
// WAY 2 · sort() with a comparator (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function sortByKey(items, key) {
  const copy = [...items]; // sort() would change the original

  copy.sort((a, b) => {
    if (a[key] < b[key]) {
      return -1;
    }

    if (a[key] > b[key]) {
      return 1;
    }

    return 0;
  });

  return copy;
}

// COMPARE
//   way                        time         space   right when
//   Insertion sort             O(n^2)       O(n)    seeing the comparisons
//   sort() with a comparator   O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Copy first. Use < and > when the values may be text.

module.exports = { sortByKeyInsertion, sortByKey };
