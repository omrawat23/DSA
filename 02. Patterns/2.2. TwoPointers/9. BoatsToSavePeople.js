// LeetCode 881: Boats to Save People
// Each boat carries at most 2 people and at most `limit` weight.
// Return the fewest boats.
//
// Pattern: sort + opposite ends (greedy)
//   Pair the lightest person with the heaviest.
//   The heaviest person always gets a boat now.
//   The lightest goes along only if they both fit.
//   Either way, that's one boat.
//
// My mistakes (from the Gemini session):
// - On sum === limit I did boats++ but moved neither pointer,
//   so the loop never ended.
// - Wrote left-- (goes backwards past 0) instead of left++.
// - When the pair didn't fit, I moved right but didn't count the boat.
// - Checked only sum === limit. Any sum <= limit fits.
// - Used left < right, so the last person alone (left === right)
//   never got a boat.

// O(n log n) time for the sort, O(1) extra space.
// Sorts people in place.
function numRescueBoats(people, limit) {
  people.sort((a, b) => a - b);

  let left = 0; // lightest person left
  let right = people.length - 1; // heaviest person left
  let boats = 0;

  while (left <= right) {
    const sum = people[left] + people[right];

    if (sum <= limit) {
      left++; // the lightest person rides along
    }

    right--; // the heaviest person always boards
    boats++;
  }

  return boats;
}

module.exports = { numRescueBoats };

// Link: https://leetcode.com/problems/boats-to-save-people/description/
