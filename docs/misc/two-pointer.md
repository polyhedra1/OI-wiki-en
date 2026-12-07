This page will briefly introduce the two-pointer technique.

## Introduction

Two pointers is a simple yet flexible technique and mindset. Used alone, it can easily solve certain specific problems, and when combined with other algorithms, it can play a versatile role.

As the name suggests, the two-pointer technique uses two pointers simultaneously. In arrays or linked lists, they point to positions; in trees or graphs, they point to nodes. By moving them in the same direction or towards each other, we can maintain and compute information.

Next, let's look at a few specific use cases of the two pointers.

## Maintaining Interval Information

If not combined with other data structures, the simplest pattern for using two pointers to maintain interval information is maintaining information that has a certain monotonicity and where adding or removing an element is easy to handle, such as the sum of positive numbers, the product of positive integers, etc.

### Example 1

???+ note "Example 1 [LeetCode 713. Subarray Product Less Than K](https://leetcode-cn.com/problems/subarray-product-less-than-k/)"
    Given an array of positive integers $\mathit{nums}$ of length $n$ and an integer $k$, return the number of contiguous subarrays where the product of all the elements in the subarray is strictly less than $k$.
    
    Where $1 \leq n \leq 3 \times 10^4, 1 \leq nums[i] \leq 1000, 0 \leq k \leq 10^6$.

#### Algorithm

Let the two pointers be $l$ and $r$, and use a variable $\mathit{tmp}$ to record the product of all numbers in $[l, r]$. Initially, both $l$ and $r$ are at the leftmost position. First, move $r$ to the right until $\mathit{tmp} \geq k$ is found for the first time. At this point, fix $r$ and move $l$ to the right until $\mathit{tmp} < k$. Then, for each $r$, $l$ is the leftmost boundary it can extend to. Due to the monotonicity of the product of positive integers, the number of valid intervals ending at $r$ that satisfy the problem's conditions is $r - l + 1$.

#### Implementation

```cpp
int numSubarrayProductLessThanK(vector<int>& nums, int k) {
  long long ji = 1ll, ans = 0;
  int l = 0;
  for (int i = 0; i < nums.size(); ++i) {
    ji *= nums[i];
    while (l <= i && ji >= k) ji /= nums[l++];
    ans += i - l + 1;
  }
  return ans;
}
```

Using two pointers to maintain interval information can also be combined with other data structures such as difference arrays, monotonic queues, segment trees, persistent segment trees, etc. In addition, Mo's Algorithm is an algorithm that incorporates the two-pointer technique. In Mo's Algorithm, after sorting the queries offline, two pointers are typically used to record the current interval to be processed, gradually updating the interval information as the pointers move step by step.

### Example 2

Next, let's look at an example that uses two pointers on a tree combined with tree difference arrays:

???+ note "Example 2 [Luogu P3066 Running Away From the Barn G](https://www.luogu.com.cn/problem/P3066)"
    Given a rooted tree with $n$ nodes and edge weights. The nodes are numbered from 1 to $n$, and node 1 is the root of the tree. Given a parameter $t$, for each node $u$ in the tree, find out how many nodes in $u$'s subtree have a distance to $u$ no greater than $t$. Constraints: $1 \leq n \leq 2 \times 10^5, 1 \leq t \leq 10^{18}, 1 \leq p_i < i, 1 \leq w_i \leq 10^{12}$.

#### Algorithm

Traverse the entire tree using DFS starting from the root, using a stack to record the tree path from the root to the current node. Let a pointer $u$ point to the current node, and another pointer $p$ point to the node with the minimum depth among those whose distance to $u$ is no greater than $t$. Record the distance to the root, and use binary search each time to determine $p$. At this point, $u$ makes a contribution to all nodes on the path from $p$ to $u$, which can be recorded using tree difference arrays.  
Note that you cannot naively move $p$ step by step, otherwise the time complexity may degenerate to $O(n^2)$.

### Practice Problems

[LeetCode 1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](https://leetcode-cn.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/)

## Subsequence Matching

???+ note "Example 3 [LeetCode 524. Longest Word in Dictionary through Deleting](https://leetcode-cn.com/problems/longest-word-in-dictionary-through-deleting/)"
    Given a string $s$ and a string array $\mathit{dictionary}$ representing a dictionary, return the longest string in the dictionary that can be formed by deleting some characters of $s$.

### Algorithm

This type of problem requires matching string $s$ with $t$ to determine whether $t$ is a subsequence of $s$. To solve this problem, simply place two pointers: $i$ at the starting position of $s$, and $j$ at the starting position of $t$. If $s[i] = t[j]$, it means the $j$-th character of $t$ has found its first corresponding match in $s$, and we can proceed to check the remaining part. Thus, increment both $i$ and $j$ by 1. If the above equality does not hold, the $j$-th character of $t$ has not been matched yet, so we only increment $i$ by 1 to continue searching in the remaining part of $s$. Finally, if $j$ has moved past the end of $t$, it means the entire string can be matched, i.e., $t$ is a subsequence of $s$; otherwise, it is not.

### Implementation

```cpp
string findLongestWord(string s, vector<string>& dictionary) {
  sort(dictionary.begin(), dictionary.end());
  int mx = 0, r = 0;
  string ans = "";
  for (int i = dictionary.size() - 1; i >= 0; i--) {
    r = 0;
    for (int j = 0; j < s.length(); ++j) {
      if (s[j] == dictionary[i][r]) r++;
    }
    if (r == dictionary[i].length()) {
      if (r >= mx) {
        mx = r;
        ans = dictionary[i];
      }
    }
  }
  return ans;
}
```

This method of using two pointers pointing to different objects for stepwise comparison can also be used in some DP problems.

## Utilizing Sequence Sortedness

Often, the reason why the two-pointer technique works correctly on a sequence is due to certain properties of the sequence, the most common being the sortedness of the sequence.

???+ note "Example 4 [LeetCode 167. Two Sum II - Input Array Is Sorted](https://leetcode-cn.com/problems/two-sum-ii-input-array-is-sorted/)"
    Given a 1-indexed array of integers `numbers` that is already **sorted in non-decreasing order**, find two numbers such that they add up to a specific `target` number.

### Algorithm

This type of problem is a classic application of two pointers. Although binary search is also convenient, it adds a $\log n$ factor to the time complexity and the code is less concise.

Next, let's introduce the two-pointer approach: Since we need to find two numbers, and these two numbers cannot be at the same position, their positions must be on the left and right respectively. Since the sum of the two numbers is fixed, the larger the smaller of the two numbers, the smaller the larger number. Considering these properties, we might as well approach them from both ends.

First, assume the answer is at positions 1 and $n$. If we find that $\mathit{num}[1] + \mathit{num}[n] > \mathit{target}$, it means we need to make one of the elements smaller. Since $\mathit{num}[1]$ cannot be made any smaller, we decrement the pointer pointing to $n$, making the larger number smaller.

Similarly, if we find that $\mathit{num}[1] + \mathit{num}[n] < \mathit{target}$, it means we need to make one of the elements larger. But $\mathit{num}[n]$ cannot be made any larger, so we increment the pointer pointing to 1, making the smaller number larger.

Generalizing to the general case, if our two pointers currently point to $l$ and $r$ respectively, and $l < r$: if $\mathit{num}[l] + \mathit{num}[r] > \mathit{target}$, decrement $r$; if $\mathit{num}[l] + \mathit{num}[r] < \mathit{target}$, increment $l$. In this way, $l$ continuously moves right and $r$ continuously moves left, eventually converging to an answer.

### Implementation

```cpp
vector<int> twoSum(vector<int>& numbers, int target) {
  int r = numbers.size() - 1, l = 0;
  vector<int> ans;
  ans.clear();
  while (l < r) {
    if (numbers[l] + numbers[r] > target)
      r--;
    else if (numbers[l] + numbers[r] == target) {
      ans.push_back(l + 1), ans.push_back(r + 1);
      return ans;
    } else
      l++;
  }
  return ans;
}
```

In merge sort, merging two sorted arrays in $O(n + m)$ time is also an application of the two-pointer technique under the condition that the arrays are sorted.

### Practice Problems

[LeetCode 15. 3Sum](https://leetcode-cn.com/problems/3sum/)

## Finding a Cycle in a Singly Linked List

### Algorithm

There are multiple ways to find a cycle in a singly linked list, but the fast and slow pointer method is one of the most concise ones. Below is an introduction to this method.

Initially, both pointers point to the head of the linked list. Let one pointer move one step at a time, and the other pointer move two steps at a time. If they meet, it proves there is a cycle; otherwise, there is no cycle. The time complexity is $O(n)$.

If there is a cycle, how do we find the starting point of the cycle?

Let's write down the equations to observe: Suppose that when they meet, the slow pointer has walked a total of $k$ steps, and has walked $l$ steps inside the cycle (when the fast and slow pointers meet in the cycle, the slow pointer must not have completed a full circle yet). The fast pointer has walked $2k$ steps. Let the cycle length be $C$, then we have:

$$
\begin{align}
& \ 2 k=n \times C+l+(k-l) \\
& \ k=n \times C \\
\end{align}
$$

During the first meeting, $n$ takes the minimum positive integer 1. That is, $k = C$. Using this equation, after the two pointers meet, we can move one of the pointers back to the head of the list, let both walk one step at a time, and the position where they meet again will be the starting point of the cycle.

### Implementation

```cpp
pair<bool, vector<int>> findCycle(
    vector<int>
        nxt)  // nxt[i] represents the node pointed to by i in the singly linked list (0-indexed), -1 means it points to no node
{
  int fast = 0, slow = 0;
  do  // First check if there is a cycle
  {
    if (nxt[fast] == -1 || nxt[nxt[fast]] == -1) {
      return make_pair(false, vector<int>());  // No cycle
    }
    fast = nxt[nxt[fast]];
    slow = nxt[slow];
  } while (fast != slow);
  slow = 0;
  while (slow != fast)  // Then find the entry point of the cycle
  {
    slow = nxt[slow];
    fast = nxt[fast];
  }
  vector<int> cycle;
  do  // Finally, find the entire cycle
  {
    cycle.push_back(slow);
    slow = nxt[slow];
  } while (slow != fast);
  return make_pair(true, cycle);
}
```

Time complexity is $O(n)$.
