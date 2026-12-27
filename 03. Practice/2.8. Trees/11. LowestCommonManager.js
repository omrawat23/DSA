// Lowest Common Manager (Hard)
// On your AlgoExpert list: number 61
//
// 1. IN PLAIN WORDS
//   A company tree: each person is { value, reports: [...] }. Find the lowest person who has both
//   given people below them. A person counts as being below themselves.
//
// 2. EXAMPLES
//   0 manages 1 and 2, 1 manages 3 and 4:  people 3 and 4 -> 1,  people 3 and 2 -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking "are both below you?" at every level walks the same people again and again.
//
// 4. THE PROPERTY
//   Ask each person: "how many of the two are in your team, including you?" The FIRST person,
//   from the bottom up, who answers 2 is the one we want.

// ---------------------------------------------------------------
// WAY 1 · Check whole teams, going down
// time: O(n * depth)   space: O(depth)
// ---------------------------------------------------------------
function isInTeam(person, wanted) {
  if (person === wanted) {
    return true;
  }

  return person.reports.some((report) => isInTeam(report, wanted));
}

function managerBrute(top, a, b) {
  for (const report of top.reports) {
    if (isInTeam(report, a) && isInTeam(report, b)) {
      return managerBrute(report, a, b); // someone lower also has both
    }
  }

  return top;
}

// ---------------------------------------------------------------
// WAY 2 · Count from the bottom up (write this one)
// time: O(n)   space: O(depth)
// ---------------------------------------------------------------
function lowestManager(top, a, b) {
  let answer = null;

  // Returns how many of the two people are in this team
  function count(person) {
    let found = 0;

    for (const report of person.reports) {
      found += count(report);
    }

    if (person === a || person === b) {
      found++;
    }
    //> person: person.value, found

    // The first one to reach 2 is the lowest. Their own managers reach 2 later
    if (found === 2 && answer === null) {
      answer = person;
    }

    return found;
  }

  count(top);

  return answer;
}

// DRY RUN of lowestManager   (your own input: npm run dry lowest-manager ...)
//   input: [null,0,0,1,1], 3, 4
//
//   person | found
//   -------|------
//   3      | 1
//   4      | 1
//   1      | 2
//   2      | 0
//   0      | 2
//
//   answer: 1

// COMPARE
//   way                             time           space      right when
//   Check whole teams, going down   O(n * depth)   O(depth)   say it first
//   Count from the bottom up        O(n)           O(depth)   the default answer
//
// FOLLOW-UPS
//   A binary tree instead (LC 236)? The same thing with left and right.
//
// REMEMBER
//   Lowest shared parent = the first node, bottom up, that sees both.

module.exports = { managerBrute, lowestManager };
