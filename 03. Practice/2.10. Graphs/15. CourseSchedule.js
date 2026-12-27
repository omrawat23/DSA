// LeetCode 207 · Course Schedule (Medium)
// https://leetcode.com/problems/course-schedule/
//
// 1. IN PLAIN WORDS
//   A pair [a, b] means: before course a you need course b. Can all n courses be finished?
//
// 2. EXAMPLES
//   2, [[1, 0]]          -> true
//   2, [[1, 0], [0, 1]]  -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From each course, following all its requirements to see if it needs itself, again and again.
//
// 4. THE PROPERTY
//   It's impossible only if there is a cycle. Three states find it in one DFS: new, being checked, done.
//   Meeting a course that is still being checked means we went in a circle.

// ---------------------------------------------------------------
// WAY 1 · Follow every path
// time: exponential at worst   space: O(n)
// ---------------------------------------------------------------
function canFinishBrute(n, pairs) {
  function needsItself(course, path) {
    if (path.includes(course)) {
      return true;
    }

    const longer = [...path, course];

    return pairs.some(([a, b]) => a === course && needsItself(b, longer));
  }

  for (let course = 0; course < n; course++) {
    if (needsItself(course, [])) {
      return false;
    }
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 2 · Take free courses (Kahn)
// time: O(n + pairs)   space: O(n + pairs)
// ---------------------------------------------------------------
function canFinishKahn(n, pairs) {
  const opens = [];
  const waitingFor = new Array(n).fill(0);

  for (let course = 0; course < n; course++) {
    opens.push([]);
  }

  for (const [a, b] of pairs) {
    opens[b].push(a);
    waitingFor[a]++;
  }

  const queue = [];

  for (let course = 0; course < n; course++) {
    if (waitingFor[course] === 0) {
      queue.push(course);
    }
  }

  for (const course of queue) {
    for (const next of opens[course]) {
      waitingFor[next]--;

      if (waitingFor[next] === 0) {
        queue.push(next);
      }
    }
  }

  return queue.length === n; // courses in a cycle never became free
}

// ---------------------------------------------------------------
// WAY 3 · DFS with three states (write this one)
// time: O(n + pairs)   space: O(n + pairs)
// ---------------------------------------------------------------
function canFinish(n, pairs) {
  const needs = [];

  for (let course = 0; course < n; course++) {
    needs.push([]);
  }

  for (const [a, b] of pairs) {
    needs[a].push(b);
  }

  const state = new Array(n).fill("new");

  function isPossible(course) {
    //> course, state: state[course]

    if (state[course] === "checking") {
      return false; // back at a course on the current path: a cycle
    }

    if (state[course] === "done") {
      return true;
    }

    state[course] = "checking";

    for (const needed of needs[course]) {
      if (!isPossible(needed)) {
        return false;
      }
    }

    state[course] = "done";

    return true;
  }

  for (let course = 0; course < n; course++) {
    if (!isPossible(course)) {
      return false;
    }
  }

  return true;
}

// DRY RUN of canFinish   (your own input: npm run dry 207 ...)
//   input: 3, [[0,1],[1,2],[2,0]]
//
//   course | state
//   -------|---------
//   0      | new
//   1      | new
//   2      | new
//   0      | checking
//
//   answer: false

// COMPARE
//   way                        time                   space          right when
//   Follow every path          exponential at worst   O(n)           say it first
//   Take free courses (Kahn)   O(n + pairs)           O(n + pairs)   you also want the order (LC 210)
//   DFS with three states      O(n + pairs)           O(n + pairs)   the default answer
//
// FOLLOW-UPS
//   Course Schedule II (LC 210) wants the order: see Topological Sort. Mind that LeetCode writes
//   [course, needed first], the other way round.
//
// REMEMBER
//   A cycle in arrows: "visited" isn't enough, you need "on the current path".

module.exports = { canFinishBrute, canFinishKahn, canFinish };
