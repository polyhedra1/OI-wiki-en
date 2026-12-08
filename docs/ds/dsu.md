author: HeRaNO, JuicyMio, Xeonacid, sailordiary, ouuan, Pig-Eat-Earth

![](images/disjoint-set.svg)

## Introduction

A Disjoint Set Union (DSU), also known as Union-Find, is a data structure used to manage the sets to which elements belong. It is implemented as a forest, where each tree represents a set, and the nodes in the tree represent the corresponding elements in the set.

As the name suggests, a DSU supports two operations:

-   Unite: Merge the sets containing two elements (merge the corresponding trees).
-   Find: Query the set containing a specific element (find the root node of the corresponding tree), which can be used to determine whether two elements belong to the same set.

With modifications, a DSU can also support single-element deletion, movement, or maintaining edge weights on trees. Using dynamic node creation segment trees, it can also implement [Persistent Disjoint Set Union](./persistent-seg.md#extension-persistent-dsu-based-on-persistent-segment-trees).

???+ warning "Warning"
    DSU cannot support the separation of a set with low time complexity.

## Initialization

Initially, each element is in its own separate set, represented as a tree with only a root node. For convenience, we set the parent of each root node to itself.

???+ example "Implementation"
    === "C++"
        ```cpp
        struct dsu {
          vector<size_t> pa;
        
          explicit dsu(size_t size) : pa(size) { iota(pa.begin(), pa.end(), 0); }
        };
        ```
    
    === "Python"
        ```python
        class Dsu:
            def __init__(self, size):
                self.pa = list(range(size))
        ```

## Query

We need to traverse up the tree until we find the root node.

![](images/disjoint-set-find.svg)

???+ example "Implementation"
    === "C++"
        ```cpp
        size_t dsu::find(size_t x) { return pa[x] == x ? x : find(pa[x]); }
        ```
    
    === "Python"
        ```python
        def find(self, x):
            return x if self.pa[x] == x else self.find(self.pa[x])
        ```

### Path Compression

Every element encountered along the path during a query belongs to the same set, so we can directly connect them to the root node to speed up subsequent queries.

![](images/disjoint-set-compress.svg)

???+ example "Implementation"
    === "C++"
        ```cpp
        size_t dsu::find(size_t x) { return pa[x] == x ? x : pa[x] = find(pa[x]); }
        ```
    
    === "Python"
        ```python
        def find(self, x):
            if self.pa[x] != x:
                self.pa[x] = self.find(self.pa[x])
            return self.pa[x]
        ```

## Union

To merge two trees, we only need to connect the root node of one tree to the root node of the other tree.

![](images/disjoint-set-merge.svg)

???+ example "Implementation"
    === "C++"
        ```cpp
        void dsu::unite(size_t x, size_t y) { pa[find(x)] = find(y); }
        ```
    
    === "Python"
        ```python
        def unite(self, x, y):
            self.pa[self.find(x)] = self.find(y)
        ```

### Heuristic Merging

When merging, choosing which tree's root node becomes the root of the new tree affects the complexity of future operations. We can attach the tree with fewer nodes or smaller depth to the other to avoid tree degradation.

??? note "Detailed Complexity Discussion"
    Since we only need to support set union and find operations, merging two sets yields a correct result regardless of which set is attached under the other. However, different attachment methods lead to different time complexities. Specifically, if we attach a smaller set tree (in terms of both size and depth) under a larger set tree, the time required for subsequent find operations will be smaller compared to the alternative attachment (yielding a better worst-case time complexity).
    
    Of course, we cannot always encounter sets where both size and depth are simultaneously smaller. Since both size and depth are easy to maintain, we usually choose one of them as an evaluation function. Regardless of which one is chosen, the time complexity is $O(m\alpha(m,n))$. A detailed proof can be found in the papers cited in References.
    
    In practical competitive programming code, even without heuristic merging, the code often completes tasks within the time limit. In Tarjan's paper [^tarjan1984worst], it is proved that the worst-case time complexity using only path compression (without heuristic merging) is $O(m \log n)$. In Andrew Yao's paper [^yao1985expected], it is proved that on average, the time complexity using only path compression without heuristic merging remains $O(m\alpha(m,n))$.
    
    If only heuristic merging is used without path compression, the time complexity is $O(m\log n)$. Since path compression can cause a large number of modifications in a single operation, it is sometimes unsuitable. For example, in persistent DSU and segment tree divide and conquer + DSU, a DSU using only heuristic merging is typically used.

Reference implementation for union by size: (Note that the initialization method needs to be adjusted accordingly)

???+ example "Implementation"
    === "C++"
        ```cpp
        struct dsu {
          vector<size_t> pa, size;
        
          explicit dsu(size_t size_) : pa(size_), size(size_, 1) {
            iota(pa.begin(), pa.end(), 0);
          }
        
          void unite(size_t x, size_t y) {
            x = find(x), y = find(y);
            if (x == y) return;
            if (size[x] < size[y]) swap(x, y);
            pa[y] = x;
            size[x] += size[y];
          }
        };
        ```
    
    === "Python"
        ```python
        class Dsu:
            def __init__(self, size):
                self.pa = list(range(size))
                self.size = [1] * size
        
            def unite(self, x, y):
                x, y = self.find(x), self.find(y)
                if x == y:
                    return
                if self.size[x] < self.size[y]:
                    x, y = y, x
                self.pa[y] = x
                self.size[x] += self.size[y]
        ```

## Reference Implementation

The complete implementation of a DSU with both path compression and union by size is shown below:

??? example "Template Problem [Luogu P3367 [Template] Disjoint Set Union](https://www.luogu.com.cn/problem/P3367) Reference Implementation"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <numeric>
        #include <vector>

        struct DSU {
          std::vector<size_t> pa, size;

          explicit DSU(size_t size_) : pa(size_), size(size_, 1) {
            std::iota(pa.begin(), pa.end(), 0);
          }

          size_t find(size_t x) { return pa[x] == x ? x : pa[x] = find(pa[x]); }

          void unite(size_t x, size_t y) {
            x = find(x), y = find(y);
            if (x == y) return;
            if (size[x] < size[y]) std::swap(x, y);
            pa[y] = x;
            size[x] += size[y];
          }
        };

        int main() {
          int n, m;
          std::cin >> n >> m;
          DSU dsu(n + 1);
          for (; m; --m) {
            int z, x, y;
            std::cin >> z >> x >> y;
            if (z == 1) {
              dsu.unite(x, y);
            } else {
              std::cout << (dsu.find(x) == dsu.find(y) ? 'Y' : 'N') << '\n';
            }
          }
          return 0;
        }
        ```
    
    === "Python"
        ```python
        class Dsu:
            def __init__(self, size):
                self.pa = list(range(size))
                self.size = [1] * size

            def find(self, x):
                if self.pa[x] != x:
                    self.pa[x] = self.find(self.pa[x])
                return self.pa[x]

            def unite(self, x, y):
                x, y = self.find(x), self.find(y)
                if x == y:
                    return
                if self.size[x] < self.size[y]:
                    x, y = y, x
                self.pa[y] = x
                self.size[x] += self.size[y]


        if __name__ == "__main__":
            n, m = map(int, input().split())
            dsu = Dsu(n + 1)
            for _ in range(m):
                z, x, y = map(int, input().split())
                if z == 1:
                    dsu.unite(x, y)
                else:
                    print("Y" if dsu.find(x) == dsu.find(y) else "N")
        ```

## Complexity

When both path compression and heuristic merging are used, the average time per operation in a DSU is only $O(\alpha(n))$, where $\alpha$ is the inverse Ackermann function, which grows extremely slowly. In other words, the average running time for a single DSU operation can be considered a very small constant. The proof of time complexity can be found on [this page](./dsu-complexity.md).

???+ info "Inverse Ackermann Function"
    The [Ackermann function](https://en.wikipedia.org/wiki/Ackermann_function) $A(m, n)$ is defined as:
    
    $A(m, n) = \begin{cases}n+1&\text{if }m=0\\A(m-1,1)&\text{if }m>0\text{ and }n=0\\A(m-1,A(m,n-1))&\text{otherwise}\end{cases}$
    
    The inverse Ackermann function $\alpha(n)$ is defined as the inverse of the Ackermann function, which is the maximum integer $m$ such that $A(m, m) \leqslant n$.

The space complexity of DSU is obviously $O(n)$.

## Extended Operations

Building upon the basic DSU, a series of modifications can be made to support more operations or maintain more complex information.

### DSU with Deletion

The standard DSU cannot support deletion operations because deleting a node would inevitably delete all nodes in the subtree rooted at it. To solve this problem, in a DSU with deletions, virtual nodes can be introduced to ensure that all nodes actually storing data are always leaf nodes. To achieve this, during initialization, a virtual node is created for each data node, and the parent of the data node is set to this virtual node. Since merging two sets always connects the roots of the two trees, only virtual nodes will ever have children from the beginning to the end. This guarantees that deleting a node will not accidentally delete other nodes.

Note that after deleting a single node, a new virtual node must be re-created as its parent; otherwise, subsequent union and deletion operations cannot be executed correctly.

??? example "Template Problem [SPOJ JMFILTER - Junk-Mail Filter](https://www.spoj.com/problems/JMFILTER/) Reference Implementation"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <numeric>
        #include <vector>

        struct DSU {
          size_t id;
          std::vector<size_t> pa, size;

          explicit DSU(size_t size_, size_t m)
              : id(size_ * 2), pa(size_ * 2 + m), size(size_ * 2 + m, 1) {
            // The first half of size is unused, just to simplify index calculation
            std::iota(pa.begin(), pa.begin() + size_,
                      size_);  // Make i point to the virtual node i + size_
            std::iota(pa.begin() + size_, pa.end(), size_);  // All virtual nodes point to themselves
          }

          size_t find(size_t x) { return pa[x] == x ? x : pa[x] = find(pa[x]); }

          void unite(size_t x, size_t y) {
            x = find(x), y = find(y);
            if (x == y) return;
            if (size[x] < size[y]) std::swap(x, y);
            pa[y] = x;
            size[x] += size[y];
          }

          void erase(size_t x) {
            size_t y = find(x);
            --size[y];
            pa[x] = id++;
          }
        };

        int main() {
          int n, m, case_id = 0;
          while ((std::cin >> n >> m), n) {
            DSU dsu(n, m);
            for (; m; --m) {
              char ch;
              std::cin >> ch;
              if (ch == 'M') {
                int x, y;
                std::cin >> x >> y;
                dsu.unite(x, y);
              } else if (ch == 'S') {
                int x;
                std::cin >> x;
                dsu.erase(x);
              }
            }
            int res = 0;
            for (int i = n; i < dsu.id; ++i) {
              if (dsu.size[i] && i == dsu.find(i)) {
                ++res;
              }
            }
            std::cout << "Case #" << (++case_id) << ": " << res << '\n';
          }
          return 0;
        }
        ```
    
    === "Python"
        ```python
        # This code is for illustration only and will time out on the original problem
        class Dsu:
            def __init__(self, size, m):
                self.id = size * 2
                # Make i point to the virtual node i + size_, and all virtual nodes point to themselves
                self.pa = list(range(size, size * 2)) + list(range(size, size * 2 + m))
                # The first half of size is unused, just to simplify index calculation
                self.size = [1] * (size * 2 + m)

            def find(self, x):
                if self.pa[x] != x:
                    self.pa[x] = self.find(self.pa[x])
                return self.pa[x]

            def unite(self, x, y):
                x, y = self.find(x), self.find(y)
                if x == y:
                    return
                if self.size[x] < self.size[y]:
                    x, y = y, x
                self.pa[y] = x
                self.size[x] += self.size[y]

            def erase(self, x):
                y = self.find(x)
                self.size[y] -= 1
                self.pa[x] = self.id
                self.id += 1


        if __name__ == "__main__":
            case_id = 0
            while True:
                n, m = map(int, input().split())
                if not n:
                    break
                dsu = Dsu(n, m)
                for _ in range(m):
                    op = input().split()
                    if op[0] == "M":
                        x = int(op[1])
                        y = int(op[2])
                        dsu.unite(x, y)
                    elif op[0] == "S":
                        x = int(op[1])
                        dsu.erase(x)
                res = 0
                for i in range(n, dsu.id):
                    if dsu.size[i] and i == dsu.find(i):
                        res += 1
                case_id += 1
                print(f"Case #{case_id}: {res}")
                input()
        ```

Similar methods can also be used to implement moving single elements between sets. Implementation details can be found in the example problems.

### Potentialized DSU (Weighted DSU)

We can also define certain weights on the edges of the DSU and the operations these weights undergo during path compression to solve more problems. For example, for the classic NOI 2001 problem "Food Chain", we can maintain an additive group modulo $3$ on the edge weights. For problems of this type that maintain modulo-arithmetic edge weights with a small modulus, we can also split a single DSU node into multiple states to solve it. This technique for special cases is also known as "Species DSU" or "Extended Domain DSU". Subsequent examples will illustrate these approaches.

To maintain edge weights in a DSU, edge weights need to be pushed down and stored in the child nodes. Therefore, each node stores the edge weight from itself to its parent. Edge weights only need to be adjusted when a node's parent changes. In general cases, this may occur during path compression and when merging two nodes. For example, if the edge weight is the distance between the current node and its parent, then during path compression, whenever the parent of the current node is replaced by the root, the distance from the parent to the root must be added to the edge weight stored in the current node; similarly, when merging the sets containing two nodes, the weight of the newly connected edge between the two root nodes must be calculated.

??? example "Template Problem [Library Checker - Unionfind with Potential](https://judge.yosupo.jp/problem/unionfind_with_potential) Reference Implementation"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <numeric>
        #include <vector>

        constexpr int M = 998244353;

        struct DSU {
          std::vector<size_t> pa, size, dist;

          explicit DSU(size_t size_) : pa(size_), size(size_, 1), dist(size_) {
            std::iota(pa.begin(), pa.end(), 0);
          }

          size_t find(size_t x) {
            if (pa[x] == x) return x;
            size_t y = find(pa[x]);
            (dist[x] += dist[pa[x]]) %= M;
            return pa[x] = y;
          }

          bool unite(size_t x, size_t y, int d) {
            find(x), find(y);
            (d += M - dist[y]) %= M;
            (d += dist[x]) %= M;
            x = pa[x], y = pa[y];
            if (x == y) return d == 0;
            if (size[x] < size[y]) {
              std::swap(x, y);
              d = (M - d) % M;
            }
            pa[y] = x;
            size[x] += size[y];
            dist[y] = d;
            return true;
          }

          int check(size_t x, size_t y) {
            find(x), find(y);
            if (pa[x] != pa[y]) return -1;
            return (dist[y] - dist[x] + M) % M;
          }
        };

        int main() {
          int n, m;
          std::cin >> n >> m;
          DSU dsu(n);
          for (; m; --m) {
            int op;
            std::cin >> op;
            if (op) {
              int u, v;
              std::cin >> u >> v;
              std::cout << dsu.check(u, v) << '\n';
            } else {
              int u, v, x;
              std::cin >> u >> v >> x;
              std::cout << dsu.unite(u, v, x) << '\n';
            }
          }
          return 0;
        }
        ```
    
    === "Python"
        ```python
        M = 998244353


        class DSU:
            def __init__(self, size: int):
                self.pa = list(range(size))
                self.size = [1] * size
                self.dist = [0] * size

            def find(self, x: int) -> int:
                if self.pa[x] == x:
                    return x
                y = self.find(self.pa[x])
                self.dist[x] = (self.dist[x] + self.dist[self.pa[x]]) % M
                self.pa[x] = y
                return y

            def unite(self, x: int, y: int, d: int) -> bool:
                self.find(x)
                self.find(y)
                d = (d + M - self.dist[y]) % M
                d = (d + self.dist[x]) % M
                x, y = self.pa[x], self.pa[y]
                if x == y:
                    return d == 0
                if self.size[x] < self.size[y]:
                    x, y = y, x
                    d = (M - d) % M
                self.pa[y] = x
                self.size[x] += self.size[y]
                self.dist[y] = d
                return True

            def check(self, x: int, y: int) -> int:
                self.find(x)
                self.find(y)
                if self.pa[x] != self.pa[y]:
                    return -1
                return (self.dist[y] - self.dist[x] + M) % M


        if __name__ == "__main__":
            n, m = map(int, input().split())
            dsu = DSU(n)
            for _ in range(m):
                op, *rest = map(int, input().split())
                if op:
                    u, v = rest
                    print(dsu.check(u, v))
                else:
                    u, v, x = rest
                    print(int(dsu.unite(u, v, x)))
        ```

## Example Problems

Most problems in competitive programming that directly test DSU require designing special structures tailored to the problem.

???+ example "[UVa11987 Almost Union-Find](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=229&page=show_problem&problem=3138)"
    Implement a data structure similar to DSU that supports the following operations:
    
    1.  Merge the sets containing two elements.
    2.  Move a single element to the set containing another element.
    3.  Query the size and sum of elements in the set containing a specific element.
    
    ??? note "Solution"
        In this problem, operations 1 and 3 are easy to handle, while the difficulty lies in operation 2. Suppose we want to move element $x$ to the set containing element $y$. In a standard DSU, directly setting the parent of element $x$ to the root of the set containing element $y$ is incorrect because this would move all elements in the subtree of element $x$ along with it. To address this issue, the solution is to ensure that element $x$ has no child nodes. To achieve this, when building the DSU, we create a virtual node $\tilde{x}$ for each element $x$, and point the parent of element $x$ to its corresponding virtual node $\tilde{x}$. Thus, when merging two sets, because we always connect one tree root to another, and all tree roots are virtual nodes, only virtual nodes have children, while all nodes actually storing elements have no children. At this point, moving an element becomes much easier to implement.
    
    ??? note "Reference Implementation"
        === "C++"
            ```cpp
            #include <cassert>
            #include <iostream>
            #include <numeric>
            #include <vector>
        
            using namespace std;
        
            struct dsu {
              vector<size_t> pa, size, sum;
        
              explicit dsu(size_t size_)
                  : pa(size_ * 2), size(size_ * 2, 1), sum(size_ * 2) {
                // The first half of size and sum is unused, just to simplify index calculation
                iota(pa.begin(), pa.begin() + size_, size_);
                iota(pa.begin() + size_, pa.end(), size_);
                iota(sum.begin() + size_, sum.end(), 0);
              }
        
              void unite(size_t x, size_t y) {
                x = find(x), y = find(y);
                if (x == y) return;
                if (size[x] < size[y]) swap(x, y);
                pa[y] = x;
                size[x] += size[y];
                sum[x] += sum[y];
              }
        
              void move(size_t x, size_t y) {
                auto fx = find(x), fy = find(y);
                if (fx == fy) return;
                pa[x] = fy;
                --size[fx], ++size[fy];
                sum[fx] -= x, sum[fy] += x;
              }
        
              size_t find(size_t x) { return pa[x] == x ? x : pa[x] = find(pa[x]); }
            };
        
            int main() {
              size_t n, m, op, x, y;
              while (cin >> n >> m) {
                dsu dsu(n + 1);  // Element range is 1..n
                while (m--) {
                  cin >> op;
                  switch (op) {
                    case 1:
                      cin >> x >> y;
                      dsu.unite(x, y);
                      break;
                    case 2:
                      cin >> x >> y;
                      dsu.move(x, y);
                      break;
                    case 3:
                      cin >> x;
                      x = dsu.find(x);
                      cout << dsu.size[x] << ' ' << dsu.sum[x] << '\n';
                      break;
                    default:
                      assert(false);  // not reachable
                  }
                }
              }
              return 0;
            }
            ```
        
        === "Python"
            ```python
            class Dsu:
                def __init__(self, size):
                    # The first half of size and sum is unused, just to simplify index calculation
                    self.pa = list(range(size, size * 2)) * 2
                    self.size = [1] * size * 2
                    self.sum = list(range(size)) * 2
        
                def unite(self, x, y):
                    x, y = self.find(x), self.find(y)
                    if x == y:
                        return
                    if self.size[x] < self.size[y]:
                        x, y = y, x
                    self.pa[y] = x
                    self.size[x] += self.size[y]
                    self.sum[x] += self.sum[y]
        
                def move(self, x, y):
                    fx, fy = self.find(x), self.find(y)
                    if fx == fy:
                        return
                    self.pa[x] = fy
                    self.size[fx] -= 1
                    self.size[fy] += 1
                    self.sum[fx] -= x
                    self.sum[fy] += x
        
                def find(self, x):
                    if self.pa[x] != x:
                        self.pa[x] = self.find(self.pa[x])
                    return self.pa[x]
        
        
            if __name__ == "__main__":
                while True:
                    try:
                        n, m = map(int, input().split())
                        dsu = Dsu(n + 1)  # Element range is 1..n
                        for _ in range(m):
                            op_x_y = list(map(int, input().split()))
                            op = op_x_y[0]
                            if op == 1:
                                dsu.unite(op_x_y[1], op_x_y[2])
                            elif op == 2:
                                dsu.move(op_x_y[1], op_x_y[2])
                            elif op == 3:
                                x = dsu.find(op_x_y[1])
                                print(dsu.size[x], dsu.sum[x])
                    except EOFError:
                        break
            ```

???+ example "[Luogu P2024 [NOI2001] Food Chain](https://www.luogu.com.cn/problem/P2024)"
    There are three types of animals in the animal kingdom, $A, B, C$, whose food chain forms an interesting cycle: $A$ eats $B$, $B$ eats $C$, and $C$ eats $A$.
    
    There are $N$ animals, numbered from $1$ to $N$. Each animal is of type $A, B,$ or $C$, but we do not know which type it is.
    
    Someone makes $K$ statements describing the food chain relationships among these $N$ animals, one after another:
    
    -   The first type of statement is `1 X Y`, meaning $X$ and $Y$ are of the same species.
    -   The second type of statement is `2 X Y`, meaning $X$ eats $Y$.
    
    This person makes $K$ statements using the above two types of statements one by one. Some of these $K$ statements are true, and some are false. A statement is false if it satisfies any of the following three conditions; otherwise, it is true:
    
    -   The current statement conflicts with some previously true statements.
    -   $X$ or $Y$ in the current statement is greater than $N$.
    -   The current statement implies that $X$ eats $X$.
    
    Your task is to output the total number of false statements given $N$ and the $K$ statements.
    
    ??? note "Solution 1"
        Consider using a potentialized DSU to maintain food chain information. If $x$ and $y$ are of the same species, then $x \equiv y \pmod 3$; if $x$ eats $y$, then $x - y \equiv 1 \pmod 3$. This transforms the problem into the aforementioned template problem.
        
        Specifically, for each statement, excluding obvious falsehoods where $x > n$ or $y > n$, we need to check whether $x$ and $y$ are already connected: if they are connected, calculate their distance modulo $3$ and compare it with the relationship claimed by the statement; otherwise, connect them according to the information provided by the statement. Except for obvious cases, a statement is false if and only if the two mentioned nodes are already connected and the corresponding distance contradicts the relationship claimed by the statement.
    
    ??? note "Reference Implementation 1"
        === "C++"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <numeric>
            #include <vector>
        
            constexpr int M = 3;
        
            struct DSU {
              std::vector<size_t> pa, size, dist;
        
              explicit DSU(size_t size_) : pa(size_), size(size_, 1), dist(size_) {
                std::iota(pa.begin(), pa.end(), 0);
              }
        
              size_t find(size_t x) {
                if (pa[x] == x) return x;
                size_t y = find(pa[x]);
                (dist[x] += dist[pa[x]]) %= M;
                return pa[x] = y;
              }
        
              bool unite(size_t x, size_t y, int d) {
                find(x), find(y);
                (d += M - dist[y]) %= M;
                (d += dist[x]) %= M;
                x = pa[x], y = pa[y];
                if (x == y) return d == 0;
                if (size[x] < size[y]) {
                  std::swap(x, y);
                  d = (M - d) % M;
                }
                pa[y] = x;
                size[x] += size[y];
                dist[y] = d;
                return true;
              }
            };
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              DSU dsu(n + 1);
              int res = 0;
              for (; m; --m) {
                int op, x, y;
                std::cin >> op >> x >> y;
                if (x > n || y > n)
                  ++res;
                else
                  res += !dsu.unite(x, y, op == 1 ? 0 : 1);
              }
              std::cout << res << std::endl;
              return 0;
            }
            ```
        
        === "Python"
            ```python
            M = 3
        
        
            class DSU:
                def __init__(self, size: int):
                    self.pa = list(range(size))
                    self.size = [1] * size
                    self.dist = [0] * size
        
                def find(self, x: int) -> int:
                    if self.pa[x] == x:
                        return x
                    y = self.find(self.pa[x])
                    self.dist[x] = (self.dist[x] + self.dist[self.pa[x]]) % M
                    self.pa[x] = y
                    return y
        
                def unite(self, x: int, y: int, d: int) -> bool:
                    self.find(x)
                    self.find(y)
                    d = (d + M - self.dist[y]) % M
                    d = (d + self.dist[x]) % M
                    x, y = self.pa[x], self.pa[y]
                    if x == y:
                        return d == 0
                    if self.size[x] < self.size[y]:
                        x, y = y, x
                        d = (M - d) % M
                    self.pa[y] = x
                    self.size[x] += self.size[y]
                    self.dist[y] = d
                    return True
        
        
            if __name__ == "__main__":
                n, m = map(int, input().split())
                dsu = DSU(n + 1)
                res = 0
                for _ in range(m):
                    op, x, y = map(int, input().split())
                    if x > n or y > n:
                        res += 1
                    else:
                        res += not dsu.unite(x, y, 0 if op == 1 else 1)
                print(res)
            ```
    
    ??? note "Solution 2"
        Split a creature $x$ into three states. In specific implementations, we can directly treat different states as different elements:
        
        -   The state in the same set as $x$ belongs to the same species as $x$;
        -   The state in the same set as $x+n$ can be eaten by $x$;
        -   The state in the same set as $x+2n$ can eat $x$.
        
        Thus, for a statement:
        
        -   `1 x y` is false if and only if:
        
            1.  $x > N$ or $y > N$;
            2.  $y$ is in the same set as either $x+n$ or $x+2n$.
        -   `2 x y` is false if and only if:
        
            1.  $x > N$ or $y > N$;
            2.  $y$ is in the same set as either $x$ or $x+2n$.
        -   If it is true, merge the corresponding states.
    
    ??? note "Reference Implementation 2"
        === "C++"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <numeric>
            #include <vector>
        
            struct DSU {
              std::vector<size_t> pa, size;
        
              explicit DSU(size_t size_) : pa(size_), size(size_, 1) {
                std::iota(pa.begin(), pa.end(), 0);
              }
        
              size_t find(size_t x) { return pa[x] == x ? x : pa[x] = find(pa[x]); }
        
              void unite(size_t x, size_t y) {
                x = find(x), y = find(y);
                if (x == y) return;
                if (size[x] < size[y]) std::swap(x, y);
                pa[y] = x;
                size[x] += size[y];
              }
            };
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              DSU dsu(n * 3 + 1);
              int res = 0;
              for (; m; --m) {
                int op, x, y;
                std::cin >> op >> x >> y;
                if (x > n || y > n)
                  ++res;
                else if (op == 1) {
                  if (dsu.find(x) == dsu.find(y + n) ||
                      dsu.find(x) == dsu.find(y + (n << 1))) {
                    ++res;
                  } else {
                    dsu.unite(x, y);
                    dsu.unite(x + n, y + n);
                    dsu.unite(x + n * 2, y + n * 2);
                  }
                } else {
                  if (dsu.find(x) == dsu.find(y) || dsu.find(x) == dsu.find(y + n)) {
                    ++res;
                  } else {
                    dsu.unite(x, y + n * 2);
                    dsu.unite(x + n, y);
                    dsu.unite(x + n * 2, y + n);
                  }
                }
              }
              std::cout << res << std::endl;
              return 0;
            }
            ```
        
        === "Python"
            ```python
            class Dsu:
                def __init__(self, size):
                    self.pa = list(range(size))
                    self.size = [1] * size
        
                def find(self, x):
                    if self.pa[x] != x:
                        self.pa[x] = self.find(self.pa[x])
                    return self.pa[x]
        
                def unite(self, x, y):
                    x, y = self.find(x), self.find(y)
                    if x == y:
                        return
                    if self.size[x] < self.size[y]:
                        x, y = y, x
                    self.pa[y] = x
                    self.size[x] += self.size[y]
        
        
            if __name__ == "__main__":
                n, m = map(int, input().split())
                dsu = Dsu(n * 3 + 1)
                res = 0
                for _ in range(m):
                    op, x, y = map(int, input().split())
                    if x > n or y > n:
                        res += 1
                    elif op == 1:
                        if dsu.find(x) == dsu.find(y + n) or dsu.find(x) == dsu.find(y + (n << 1)):
                            res += 1
                        else:
                            dsu.unite(x, y)
                            dsu.unite(x + n, y + n)
                            dsu.unite(x + n * 2, y + n * 2)
                    else:
                        if dsu.find(x) == dsu.find(y) or dsu.find(x) == dsu.find(y + n):
                            res += 1
                        else:
                            dsu.unite(x, y + n * 2)
                            dsu.unite(x + n, y)
                            dsu.unite(x + n * 2, y + n)
                print(res)
            ```

???+ example "[ABC396E Min of Restricted Sum](https://atcoder.jp/contests/abc396/tasks/abc396_e)"
    Given integers $N, M$ and integer sequences of length $M$, $X=(X_1,X_2,\ldots,X_M)$, $Y=(Y_1,Y_2,\ldots,Y_M)$, and $Z=(Z_1,Z_2,\ldots,Z_M)$. It is guaranteed that all elements of $X$ and $Y$ are in the range $1$ to $N$.
    
    A non-negative integer sequence $A=(A_1,A_2,\ldots,A_N)$ of length $N$ is defined as a **good integer sequence** if and only if it satisfies the following condition:
    
    -   For all integers $i$ such that $1 \leq i \leq M$, $A_{X_i} \oplus A_{Y_i} = Z_i$, where $\oplus$ denotes the bitwise XOR operation.
    
    Determine whether such a good integer sequence exists. If it exists, find the good integer sequence that minimizes the sum of elements $\displaystyle \sum_{i=1}^N A_i$, and output the sequence.
    
    ??? note "Solution"
        XOR is simply the "same" or "different" relationship on individual binary bits. Therefore, by separating all binary bits of $A_i$, the XOR relationship can be maintained using a potentialized DSU (or species DSU). Elements in the same connected component must correspond to the same bit of different numbers in $A$. When calculating the answer, elements in the same connected component are typically divided into two groups, and values between the two groups should be complementary. We only need to assign $0$ to the group with the larger total value and $1$ to the other to guarantee the minimum total weight.
    
    ??? note "Reference Implementation"
        === "C++"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <numeric>
            #include <vector>
        
            constexpr int M = 2;
        
            struct DSU {
              std::vector<size_t> pa, size, dist;
        
              explicit DSU(size_t size_) : pa(size_), size(size_, 1), dist(size_) {
                std::iota(pa.begin(), pa.end(), 0);
              }
        
              size_t find(size_t x) {
                if (pa[x] == x) return x;
                size_t y = find(pa[x]);
                (dist[x] += dist[pa[x]]) %= M;
                return pa[x] = y;
              }
        
              bool unite(size_t x, size_t y, int d) {
                find(x), find(y);
                (d += M - dist[y]) %= M;
                (d += dist[x]) %= M;
                x = pa[x], y = pa[y];
                if (x == y) return d == 0;
                if (size[x] < size[y]) {
                  std::swap(x, y);
                  d = (M - d) % M;
                }
                pa[y] = x;
                size[x] += size[y];
                dist[y] = d;
                return true;
              }
            };
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              DSU dsu((n + 1) << 5);
              for (; m; --m) {
                int x, y, z;
                std::cin >> x >> y >> z;
                for (int i = 0; i < 31; ++i) {
                  if (!dsu.unite((x << 5) | i, (y << 5) | i, (z >> i) & 1)) {
                    std::cout << -1 << std::endl;
                    return 0;
                  }
                }
              }
              std::vector<int> a(n + 1), cnt((n + 1) << 5);
              for (int i = 1; i < ((n + 1) << 5); ++i) {
                dsu.find(i);
                if (dsu.dist[i]) ++cnt[dsu.pa[i]];
              }
              for (int i = 1; i <= n; ++i) {
                for (int j = 0; j < 31; ++j) {
                  int x = (i << 5) | j, y = dsu.pa[x];
                  if ((cnt[y] > dsu.size[y] / 2) ^ dsu.dist[x]) {
                    a[i] |= 1 << j;
                  }
                }
              }
              for (int i = 1; i <= n; ++i) std::cout << a[i] << ' ';
              std::cout << std::endl;
              return 0;
            }
            ```
        
        === "Python"
            ```python
            M = 2
        
        
            class DSU:
                def __init__(self, size: int):
                    self.pa = list(range(size))
                    self.size = [1] * size
                    self.dist = [0] * size
        
                def find(self, x: int) -> int:
                    if self.pa[x] == x:
                        return x
                    y = self.find(self.pa[x])
                    self.dist[x] = (self.dist[x] + self.dist[self.pa[x]]) % M
                    self.pa[x] = y
                    return y
        
                def unite(self, x: int, y: int, d: int) -> bool:
                    self.find(x)
                    self.find(y)
                    d = (d + M - self.dist[y]) % M
                    d = (d + self.dist[x]) % M
                    x, y = self.pa[x], self.pa[y]
                    if x == y:
                        return d == 0
                    if self.size[x] < self.size[y]:
                        x, y = y, x
                        d = (M - d) % M
                    self.pa[y] = x
                    self.size[x] += self.size[y]
                    self.dist[y] = d
                    return True
        
        
            if __name__ == "__main__":
                n, m = map(int, input().split())
                dsu = DSU((n + 1) << 5)
                for _ in range(m):
                    x, y, z = map(int, input().split())
                    for i in range(31):
                        if not dsu.unite((x << 5) | i, (y << 5) | i, (z >> i) & 1):
                            print(-1)
                            exit()
        
                a = [0] * (n + 1)
                cnt = [0] * ((n + 1) << 5)
        
                for i in range(1, (n + 1) << 5):
                    dsu.find(i)
                    if dsu.dist[i]:
                        cnt[dsu.pa[i]] += 1
        
                for i in range(1, n + 1):
                    for j in range(31):
                        x = (i << 5) | j
                        y = dsu.pa[x]
                        if (cnt[y] > dsu.size[y] // 2) ^ dsu.dist[x]:
                            a[i] |= 1 << j
        
                print(" ".join(map(str, a[1:])))
            ```

## Practice Problems

-   [UOJ 127 "NOI 2015" Program Automatic Analysis](https://uoj.ac/problem/127)
-   [Luogu P1197 "JSOI 2008" Star Wars](https://www.luogu.com.cn/problem/P1197)
-   [Luogu P9869 "NOI 2023" Ternary Logic](https://www.luogu.com.cn/problem/P9869)
-   [Luogu P1196 "NOI 2002" Legend of the Galactic Heroes](https://www.luogu.com.cn/problem/P1196)

## Other Applications

Kruskal's algorithm in [Minimum Spanning Tree Algorithms](../graph/mst.md) and Tarjan's algorithm in [Lowest Common Ancestor](../graph/lca.md) are algorithms based on DSU.

For related topics, see [Applications of Disjoint Set Union](../topic/dsu-app.md).

## References and Further Reading

1.  [Zhihu Question: Is there really a binary path compression optimization in DSU?](https://www.zhihu.com/question/28410263/answer/40966441)
2.  Gabow, H. N., & Tarjan, R. E. (1985). A Linear-Time Algorithm for a Special Case of Disjoint Set Union. JOURNAL OF COMPUTER AND SYSTEM SCIENCES, 30, 209-221.[PDF](https://dl.acm.org/doi/pdf/10.1145/800061.808753)
3.  [CSDN: Extended Domain DSU & Weighted DSU](https://blog.csdn.net/qqqqqwerttwtwe/article/details/145440100)

[^tarjan1984worst]: Tarjan, R. E., & Van Leeuwen, J. (1984). Worst-case analysis of set union algorithms. Journal of the ACM (JACM), 31(2), 245-281.[ResearchGate PDF](https://www.researchgate.net/profile/Jan_Van_Leeuwen2/publication/220430653_Worst-case_Analysis_of_Set_Union_Algorithms/links/0a85e53cd28bfdf5eb000000/Worst-case-Analysis-of-Set-Union-Algorithms.pdf)

[^yao1985expected]: Yao, A. C. (1985). On the expected performance of path compression algorithms.[SIAM Journal on Computing, 14(1), 129-133.](https://epubs.siam.org/doi/abs/10.1137/0214010?journalCode=smjcat)
