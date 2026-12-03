# Overview

Array and string patterns, worked through with AI tutors: a ChatGPT session ("Two Pointers Patterns",
problems 1-5 of two pointers) and a Gemini session that continued it ("Two-Pointers Algorithm Practice",
2026-12-02, continued 2026-12-03 and 2026-12-04). Each file exports its functions, keeps the problem link at the bottom,
and lists **my own mistakes** from the sessions at the top, so the bugs I actually made stay next to the fix.

Every problem follows one chain: **brute force → bottleneck → property → fix.**

## Roadmap

✅ solved in the session · 📝 written up here, not yet solved by me · ⏸ parked · ☐ not started

### 2.1 · Hashing (Map / Set)

Born because: the brute force inner loop only answered "have I seen X?", a search that costs O(n) every time.
Property: it's a lookup question, so a map answers it in O(1). Trade memory for speed.

| # | Problem | Level | Status | File |
| :-- | :-- | :-- | :-- | :-- |
| 1 | Two Sum | E | ✅ | [1. TwoSum.js](./2.1.%20Hashing/1.%20TwoSum.js) |
| 217 | Contains Duplicate | E | ✅ | [2. ContainsDuplicate.js](./2.1.%20Hashing/2.%20ContainsDuplicate.js) |
| 347 | Top K Frequent Elements | M | ✅ | [3. TopKFrequent.js](./2.1.%20Hashing/3.%20TopKFrequent.js) |
| 128 | Longest Consecutive Sequence | M | ✅ | [4. LongestConsecutive.js](./2.1.%20Hashing/4.%20LongestConsecutive.js) |
| 242 | Valid Anagram | E | ✅ | [5. ValidAnagram.js](./2.1.%20Hashing/5.%20ValidAnagram.js) |
| 49 | Group Anagrams | M | ☐ skipped by the tutor | |
| 36 | Valid Sudoku | M | ☐ | |
| 380 | Insert Delete GetRandom O(1) | M | ☐ optional | |

### 2.2 · Two pointers

Born because: on sorted data, checking every pair ignores what one comparison tells you. If the sum is too small,
the left number is useless with every remaining partner.
Property: each comparison discards one end for good, so each pointer moves at most n times: O(n).

Three kinds of two pointers:

| Kind | Idea | Spot it when | Problems here |
| :-- | :-- | :-- | :-- |
| Sort, then two pointers | Sort, fix one element, search the rest with two pointers. "Fix one, search with two." | triplets, combinations, target sum (3Sum, 4Sum) | 15, 16 |
| Opposite ends | Start at both ends and move inward based on a comparison. | sorted array, pair sum, palindrome, max area, reversing | 167, 125, 11, 42, 977, 881 |
| Same direction | Both move forward but do different jobs (read/write, slow/fast). | remove duplicates, move zeroes, in-place edits | 26, 283, 75 |

Before coding, ask: can sorting simplify it? Can I start from both ends? Can I use a read/write (slow/fast) pair?

Unsorted array → think hash map. Sorted array → think two pointers.

| # | Problem | Level | Status | File |
| :-- | :-- | :-- | :-- | :-- |
| 26 | Remove Duplicates from Sorted Array | E | ✅ | [1. RemoveDuplicates.js](./2.2.%20TwoPointers/1.%20RemoveDuplicates.js) |
| 283 | Move Zeroes | E | ✅ | [2. MoveZeroes.js](./2.2.%20TwoPointers/2.%20MoveZeroes.js) |
| 11 | Container With Most Water | M | ✅ | [3. ContainerWithMostWater.js](./2.2.%20TwoPointers/3.%20ContainerWithMostWater.js) |
| 167 | Two Sum II – Sorted | M | ✅ | [4. TwoSumII.js](./2.2.%20TwoPointers/4.%20TwoSumII.js) |
| 15 | 3Sum | M | ⏸ parked | [5. ThreeSum.js](./2.2.%20TwoPointers/5.%20ThreeSum.js) |
| 75 | Sort Colors | M | ✅ | [6. SortColors.js](./2.2.%20TwoPointers/6.%20SortColors.js) |
| 125 | Valid Palindrome | E | ✅ | [7. ValidPalindrome.js](./2.2.%20TwoPointers/7.%20ValidPalindrome.js) |
| 42 | Trapping Rain Water | H | 📝 | [8. TrappingRainWater.js](./2.2.%20TwoPointers/8.%20TrappingRainWater.js) |
| 881 | Boats to Save People | M | ✅ | [9. BoatsToSavePeople.js](./2.2.%20TwoPointers/9.%20BoatsToSavePeople.js) |
| 977 | Squares of a Sorted Array | E | ✅ | [10. SquaresOfSortedArray.js](./2.2.%20TwoPointers/10.%20SquaresOfSortedArray.js) |
| 16 | 3Sum Closest | M | ☐ | |

### 2.3 · Prefix sums

Born because: each query re-added the same elements; a[5] got summed in hundreds of queries.
Property: a range is a difference of two prefixes, so precompute once. With hashing it becomes
"have I seen pref − k?" (pref[j] − pref[i] = k).

| # | Problem | Level | Status | File |
| :-- | :-- | :-- | :-- | :-- |
| 303 | Range Sum Query – Immutable | E | 📝 | [1. RangeSumQuery.js](./2.3.%20PrefixSums/1.%20RangeSumQuery.js) |
| 560 | Subarray Sum Equals K | M | ✅ | [2. SubarraySumEqualsK.js](./2.3.%20PrefixSums/2.%20SubarraySumEqualsK.js) |
| 238 | Product of Array Except Self | M | 📝 | [3. ProductExceptSelf.js](./2.3.%20PrefixSums/3.%20ProductExceptSelf.js) |
| 525 | Contiguous Array | M | 📝 next | [4. ContiguousArray.js](./2.3.%20PrefixSums/4.%20ContiguousArray.js) |

Count of subarrays → store how many times each prefix was seen (560). Longest subarray → store the FIRST index (525).

Still to do: 724 Find Pivot Index (E) · 974 Subarray Sums Divisible by K (M, optional) ·
304 Range Sum Query 2D (M, optional)

### 2.4 · Sliding window (not started)

Born because: recomputing every subarray from scratch, when the next window is just the last one minus a left
element plus a right one.
Property: the window only moves forward. Keep its state (count map, sum) and update it in O(1). When the window
breaks the rule, shrink it from the left.

121 Best Time to Buy & Sell Stock (E) · 3 Longest Substring Without Repeating (M) · 209 Minimum Size Subarray Sum (M) ·
424 Longest Repeating Character Replacement (M) · 567 Permutation in String (M) · 76 Minimum Window Substring (H) ·
239 Sliding Window Maximum (H, optional) · 992 Subarrays with K Different Integers (H, optional)

## Lessons from my own bugs

- **A `while` condition must depend on something the body changes.** `while (nums.includes(nums[i] + 1))` with
  `current += 1` inside never ends (Longest Consecutive).
- **Every loop branch must move a pointer or return.** `boats++` with no `left++`/`right--` loops forever (Boats).
  Missing the `sum === target` case did the same in Two Sum II.
- **Return what the problem asks for.** Remove Duplicates wants a count: `left + 1`, not nothing.
  Two Sum II wants 1-based positions: `[left + 1, right + 1]`.
- **Skip what you're told to ignore.** Valid Palindrome must skip spaces and punctuation before comparing.
- **Check the start index.** `right = 1` skipped index 0 (Move Zeroes); `j = 0` let an element pair with itself (Two Sum).
- **`(map.get(x) || 0) + 1`**, not `map.get(x || 0)`. And store counts when you mean counts, not indices.
- **Plain objects have no `.has()`**, and `if (obj[x])` treats index 0 as missing.
- **`new Array(n).fill([])` shares one array** across every slot. Build each bucket separately.
- **Map `forEach` is `(value, key)`**, the opposite of how you'd guess.
- **Strings have no `.sort()`.** `split("")`, sort, `join("")`. And `(a, b) => a - b` on letters gives `NaN` (Valid Anagram).
- **A `Set` has no `.set(key, value)` / `.get(key)`.** For key → value use `new Map()` (Subarray Sum Equals K).
- **`===` on two arrays compares objects, not contents.** `["a"] === ["a"]` is false; compare joined strings.

## Tutor prompt (to continue in any chat)

> You are my DSA tutor. Teach this problem from FIRST PRINCIPLES. Do not name the pattern or show the optimal code
> until section 05. Use JavaScript. 11 sections, in order: 01 what it's asking + traps · 02 input/output table
> (4 examples incl. an edge case, with why) · 03 required vs helpful concepts · 04 dumbest solution + cost, what
> work repeats, what single question the inner loop answers · 05 the realisation: closed question, PROPERTY, tool ·
> 06 fast answer as numbered steps (what / WHY / cost), code tagged by step · 07 dry run table · 08 time + space
> + one interview sentence · 09 other approaches · 10 follow-up ladder + one JS trap · 11 what to remember (first
> bullet = pattern). End with "Could you re-derive this if the algorithm vanished? brute force → bottleneck →
> property → fix." Start each question with its name in one sentence and a JS boilerplate with a console.log
> test. If I paste my attempt, find my bottleneck first, don't rewrite it. "go next" means move on.

## Running

```bash
node --test   # from the DSA folder
```
