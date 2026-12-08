author: fudonglai, AngelKitty, labuladong

This page will introduce the differences between recursion and divide-and-conquer algorithms, as well as their combined application.

## Recursion

### Definition

Recursion, in mathematics and computer science, refers to a method of defining a function using the function itself. In computer science, it additionally refers to a method of solving a problem by repeatedly breaking it down into smaller subproblems of the same type.

### Introduction

To understand recursion, you must first understand recursion.

The basic idea of recursion is that a function directly or indirectly calls itself, transforming the original problem into multiple smaller subproblems with identical properties. When solving, you only need to focus on how to divide the original problem into eligible subproblems, without worrying too much about how to solve those subproblems.

Here are some examples that help understand recursion:

1.  [What is recursion?](./divide-and-conquer.md)
2.  How to sort a pile of numbers? Answer: Divide them into two halves, sort the left half, then sort the right half, and finally merge them. As for how to sort the left and right halves, please re-read this sentence.
3.  How old are you this year? Answer: Last year's age plus one. I was born in 1999.
4.  ![An example for understanding recursion](images/divide-and-conquer-1.png)

Recursion is very common in mathematics. For example, the formal definition of natural numbers in set theory is: 1 is a natural number, and every natural number has a successor, which is also a natural number.

The two most important features of recursive code are the base case (termination condition) and the self-call. The self-call solves subproblems, while the base case defines the answer to the simplest subproblem.

```cpp
int func(Input value) {
  if (Termination condition) return Base case solution;
  return func(Reduce problem size);
}
```

### Why Write Recursion

1.  Clear structure and high readability. For example, implementing [Merge Sort](./merge-sort.md) using different methods:

    === "C++"
        ```cpp
        // Iterative merge sort algorithm
        template <typename T>
        void merge_sort(vector<T>& a) {
          int n = a.size();
          for (int seg = 1; seg < n; seg = seg + seg)
            for (int start = 0; start < n - seg; start += seg + seg)
              merge(a, start, start + seg - 1, std::min(start + seg + seg - 1, n - 1));
        }

        // Recursive merge sort algorithm
        template <typename T>
        void merge_sort(vector<T>& a, int front, int end) {
          if (front >= end) return;
          int mid = front + (end - front) / 2;
          merge_sort(a, front, mid);
          merge_sort(a, mid + 1, end);
          merge(a, front, mid, end);
        }
        ```

    === "Python"
        ```python
        # Iterative merge sort algorithm
        def merge_sort_iterative(a):
            n = len(a)
            seg = 1
            while seg < n:
                start = 0
                while start < n - seg:
                    merge(a, start, start + seg - 1, min(start + seg + seg - 1, n - 1))
                    start = start + seg + seg
                seg = seg + seg


        # Recursive merge sort algorithm
        def merge_sort(a, front, end):
            if front >= end:
                return
            mid = front + (end - front) // 2
            merge_sort(a, front, mid)
            merge_sort(a, mid + 1, end)
            merge(a, front, mid, end)

        ```

    In both pieces of code, `merge(a, front, mid, end)` merges two sorted closed intervals `[front, mid]` and `[mid+1, end]` of the same array in place.

2.  Practicing how to analyze the structure of a problem. When you find that a problem can be broken down into smaller problems of the same structure, writing more recursive code allows you to keenly recognize this characteristic and thus solve problems efficiently.

### Disadvantages of Recursion

During program execution, recursion is implemented using the call stack. Each time a function call is entered, the stack adds a stack frame; each time a function returns, the stack removes a stack frame. However, the stack is not infinitely large. When the depth of recursion is too large, it will result in **stack overflow**.

Recursive implementations may require additional call stacks, whereas iterative implementations can use only constant auxiliary space. For example, given a linked list head, compute its length:

```cpp
// Typical iterative traversal framework
int size(Node *head) {
  int size = 0;
  for (Node *p = head; p != nullptr; p = p->next) size++;
  return size;
}

// Recursive traversal, processing one node per level
int size_recursion(Node *head) {
  if (head == nullptr) return 0;
  return size_recursion(head->next) + 1;
}
```

[![Comparison of the two](images/divide-and-conquer-2.svg)](https://quick-bench.com/q/rZ7jWPmSdltparOO5ndLgmS9BVc)

### Optimization of Recursion

Main pages: [Search Optimization](../search/opt.md) and [Memoization](../dp/memo.md)

Relatively rudimentary recursive implementations may have too many recursive calls, easily leading to Time Limit Exceeded (TLE). In such cases, optimization is required. [^ref1]

## Divide and Conquer

### Definition

Divide and Conquer, literally meaning "divide and rule", is to break a complex problem into two or more identical or similar subproblems until the subproblems can be solved directly, and the solution to the original problem is the combination of the solutions to the subproblems.

### Algorithm

The core idea of the divide-and-conquer algorithm is "divide and conquer".

The general workflow can be divided into three steps: Divide -> Conquer -> Combine.

1.  Divide the original problem into subproblems with the same structure;
2.  When divided down to some easily solvable boundary, solve them recursively;
3.  Combine the solutions of the subproblems into the solution of the original problem.

Problems that can be solved by the divide-and-conquer method generally have the following characteristics:

-   The problem can be easily solved when its scale is reduced to a certain degree.
-   The problem can be decomposed into several smaller instances of the same problem, meaning the problem possesses optimal substructure, and the solutions to the decomposed subproblems can be combined to form the solution to the problem.
-   The subproblems obtained by decomposition are mutually independent, meaning that the subproblems do not share common subproblems.

???+ warning "Note"
    If the subproblems are not independent, the divide-and-conquer method will repeatedly solve common subproblems, doing a lot of redundant work. In this case, although divide-and-conquer can still be used, [Dynamic Programming](../dp/basic.md) is generally a better choice.

Take merge sort as an example. Suppose the function implementing merge sort is named `merge_sort`. Clarify the responsibility of this function, which is **to sort a given array**. This problem can obviously be decomposed. Sorting the entire array is equivalent to sorting the left and right halves respectively, and then merging them into a sorted array.

```cpp
void merge_sort(array) {
  if (can be handled easily) return;
  merge_sort(left_half);
  merge_sort(right_half);
  merge(left_half, right_half);
}
```

If you pass half an array to it, that half will be sorted after processing. Notice that `merge_sort` is extremely similar to the post-order traversal template of a binary tree. Because the routine of a divide-and-conquer algorithm is **Divide -> Conquer (Bottom Out) -> Combine (Backtrack)**: first divide into left and right, then process and combine. Backtracking is popping from the stack, which is equivalent to post-order traversal.

The implementation of the `merge` function is identical to the merging of two sorted linked lists.

## Key Points

### Key Points in Writing Recursion

**Understand what a function does and trust that it can complete the task. Never step into the function to try and delve into more details,** otherwise you will get bogged down in endless details that the human brain cannot possibly keep track of on the call stack.

Take traversing a binary tree as an example.

```cpp
void traverse(TreeNode* root) {
  if (root == nullptr) return;
  traverse(root->left);
  traverse(root->right);
}
```

These few lines of code are enough to traverse any binary tree. For the recursive function `traverse(root)`, as long as you trust that given a root node `root`, it can traverse this tree, you only need to pass the left and right child nodes of this node to the function respectively.

Similarly, this extends to traversing an $N$-ary tree. It is written in exactly the same way as a binary tree. However, for an $N$-ary tree, there is obviously no in-order traversal.

```cpp
void traverse(TreeNode* root) {
  if (root == nullptr) return;
  for (auto child : root->children) traverse(child);
}
```

## Differences

### Difference Between Recursion and Enumeration

The difference between recursion and enumeration lies in: enumeration divides problems horizontally and then solves subproblems sequentially; whereas recursion breaks down problems level by level, which is a vertical decomposition.

### Difference Between Recursion and Divide and Conquer

Recursion is a programming technique and a way of thinking about problem-solving; a divide-and-conquer algorithm is largely based on recursion, serving as an algorithmic paradigm designed to solve more specific problems.

## Detailed Examples

???+ note "[437. Path Sum III](https://leetcode-cn.com/problems/path-sum-iii/)"
    Given a binary tree, each node of which contains an integer value.
    
    Find the total number of paths whose sum equals a given value.
    
    The path does not need to start at the root or end at the leaf, but the path direction must be downward (traveling only from parent nodes to child nodes).
    
    The binary tree has no more than 1000 nodes, and node values are integers in the range $[-10^6, 10^6]$.
    
    Example:
    
    ```text
    root = [10,5,-3,3,2,null,11,3,-2,null,1], sum = 8
    
          10
         /  \
        5   -3
       / \    \
      3   2   11
     / \   \
    3  -2   1
    
    Returns 3. The paths summing to 8 are:
    
    1.  5 -> 3
    2.  5 -> 2 -> 1
    3. -3 -> 11
    ```
    
    ```cpp
    // divide-and-conquer_1.h
    // Definition of binary tree node
    struct TreeNode {
      int val;
      TreeNode *left;
      TreeNode *right;

      TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    };
    ```
    
    ??? note "Reference Code"
        ```cpp
        #include "divide-and-conquer_2.h"
        
        // Count paths starting from node, extending downwards with a weight sum of sum.
        int count(TreeNode *node, int sum) {
          if (node == nullptr) return 0;
          return (node->val == sum) + count(node->left, sum - node->val) +
                 count(node->right, sum - node->val);
        }
        
        // Count paths originating from the current node and lying entirely within the left or right subtree.
        int pathSum(TreeNode *root, int sum) {
          if (root == nullptr) return 0;
          return count(root, sum) + pathSum(root->left, sum) +
                 pathSum(root->right, sum);
        }
        ```

??? note "Problem Analysis"
    The problem looks complex, but the code is extremely concise.
    
    First, make it clear that recursively solving tree problems inevitably requires traversing the entire tree, so the binary tree traversal framework (recursively calling the function itself for the left and right subtrees respectively) must appear in the main function `pathSum`. Then, what should each node do? It should count how many qualifying paths are contained within itself and its subproblems. This solves the problem.
    
    Following the technique mentioned earlier, define clearly what each recursive function should do based on the analysis:
    
    `pathSum` function: Given a node and a target value, return the total number of paths in the tree rooted at this node whose sum equals the target value.
    
    `count` function: Given a node and a target value, return the total number of paths in the tree rooted at this node that start at this node and whose sum equals the target value.
    
    ??? note "Reference Code"
        ```cpp
        #include "divide-and-conquer_2.h"

        // Count paths starting from node, extending downwards with a weight sum of sum.
        int count(TreeNode *node, int sum) {
          if (node == nullptr) return 0;
          return (node->val == sum) + count(node->left, sum - node->val) +
                 count(node->right, sum - node->val);
        }

        // Count paths originating from the current node and lying entirely within the left or right subtree.
        int pathSum(TreeNode *root, int sum) {
          if (root == nullptr) return 0;
          return count(root, sum) + pathSum(root->left, sum) +
                 pathSum(root->right, sum);
        }
        ```
    
    To reiterate: **Understand what each function can do, and trust that they can complete it.**
    
    To summarize, the `pathSum` function provides the binary tree traversal framework, calling the `count` function for each node during traversal (pre-order traversal is used here, though in-order and post-order traversals also work). The `count` function is also a binary tree traversal, used to find target value paths starting from that node.

## Practice Problems

-   [LeetCode Recursion Exploration Card](https://leetcode.com/explore/learn/card/recursion-i/)
-   [LeetCode Divide and Conquer Special Practice](https://leetcode.com/tag/divide-and-conquer/)

## References and Notes

[^ref1]: [labuladong's Algorithm Notes - Detailed Explanation of Recursion](https://labuladong.gitbook.io/algo/suan-fa-si-wei-xi-lie/di-gui-xiang-jie)
