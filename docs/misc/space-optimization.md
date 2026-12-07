Space optimization techniques are relatively uncommon in competitive programming, but they are still worth discussing.

## Information Entropy

Information entropy describes the lower bound of space required to store data. If the actually available space is lower than this lower bound, information loss is inevitable.

???+ note "Definition"
    For a random variable $X$, its information entropy is defined as
    
    $$
    H(X)=-\sum_{x}P(X=x)\log_2 P(X=x).
    $$

The base of the logarithm in the definition is $2$ because every bit of information stored in a computer has only $2$ possible values: $0$ and $1$.

For example, let $X$ follow a uniform distribution over $\{1,2,\dots,n\}$, then its information entropy is
    
$$
H(X)=-\sum_{i=1}^n\frac{1}{n}\log_2\frac{1}{n}=\log_2 n,
$$

Therefore, we need at least $\log_2 n$ bits to store an integer from $1$ to $n$.

### Example Problem

???+ note "[[WC2022] Wordle](https://www.luogu.com.cn/problem/P8079)"
    An interactive problem where you need to guess a 5-letter word within a limited number of attempts. Every guess must be a word that exists in the word list. If you guess correctly, the game ends; after each incorrect guess, the interactor returns which letter positions are correct, and which letters appear in the target word but are in the wrong positions.
    
    ??? note "Solution"
        Refer to [Solving Wordle using information theory - 3Blue1Brown](https://www.bilibili.com/video/BV1zZ4y1k7Jw).
        
        Consider calculating information entropy. Obviously, choosing a word with high information entropy on each guess minimizes the expected number of guesses.
        
        Since the problem provides the first letter of the answer before guessing, we can precompute the optimal guess for each starting letter.
        
        Additionally, if there are very few remaining candidate words, we can consider prioritizing words that are likely to be the answer to reduce the number of attempts.

## Common Techniques

### Avoid Storing Unnecessary Data

For example:

-   In a [Persistent Segment Tree](../ds/persistent-seg.md), since a single modification only generates $O(\log n)$ new nodes, we do not need to store every version of the segment tree completely; we only need to record the newly created nodes.
-   Consider [Graph Storage](../graph/save.md). For sparse graphs, using an adjacency matrix wastes space by storing a large number of useless $0$s, so adjacency lists are generally used for sparse graphs.
-   Each element of a `bool` array occupies one byte of space. When necessary, it can be replaced by `std::vector<bool>` or [bitset](../lang/csl/bitset.md), where each element occupies only a single bit.
-   In [Knapsack DP](../dp/knapsack/basic.md), for the 0-1 knapsack problem, calculating DP values only relies on the data from the previous step. Therefore, space can be optimized using rolling arrays to keep only the current DP values.

### Utilizing Data Properties

Consider a [Disjoint Set Union (DSU)](../ds/dsu.md) supporting path compression and union by size. The traditional approach requires two arrays to record the parent node index and the subtree size, respectively.

Notice that:

1.  After applying path compression, for any tree in the DSU, we only need to record the subtree size for the root node.
2.  The parent of the root node is always itself.

We can utilize the properties of signed integers: use negative numbers to represent root nodes and positive numbers to represent non-root nodes. Thus, we can implement a DSU supporting path compression and union by size using just a single array.

???+ note "Implementation"
    ```cpp
    #include <cstdint>
    #include <vector>
    using i32 = int32_t;
    using u32 = uint32_t;

    class dsu {
      // When p[i] < 0, it means i is the root node, and the size of its corresponding subtree is -p[i]
      // When p[i] >= 0, it means i is not the root node, and the ID of its parent node is p[i]
      std::vector<i32> p;

     public:
      // Node IDs range from 0 to sz-1
      explicit dsu(u32 sz) : p(sz, -1) {}

      i32 find(u32 x) { return p[x] < 0 ? (i32)x : p[x] = find((u32)p[x]); }

      u32 size(u32 x) { return (u32)-p[(u32)find(x)]; }

      bool same_root(u32 x, u32 y) { return find(x) == find(y); }

      bool merge(u32 x, u32 y) {
        if ((x = (u32)find(x)) == (y = (u32)find(y))) return false;
        if (p[x] > p[y]) std::swap(x, y);  // Heuristic merging
        p[x] += p[y], p[y] = (i32)x;
        return true;
      }
    };
    ```

## Practice Problems

-   [QOJ 6669 Mapa](https://qoj.ac/problem/6669)
-   [\[SDOI/SXOI2022\] Nowhere to Store](https://www.luogu.com.cn/problem/P8353)

## References and Further Reading

1.  Chen Zhixuan. "On Space Optimization Problems in Informatics Olympiads." 2022 National Training Team Paper.
2.  [Information theory - Wikipedia](https://en.wikipedia.org/wiki/Information_theory)
3.  [An Introduction to Information Theory - Luogu Column](https://www.luogu.com.cn/article/i65ca8i5)
