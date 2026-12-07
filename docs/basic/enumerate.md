author: Early0v0, frank-xjh, Great-designer, ksyx, qiqistyle, Tiphereth-A , Saisyc, shuzhouliu, Xeonacid, xyf007

This page will briefly introduce the enumeration algorithm.

## Overview

Enumeration is a problem-solving strategy based on guessing the answer using existing knowledge.

The core idea of enumeration is to continually guess by trying out possibilities one by one from a set of candidates, and then checking whether the conditions of the problem are satisfied.

## Key Points

### Define the Solution Space

Build a concise mathematical model.

When enumerating, you must figure out: What are the possible cases? Which elements need to be enumerated?

### Reduce the Enumeration Space

What is the range of enumeration? Do we need to enumerate everything?

When solving problems using enumeration, you must think clearly about these two aspects; otherwise, it will introduce unnecessary time overhead.

### Choose a Suitable Enumeration Order

Determine this based on the problem. For example, if a problem asks for the largest prime number that satisfies a certain condition, it is naturally more appropriate to enumerate from largest to smallest.

## Example Problem

Below is an example of solving a problem using enumeration and optimizing the enumeration range.

??? note "Example Problem"
    Given an array where all elements are distinct and non-zero, find the number of ordered pairs in the array whose sum is $0$.

??? note "Solution"
    The code to enumerate two numbers can be written easily.
    
    === "C++"
        ```cpp
        for (int i = 0; i < n; ++i)
          for (int j = 0; j < n; ++j)
            if (a[i] + a[j] == 0) ++ans;
        ```
    
    === "Python"
        ```python
        for i in range(n):
            for j in range(n):
                if a[i] + a[j] == 0:
                    ans += 1
        ```
    
    === "Java"
        ```java
        for (int i = 0; i < n; ++i)
          for (int j = 0; j < n; ++j)
            if (a[i] + a[j] == 0) ++ans;
        ```
    
    Let's see how the enumeration range can be optimized. If $(a_i, a_j)$ satisfies the condition, then $(a_j, a_i)$ also satisfies it; moreover, since all elements are non-zero, $i \neq j$ must hold when the condition is met. Therefore, we can simply enumerate $j < i$ so that each unordered pair is counted only once, and then multiply the result by $2$ to get the number of ordered pairs. The code is as follows:
    
    === "C++"
        ```cpp
        for (int i = 0; i < n; ++i)
          for (int j = 0; j < i; ++j)
            if (a[i] + a[j] == 0) ++ans;
        ans *= 2;
        ```
    
    === "Python"
        ```python
        for i in range(n):
            for j in range(i):
                if a[i] + a[j] == 0:
                    ans += 1
        ans *= 2
        ```
    
    === "Java"
        ```java
        for (int i = 0; i < n; ++i)
            for (int j = 0; j < i; ++j)
                if (a[i] + a[j] == 0) ++ans;
        ans *= 2;
        ```
    
    It is not difficult to see that the enumeration range of $j$ has been reduced here, cutting down the time overhead of this code.
    
    We can optimize this even further.
    
    Do we really need to enumerate both numbers? After enumerating one of the numbers, the conditions of the problem already determine the conditions for the other element (the second number). If we can find a way to directly check whether the required number exists, we can save the time of enumerating the second number. More advancedly, if the data range permits, we can use a bucket[^1] to record the numbers we have traversed.
    
    === "C++"
        ```cpp
        #include <cstring>
        constexpr int MAXN = 100000;  // MAXN is the bound for elements in the array

        int solve(int n, int a[]) {
          bool met[MAXN * 2 + 1];  // Create a bucket capable of holding [-MAXN, MAXN]
          memset(met, 0, sizeof(met));
          int ans = 0;
          for (int i = 0; i < n; ++i) {
            if (met[MAXN - a[i]]) ++ans;  // If the desired element is in the bucket, increment answer
            met[MAXN + a[i]] = true;  // In any case, put the current element into the bucket
          }
          return ans * 2;
        }
        ```
    
    === "Python"
        ```python
        met = [False] * (MAXN * 2 + 1)
        for i in range(n):
            if met[MAXN - a[i]]:
                ans += 1
            met[a[i] + MAXN] = True
        ans *= 2
        ```
    
    === "Java"
        ```java
        boolean[] met = new boolean[MAXN * 2 + 1];
        for (int i = 0; i < n; ++i) {
            if (met[MAXN - a[i]]) ++ans;
            met[MAXN + a[i]] = true;
        }
        ans *= 2;
        ```

### Complexity Analysis

-   Time Complexity Analysis: The problem requirements can be met by traversing array $a$ once. When $n$ is sufficiently large, the time complexity is $O(n)$.
-   Space Complexity Analysis: $O(n+\max\{|x|:x\in a\})$.

## Practice Problems

-   [OpenJudge 2811: Out of Lights](http://bailian.openjudge.cn/practice/2811/)

## References and Notes

[^1]: [Bucket Sort](../basic/bucket-sort.md), [Majority Element Problem](../misc/main-element.md#offline-algorithm), and [Stack Overflow explanation of the bucket data structure](https://stackoverflow.com/questions/42399355/what-is-a-bucket-or-double-bucket-data-structure).
