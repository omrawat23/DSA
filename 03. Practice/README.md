# Practice

253 problems, grouped by concept. They cover the 31 Phase 1 problems (1.1 to 1.4), the DSA pages in my Notion,
the 85-problem AlgoExpert list, all of NeetCode 150, and the DSA part of the Top 50 for frontend developers.
To work through the last two in their own order, use [LISTS.md](./LISTS.md).

Each one is solved in every useful way, starting from the slow idea and fixing the exact part that was
slow. The method is from `DSA_First_Principles_Playbook.pdf`:

**brute force → bottleneck → property → fix**

## How to use it

Run these from the `DSA` folder. Use the id from the tables: a LeetCode number, or a name
such as `knapsack` when LeetCode doesn't have that problem.

1. **Try it.** Open the file in `attempts/`. Write the brute force, answer the worksheet lines, then write the fast one.
2. **Check it.** `npm run check 1` tests your code on the examples and 300 random inputs, and shows the first input
   that fails. `npm run check` on its own shows progress on everything.
3. **Stuck?** Open the solution and read only parts 3 and 4 (why it's slow, the property). Then try again.
4. **Compare.** Read all the ways in order. Each one fixes something about the one before it.
5. **Watch it run.** `npm run dry 1` prints a table with one row per step. To use your own input:
   - Git Bash or cmd: `npm run dry 1 "[3,2,4]" 6`
   - text inputs need inner quotes: `npm run dry 3 "\"abba\""`
   - PowerShell mangles inner quotes, so use Git Bash for text inputs.
6. **Again on day 2, 7 and 30** without looking. If you peeked, go back to day 2.

**Moving between problems in VS Code:** use the ← → buttons at the top right of either pane, or `Alt+P` and `Alt+N`.
The solution and your attempt move together. If only one of them is open, only that one moves. On a new computer, install
it with `code --install-extension "03. Practice/tools/vscode-next-button/dsa-next-button.vsix"`.

Do the first problem of each concept most carefully: derive the tool yourself. The rest are practice.

A line like `//> i, need, seen` in a solution is only a comment. It tells `npm run dry` what to put in the table.

## 1.1 · Hashing (Map / Set)

Born because: The inner loop only answered "have I seen X?", a search costing O(n) every time.
Property: It's a lookup question, so a Map answers it in O(1). Trade memory for speed.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 1 | Two Sum | E | 4 | [solution](./1.1.%20Hashing/1.%20TwoSum.js) | [attempt](./attempts/1.1.%20Hashing/1.%20TwoSum.js) |
| 217 | Contains Duplicate | E | 4 | [solution](./1.1.%20Hashing/2.%20ContainsDuplicate.js) | [attempt](./attempts/1.1.%20Hashing/2.%20ContainsDuplicate.js) |
| 347 | Top K Frequent Elements | M | 5 | [solution](./1.1.%20Hashing/3.%20TopKFrequent.js) | [attempt](./attempts/1.1.%20Hashing/3.%20TopKFrequent.js) |
| 128 | Longest Consecutive Sequence | M | 4 | [solution](./1.1.%20Hashing/4.%20LongestConsecutive.js) | [attempt](./attempts/1.1.%20Hashing/4.%20LongestConsecutive.js) |
| 242 | Valid Anagram | E | 4 | [solution](./1.1.%20Hashing/5.%20ValidAnagram.js) | [attempt](./attempts/1.1.%20Hashing/5.%20ValidAnagram.js) |
| 49 | Group Anagrams | M | 3 | [solution](./1.1.%20Hashing/6.%20GroupAnagrams.js) | [attempt](./attempts/1.1.%20Hashing/6.%20GroupAnagrams.js) |
| 36 | Valid Sudoku | M | 4 | [solution](./1.1.%20Hashing/7.%20ValidSudoku.js) | [attempt](./attempts/1.1.%20Hashing/7.%20ValidSudoku.js) |
| 380 | Insert Delete GetRandom O(1) (optional) | M | 3 | [solution](./1.1.%20Hashing/8.%20InsertDeleteGetRandom.js) | [attempt](./attempts/1.1.%20Hashing/8.%20InsertDeleteGetRandom.js) |
| 268 | Missing Number | E | 4 | [solution](./1.1.%20Hashing/9.%20MissingNumber.js) | [attempt](./attempts/1.1.%20Hashing/9.%20MissingNumber.js) |
| 448 | Find All Numbers Disappeared in an Array | E | 3 | [solution](./1.1.%20Hashing/10.%20FindDisappearedNumbers.js) | [attempt](./attempts/1.1.%20Hashing/10.%20FindDisappearedNumbers.js) |
| 1365 | How Many Numbers Are Smaller Than the Current Number | E | 3 | [solution](./1.1.%20Hashing/11.%20SmallerNumbersThanCurrent.js) | [attempt](./attempts/1.1.%20Hashing/11.%20SmallerNumbersThanCurrent.js) |
| all-pairs | All Pairs With a Given Sum | E | 2 | [solution](./1.1.%20Hashing/12.%20AllPairsWithSum.js) | [attempt](./attempts/1.1.%20Hashing/12.%20AllPairsWithSum.js) |
| squared-frequency | Same Frequency Squared | E | 2 | [solution](./1.1.%20Hashing/13.%20SquaredFrequency.js) | [attempt](./attempts/1.1.%20Hashing/13.%20SquaredFrequency.js) |
| max-character | Most Common Character | E | 2 | [solution](./1.1.%20Hashing/14.%20MaxCharacter.js) | [attempt](./attempts/1.1.%20Hashing/14.%20MaxCharacter.js) |
| word-counter | Word Instance Counter | E | 3 | [solution](./1.1.%20Hashing/15.%20WordCounter.js) | [attempt](./attempts/1.1.%20Hashing/15.%20WordCounter.js) |
| remove-duplicates | Remove Duplicates (Unsorted) | E | 3 | [solution](./1.1.%20Hashing/16.%20RemoveDuplicatesUnsorted.js) | [attempt](./attempts/1.1.%20Hashing/16.%20RemoveDuplicatesUnsorted.js) |
| 271 | Encode and Decode Strings | M | 2 | [solution](./1.1.%20Hashing/17.%20EncodeDecodeStrings.js) | [attempt](./attempts/1.1.%20Hashing/17.%20EncodeDecodeStrings.js) |

## 1.2 · Prefix sums

Born because: Each query re-added the same elements. a[5] got summed in hundreds of queries.
Property: A range is a difference of two prefixes, so precompute once. With hashing: "have I seen prefix - k?"

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 303 | Range Sum Query - Immutable | E | 3 | [solution](./1.2.%20PrefixSums/1.%20RangeSumQuery.js) | [attempt](./attempts/1.2.%20PrefixSums/1.%20RangeSumQuery.js) |
| 724 | Find Pivot Index | E | 3 | [solution](./1.2.%20PrefixSums/2.%20FindPivotIndex.js) | [attempt](./attempts/1.2.%20PrefixSums/2.%20FindPivotIndex.js) |
| 238 | Product of Array Except Self | M | 4 | [solution](./1.2.%20PrefixSums/3.%20ProductExceptSelf.js) | [attempt](./attempts/1.2.%20PrefixSums/3.%20ProductExceptSelf.js) |
| 560 | Subarray Sum Equals K | M | 4 | [solution](./1.2.%20PrefixSums/4.%20SubarraySumEqualsK.js) | [attempt](./attempts/1.2.%20PrefixSums/4.%20SubarraySumEqualsK.js) |
| 525 | Contiguous Array | M | 3 | [solution](./1.2.%20PrefixSums/5.%20ContiguousArray.js) | [attempt](./attempts/1.2.%20PrefixSums/5.%20ContiguousArray.js) |
| 974 | Subarray Sums Divisible by K (optional) | M | 3 | [solution](./1.2.%20PrefixSums/6.%20SubarraySumsDivisibleByK.js) | [attempt](./attempts/1.2.%20PrefixSums/6.%20SubarraySumsDivisibleByK.js) |
| 304 | Range Sum Query 2D - Immutable (optional) | M | 3 | [solution](./1.2.%20PrefixSums/7.%20RangeSumQuery2D.js) | [attempt](./attempts/1.2.%20PrefixSums/7.%20RangeSumQuery2D.js) |

## 1.3 · Two pointers

Born because: On sorted data, checking every pair ignores what one comparison tells you.
Property: Each comparison discards one end for good, so each pointer moves at most n times: O(n).

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 125 | Valid Palindrome | E | 3 | [solution](./1.3.%20TwoPointers/1.%20ValidPalindrome.js) | [attempt](./attempts/1.3.%20TwoPointers/1.%20ValidPalindrome.js) |
| 283 | Move Zeroes | E | 4 | [solution](./1.3.%20TwoPointers/2.%20MoveZeroes.js) | [attempt](./attempts/1.3.%20TwoPointers/2.%20MoveZeroes.js) |
| 26 | Remove Duplicates from Sorted Array | E | 3 | [solution](./1.3.%20TwoPointers/3.%20RemoveDuplicates.js) | [attempt](./attempts/1.3.%20TwoPointers/3.%20RemoveDuplicates.js) |
| 167 | Two Sum II - Input Array Is Sorted | M | 4 | [solution](./1.3.%20TwoPointers/4.%20TwoSumII.js) | [attempt](./attempts/1.3.%20TwoPointers/4.%20TwoSumII.js) |
| 15 | 3Sum | M | 3 | [solution](./1.3.%20TwoPointers/5.%20ThreeSum.js) | [attempt](./attempts/1.3.%20TwoPointers/5.%20ThreeSum.js) |
| 11 | Container With Most Water | M | 3 | [solution](./1.3.%20TwoPointers/6.%20ContainerWithMostWater.js) | [attempt](./attempts/1.3.%20TwoPointers/6.%20ContainerWithMostWater.js) |
| 42 | Trapping Rain Water | H | 4 | [solution](./1.3.%20TwoPointers/7.%20TrappingRainWater.js) | [attempt](./attempts/1.3.%20TwoPointers/7.%20TrappingRainWater.js) |
| 75 | Sort Colors (optional) | M | 4 | [solution](./1.3.%20TwoPointers/8.%20SortColors.js) | [attempt](./attempts/1.3.%20TwoPointers/8.%20SortColors.js) |
| 344 | Reverse String / Array | E | 3 | [solution](./1.3.%20TwoPointers/9.%20ReverseString.js) | [attempt](./attempts/1.3.%20TwoPointers/9.%20ReverseString.js) |
| smallest-difference | Smallest Difference | M | 2 | [solution](./1.3.%20TwoPointers/10.%20SmallestDifference.js) | [attempt](./attempts/1.3.%20TwoPointers/10.%20SmallestDifference.js) |
| merge-sorted-arrays | Merge Two Sorted Arrays | E | 2 | [solution](./1.3.%20TwoPointers/11.%20MergeSortedArrays.js) | [attempt](./attempts/1.3.%20TwoPointers/11.%20MergeSortedArrays.js) |
| 581 | Shortest Unsorted Subarray (Subarray Sort) | M | 2 | [solution](./1.3.%20TwoPointers/12.%20SubarraySort.js) | [attempt](./attempts/1.3.%20TwoPointers/12.%20SubarraySort.js) |
| 18 | 4Sum (Four Number Sum) | M | 3 | [solution](./1.3.%20TwoPointers/13.%20FourSum.js) | [attempt](./attempts/1.3.%20TwoPointers/13.%20FourSum.js) |

## 1.4 · Sliding window

Born because: Every subarray was recomputed, though the next one is the last one minus a left element plus a right one.
Property: The window only moves forward. Update its state in O(1); when it breaks the rule, shrink from the left.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 121 | Best Time to Buy and Sell Stock | E | 4 | [solution](./1.4.%20SlidingWindow/1.%20BestTimeToBuyAndSellStock.js) | [attempt](./attempts/1.4.%20SlidingWindow/1.%20BestTimeToBuyAndSellStock.js) |
| 3 | Longest Substring Without Repeating Characters | M | 4 | [solution](./1.4.%20SlidingWindow/2.%20LongestSubstringWithoutRepeating.js) | [attempt](./attempts/1.4.%20SlidingWindow/2.%20LongestSubstringWithoutRepeating.js) |
| 209 | Minimum Size Subarray Sum | M | 3 | [solution](./1.4.%20SlidingWindow/3.%20MinimumSizeSubarraySum.js) | [attempt](./attempts/1.4.%20SlidingWindow/3.%20MinimumSizeSubarraySum.js) |
| 424 | Longest Repeating Character Replacement | M | 4 | [solution](./1.4.%20SlidingWindow/4.%20LongestRepeatingCharacterReplacement.js) | [attempt](./attempts/1.4.%20SlidingWindow/4.%20LongestRepeatingCharacterReplacement.js) |
| 567 | Permutation in String | M | 4 | [solution](./1.4.%20SlidingWindow/5.%20PermutationInString.js) | [attempt](./attempts/1.4.%20SlidingWindow/5.%20PermutationInString.js) |
| 76 | Minimum Window Substring | H | 4 | [solution](./1.4.%20SlidingWindow/6.%20MinimumWindowSubstring.js) | [attempt](./attempts/1.4.%20SlidingWindow/6.%20MinimumWindowSubstring.js) |
| 239 | Sliding Window Maximum (optional) | H | 4 | [solution](./1.4.%20SlidingWindow/7.%20SlidingWindowMaximum.js) | [attempt](./attempts/1.4.%20SlidingWindow/7.%20SlidingWindowMaximum.js) |
| 992 | Subarrays with K Different Integers (optional) | H | 3 | [solution](./1.4.%20SlidingWindow/8.%20SubarraysWithKDifferentIntegers.js) | [attempt](./attempts/1.4.%20SlidingWindow/8.%20SubarraysWithKDifferentIntegers.js) |
| max-sum-k | Maximum Sum of K Numbers in a Row | E | 2 | [solution](./1.4.%20SlidingWindow/9.%20MaxSumOfSizeK.js) | [attempt](./attempts/1.4.%20SlidingWindow/9.%20MaxSumOfSizeK.js) |
| 438 | Find All Anagrams in a String | M | 2 | [solution](./1.4.%20SlidingWindow/10.%20FindAllAnagrams.js) | [attempt](./attempts/1.4.%20SlidingWindow/10.%20FindAllAnagrams.js) |

<!-- notion:start -->
## 2.1 · Warm-ups

One pass with a little state. Learn to pick what to carry along.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 412 | Fizz Buzz | E | 2 | [solution](./2.1.%20WarmUps/1.%20FizzBuzz.js) | [attempt](./attempts/2.1.%20WarmUps/1.%20FizzBuzz.js) |
| star-patterns | Star Patterns | E | 2 | [solution](./2.1.%20WarmUps/2.%20StarPatterns.js) | [attempt](./attempts/2.1.%20WarmUps/2.%20StarPatterns.js) |
| 7 | Reverse Integer | M | 2 | [solution](./2.1.%20WarmUps/3.%20ReverseInteger.js) | [attempt](./attempts/2.1.%20WarmUps/3.%20ReverseInteger.js) |
| count-vowels | Count Vowels | E | 3 | [solution](./2.1.%20WarmUps/4.%20CountVowels.js) | [attempt](./attempts/2.1.%20WarmUps/4.%20CountVowels.js) |
| 2129 | Capitalize the Title | E | 2 | [solution](./2.1.%20WarmUps/5.%20CapitalizeTitle.js) | [attempt](./attempts/2.1.%20WarmUps/5.%20CapitalizeTitle.js) |
| caesar-cipher | Caesar Cipher Encryptor | E | 2 | [solution](./2.1.%20WarmUps/6.%20CaesarCipher.js) | [attempt](./attempts/2.1.%20WarmUps/6.%20CaesarCipher.js) |
| 1768 | Merge Strings Alternately | E | 2 | [solution](./2.1.%20WarmUps/7.%20MergeStringsAlternately.js) | [attempt](./attempts/2.1.%20WarmUps/7.%20MergeStringsAlternately.js) |
| 2677 | Chunk Array | E | 2 | [solution](./2.1.%20WarmUps/8.%20ArrayChunk.js) | [attempt](./attempts/2.1.%20WarmUps/8.%20ArrayChunk.js) |
| largest-difference | Min, Max and Largest Difference | E | 2 | [solution](./2.1.%20WarmUps/9.%20LargestDifference.js) | [attempt](./attempts/2.1.%20WarmUps/9.%20LargestDifference.js) |
| second-smallest | Second Smallest Number | E | 2 | [solution](./2.1.%20WarmUps/10.%20SecondSmallest.js) | [attempt](./attempts/2.1.%20WarmUps/10.%20SecondSmallest.js) |
| three-largest | Find Three Largest Numbers | E | 2 | [solution](./2.1.%20WarmUps/11.%20ThreeLargestNumbers.js) | [attempt](./attempts/2.1.%20WarmUps/11.%20ThreeLargestNumbers.js) |
| 204 | Count Primes (Sieve of Eratosthenes) | M | 3 | [solution](./2.1.%20WarmUps/12.%20CountPrimes.js) | [attempt](./attempts/2.1.%20WarmUps/12.%20CountPrimes.js) |

## 2.2 · Recursion and backtracking

A problem contains a smaller copy of itself. For "list all", choose, explore, undo.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| factorial | Factorial | E | 2 | [solution](./2.2.%20Recursion/1.%20Factorial.js) | [attempt](./attempts/2.2.%20Recursion/1.%20Factorial.js) |
| flatten-array | Flatten a Nested Array | E | 3 | [solution](./2.2.%20Recursion/2.%20FlattenArray.js) | [attempt](./attempts/2.2.%20Recursion/2.%20FlattenArray.js) |
| nested-max | Largest Number in a Nested Array | E | 2 | [solution](./2.2.%20Recursion/3.%20NestedMax.js) | [attempt](./attempts/2.2.%20Recursion/3.%20NestedMax.js) |
| product-sum | Product Sum | E | 2 | [solution](./2.2.%20Recursion/4.%20ProductSum.js) | [attempt](./attempts/2.2.%20Recursion/4.%20ProductSum.js) |
| 46 | Permutations | M | 3 | [solution](./2.2.%20Recursion/5.%20Permutations.js) | [attempt](./attempts/2.2.%20Recursion/5.%20Permutations.js) |
| 78 | Subsets (Powerset) | M | 3 | [solution](./2.2.%20Recursion/6.%20Powerset.js) | [attempt](./attempts/2.2.%20Recursion/6.%20Powerset.js) |
| 212 | Word Search II (Boggle Board) | H | 2 | [solution](./2.2.%20Recursion/7.%20BoggleBoard.js) | [attempt](./attempts/2.2.%20Recursion/7.%20BoggleBoard.js) |
| 22 | Generate Parentheses | M | 2 | [solution](./2.2.%20Recursion/8.%20GenerateParentheses.js) | [attempt](./attempts/2.2.%20Recursion/8.%20GenerateParentheses.js) |
| 39 | Combination Sum | M | 2 | [solution](./2.2.%20Recursion/9.%20CombinationSum.js) | [attempt](./attempts/2.2.%20Recursion/9.%20CombinationSum.js) |
| 40 | Combination Sum II | M | 2 | [solution](./2.2.%20Recursion/10.%20CombinationSumII.js) | [attempt](./attempts/2.2.%20Recursion/10.%20CombinationSumII.js) |
| 90 | Subsets II | M | 2 | [solution](./2.2.%20Recursion/11.%20SubsetsII.js) | [attempt](./attempts/2.2.%20Recursion/11.%20SubsetsII.js) |
| 79 | Word Search | M | 2 | [solution](./2.2.%20Recursion/12.%20WordSearch.js) | [attempt](./attempts/2.2.%20Recursion/12.%20WordSearch.js) |
| 131 | Palindrome Partitioning | M | 2 | [solution](./2.2.%20Recursion/13.%20PalindromePartitioningAll.js) | [attempt](./attempts/2.2.%20Recursion/13.%20PalindromePartitioningAll.js) |
| 17 | Letter Combinations of a Phone Number | M | 2 | [solution](./2.2.%20Recursion/14.%20LetterCombinations.js) | [attempt](./attempts/2.2.%20Recursion/14.%20LetterCombinations.js) |
| 51 | N-Queens | H | 2 | [solution](./2.2.%20Recursion/15.%20NQueens.js) | [attempt](./attempts/2.2.%20Recursion/15.%20NQueens.js) |

## 2.3 · Sorting

Each algorithm keeps one promise after every step. Find the promise and the code follows.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| bubble-sort | Bubble Sort | E | 2 | [solution](./2.3.%20Sorting/1.%20BubbleSort.js) | [attempt](./attempts/2.3.%20Sorting/1.%20BubbleSort.js) |
| insertion-sort | Insertion Sort | E | 2 | [solution](./2.3.%20Sorting/2.%20InsertionSort.js) | [attempt](./attempts/2.3.%20Sorting/2.%20InsertionSort.js) |
| selection-sort | Selection Sort | E | 2 | [solution](./2.3.%20Sorting/3.%20SelectionSort.js) | [attempt](./attempts/2.3.%20Sorting/3.%20SelectionSort.js) |
| 912 | Merge Sort (Sort an Array) | M | 2 | [solution](./2.3.%20Sorting/4.%20MergeSort.js) | [attempt](./attempts/2.3.%20Sorting/4.%20MergeSort.js) |
| quick-sort | Quick Sort | H | 2 | [solution](./2.3.%20Sorting/5.%20QuickSort.js) | [attempt](./attempts/2.3.%20Sorting/5.%20QuickSort.js) |
| heap-sort | Heap Sort | H | 2 | [solution](./2.3.%20Sorting/6.%20HeapSort.js) | [attempt](./attempts/2.3.%20Sorting/6.%20HeapSort.js) |
| 215 | Kth Largest Element (Quickselect) | M | 3 | [solution](./2.3.%20Sorting/7.%20KthLargest.js) | [attempt](./attempts/2.3.%20Sorting/7.%20KthLargest.js) |
| sort-by-key | Sort Objects by a Key | E | 2 | [solution](./2.3.%20Sorting/8.%20SortObjectsByKey.js) | [attempt](./attempts/2.3.%20Sorting/8.%20SortObjectsByKey.js) |
| count-inversions | Count Inversions | H | 2 | [solution](./2.3.%20Sorting/9.%20CountInversions.js) | [attempt](./attempts/2.3.%20Sorting/9.%20CountInversions.js) |
| sort-multiple-keys | Sort Objects by Multiple Keys | E | 2 | [solution](./2.3.%20Sorting/10.%20SortByMultipleKeys.js) | [attempt](./attempts/2.3.%20Sorting/10.%20SortByMultipleKeys.js) |

## 2.4 · Binary search

A yes/no question whose answer flips only once. One look discards half.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 704 | Binary Search | E | 3 | [solution](./2.4.%20BinarySearch/1.%20BinarySearch.js) | [attempt](./attempts/2.4.%20BinarySearch/1.%20BinarySearch.js) |
| 34 | Search for Range (First and Last Position) | M | 2 | [solution](./2.4.%20BinarySearch/2.%20SearchForRange.js) | [attempt](./attempts/2.4.%20BinarySearch/2.%20SearchForRange.js) |
| 33 | Search in Rotated Sorted Array (Shifted) | M | 2 | [solution](./2.4.%20BinarySearch/3.%20ShiftedBinarySearch.js) | [attempt](./attempts/2.4.%20BinarySearch/3.%20ShiftedBinarySearch.js) |
| 240 | Search in Sorted Matrix | M | 3 | [solution](./2.4.%20BinarySearch/4.%20SearchSortedMatrix.js) | [attempt](./attempts/2.4.%20BinarySearch/4.%20SearchSortedMatrix.js) |
| 540 | Single Element in a Sorted Array | M | 2 | [solution](./2.4.%20BinarySearch/5.%20SingleElement.js) | [attempt](./attempts/2.4.%20BinarySearch/5.%20SingleElement.js) |
| 1283 | Smallest Divisor Given a Threshold | M | 2 | [solution](./2.4.%20BinarySearch/6.%20SmallestDivisor.js) | [attempt](./attempts/2.4.%20BinarySearch/6.%20SmallestDivisor.js) |
| 1802 | Maximum Value at a Given Index | M | 2 | [solution](./2.4.%20BinarySearch/7.%20MaxValueAtIndex.js) | [attempt](./attempts/2.4.%20BinarySearch/7.%20MaxValueAtIndex.js) |
| 74 | Search a 2D Matrix | M | 2 | [solution](./2.4.%20BinarySearch/8.%20SearchMatrix.js) | [attempt](./attempts/2.4.%20BinarySearch/8.%20SearchMatrix.js) |
| 875 | Koko Eating Bananas | M | 2 | [solution](./2.4.%20BinarySearch/9.%20KokoEatingBananas.js) | [attempt](./attempts/2.4.%20BinarySearch/9.%20KokoEatingBananas.js) |
| 153 | Find Minimum in Rotated Sorted Array | M | 2 | [solution](./2.4.%20BinarySearch/10.%20FindMinimumRotated.js) | [attempt](./attempts/2.4.%20BinarySearch/10.%20FindMinimumRotated.js) |
| 981 | Time Based Key-Value Store | M | 2 | [solution](./2.4.%20BinarySearch/11.%20TimeMap.js) | [attempt](./attempts/2.4.%20BinarySearch/11.%20TimeMap.js) |
| 4 | Median of Two Sorted Arrays | H | 3 | [solution](./2.4.%20BinarySearch/12.%20MedianOfTwoSortedArrays.js) | [attempt](./attempts/2.4.%20BinarySearch/12.%20MedianOfTwoSortedArrays.js) |

## 2.5 · Arrays, grids and greedy

Fix the walls, sweep from both sides, or sort first.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| single-cycle | Single Cycle Check | M | 2 | [solution](./2.5.%20ArraysAndGreedy/1.%20SingleCycleCheck.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/1.%20SingleCycleCheck.js) |
| 59 | Spiral Matrix (n x n) | M | 2 | [solution](./2.5.%20ArraysAndGreedy/2.%20SpiralMatrix.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/2.%20SpiralMatrix.js) |
| zigzag-traverse | Zigzag Traverse | H | 2 | [solution](./2.5.%20ArraysAndGreedy/3.%20ZigzagTraverse.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/3.%20ZigzagTraverse.js) |
| 135 | Min Rewards (Candy) | H | 2 | [solution](./2.5.%20ArraysAndGreedy/4.%20MinRewards.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/4.%20MinRewards.js) |
| apartment-hunting | Apartment Hunting | H | 2 | [solution](./2.5.%20ArraysAndGreedy/5.%20ApartmentHunting.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/5.%20ApartmentHunting.js) |
| calendar-matching | Calendar Matching | H | 2 | [solution](./2.5.%20ArraysAndGreedy/6.%20CalendarMatching.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/6.%20CalendarMatching.js) |
| 55 | Jump Game | M | 2 | [solution](./2.5.%20ArraysAndGreedy/7.%20JumpGame.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/7.%20JumpGame.js) |
| 134 | Gas Station | M | 2 | [solution](./2.5.%20ArraysAndGreedy/8.%20GasStation.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/8.%20GasStation.js) |
| 846 | Hand of Straights | M | 2 | [solution](./2.5.%20ArraysAndGreedy/9.%20HandOfStraights.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/9.%20HandOfStraights.js) |
| 1899 | Merge Triplets to Form Target | M | 2 | [solution](./2.5.%20ArraysAndGreedy/10.%20MergeTriplets.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/10.%20MergeTriplets.js) |
| 763 | Partition Labels | M | 2 | [solution](./2.5.%20ArraysAndGreedy/11.%20PartitionLabels.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/11.%20PartitionLabels.js) |
| 678 | Valid Parenthesis String | M | 2 | [solution](./2.5.%20ArraysAndGreedy/12.%20ValidParenthesisString.js) | [attempt](./attempts/2.5.%20ArraysAndGreedy/12.%20ValidParenthesisString.js) |

## 2.6 · Linked lists

Only links change. Save the rest first, and use a dummy node.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 707 | Linked List Construction | M | 3 | [solution](./2.6.%20LinkedLists/1.%20LinkedList.js) | [attempt](./attempts/2.6.%20LinkedLists/1.%20LinkedList.js) |
| 206 | Reverse Linked List | E | 3 | [solution](./2.6.%20LinkedLists/2.%20ReverseLinkedList.js) | [attempt](./attempts/2.6.%20LinkedLists/2.%20ReverseLinkedList.js) |
| 21 | Merge Two Sorted Linked Lists | E | 3 | [solution](./2.6.%20LinkedLists/3.%20MergeLinkedLists.js) | [attempt](./attempts/2.6.%20LinkedLists/3.%20MergeLinkedLists.js) |
| 19 | Remove Nth Node From End | M | 2 | [solution](./2.6.%20LinkedLists/4.%20RemoveNthFromEnd.js) | [attempt](./attempts/2.6.%20LinkedLists/4.%20RemoveNthFromEnd.js) |
| 142 | Find Loop (Linked List Cycle II) | M | 2 | [solution](./2.6.%20LinkedLists/5.%20FindLoop.js) | [attempt](./attempts/2.6.%20LinkedLists/5.%20FindLoop.js) |
| 141 | Linked List Cycle | E | 2 | [solution](./2.6.%20LinkedLists/6.%20LinkedListCycle.js) | [attempt](./attempts/2.6.%20LinkedLists/6.%20LinkedListCycle.js) |
| 143 | Reorder List | M | 2 | [solution](./2.6.%20LinkedLists/7.%20ReorderList.js) | [attempt](./attempts/2.6.%20LinkedLists/7.%20ReorderList.js) |
| 138 | Copy List With Random Pointer | M | 3 | [solution](./2.6.%20LinkedLists/8.%20CopyRandomList.js) | [attempt](./attempts/2.6.%20LinkedLists/8.%20CopyRandomList.js) |
| 2 | Add Two Numbers | M | 2 | [solution](./2.6.%20LinkedLists/9.%20AddTwoNumbers.js) | [attempt](./attempts/2.6.%20LinkedLists/9.%20AddTwoNumbers.js) |
| 287 | Find the Duplicate Number | M | 3 | [solution](./2.6.%20LinkedLists/10.%20FindDuplicateNumber.js) | [attempt](./attempts/2.6.%20LinkedLists/10.%20FindDuplicateNumber.js) |
| 23 | Merge K Sorted Lists | H | 3 | [solution](./2.6.%20LinkedLists/11.%20MergeKLists.js) | [attempt](./attempts/2.6.%20LinkedLists/11.%20MergeKLists.js) |
| 25 | Reverse Nodes in K-Group | H | 2 | [solution](./2.6.%20LinkedLists/12.%20ReverseKGroup.js) | [attempt](./attempts/2.6.%20LinkedLists/12.%20ReverseKGroup.js) |

## 2.7 · Stacks and design

Choose the structure that makes the frequent operation O(1).

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| custom-array | Array From Scratch | E | 2 | [solution](./2.7.%20StacksAndDesign/1.%20CustomArray.js) | [attempt](./attempts/2.7.%20StacksAndDesign/1.%20CustomArray.js) |
| 706 | Hash Table From Scratch | E | 2 | [solution](./2.7.%20StacksAndDesign/2.%20HashTable.js) | [attempt](./attempts/2.7.%20StacksAndDesign/2.%20HashTable.js) |
| 20 | Valid Parentheses (Balanced Brackets) | E | 2 | [solution](./2.7.%20StacksAndDesign/3.%20BalancedBrackets.js) | [attempt](./attempts/2.7.%20StacksAndDesign/3.%20BalancedBrackets.js) |
| min-max-stack | Min Max Stack | M | 2 | [solution](./2.7.%20StacksAndDesign/4.%20MinMaxStack.js) | [attempt](./attempts/2.7.%20StacksAndDesign/4.%20MinMaxStack.js) |
| 146 | LRU Cache | H | 3 | [solution](./2.7.%20StacksAndDesign/5.%20LruCache.js) | [attempt](./attempts/2.7.%20StacksAndDesign/5.%20LruCache.js) |
| 150 | Evaluate Reverse Polish Notation | M | 2 | [solution](./2.7.%20StacksAndDesign/6.%20EvaluateRpn.js) | [attempt](./attempts/2.7.%20StacksAndDesign/6.%20EvaluateRpn.js) |
| 739 | Daily Temperatures | M | 2 | [solution](./2.7.%20StacksAndDesign/7.%20DailyTemperatures.js) | [attempt](./attempts/2.7.%20StacksAndDesign/7.%20DailyTemperatures.js) |
| 853 | Car Fleet | M | 2 | [solution](./2.7.%20StacksAndDesign/8.%20CarFleet.js) | [attempt](./attempts/2.7.%20StacksAndDesign/8.%20CarFleet.js) |
| 84 | Largest Rectangle in Histogram | H | 2 | [solution](./2.7.%20StacksAndDesign/9.%20LargestRectangle.js) | [attempt](./attempts/2.7.%20StacksAndDesign/9.%20LargestRectangle.js) |

## 2.8 · Trees

Facts from above go down as arguments, answers come back as return values.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| closest-bst | Find Closest Value in BST | E | 2 | [solution](./2.8.%20Trees/1.%20ClosestValueInBst.js) | [attempt](./attempts/2.8.%20Trees/1.%20ClosestValueInBst.js) |
| branch-sums | Branch Sums | E | 2 | [solution](./2.8.%20Trees/2.%20BranchSums.js) | [attempt](./attempts/2.8.%20Trees/2.%20BranchSums.js) |
| bst-construction | BST Construction | M | 2 | [solution](./2.8.%20Trees/3.%20BstConstruction.js) | [attempt](./attempts/2.8.%20Trees/3.%20BstConstruction.js) |
| 98 | Validate BST | M | 3 | [solution](./2.8.%20Trees/4.%20ValidateBst.js) | [attempt](./attempts/2.8.%20Trees/4.%20ValidateBst.js) |
| tree-traversal | Tree Traversals | M | 2 | [solution](./2.8.%20Trees/5.%20BstTraversal.js) | [attempt](./attempts/2.8.%20Trees/5.%20BstTraversal.js) |
| 226 | Invert Binary Tree | E | 2 | [solution](./2.8.%20Trees/6.%20InvertBinaryTree.js) | [attempt](./attempts/2.8.%20Trees/6.%20InvertBinaryTree.js) |
| 124 | Binary Tree Maximum Path Sum | H | 2 | [solution](./2.8.%20Trees/7.%20MaxPathSum.js) | [attempt](./attempts/2.8.%20Trees/7.%20MaxPathSum.js) |
| same-bsts | Same BSTs | H | 2 | [solution](./2.8.%20Trees/8.%20SameBsts.js) | [attempt](./attempts/2.8.%20Trees/8.%20SameBsts.js) |
| 94 | Iterative In-order Traversal | E | 3 | [solution](./2.8.%20Trees/9.%20IterativeInorder.js) | [attempt](./attempts/2.8.%20Trees/9.%20IterativeInorder.js) |
| youngest-ancestor | Youngest Common Ancestor | M | 2 | [solution](./2.8.%20Trees/10.%20YoungestCommonAncestor.js) | [attempt](./attempts/2.8.%20Trees/10.%20YoungestCommonAncestor.js) |
| lowest-manager | Lowest Common Manager | H | 2 | [solution](./2.8.%20Trees/11.%20LowestCommonManager.js) | [attempt](./attempts/2.8.%20Trees/11.%20LowestCommonManager.js) |
| 104 | Maximum Depth of Binary Tree | E | 2 | [solution](./2.8.%20Trees/12.%20MaximumDepth.js) | [attempt](./attempts/2.8.%20Trees/12.%20MaximumDepth.js) |
| 543 | Diameter of Binary Tree | E | 2 | [solution](./2.8.%20Trees/13.%20Diameter.js) | [attempt](./attempts/2.8.%20Trees/13.%20Diameter.js) |
| 110 | Balanced Binary Tree | E | 2 | [solution](./2.8.%20Trees/14.%20BalancedTree.js) | [attempt](./attempts/2.8.%20Trees/14.%20BalancedTree.js) |
| 100 | Same Tree | E | 2 | [solution](./2.8.%20Trees/15.%20SameTree.js) | [attempt](./attempts/2.8.%20Trees/15.%20SameTree.js) |
| 572 | Subtree of Another Tree | E | 2 | [solution](./2.8.%20Trees/16.%20SubtreeOfAnotherTree.js) | [attempt](./attempts/2.8.%20Trees/16.%20SubtreeOfAnotherTree.js) |
| 235 | Lowest Common Ancestor of a BST | M | 2 | [solution](./2.8.%20Trees/17.%20LcaOfBst.js) | [attempt](./attempts/2.8.%20Trees/17.%20LcaOfBst.js) |
| 102 | Binary Tree Level Order Traversal | M | 2 | [solution](./2.8.%20Trees/18.%20LevelOrder.js) | [attempt](./attempts/2.8.%20Trees/18.%20LevelOrder.js) |
| 199 | Binary Tree Right Side View | M | 2 | [solution](./2.8.%20Trees/19.%20RightSideView.js) | [attempt](./attempts/2.8.%20Trees/19.%20RightSideView.js) |
| 1448 | Count Good Nodes in Binary Tree | M | 2 | [solution](./2.8.%20Trees/20.%20GoodNodes.js) | [attempt](./attempts/2.8.%20Trees/20.%20GoodNodes.js) |
| 230 | Kth Smallest Element in a BST | M | 2 | [solution](./2.8.%20Trees/21.%20KthSmallestInBst.js) | [attempt](./attempts/2.8.%20Trees/21.%20KthSmallestInBst.js) |
| 105 | Construct Tree From Preorder and Inorder | M | 2 | [solution](./2.8.%20Trees/22.%20BuildTree.js) | [attempt](./attempts/2.8.%20Trees/22.%20BuildTree.js) |
| 297 | Serialize and Deserialize Binary Tree | H | 2 | [solution](./2.8.%20Trees/23.%20SerializeTree.js) | [attempt](./attempts/2.8.%20Trees/23.%20SerializeTree.js) |
| flat-to-tree | Build a Nested Tree From a Flat Array | M | 2 | [solution](./2.8.%20Trees/24.%20TreeFromFlatArray.js) | [attempt](./attempts/2.8.%20Trees/24.%20TreeFromFlatArray.js) |
| class-name | Implement getElementsByClassName | M | 2 | [solution](./2.8.%20Trees/25.%20ElementsByClassName.js) | [attempt](./attempts/2.8.%20Trees/25.%20ElementsByClassName.js) |

## 2.9 · Heaps

You only ever need the smallest or largest, not the full order.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| min-heap | Min Heap Construction | M | 2 | [solution](./2.9.%20Heaps/1.%20MinHeap.js) | [attempt](./attempts/2.9.%20Heaps/1.%20MinHeap.js) |
| 295 | Continuous Median (Data Stream) | H | 3 | [solution](./2.9.%20Heaps/2.%20ContinuousMedian.js) | [attempt](./attempts/2.9.%20Heaps/2.%20ContinuousMedian.js) |
| 703 | Kth Largest Element in a Stream | E | 2 | [solution](./2.9.%20Heaps/3.%20KthLargestInStream.js) | [attempt](./attempts/2.9.%20Heaps/3.%20KthLargestInStream.js) |
| 1046 | Last Stone Weight | E | 2 | [solution](./2.9.%20Heaps/4.%20LastStoneWeight.js) | [attempt](./attempts/2.9.%20Heaps/4.%20LastStoneWeight.js) |
| 973 | K Closest Points to Origin | M | 2 | [solution](./2.9.%20Heaps/5.%20KClosestPoints.js) | [attempt](./attempts/2.9.%20Heaps/5.%20KClosestPoints.js) |
| 621 | Task Scheduler | M | 2 | [solution](./2.9.%20Heaps/6.%20TaskScheduler.js) | [attempt](./attempts/2.9.%20Heaps/6.%20TaskScheduler.js) |
| 355 | Design Twitter | M | 2 | [solution](./2.9.%20Heaps/7.%20DesignTwitter.js) | [attempt](./attempts/2.9.%20Heaps/7.%20DesignTwitter.js) |

## 2.10 · Graphs

A visited Set, plus a stack to go deep or a queue to go wide.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| dfs | Depth-first Search | E | 2 | [solution](./2.10.%20Graphs/1.%20DepthFirstSearch.js) | [attempt](./attempts/2.10.%20Graphs/1.%20DepthFirstSearch.js) |
| bfs | Breadth-first Search | M | 2 | [solution](./2.10.%20Graphs/2.%20BreadthFirstSearch.js) | [attempt](./attempts/2.10.%20Graphs/2.%20BreadthFirstSearch.js) |
| river-sizes | River Sizes | M | 2 | [solution](./2.10.%20Graphs/3.%20RiverSizes.js) | [attempt](./attempts/2.10.%20Graphs/3.%20RiverSizes.js) |
| topological-sort | Topological Sort | H | 3 | [solution](./2.10.%20Graphs/4.%20TopologicalSort.js) | [attempt](./attempts/2.10.%20Graphs/4.%20TopologicalSort.js) |
| airport-connections | Airport Connections | H | 2 | [solution](./2.10.%20Graphs/5.%20AirportConnections.js) | [attempt](./attempts/2.10.%20Graphs/5.%20AirportConnections.js) |
| rectangle-mania | Rectangle Mania | H | 3 | [solution](./2.10.%20Graphs/6.%20RectangleMania.js) | [attempt](./attempts/2.10.%20Graphs/6.%20RectangleMania.js) |
| minimum-spanning-tree | Minimum Spanning Tree (Prim) | H | 3 | [solution](./2.10.%20Graphs/7.%20MinimumSpanningTree.js) | [attempt](./attempts/2.10.%20Graphs/7.%20MinimumSpanningTree.js) |
| 200 | Number of Islands | M | 2 | [solution](./2.10.%20Graphs/8.%20NumberOfIslands.js) | [attempt](./attempts/2.10.%20Graphs/8.%20NumberOfIslands.js) |
| 695 | Max Area of Island | M | 2 | [solution](./2.10.%20Graphs/9.%20MaxAreaOfIsland.js) | [attempt](./attempts/2.10.%20Graphs/9.%20MaxAreaOfIsland.js) |
| 133 | Clone Graph | M | 2 | [solution](./2.10.%20Graphs/10.%20CloneGraph.js) | [attempt](./attempts/2.10.%20Graphs/10.%20CloneGraph.js) |
| 417 | Pacific Atlantic Water Flow | M | 2 | [solution](./2.10.%20Graphs/11.%20PacificAtlantic.js) | [attempt](./attempts/2.10.%20Graphs/11.%20PacificAtlantic.js) |
| 130 | Surrounded Regions | M | 2 | [solution](./2.10.%20Graphs/12.%20SurroundedRegions.js) | [attempt](./attempts/2.10.%20Graphs/12.%20SurroundedRegions.js) |
| 994 | Rotting Oranges | M | 2 | [solution](./2.10.%20Graphs/13.%20RottingOranges.js) | [attempt](./attempts/2.10.%20Graphs/13.%20RottingOranges.js) |
| 286 | Walls and Gates | M | 2 | [solution](./2.10.%20Graphs/14.%20WallsAndGates.js) | [attempt](./attempts/2.10.%20Graphs/14.%20WallsAndGates.js) |
| 207 | Course Schedule | M | 3 | [solution](./2.10.%20Graphs/15.%20CourseSchedule.js) | [attempt](./attempts/2.10.%20Graphs/15.%20CourseSchedule.js) |
| task-batches | Task Scheduler With Dependencies | M | 2 | [solution](./2.10.%20Graphs/16.%20TaskBatches.js) | [attempt](./attempts/2.10.%20Graphs/16.%20TaskBatches.js) |
| 127 | Word Ladder | H | 2 | [solution](./2.10.%20Graphs/17.%20WordLadder.js) | [attempt](./attempts/2.10.%20Graphs/17.%20WordLadder.js) |

## 2.11 · Dynamic programming

The same subproblem comes back. Solve it once and store it.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 509 | Fibonacci | E | 4 | [solution](./2.11.%20DynamicProgramming/1.%20Fibonacci.js) | [attempt](./attempts/2.11.%20DynamicProgramming/1.%20Fibonacci.js) |
| 53 | Maximum Subarray (Kadane's Algorithm) | M | 3 | [solution](./2.11.%20DynamicProgramming/2.%20MaximumSubarray.js) | [attempt](./attempts/2.11.%20DynamicProgramming/2.%20MaximumSubarray.js) |
| 198 | House Robber (Max Subset Sum No Adjacent) | M | 3 | [solution](./2.11.%20DynamicProgramming/3.%20MaxSubsetSumNoAdjacent.js) | [attempt](./attempts/2.11.%20DynamicProgramming/3.%20MaxSubsetSumNoAdjacent.js) |
| 518 | Coin Change II (Ways to Make Change) | M | 2 | [solution](./2.11.%20DynamicProgramming/4.%20WaysToMakeChange.js) | [attempt](./attempts/2.11.%20DynamicProgramming/4.%20WaysToMakeChange.js) |
| 322 | Coin Change (Min Number of Coins) | M | 3 | [solution](./2.11.%20DynamicProgramming/5.%20MinCoinsForChange.js) | [attempt](./attempts/2.11.%20DynamicProgramming/5.%20MinCoinsForChange.js) |
| 72 | Edit Distance (Levenshtein) | M | 3 | [solution](./2.11.%20DynamicProgramming/6.%20LevenshteinDistance.js) | [attempt](./attempts/2.11.%20DynamicProgramming/6.%20LevenshteinDistance.js) |
| 1143 | Longest Common Subsequence | M | 2 | [solution](./2.11.%20DynamicProgramming/7.%20LongestCommonSubsequence.js) | [attempt](./attempts/2.11.%20DynamicProgramming/7.%20LongestCommonSubsequence.js) |
| 300 | Longest Increasing Subsequence | M | 3 | [solution](./2.11.%20DynamicProgramming/8.%20LongestIncreasingSubsequence.js) | [attempt](./attempts/2.11.%20DynamicProgramming/8.%20LongestIncreasingSubsequence.js) |
| max-sum-increasing | Max Sum Increasing Subsequence | H | 2 | [solution](./2.11.%20DynamicProgramming/9.%20MaxSumIncreasingSubsequence.js) | [attempt](./attempts/2.11.%20DynamicProgramming/9.%20MaxSumIncreasingSubsequence.js) |
| 45 | Jump Game II (Min Number of Jumps) | M | 2 | [solution](./2.11.%20DynamicProgramming/10.%20MinNumberOfJumps.js) | [attempt](./attempts/2.11.%20DynamicProgramming/10.%20MinNumberOfJumps.js) |
| knapsack | Knapsack Problem | H | 3 | [solution](./2.11.%20DynamicProgramming/11.%20Knapsack.js) | [attempt](./attempts/2.11.%20DynamicProgramming/11.%20Knapsack.js) |
| disk-stacking | Disk Stacking | H | 2 | [solution](./2.11.%20DynamicProgramming/12.%20DiskStacking.js) | [attempt](./attempts/2.11.%20DynamicProgramming/12.%20DiskStacking.js) |
| numbers-in-pi | Numbers in Pi | H | 2 | [solution](./2.11.%20DynamicProgramming/13.%20NumbersInPi.js) | [attempt](./attempts/2.11.%20DynamicProgramming/13.%20NumbersInPi.js) |
| 97 | Interleaving String (Interweaving Strings) | M | 3 | [solution](./2.11.%20DynamicProgramming/14.%20InterleavingString.js) | [attempt](./attempts/2.11.%20DynamicProgramming/14.%20InterleavingString.js) |
| 188 | Max Profit With K Transactions | H | 2 | [solution](./2.11.%20DynamicProgramming/15.%20MaxProfitKTransactions.js) | [attempt](./attempts/2.11.%20DynamicProgramming/15.%20MaxProfitKTransactions.js) |
| 132 | Palindrome Partitioning Min Cuts | H | 3 | [solution](./2.11.%20DynamicProgramming/16.%20PalindromePartitioning.js) | [attempt](./attempts/2.11.%20DynamicProgramming/16.%20PalindromePartitioning.js) |
| 1048 | Longest String Chain | M | 2 | [solution](./2.11.%20DynamicProgramming/17.%20LongestStringChain.js) | [attempt](./attempts/2.11.%20DynamicProgramming/17.%20LongestStringChain.js) |
| 96 | Unique BSTs (Binary Tree Topologies) | M | 2 | [solution](./2.11.%20DynamicProgramming/18.%20BinaryTreeTopologies.js) | [attempt](./attempts/2.11.%20DynamicProgramming/18.%20BinaryTreeTopologies.js) |
| 70 | Climbing Stairs | E | 3 | [solution](./2.11.%20DynamicProgramming/19.%20ClimbingStairs.js) | [attempt](./attempts/2.11.%20DynamicProgramming/19.%20ClimbingStairs.js) |
| 746 | Min Cost Climbing Stairs | E | 2 | [solution](./2.11.%20DynamicProgramming/20.%20MinCostClimbingStairs.js) | [attempt](./attempts/2.11.%20DynamicProgramming/20.%20MinCostClimbingStairs.js) |
| 213 | House Robber II | M | 2 | [solution](./2.11.%20DynamicProgramming/21.%20HouseRobberII.js) | [attempt](./attempts/2.11.%20DynamicProgramming/21.%20HouseRobberII.js) |
| 647 | Palindromic Substrings | M | 2 | [solution](./2.11.%20DynamicProgramming/22.%20PalindromicSubstrings.js) | [attempt](./attempts/2.11.%20DynamicProgramming/22.%20PalindromicSubstrings.js) |
| 91 | Decode Ways | M | 2 | [solution](./2.11.%20DynamicProgramming/23.%20DecodeWays.js) | [attempt](./attempts/2.11.%20DynamicProgramming/23.%20DecodeWays.js) |
| 152 | Maximum Product Subarray | M | 2 | [solution](./2.11.%20DynamicProgramming/24.%20MaximumProductSubarray.js) | [attempt](./attempts/2.11.%20DynamicProgramming/24.%20MaximumProductSubarray.js) |
| 139 | Word Break | M | 2 | [solution](./2.11.%20DynamicProgramming/25.%20WordBreak.js) | [attempt](./attempts/2.11.%20DynamicProgramming/25.%20WordBreak.js) |
| 416 | Partition Equal Subset Sum | M | 2 | [solution](./2.11.%20DynamicProgramming/26.%20PartitionEqualSubsetSum.js) | [attempt](./attempts/2.11.%20DynamicProgramming/26.%20PartitionEqualSubsetSum.js) |
| 62 | Unique Paths | M | 3 | [solution](./2.11.%20DynamicProgramming/27.%20UniquePaths.js) | [attempt](./attempts/2.11.%20DynamicProgramming/27.%20UniquePaths.js) |
| 309 | Best Time to Buy and Sell Stock With Cooldown | M | 2 | [solution](./2.11.%20DynamicProgramming/28.%20StockWithCooldown.js) | [attempt](./attempts/2.11.%20DynamicProgramming/28.%20StockWithCooldown.js) |
| 494 | Target Sum | M | 2 | [solution](./2.11.%20DynamicProgramming/29.%20TargetSum.js) | [attempt](./attempts/2.11.%20DynamicProgramming/29.%20TargetSum.js) |
| 329 | Longest Increasing Path in a Matrix | H | 2 | [solution](./2.11.%20DynamicProgramming/30.%20LongestIncreasingPath.js) | [attempt](./attempts/2.11.%20DynamicProgramming/30.%20LongestIncreasingPath.js) |
| 115 | Distinct Subsequences | H | 2 | [solution](./2.11.%20DynamicProgramming/31.%20DistinctSubsequences.js) | [attempt](./attempts/2.11.%20DynamicProgramming/31.%20DistinctSubsequences.js) |
| 312 | Burst Balloons | H | 2 | [solution](./2.11.%20DynamicProgramming/32.%20BurstBalloons.js) | [attempt](./attempts/2.11.%20DynamicProgramming/32.%20BurstBalloons.js) |
| 10 | Regular Expression Matching | H | 2 | [solution](./2.11.%20DynamicProgramming/33.%20RegularExpressionMatching.js) | [attempt](./attempts/2.11.%20DynamicProgramming/33.%20RegularExpressionMatching.js) |

## 2.12 · Strings and tries

Don't re-read letters you already know. Share common beginnings.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 5 | Longest Palindromic Substring | M | 3 | [solution](./2.12.%20Strings/1.%20LongestPalindromicSubstring.js) | [attempt](./attempts/2.12.%20Strings/1.%20LongestPalindromicSubstring.js) |
| 28 | Find a String Inside Another (KMP) | E | 2 | [solution](./2.12.%20Strings/2.%20KnuthMorrisPratt.js) | [attempt](./attempts/2.12.%20Strings/2.%20KnuthMorrisPratt.js) |
| suffix-trie | Suffix Trie Construction | M | 2 | [solution](./2.12.%20Strings/3.%20SuffixTrie.js) | [attempt](./attempts/2.12.%20Strings/3.%20SuffixTrie.js) |
| multi-string-search | Multi String Search | H | 2 | [solution](./2.12.%20Strings/4.%20MultiStringSearch.js) | [attempt](./attempts/2.12.%20Strings/4.%20MultiStringSearch.js) |
| underscorify | Underscorify Substring | H | 2 | [solution](./2.12.%20Strings/5.%20UnderscorifySubstring.js) | [attempt](./attempts/2.12.%20Strings/5.%20UnderscorifySubstring.js) |
| pattern-matcher | Pattern Matcher | H | 2 | [solution](./2.12.%20Strings/6.%20PatternMatcher.js) | [attempt](./attempts/2.12.%20Strings/6.%20PatternMatcher.js) |
| 208 | Implement Trie (Prefix Tree) | M | 2 | [solution](./2.12.%20Strings/7.%20ImplementTrie.js) | [attempt](./attempts/2.12.%20Strings/7.%20ImplementTrie.js) |
| 211 | Design Add and Search Words | M | 2 | [solution](./2.12.%20Strings/8.%20WordDictionary.js) | [attempt](./attempts/2.12.%20Strings/8.%20WordDictionary.js) |
| 443 | String Compression | M | 2 | [solution](./2.12.%20Strings/9.%20StringCompression.js) | [attempt](./attempts/2.12.%20Strings/9.%20StringCompression.js) |
| parse-query | Parse a Query String Into an Object | M | 2 | [solution](./2.12.%20Strings/10.%20ParseQueryString.js) | [attempt](./attempts/2.12.%20Strings/10.%20ParseQueryString.js) |

## 2.13 · Union find and shortest paths

Join groups with one pointer. For cheapest routes, finish the closest place first.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| union-find | Union Find | M | 2 | [solution](./2.13.%20UnionFindAndPaths/1.%20UnionFind.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/1.%20UnionFind.js) |
| 323 | Number of Connected Components | M | 2 | [solution](./2.13.%20UnionFindAndPaths/2.%20ConnectedComponents.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/2.%20ConnectedComponents.js) |
| 261 | Graph Valid Tree | M | 2 | [solution](./2.13.%20UnionFindAndPaths/3.%20GraphValidTree.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/3.%20GraphValidTree.js) |
| 684 | Redundant Connection | M | 2 | [solution](./2.13.%20UnionFindAndPaths/4.%20RedundantConnection.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/4.%20RedundantConnection.js) |
| 1584 | Min Cost to Connect All Points | M | 2 | [solution](./2.13.%20UnionFindAndPaths/5.%20ConnectAllPoints.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/5.%20ConnectAllPoints.js) |
| 743 | Network Delay Time (Dijkstra) | M | 2 | [solution](./2.13.%20UnionFindAndPaths/6.%20NetworkDelayTime.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/6.%20NetworkDelayTime.js) |
| bellman-ford | Bellman-Ford | M | 2 | [solution](./2.13.%20UnionFindAndPaths/7.%20BellmanFord.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/7.%20BellmanFord.js) |
| 787 | Cheapest Flights Within K Stops | M | 2 | [solution](./2.13.%20UnionFindAndPaths/8.%20CheapestFlights.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/8.%20CheapestFlights.js) |
| 778 | Swim in Rising Water | H | 2 | [solution](./2.13.%20UnionFindAndPaths/9.%20SwimInRisingWater.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/9.%20SwimInRisingWater.js) |
| 332 | Reconstruct Itinerary | H | 2 | [solution](./2.13.%20UnionFindAndPaths/10.%20ReconstructItinerary.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/10.%20ReconstructItinerary.js) |
| 269 | Alien Dictionary | H | 2 | [solution](./2.13.%20UnionFindAndPaths/11.%20AlienDictionary.js) | [attempt](./attempts/2.13.%20UnionFindAndPaths/11.%20AlienDictionary.js) |

## 2.14 · Intervals

Sort first. Then only neighbours can clash.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 56 | Merge Intervals | M | 2 | [solution](./2.14.%20Intervals/1.%20MergeIntervals.js) | [attempt](./attempts/2.14.%20Intervals/1.%20MergeIntervals.js) |
| 57 | Insert Interval | M | 2 | [solution](./2.14.%20Intervals/2.%20InsertInterval.js) | [attempt](./attempts/2.14.%20Intervals/2.%20InsertInterval.js) |
| 435 | Non-overlapping Intervals | M | 2 | [solution](./2.14.%20Intervals/3.%20NonOverlappingIntervals.js) | [attempt](./attempts/2.14.%20Intervals/3.%20NonOverlappingIntervals.js) |
| 252 | Meeting Rooms | E | 2 | [solution](./2.14.%20Intervals/4.%20MeetingRooms.js) | [attempt](./attempts/2.14.%20Intervals/4.%20MeetingRooms.js) |
| 253 | Meeting Rooms II | M | 3 | [solution](./2.14.%20Intervals/5.%20MeetingRoomsII.js) | [attempt](./attempts/2.14.%20Intervals/5.%20MeetingRoomsII.js) |
| 1851 | Minimum Interval to Include Each Query | H | 2 | [solution](./2.14.%20Intervals/6.%20MinIntervalPerQuery.js) | [attempt](./attempts/2.14.%20Intervals/6.%20MinIntervalPerQuery.js) |

## 2.15 · Maths and matrices

Find the rule for one digit or one cell, then repeat it.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 48 | Rotate Image | M | 2 | [solution](./2.15.%20MathAndMatrix/1.%20RotateImage.js) | [attempt](./attempts/2.15.%20MathAndMatrix/1.%20RotateImage.js) |
| 54 | Spiral Matrix | M | 2 | [solution](./2.15.%20MathAndMatrix/2.%20SpiralOrder.js) | [attempt](./attempts/2.15.%20MathAndMatrix/2.%20SpiralOrder.js) |
| 73 | Set Matrix Zeroes | M | 2 | [solution](./2.15.%20MathAndMatrix/3.%20SetMatrixZeroes.js) | [attempt](./attempts/2.15.%20MathAndMatrix/3.%20SetMatrixZeroes.js) |
| 202 | Happy Number | E | 2 | [solution](./2.15.%20MathAndMatrix/4.%20HappyNumber.js) | [attempt](./attempts/2.15.%20MathAndMatrix/4.%20HappyNumber.js) |
| 66 | Plus One | E | 2 | [solution](./2.15.%20MathAndMatrix/5.%20PlusOne.js) | [attempt](./attempts/2.15.%20MathAndMatrix/5.%20PlusOne.js) |
| 50 | Pow(x, n) | M | 3 | [solution](./2.15.%20MathAndMatrix/6.%20Pow.js) | [attempt](./attempts/2.15.%20MathAndMatrix/6.%20Pow.js) |
| 43 | Multiply Strings | M | 2 | [solution](./2.15.%20MathAndMatrix/7.%20MultiplyStrings.js) | [attempt](./attempts/2.15.%20MathAndMatrix/7.%20MultiplyStrings.js) |
| 2013 | Detect Squares | M | 2 | [solution](./2.15.%20MathAndMatrix/8.%20DetectSquares.js) | [attempt](./attempts/2.15.%20MathAndMatrix/8.%20DetectSquares.js) |

## 2.16 · Bits

XOR cancels pairs, and n & (n - 1) removes the lowest 1.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 136 | Single Number | E | 3 | [solution](./2.16.%20BitManipulation/1.%20SingleNumber.js) | [attempt](./attempts/2.16.%20BitManipulation/1.%20SingleNumber.js) |
| 191 | Number of 1 Bits | E | 2 | [solution](./2.16.%20BitManipulation/2.%20NumberOf1Bits.js) | [attempt](./attempts/2.16.%20BitManipulation/2.%20NumberOf1Bits.js) |
| 338 | Counting Bits | E | 2 | [solution](./2.16.%20BitManipulation/3.%20CountingBits.js) | [attempt](./attempts/2.16.%20BitManipulation/3.%20CountingBits.js) |
| 190 | Reverse Bits | E | 2 | [solution](./2.16.%20BitManipulation/4.%20ReverseBits.js) | [attempt](./attempts/2.16.%20BitManipulation/4.%20ReverseBits.js) |
| 371 | Sum of Two Integers | M | 2 | [solution](./2.16.%20BitManipulation/5.%20SumOfTwoIntegers.js) | [attempt](./attempts/2.16.%20BitManipulation/5.%20SumOfTwoIntegers.js) |

## 2.17 · Range trees

Sums of blocks, so that changing a number and asking for a range both take log n.

| Id | Problem | Level | Ways | Solution | Your attempt |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 307 | Range Sum Query, Mutable (Segment Tree, Fenwick Tree) | M | 3 | [solution](./2.17.%20RangeTrees/1.%20RangeSumMutable.js) | [attempt](./attempts/2.17.%20RangeTrees/1.%20RangeSumMutable.js) |
| 308 | Range Sum Query 2D, Mutable (Fenwick Tree 2D) | H | 2 | [solution](./2.17.%20RangeTrees/2.%20RangeSumMutable2D.js) | [attempt](./attempts/2.17.%20RangeTrees/2.%20RangeSumMutable2D.js) |
<!-- notion:end -->

## Which tool?

| The problem says... | Ask | Tool |
| :-- | :-- | :-- |
| "find a pair / repeat / group", unsorted | have I seen X? | Map or Set |
| "sum of a range", asked many times | is this a difference of two totals? | prefix sums |
| "how many stretches sum to k", negatives allowed | have I seen prefix - k? | prefix sums + Map |
| sorted input, or working from both ends | which end can I discard? | two pointers |
| "change the array in place" | where does the next kept value go? | read/write pointers |
| "longest / shortest contiguous stretch such that..." | if it's broken, does only shrinking fix it? | sliding window |
| "exactly k" stretches | can I subtract two "at most" answers? | two sliding windows |
| "smallest x that works", and bigger also works | does yes/no flip only once? | binary search the answer |
| "list all orders / subsets / paths" | what do I choose, and how do I undo it? | backtracking |
| "the most recent one first" | who must be handled next? | stack |
| "the k largest", "the next smallest", a stream | do I need the full order? | heap |
| "fewest steps", all steps cost the same | who is one step away? | BFS |
| "this must come before that" | who is waiting for nobody? | topological sort |
| "how many ways", "best total", choices repeat | what was the last step? | dynamic programming |
| many words with shared beginnings | can they share the walk? | trie |
| "are these connected?", while links keep arriving | are both in the same group? | union find |
| cheapest route, costs differ but none is negative | which place is closest now? | Dijkstra |
| cheapest route with negative costs, or at most k steps | what changes with one more step? | Bellman-Ford |
| intervals that overlap | what if they were sorted? | sort by start (merge) or by end (keep the most) |
| "next bigger / smaller one" | who is still waiting for an answer? | monotonic stack |
| pairs that cancel out, no extra memory | what does XOR leave over? | bits |
| ranges, while the numbers change | which blocks contain this number? | Fenwick or segment tree |

Longest window: shrink while broken, measure after the shrink loop.
Shortest window: shrink while valid, measure inside the shrink loop.

Solutions with a part called FROM YOUR NOTION say what my own version did, and what was wrong with it if anything.

## Sources

The playbook, my Notion DSA pages, and [allahabadi.dev](https://allahabadi.dev/blogs/dsa-interview-questions/), which I used for
13 of the Phase 1 problems. Those files have an "Also read" link at the top. My notes and mistakes from the tutoring sessions are in `02. Patterns`.
The NeetCode order comes from [dipjul/NeetCode-150](https://github.com/dipjul/NeetCode-150).
