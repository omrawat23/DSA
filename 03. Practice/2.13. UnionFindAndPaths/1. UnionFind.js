// Union Find (Medium)
//
// 1. IN PLAIN WORDS
//   Start with n separate places, 0 to n - 1. union(a, b) connects two groups and returns false if they
//   were connected already. connected(a, b) asks. groups() counts the groups.
//
// 2. EXAMPLES
//   n = 4: union(0, 1), union(1, 2): connected(0, 2) -> true, groups() -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Giving every place a group number means renumbering up to n places on each union.
//
// 4. THE PROPERTY
//   Each group needs only ONE representative. Let places point at a parent. The top one stands for the
//   group, and joining two groups changes one single pointer.

// ---------------------------------------------------------------
// WAY 1 · Group numbers
// time: union O(n), connected O(1)   space: O(n)
// ---------------------------------------------------------------
class GroupNumbers {
  constructor(n) {
    this.group = [];

    for (let place = 0; place < n; place++) {
      this.group.push(place);
    }
  }

  connected(a, b) {
    return this.group[a] === this.group[b];
  }

  union(a, b) {
    if (this.connected(a, b)) {
      return false;
    }

    const oldGroup = this.group[b];
    const newGroup = this.group[a];

    for (let place = 0; place < this.group.length; place++) {
      if (this.group[place] === oldGroup) {
        this.group[place] = newGroup;
      }
    }

    return true;
  }

  groups() {
    return new Set(this.group).size;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Parents, short paths, small under big (write this one)
// time: almost O(1) each   space: O(n)
// ---------------------------------------------------------------
class UnionFind {
  constructor(n) {
    this.parent = [];
    this.size = new Array(n).fill(1);
    this.count = n;

    for (let place = 0; place < n; place++) {
      this.parent.push(place); // everyone is their own boss at first
    }
  }

  // The top of the group
  find(place) {
    while (this.parent[place] !== place) {
      // Shortcut: point at my grandparent, so the next search is faster
      this.parent[place] = this.parent[this.parent[place]];
      place = this.parent[place];
    }

    return place;
  }

  connected(a, b) {
    return this.find(a) === this.find(b);
  }

  union(a, b) {
    let big = this.find(a);
    let small = this.find(b);

    if (big === small) {
      return false;
    }

    // The smaller group goes under the bigger one, which keeps the paths short
    if (this.size[big] < this.size[small]) {
      const temp = big;
      big = small;
      small = temp;
    }

    this.parent[small] = big;
    this.size[big] += this.size[small];
    this.count--;
    //> union: [a, b], parent: this.parent, groups: this.count

    return true;
  }

  groups() {
    return this.count;
  }
}

// DRY RUN of UnionFind   (your own input: npm run dry union-find ...)
//   input: start with 4, then union(0, 1), union(1, 2), union(0, 2), connected(0, 2), connected(0, 3),
//          groups()
//
//   union  | parent       | groups
//   -------|--------------|-------
//   [0, 1] | [0, 0, 2, 3] | 3
//   [1, 2] | [0, 0, 0, 3] | 2

// COMPARE
//   way                                     time                         space   right when
//   Group numbers                           union O(n), connected O(1)   O(n)    few unions
//   Parents, short paths, small under big   almost O(1) each             O(n)    the default answer
//
// REMEMBER
//   "Are these connected?" while links keep arriving -> union find.

module.exports = { GroupNumbers, UnionFind };
