When determining whether several trees are isomorphic, we often convert these trees into hash values and store them to reduce the time complexity.

Tree hashing is very flexible, and various hashing schemes can be designed; however, if designed carelessly, it is likely to be incorrect or vulnerable to anti-hash test cases. Below, we introduce a method that is easy to implement and resistant to anti-hash hacks.

## Method

This method requires a multiset hash function. The hash value of the subtree rooted at a certain node is the hash value of the multiset formed by the hash values of the subtrees rooted at all its children, i.e.,:

$$
h_x = f(\{ h_i \mid i \in son(x) \})
$$

where $h_x$ represents the hash value of the subtree rooted at $x$, and $f$ is the multiset hash function.

Taking the hash function used in the code as an example:

$$
f(S) = \left( c + \sum_{x \in S} g(x) \right) \bmod m
$$

where $c$ is a constant, usually $1$. $m$ is the modulus, typically $2^{32}$ or $2^{64}$ using natural overflow, or a large prime number can also be used. $g$ is a mapping from integers to integers. The code uses xor shift, and other functions can also be chosen, but polynomials are not recommended. To prevent setters from targeting xor hash, one can also XOR a random constant before and after the mapping.

This type of hashing is very easy to write. If re-rooting is needed, the second DP only requires subtracting the subtree hash.

## Example Problems

### [UOJ #763. Tree Hashing](https://uoj.ac/problem/763)

This is a template problem. Needless to say, just run a DFS rooted at $1$.

??? note "Reference Code"
    ```cpp
    #include <cctype>
    #include <iostream>
    #include <random>
    #include <set>
    #include <vector>

    using ull = unsigned long long;

    const ull mask = std::mt19937_64(time(nullptr))();

    ull shift(ull x) {
      x ^= mask;
      x ^= x << 13;
      x ^= x >> 7;
      x ^= x << 17;
      x ^= mask;
      return x;
    }

    constexpr int N = 1e6 + 10;

    int n;
    ull hash[N];
    std::vector<int> edge[N];
    std::set<ull> trees;

    void getHash(int x, int p) {
      hash[x] = 1;
      for (int i : edge[x]) {
        if (i == p) {
          continue;
        }
        getHash(i, x);
        hash[x] += shift(hash[i]);
      }
      trees.insert(hash[x]);
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n;
      for (int i = 1; i < n; i++) {
        int u, v;
        cin >> u >> v;
        edge[u].push_back(v);
        edge[v].push_back(u);
      }
      getHash(1, 0);
      cout << trees.size();
    }
    ```

### [\[BJOI2015\] Tree Isomorphism](https://www.luogu.com.cn/problem/P5043)

The isomorphism referred to in this problem is for unrooted trees, whereas the method introduced above is for rooted trees. Therefore, two unrooted trees are isomorphic if and only if their hash values are the same when rooted at the same node. Due to the small data constraints, we can brute-force the hash values for each point as the root, sort them, and compare.

If the data constraints are larger, we can also use re-rooting DP, traversing the tree twice to find the hash value with each node as the root. We can also utilize the multiset hash function above: store the hash values for each node as the root into a multiset, then compute the hash value of the multiset and compare them (Approach 1).

Alternatively, we can find the centroid to optimize the complexity. A tree has at most two centroids, and we only need to compute the hash values with the centroid(s) as the root. Next, we can either compare these hash values individually (Approach 2), or take the hash value of the centroid as the hash value of the entire tree if there is one centroid, or take the smaller (or larger) of the two if there are two.

??? note "Approach 1"
    ```cpp
    #include <iostream>
    #include <map>
    #include <random>
    #include <vector>

    using ull = unsigned long long;

    constexpr int N = 60, M = 998244353;
    const ull mask = std::mt19937_64(time(nullptr))();

    ull shift(ull x) {
      x ^= mask;
      x ^= x << 13;
      x ^= x >> 7;
      x ^= x << 17;
      x ^= mask;
      return x;
    }

    std::vector<int> edge[N];
    ull sub[N], root[N];
    std::map<ull, int> trees;

    void getSub(int x) {
      sub[x] = 1;
      for (int i : edge[x]) {
        getSub(i);
        sub[x] += shift(sub[i]);
      }
    }

    void getRoot(int x) {
      for (int i : edge[x]) {
        root[i] = sub[i] + shift(root[x] - shift(sub[i]));
        getRoot(i);
      }
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int m;
      cin >> m;
      for (int t = 1; t <= m; t++) {
        int n, rt = 0;
        cin >> n;
        for (int i = 1; i <= n; i++) {
          int fa;
          cin >> fa;
          if (fa) {
            edge[fa].push_back(i);
          } else {
            rt = i;
          }
        }
        getSub(rt);
        root[rt] = sub[rt];
        getRoot(rt);
        ull hash = 1;
        for (int i = 1; i <= n; i++) {
          hash += shift(root[i]);
        }
        if (!trees.count(hash)) {
          trees[hash] = t;
        }
        cout << trees[hash] << '\n';
        for (int i = 1; i <= n; i++) {
          edge[i].clear();
        }
      }
    }
    ```

??? note "Approach 2"
    ```cpp
    #include <iostream>
    #include <map>
    #include <random>
    #include <vector>

    using ull = unsigned long long;
    using Hash2 = std::pair<ull, ull>;

    constexpr int N = 60, M = 998244353;
    const ull mask = std::mt19937_64(time(nullptr))();

    ull shift(ull x) {
      x ^= mask;
      x ^= x << 13;
      x ^= x >> 7;
      x ^= x << 17;
      x ^= mask;
      return x;
    }

    int n;
    int size[N], weight[N], centroid[2];
    std::vector<int> edge[N];
    std::map<Hash2, int> trees;

    void getCentroid(int x, int fa) {
      size[x] = 1;
      weight[x] = 0;
      for (int i : edge[x]) {
        if (i == fa) {
          continue;
        }
        getCentroid(i, x);
        size[x] += size[i];
        weight[x] = std::max(weight[x], size[i]);
      }
      weight[x] = std::max(weight[x], n - size[x]);
      if (weight[x] <= n / 2) {
        int index = centroid[0] != 0;
        centroid[index] = x;
      }
    }

    ull getHash(int x, int fa) {
      ull hash = 1;
      for (int i : edge[x]) {
        if (i == fa) {
          continue;
        }
        hash += shift(getHash(i, x));
      }
      return hash;
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int m;
      cin >> m;
      for (int t = 1; t <= m; t++) {
        cin >> n;
        for (int i = 1; i <= n; i++) {
          int fa;
          cin >> fa;
          if (fa) {
            edge[fa].push_back(i);
            edge[i].push_back(fa);
          }
        }
        getCentroid(1, 0);
        Hash2 hash;
        hash.first = getHash(centroid[0], 0);
        if (centroid[1]) {
          hash.second = getHash(centroid[1], 0);
          if (hash.first > hash.second) {
            std::swap(hash.first, hash.second);
          }
        } else {
          hash.second = hash.first;
        }
        if (!trees.count(hash)) {
          trees[hash] = t;
        }
        cout << trees[hash] << '\n';
        for (int i = 1; i <= n; i++) {
          edge[i].clear();
        }
        centroid[0] = centroid[1] = 0;
      }
    }
    ```

### [HDU 6647 Bracket Sequences on Tree](https://acm.hdu.edu.cn/showproblem.php?pid=6647)

The problem asks for the number of distinct bracket sequences generated by traversing an unrooted tree.

First, we can notice that two non-isomorphic rooted trees will never generate the same bracket sequence. Let us first consider the number of distinct bracket sequences that can be generated by traversing a rooted tree. Suppose the root node of the current subtree we are considering is $u$, and let $f(u)$ denote the number of ways for this subtree. Starting from $u$ and traversing downwards, the order can be chosen arbitrarily, producing $|son(u)|!$ permutations. Traversing each child node $v$, there are $f(v)$ ways within $v$'s subtree, so $f(u)=|son(u)|! \cdot \prod_{v \in son(u)} f(v)$. However, isomorphic subtrees will produce duplicate sequences, so $f(u)$ must be divided by the product of the factorials of the occurrence counts of each distinct subtree type, similar to permutations of multisets.

Through the above DP, we can find the number of ways for the root node. Then, using re-rooting DP to transfer the parent node's hash value and way information to the children, we can find the hash value and number of ways with each node as the root. Each distinct type of subtree only needs to be counted once.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <map>
    #include <random>
    #include <vector>

    using ull = unsigned long long;

    constexpr int N = 1e5 + 10, M = 998244353;
    const ull mask = std::mt19937_64(time(nullptr))();

    struct Tree {
      ull hash, deg, ans;
      std::map<ull, ull> son;

      Tree() { clear(); }

      void add(Tree& o);
      void remove(Tree& o);
      void clear();
    };

    ull inv(ull x) {
      ull y = M - 2, z = 1;
      while (y) {
        if (y & 1) {
          z = z * x % M;
        }
        x = x * x % M;
        y >>= 1;
      }
      return z;
    }

    ull shift(ull x) {
      x ^= mask;
      x ^= x << 13;
      x ^= x >> 7;
      x ^= x << 17;
      x ^= mask;
      return x;
    }

    void Tree::add(Tree& o) {
      ull temp = shift(o.hash);
      hash += temp;
      ans = ans * ++deg % M * inv(++son[temp]) % M * o.ans % M;
    }

    void Tree::remove(Tree& o) {
      ull temp = shift(o.hash);
      hash -= temp;
      ans = ans * inv(deg--) % M * son[temp]-- % M * inv(o.ans) % M;
    }

    void Tree::clear() {
      hash = 1;
      deg = 0;
      ans = 1;
      son.clear();
    }

    std::vector<int> edge[N];
    Tree sub[N], root[N];
    std::map<ull, ull> trees;

    void getSub(int x, int fa) {
      for (int i : edge[x]) {
        if (i == fa) {
          continue;
        }
        getSub(i, x);
        sub[x].add(sub[i]);
      }
    }

    void getRoot(int x, int fa) {
      for (int i : edge[x]) {
        if (i == fa) {
          continue;
        }
        root[x].remove(sub[i]);
        root[i] = sub[i];
        root[i].add(root[x]);
        root[x].add(sub[i]);
        getRoot(i, x);
      }
      trees[root[x].hash] = root[x].ans;
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int t, n;
      cin >> t;
      while (t--) {
        cin >> n;
        for (int i = 1; i < n; i++) {
          int u, v;
          cin >> u >> v;
          edge[u].push_back(v);
          edge[v].push_back(u);
        }
        getSub(1, 0);
        root[1] = sub[1];
        getRoot(1, 0);
        ull tot = 0;
        for (auto p : trees) {
          tot = (tot + p.second) % M;
        }
        cout << tot << '\n';
        for (int i = 1; i <= n; i++) {
          edge[i].clear();
          sub[i].clear();
          root[i].clear();
        }
        trees.clear();
      }
    }
    ```

## References

The hashing method in this article is referenced and expanded from the blog [An Easy-to-Write and Anti-Hack Tree Hashing Method](https://peehs-moorhsum.blog.uoj.ac/blog/7891).
