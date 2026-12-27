// LeetCode 355 · Design Twitter (Medium)
// https://leetcode.com/problems/design-twitter/
//
// 1. IN PLAIN WORDS
//   postTweet(user, tweet), follow(a, b), unfollow(a, b), and getNewsFeed(user): the 10 newest tweets of the
//   user and everyone they follow, newest first.
//
// 2. EXAMPLES
//   1 posts 5, 1 follows 2, 2 posts 6: feed of 1 -> [6, 5]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Collecting every tweet of everyone and sorting, to show 10.
//
// 4. THE PROPERTY
//   Each person's tweets are already in time order. Merging sorted lists from their newest ends is
//   Merge K Sorted Lists, and we stop after 10.

// ---------------------------------------------------------------
// WAY 1 · One long list
// time: feed O(all tweets)   space: O(tweets)
// ---------------------------------------------------------------
class TwitterBrute {
  constructor() {
    this.tweets = []; // oldest first
    this.follows = new Set(); // "a>b"
  }

  postTweet(user, tweet) {
    this.tweets.push({ user: user, tweet: tweet });
  }

  getNewsFeed(user) {
    const feed = [];

    for (let i = this.tweets.length - 1; i >= 0 && feed.length < 10; i--) {
      const author = this.tweets[i].user;

      if (author === user || this.follows.has(`${user}>${author}`)) {
        feed.push(this.tweets[i].tweet);
      }
    }

    return feed;
  }

  follow(a, b) {
    this.follows.add(`${a}>${b}`);
  }

  unfollow(a, b) {
    this.follows.delete(`${a}>${b}`);
  }
}

// ---------------------------------------------------------------
// WAY 2 · Merge the newest ends with a heap (write this one)
// time: feed O(f + 10 log f)   space: O(tweets + follows)
// ---------------------------------------------------------------
// f = number of people followed.
// The item that compare puts first is always on top (see 2.9. Heaps/1. MinHeap.js)
class Heap {
  constructor(compare) {
    this.compare = compare;
    this.items = [];
  }

  size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  swap(i, j) {
    const temp = this.items[i];
    this.items[i] = this.items[j];
    this.items[j] = temp;
  }

  push(item) {
    this.items.push(item);
    let child = this.items.length - 1;

    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);

      if (this.compare(this.items[parent], this.items[child]) <= 0) {
        return;
      }

      this.swap(parent, child);
      child = parent;
    }
  }

  pop() {
    const top = this.items[0];
    const last = this.items.pop();

    if (this.items.length === 0) {
      return top;
    }

    this.items[0] = last;
    let parent = 0;

    while (true) {
      const left = 2 * parent + 1;
      const right = 2 * parent + 2;
      let first = parent;

      if (left < this.items.length && this.compare(this.items[left], this.items[first]) < 0) {
        first = left;
      }

      if (right < this.items.length && this.compare(this.items[right], this.items[first]) < 0) {
        first = right;
      }

      if (first === parent) {
        return top;
      }

      this.swap(parent, first);
      parent = first;
    }
  }
}

class Twitter {
  constructor() {
    this.clock = 0;
    this.tweetsOf = new Map(); // user -> [{ time, tweet }], oldest first
    this.followedBy = new Map(); // user -> Set of users
  }

  postTweet(user, tweet) {
    if (!this.tweetsOf.has(user)) {
      this.tweetsOf.set(user, []);
    }

    this.clock++;
    this.tweetsOf.get(user).push({ time: this.clock, tweet: tweet });
  }

  follow(a, b) {
    if (!this.followedBy.has(a)) {
      this.followedBy.set(a, new Set());
    }

    this.followedBy.get(a).add(b);
  }

  unfollow(a, b) {
    if (this.followedBy.has(a)) {
      this.followedBy.get(a).delete(b);
    }
  }

  getNewsFeed(user) {
    // A Set, so following yourself doesn't show your tweets twice
    const authors = new Set(this.followedBy.get(user) || []);
    authors.add(user);

    const heap = new Heap((a, b) => b.time - a.time); // newest on top

    // Step 1: the newest tweet of each author
    for (const author of authors) {
      const tweets = this.tweetsOf.get(author) || [];
      const index = tweets.length - 1;

      if (index >= 0) {
        heap.push({ time: tweets[index].time, tweets: tweets, index: index });
      }
    }

    // Step 2: take the newest, then offer the same author's next one
    const feed = [];

    while (heap.size() > 0 && feed.length < 10) {
      const { tweets, index } = heap.pop();
      feed.push(tweets[index].tweet);

      if (index > 0) {
        heap.push({ time: tweets[index - 1].time, tweets: tweets, index: index - 1 });
      }
    }
    //> user, authors, feed

    return feed;
  }
}

// DRY RUN of Twitter   (your own input: npm run dry 355 ...)
//   input: postTweet(1, 5), getNewsFeed(1), follow(1, 2), postTweet(2, 6), getNewsFeed(1),
//          unfollow(1, 2), getNewsFeed(1)
//
//   user | authors | feed
//   -----|---------|-------
//   1    | {1}     | [5]
//   1    | {2, 1}  | [6, 5]
//   1    | {1}     | [5]

// COMPARE
//   way                                 time                   space                 right when
//   One long list                       feed O(all tweets)     O(tweets)             small systems
//   Merge the newest ends with a heap   feed O(f + 10 log f)   O(tweets + follows)   the default answer
//
// REMEMBER
//   Newest 10 out of many sorted lists -> merge with a heap and stop early.

module.exports = { TwitterBrute, Twitter };
