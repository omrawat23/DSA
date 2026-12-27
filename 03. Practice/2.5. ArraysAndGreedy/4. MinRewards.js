// LeetCode 135 · Min Rewards (Candy) (Hard)
// https://leetcode.com/problems/candy/
// On your AlgoExpert list: number 44
//
// 1. IN PLAIN WORDS
//   Children stand in a line with scores. Everyone gets at least 1 candy. A child with a higher
//   score than a neighbour gets more than that neighbour. What's the smallest total?
//
// 2. EXAMPLES
//   [1, 0, 2]  -> 5   2, 1, 2
//   [1, 2, 2]  -> 4   1, 2, 1 (equal neighbours have no rule)
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Give everyone 1 and keep fixing broken pairs until nothing changes. One fix can break
//   the next pair, so this takes many rounds.
//
// 4. THE PROPERTY
//   The rule has two independent halves: "more than my left" and "more than my right".
//   One pass can satisfy each half. Taking the larger value satisfies both.

// ---------------------------------------------------------------
// WAY 1 · Fix until stable
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function minRewardsBrute(scores) {
  const rewards = new Array(scores.length).fill(1);
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 0; i < scores.length; i++) {
      if (i > 0 && scores[i] > scores[i - 1] && rewards[i] <= rewards[i - 1]) {
        rewards[i] = rewards[i - 1] + 1;
        changed = true;
      }

      if (i < scores.length - 1 && scores[i] > scores[i + 1] && rewards[i] <= rewards[i + 1]) {
        rewards[i] = rewards[i + 1] + 1;
        changed = true;
      }
    }
  }

  let total = 0;

  for (const reward of rewards) {
    total += reward;
  }

  return total;
}

// ---------------------------------------------------------------
// WAY 2 · Two sweeps (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function minRewards(scores) {
  const n = scores.length;
  const rewards = new Array(n).fill(1);

  // Sweep 1: rising from the left -> one more than the left neighbour
  for (let i = 1; i < n; i++) {
    if (scores[i] > scores[i - 1]) {
      rewards[i] = rewards[i - 1] + 1;
    }
  }
  //> sweep: "from the left", rewards

  // Sweep 2: rising from the right. max keeps what sweep 1 needed
  for (let i = n - 2; i >= 0; i--) {
    if (scores[i] > scores[i + 1]) {
      rewards[i] = Math.max(rewards[i], rewards[i + 1] + 1);
    }
  }
  //> sweep: "from the right", rewards

  let total = 0;

  for (const reward of rewards) {
    total += reward;
  }

  return total;
}

// DRY RUN of minRewards   (your own input: npm run dry 135 ...)
//   input: [8,4,2,1,3,6,7,9,5]
//
//   sweep          | rewards
//   ---------------|----------------------------
//   from the left  | [1, 1, 1, 1, 2, 3, 4, 5, 1]
//   from the right | [4, 3, 2, 1, 2, 3, 4, 5, 1]
//
//   answer: 25

// COMPARE
//   way                time     space   right when
//   Fix until stable   O(n^2)   O(n)    say it first
//   Two sweeps         O(n)     O(n)    the default answer
//
// REMEMBER
//   A rule about both neighbours -> one sweep per side, then combine.

module.exports = { minRewardsBrute, minRewards };
