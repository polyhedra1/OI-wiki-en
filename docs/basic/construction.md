author: leoleoasd, yzxoi, Estrella-Explore

This page will briefly introduce the topic of construction problems.

## Introduction

Construction problems are a common type of problem in programming contests.

From a structural perspective, the answers to these problems often exhibit a certain regularity, making it relatively easy to obtain the answer even when the problem scale rapidly increases.

This requires us to think about how an increase in problem scale affects the answer, and whether this effect can be generalized. For example, when designing dynamic programming methods, we must consider what impact the transition from a state to its successor states will have.

## Characteristics

A prominent feature of construction problems is their high degree of freedom. This means that a problem may have multiple construction methods, though there is usually a simpler one that satisfies the conditions. While this seems to loosen the requirements and make the problem easier, it is often precisely this high degree of freedom that leaves us without a clear direction or a starting point due to the lack of rigid constraints.

Another characteristic of construction problems is their flexible and diverse forms. There is no universal method or routine to solve all construction problems, and it is even hard to find commonalities in problem-solving approaches.

## Examples

Below are some examples to help readers grasp the underlying ideas of construction problems and gain insights into problem-solving strategies. It is recommended to think deeply about the problems before viewing the solutions, and everyone is welcome to share interesting construction problems.

### Example 1

???+ note "[Codeforces Round #384 (Div. 2) C. Vladik and fractions](http://codeforces.com/problemset/problem/743/C)"
    Construct three pairwise distinct positive integers $x, y, z$ such that for a given $n$, the equation $\dfrac{1}{x}+\dfrac{1}{y}+\dfrac{1}{z}=\dfrac{2}{n}$ holds.
    
    ??? note "Solution"
        We can deduce the construction method from the second sample.
        
        We can decompose $\dfrac{2}{n}$ into $\dfrac{1}{n}+\dfrac{1}{n}$, and then rewrite the second term as $\dfrac{1}{n+1}+\dfrac{1}{n(n+1)}$. Thus, $n, n+1, n(n+1)$ form a valid solution. In particular, when $n=1$, there is no solution because the sum of the reciprocals of any three distinct positive integers is at most $1+\dfrac{1}{2}+\dfrac{1}{3}<2$.

### Example 2

???+ note "[Luogu P3599 Koishi Loves Construction](https://www.luogu.com.cn/problem/P3599)"
    Task 1: Determine whether it is possible to construct a permutation of $1\dots n$ of length $n$ such that its $n$ prefix sums are all distinct modulo $n$.
    
    Task 2: Determine whether it is possible to construct a permutation of $1\dots n$ of length $n$ such that its $n$ prefix products are all distinct modulo $n$.
    
    ??? note "Solution"
        For both tasks when $n=1$, we simply take the permutation $[1]$. In the following, we assume $n>1$.
        
        For Task 1:
        
        When $n$ is odd, no valid solution can be constructed; when $n$ is even, we can construct a sequence of the form $n, 1, n-2, 3, \cdots$.
        
        First, we can observe that $n$ must appear at the very first position of the sequence, otherwise the two prefix sums right before and right after the appearance of $n$ would inevitably end up equal modulo $n$.
        
        Next, we consider how to construct the entire sequence:
        
        Considering constructing the sequence from its prefix sums, we can find that the differences between adjacent prefix sums (plus the first term) should be distinct modulo $n$, because the difference array of the prefix sum sequence corresponds to the original permutation.
        
        Therefore, we try to construct the prefix sum sequence modulo $n$ as
        
        $$
        0,1,-1,2,-2,\cdots
        $$
        
        It is not hard to find that this perfectly satisfies all constraints.
        
        For Task 2:
        
        When $n$ is a composite number other than $4$, no valid solution can be constructed. When $n=4$, we take $[1, 3, 2, 4]$ separately. When $n$ is a prime number, we can construct a sequence of the form $1, \dfrac{2}{1}, \dfrac{3}{2}, \cdots, \dfrac{n-1}{n-2}, n$, where division represents multiplying by the [modular inverse](../math/number-theory/inverse.md) modulo $n$ and taking the representative element in $[1, n]$.
        
        Let's first consider when a solution exists:
        
        There is no solution when $n$ is a composite number other than $4$. For any composite number, there exist two smaller numbers $p, q$ such that $p\times q \equiv 0 \pmod n$, such as $(3\times6)\bmod 9=0$. Once both $p$ and $q$ have appeared, the prefix products of the sequence will remain $0$ from then on. Thus, composite numbers other than $4$ have no solution. Specifically, $4 = 2 \times 2$, and there are no such $p, q$ satisfying the condition within the valid range, so a valid solution exists.
        
        Now we consider how to construct this sequence:
        
        Using the same line of thought as Task 1, we find that $1$ must appear at the first position of the sequence, otherwise the two prefix products right before and right after the appearance of $1$ would be equal. Meanwhile, $n$ must appear at the last position of the sequence because all prefix products after the position of $n$ will be $0$ modulo $n$. After analyzing the sample test cases provided in the problem, we find that all samples have a valid solution where the prefix products modulo $n$ are $1, 2, 3, \cdots, n$. Therefore, we can construct the aforementioned sequence to satisfy this condition. We only need to prove that these $n$ numbers are pairwise distinct.
        
        We observe that these numbers are all inverses of elements in $1 \dots n-2$ plus $1$, hence they are all distinct. The problem is thus solved.

### Example 3

???+ note "[AtCoder Grand Contest 032 B](https://atcoder.jp/contests/agc032/tasks/agc032_b)"
    Given an integer $N$, construct an undirected graph with $N$ vertices. Label the vertices from $1\ldots N$ such that the following conditions are satisfied:
    
    - It is a simple connected graph.
    - There exists an integer $S$ such that for any vertex, the sum of the indices of its adjacent vertices is equal to $S$.
    
    It is guaranteed that the input data has a solution.
    
    ??? note "Solution"
        By analyzing the cases where $n=3, 4, 5$, we can find a construction strategy.
        
        Construct a complete $k$-partite graph such that the sum of indices in each of the $k$ parts is equal. Then the sum $S$ for each vertex will be equal, given by:
        
        $$
        S=\dfrac{(k-1)\sum_{i=1}^{n}i}{k}. 
        $$
        
        If $n$ is even, we can pair the elements from ends to center, i.e., $\{1, n\}, \{2, n-1\}, \dots$.
        
        If $n$ is odd, we can single out $n$ as a separate group, and pair the remaining $n-1$ elements similarly, i.e., $\{n\}, \{1, n-1\}, \{2, n-2\}, \dots$.
        
        The connectivity of the graph constructed in this way is easy to prove for $n\ge 3$, and we omit the details here.
        
        The problem is thus solved.

### Example 4

???+ note "[BZOJ 4971 \"Lydsy1708 Monthly Contest\" Backpack in Memory](https://vjudge.net/problem/BZOJ-4971)"
    After a hard day's work, Xiao Q fell into a dream. In his mind, he recalled the scene of learning the 01 knapsack problem when he first entered college. As a freshman back then, Xiao Q solved a simple 01 knapsack problem. The problem was as follows:
    
    Given $n$ items, with volumes $v_1, v_2, \ldots, v_n$ respectively, calculate the number of ways to choose some items (possibly none) such that their total volume is exactly $w$. Since the answer can be very large, you only need to output the answer modulo $P$.
    
    Due to staying up late for long periods to solve problems, he could only see the volume $w$ and modulo $P$ in the sample input, as well as the sample output $k$. He couldn't clearly see how many items there were, nor could he see the volume of each item. Until he woke up from his dream, Xiao Q still couldn't figure out $n$ and $v$. Please write a program to help Xiao Q recall the sample input of the past.
    
    There are multiple test cases. The data satisfies $50\le w\le20000$, $1\le P\le2^{30}$, $0\le k\le\min(20000, P-1)$. You are required to output $1\le n\le40$ items, with $1\le v_i\le20000$.
    
    ??? note "Solution"
        This problem is one of the construction problems with the highest degree of freedom, which leads to a lack of clues and difficulty in getting started.
        
        Since $k < P$, we can consider directly constructing a set of items whose number of ways to form a total volume of $w$ is exactly $k$.
        
        One construction method is to select $i$ small items with a volume of $1$ and a number of large items with a volume of $w-t$, where $1\le i\le20$ and $0\le t\le i$. Since $i < w$ and $w-t \ge w-20 > w/2$, any valid way to completely fill the knapsack must choose one large item.
        
        Let the contribution of each large item of volume $w-t$ to the number of ways be $C$, where $C = \binom{i}{t}$, and the contributions of different large items are summed up. Even if they have the same volume, different items are counted separately.
        
        Let $f_{i, j}$ denote the minimum number of large items required when there are $i$ items of volume $1$ and the number of ways is $j$.
        
        Fix $i$, let $f_{i, 0} = 0$, and initialize all other states to $+\infty$. Compute the complete knapsack transitions in increasing order of $j$:
        
        $$
        f_{i,j}=1+\min_{0\le t\le i;~C\le j}f_{i,j-C},\qquad 1\le j\le20000. 
        $$
        
        By recording the value of $t$ that achieves the minimum, we can backtrack to find the volume $w-t$ of each large item. Computing this for all $0\le k\le20000$ yields $\min_{1\le i\le 20}(i+f_{i,k})\le 29 < 40$, so this preprocessing range is sufficient.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        using namespace std;
        
        constexpr int K = 20000;
        constexpr int INF = K + 100;
        int c[21][21], take[21][K + 1];
        int f[K + 1], best[K + 1], small[K + 1];
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          fill(best, best + K + 1, INF);
          c[0][0] = 1;
          for (int i = 1; i <= 20; ++i) {
            c[i][0] = c[i][i] = 1;
            for (int t = 1; t < i; ++t) c[i][t] = c[i - 1][t - 1] + c[i - 1][t];
            fill(f, f + K + 1, INF);
            f[0] = 0;
            // Each large item contributes c[i][t] ways; find the minimum number of items using complete knapsack.
            for (int t = 0; t <= i; ++t) {
              for (int j = c[i][t]; j <= K; ++j) {
                if (f[j - c[i][t]] + 1 < f[j]) {
                  f[j] = f[j - c[i][t]] + 1;
                  take[i][j] = t;
                }
              }
            }
            for (int k = 0; k <= K; ++k) {
              if (i + f[k] < best[k]) {
                best[k] = i + f[k];
                small[k] = i;
              }
            }
          }
        
          int T;
          cin >> T;
          while (T--) {
            int w, P, k;
            cin >> w >> P >> k;
            int i = small[k];
            vector<int> volumes(i, 1);
            // Construct exactly k ways; since k < P, no additional modulo handling is needed.
            while (k > 0) {
              int t = take[i][k];
              volumes.push_back(w - t);
              k -= c[i][t];
            }
            cout << volumes.size() << '\n';
            for (size_t j = 0; j < volumes.size(); ++j)
              cout << volumes[j] << (j + 1 == volumes.size() ? '\n' : ' ');
          }
          return 0;
        }
        ```
