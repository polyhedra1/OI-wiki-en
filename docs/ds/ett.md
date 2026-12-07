author: Backl1ght

An Euler Tour Tree (ETT) is a data structure designed to solve **dynamic tree** problems. An ETT transforms dynamic tree operations into interval operations on its DFS sequence, which are then maintained using other data structures. For example, an ETT converts the edge-addition operation of a dynamic tree into multiple sequence split and merge operations; if one can maintain sequence splits and merges, one can maintain dynamic tree edge additions.

Link-Cut Tree (LCT) is another data structure that can solve dynamic tree problems, and it is more common than ETT. LCT is actually better suited for maintaining path information on trees, whereas ETT is more suitable for maintaining **subtree** information. For example, ETT can maintain subtree minimums while LCT cannot.

An ETT can be maintained using any data structure that supports the corresponding sequence interval operations with the required complexity. Generally, balanced binary search trees like Splay or Treap are used to maintain the sequence, and the complexity of maintaining interval operations on these data structures is $O(\log n)$, which allows dynamic tree operations to be maintained in $O(\log n)$ time as well. If a multi-way balanced search tree such as a B-tree is used to maintain the interval operations, even better complexity can be achieved.

An ETT can be understood as a philosophy: maintaining a sequence that corresponds one-to-one with the original tree, thereby maintaining the original tree. This article introduces some feasible implementations and applications of this philosophy.

## Euler Tour Representation of a Tree

If we view each tree edge as two directed edges, a tree can be represented as an Euler tour of a directed graph, known as the Euler Tour Representation (ETR) of the tree.

The sequence to be maintained later is actually a variant of the ETR, where the vertices in the tree are also treated as self-loops and added to the ETR. However, because the original authors did not give it a new name in the original paper, we will still refer to it as ETR.

The Euler tour representation $\operatorname{ETR}(T)$ of a tree $T$ can be obtained by the following algorithm:

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{A rooted tree }T\\
2 & \textbf{Output. } \text{The dfs sequence of rooted tree }T\\
3 & \operatorname{ET}(u)\\
4 & \qquad \text{visit vertex }u\\
5 & \qquad \text{for all children } v \text{ of } u\\
6 & \qquad \qquad \text{visit directed edge } u \to v\\
7 & \qquad \qquad \operatorname{ET}(v)\\
8 & \qquad \qquad \text{visit directed edge } v \to u\\
\end{array}
$$

The Euler tour representation $\operatorname{ETR}(T)$ of tree $T$ is initially empty. During the DFS process, each time a vertex or a directed edge is visited, it is appended to the tail of $\operatorname{ETR}(T)$, yielding $\operatorname{ETR}(T)$.

If $T$ contains $n$ vertices, it contains $2n - 2$ directed edges. Since the DFS visits each vertex and each directed edge once, the length of $\operatorname{ETR}(T)$ is $3n - 2$.

By treating vertex $u$ as a self-loop, $\operatorname{ETR}(T)$ can be viewed as an Euler tour in a directed graph. It can be cut at some point in the Euler tour and viewed as a chain formed by connecting the endpoints of edges; such a chain can also be glued back together at the cut point to become an Euler tour again; furthermore, two such chains can be spliced together into a new Euler tour by adding some edges.

In the rest of this article, unless otherwise specified, the maintained sequence defaults to the Euler tour representation of the tree.

## Basic Operations of ETT

The following three operations are considered the basic operations of an ETT, and all of them can be converted into a constant number of sequence operations. Therefore, the complexities of these three operations have the same order of magnitude as the sequence operations.

The implementation given here is just one feasible approach; as long as the corresponding sequence after modification can be pieced together using a constant number of sequence operations, it is valid.

### MakeRoot(u)

This is the root-changing operation. The root-changing operation in an ETT is converted into 1 sequence split operation and 1 sequence merge operation, which can also be understood as 1 interval shift operation.

Let the tree containing vertex $u$ be $T$, and let its current root be $r$. Now we want to change the root to $u$. Let the sequence corresponding to tree $T$ be $L$. Split $L$ at $(u, u)$ into sequences $L^1$ and $L^2$, where the former contains elements before $(u, u)$ in $L$ as well as $(u, u)$, and the latter contains the remaining elements. Then, sequentially merging $L^2$ and $L^1$ yields the sequence corresponding to the tree after changing the root.

This can be understood as rotating an Euler tour. An Euler tour is a cycle, and rotation does not change the structure of the Euler tour (i.e., it does not change the tree structure), but simply rotates vertex $u$ to the root position.

### Insert(u, v)

This is the edge-addition operation. The edge-addition operation in an ETT is converted into 2 sequence split operations and 5 sequence merge operations.

Let the tree containing vertex $u$ be $T_1$, and the tree containing vertex $v$ be $T_2$. After adding the edge, the two trees merge into a single tree $T$. Let the sequence corresponding to tree $T_1$ be $L_1$, and the sequence corresponding to tree $T_2$ be $L_2$.

Split $L_1$ at $(u, u)$ into sequences $L_1^1$ and $L_1^2$, where the former contains elements before $(u, u)$ in $L_1$ as well as $(u, u)$, and the latter contains the remaining elements. Similarly, split $L_2$ at $(v, v)$ into sequences $L_2^1$ and $L_2^2$. Then, sequentially merging $L_1^2, L_1^1, [(u, v)], L_2^2, L_2^1, [(v, u)]$ yields the sequence $L$ corresponding to tree $T$.

This can be understood as two root-changing operations, then breaking the two Euler tours at their current root positions, and finally using the two newly added directed edges to piece the two Euler tours together into a new Euler tour.

### Delete(u, v)

This is the edge-deletion operation. The edge-deletion operation in an ETT is converted into 4 sequence split operations and 1 sequence merge operation.

Let the tree containing edge $(u, v)$ and edge $(v, u)$ be $T$, and its corresponding sequence be $L$. After deleting the edge, $T$ splits into two trees.

Split $L$ into $L_1, [(u, v)], L_2, [(v, u)], L_3$. The sequences corresponding to the two trees formed by deletion are $L_2$ and $L_1, L_3$ respectively. Note that in sequence $L$, $[(u, v)]$ may appear after $[(v, u)]$. In this case, you can swap the values of $u$ and $v$ first before performing the operation.

This can be understood as breaking an Euler tour at two directed edges to form two chains, and then having the two chains connect head-to-tail to form two new Euler tours.

## Implementation

The following introduces the implementation of ETT using a treap without explicit priorities (weight-balanced / binary search tree based, often called untagged or implicit Treap / unrooted Treap), assuming the reader is already familiar with interval operations on such Treaps.

`Split` and `Merge` are basic operations of such Treaps and will not be elaborated here.

### SplitUp2(u)

Assuming the sequence containing $u$ is $L$, split $L$ at $u$ into sequences $L^1$ and $L^2$, where the former contains elements before $u$ in $L$ as well as $u$, and the latter contains the remaining elements.

If each node of the Treap additionally maintains its parent pointer, the position in the sequence corresponding to a Treap node can be calculated in $O(\log n)$ time, and the above functionality can be achieved by splitting based on the position.

It can also be split bottom-up to achieve higher efficiency. Specifically, when jumping from the node corresponding to $u$ towards the root, the properties of the binary search tree can be used to determine whether each node is before or after $u$ in $L$, thereby calculating the position of $u$ in the sequence and determining which split tree each node belongs to.

```cpp
/*
 * Bottom up split treap p into 2 treaps a and b.
 *   - a: a treap containing nodes with position less than or equal to p.
 *   - b: a treap containing nodes with position greater than p.
 *
 * In the other word, split sequence containing p into two sequences, the first
 * one contains elements before p and element p, the second one contains
 * elements after p.
 */
static std::pair<Node*, Node*> SplitUp2(Node* p) {
  Node *a = nullptr, *b = nullptr;
  b = p->right_;
  if (b) b->parent_ = nullptr;
  p->right_ = nullptr;

  bool is_p_left_child_of_parent = false;
  bool is_from_left_child = false;
  while (p) {
    Node* parent = p->parent_;

    if (parent) {
      is_p_left_child_of_parent = (parent->left_ == p);
      if (is_p_left_child_of_parent) {
        parent->left_ = nullptr;
      } else {
        parent->right_ = nullptr;
      }
      p->parent_ = nullptr;
    }

    if (!is_from_left_child) {
      a = Merge(p, a);
    } else {
      b = Merge(b, p);
    }

    is_from_left_child = is_p_left_child_of_parent;
    p->Maintain();
    p = parent;
  }

  return {a, b};
}
```

### SplitUp3(u)

Assuming the sequence containing $u$ is $L$, split $L$ at $u$ into sequences $L^1$, $u$, and $L^2$, where the former contains elements before $u$ in $L$, and the latter contains the remaining elements.

This can be implemented with minor modifications based on `SplitUp2`.

### MakeRoot(u)

Easily obtained based on `SplitUp2` and `Merge`.

```cpp
void MakeRoot(int u) {
  Node* vertex_u = vertices_[u];
  auto [L1, L2] = Treap::SplitUp2(vertex_u);
  Treap::Merge(L2, L1);
}
```

### Insert(u, v)

Easily obtained based on `SplitUp2` and `Merge`.

```cpp
void Insert(int u, int v) {
  Node* vertex_u = vertices_[u];
  Node* vertex_v = vertices_[v];

  Node* edge_uv = AllocateNode(u, v);
  Node* edge_vu = AllocateNode(v, u);
  tree_edges_[u][v] = edge_uv;
  tree_edges_[v][u] = edge_vu;

  auto [L11, L12] = Treap::SplitUp2(vertex_u);
  auto [L21, L22] = Treap::SplitUp2(vertex_v);

  Node* L = L12;
  L = Treap::Merge(L, L11);
  L = Treap::Merge(L, edge_uv);
  L = Treap::Merge(L, L22);
  L = Treap::Merge(L, L21);
  L = Treap::Merge(L, edge_vu);
}
```

### Delete(u, v)

Easily obtained based on `SplitUp3` and `Merge`.

```cpp
void Delete(int u, int v) {
  Node* edge_uv = tree_edges_[u][v];
  Node* edge_vu = tree_edges_[v][u];
  tree_edges_[u].erase(v);
  tree_edges_[v].erase(u);

  int position_uv = Treap::GetPosition(edge_uv);
  int position_vu = Treap::GetPosition(edge_vu);
  if (position_uv > position_vu) {
    std::swap(edge_uv, edge_vu);
    std::swap(position_uv, position_vu);
  }

  auto [L1, uv, _] = Treap::SplitUp3(edge_uv);
  auto [L2, vu, L3] = Treap::SplitUp3(edge_vu);
  Treap::Merge(L1, L3);

  FreeNode(edge_uv);
  FreeNode(edge_vu);
}
```

## Maintaining Connectivity

Vertex $u$ and vertex $v$ are connected if and only if both vertices belong to the same tree $T$, i.e., $(u, u)$ and $(v, v)$ belong to $\operatorname{ETR}(T)$, which can be determined by checking whether the Treap roots of the Treap nodes corresponding to vertex $u$ and vertex $v$ are the same.

### Example Problem [Luogu P2147 [SDOI2008] Cave Surveying](https://www.luogu.com.cn/problem/P2147)

A template problem for maintaining connectivity.

??? note "Reference Code"
    ```cpp
    #include <cassert>
    #include <cstdint>
    #include <functional>
    #include <iostream>
    #include <map>
    #include <random>
    #include <sstream>

    using i64 = int64_t;
    using u64 = uint64_t;

    void solve_case(int Case);

    int main(int argc, char* argv[]) {
      std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
      int T = 1;
      // std::cin >> T;
      for (int t = 1; t <= T; ++t) {
        solve_case(t);
      }
      return 0;
    }

    /**
     * Dynamic Forest Maintained With Euler Tour Tree.
     *
     * As said in reference, link and cut operation of dynamic trees can be
     * transformed into sequence split and sequence merge operation, which can be
     * easily maintained using balanced search trees like Treap.
     *
     * @reference: Dynamic trees as search trees via euler tours, applied to the
     * network simplex algorithm by Robert E. Tarjan.
     * https://link.springer.com/article/10.1007/BF02614369
     */
    class DynamicForest {
     private:
      static std::mt19937 rng_;

      struct Node {
        int size_;
        int priority_;

        Node* left_;
        Node* right_;
        Node* parent_;

        int from_;
        int to_;

        Node(int from, int to)
            : size_(1),
              priority_(rng_()),
              left_(nullptr),
              right_(nullptr),
              parent_(nullptr),
              from_(from),
              to_(to) {}

        void Maintain() {
          size_ = 1;
          if (left_) {
            size_ += left_->size_;
            left_->parent_ = this;
          }
          if (right_) {
            size_ += right_->size_;
            right_->parent_ = this;
          }
        }
      };

      static int GetSize(Node* p) { return p == nullptr ? 0 : p->size_; }

      static Node* FindRoot(Node* p) {
        if (!p) return nullptr;

        while (p->parent_ != nullptr) p = p->parent_;
        return p;
      }

      static std::string to_string(Node* p) {
        std::stringstream ss;

        ss << "Node [\n";

        std::function<void(Node*)> dfs = [&](Node* p) {
          if (!p) return;
          dfs(p->left_);
          ss << "(" << p->from_ << "," << p->to_ << "),";
          dfs(p->right_);
        };
        dfs(p);

        ss << "]\n\n";

        return ss.str();
      }

      Node* AllocateNode(int u, int v) {
        Node* p = new Node(u, v);
        return p;
      }

      void FreeNode(Node*& p) {
        if (p) {
          delete p;
          p = nullptr;
        }
      }

      /*
       * Dynamic Sequence Maintained using Treap.
       */
      class Treap {
       public:
        /**
         * Merge two treap a and b into a single treap, with keys in a less than
         * keys in b.
         *
         * In the other word, concatenating sequence a and sequence b.
         */
        static Node* Merge(Node* a, Node* b) {
          if (a == nullptr) return b;
          if (b == nullptr) return a;

          if (a->priority_ < b->priority_) {
            a->right_ = Merge(a->right_, b);
            a->Maintain();
            return a;
          } else {
            b->left_ = Merge(a, b->left_);
            b->Maintain();
            return b;
          }
        }

        /**
         * Get the number of nodes with keys less than or equal to the key of p.
         *
         * In the other word, the 1-based index of p inside the sequence
         * containing p.
         */
        static int GetPosition(Node* p) {
          assert(p != nullptr);

          int position = GetSize(p->left_) + 1;
          while (p) {
            if (p->parent_ && p == p->parent_->right_)
              position += GetSize(p->parent_->left_) + 1;
            p = p->parent_;
          }
          return position;
        }

        /**
         * Split sequence containing p into two sequences, the first one contains
         * the first k elements, the second one contains the remaining elements.
         */
        static std::pair<Node*, Node*> Split(Node* p, int k) {
          if (!p) return {nullptr, nullptr};

          std::pair<Node*, Node*> result;

          if (GetSize(p->left_) < k) {
            auto right_result = Split(p->right_, k - GetSize(p->left_) - 1);
            p->right_ = right_result.first;

            result.first = p;
            result.second = right_result.second;
          } else {
            auto left_result = Split(p->left_, k);
            p->left_ = left_result.second;

            result.first = left_result.first;
            result.second = p;
          }

          p->Maintain();

          if (result.first) result.first->parent_ = nullptr;

          if (result.second) result.second->parent_ = nullptr;

          return result;
        }

        /*
         * Bottom up split treap p into 2 treaps a and b.
         *   - a: a treap containing nodes with position less than or equal to p.
         *   - b: a treap containing nodes with position greater than p.
         *
         * In the other word, split sequence containing p into two sequences, the
         * first one contains elements before p and element p, the second one
         * contains elements after p.
         */
        static std::pair<Node*, Node*> SplitUp2(Node* p) {
          assert(p != nullptr);

          Node *a = nullptr, *b = nullptr;
          b = p->right_;
          if (b) b->parent_ = nullptr;
          p->right_ = nullptr;

          bool is_p_left_child_of_parent = false;
          bool is_from_left_child = false;
          while (p) {
            Node* parent = p->parent_;

            if (parent) {
              is_p_left_child_of_parent = (parent->left_ == p);
              if (is_p_left_child_of_parent) {
                parent->left_ = nullptr;
              } else {
                parent->right_ = nullptr;
              }
              p->parent_ = nullptr;
            }

            if (!is_from_left_child) {
              a = Merge(p, a);
            } else {
              b = Merge(b, p);
            }

            is_from_left_child = is_p_left_child_of_parent;
            p->Maintain();
            p = parent;
          }

          return {a, b};
        }

        /*
         * Bottom up split treap p into 3 treaps a, b and c.
         *   - a: a treap containing nodes with key less than p.
         *   - b: a treap containing nodes with key greater than p.
         *   - c: a treap containing nodes with key equal p.
         *
         * In the other word, split sequence containing p into three sequences, the
         * first one contains elements before p, the second one contains element p,
         * the third one contains elements after p.
         */
        static std::tuple<Node*, Node*, Node*> SplitUp3(Node* p) {
          assert(p != nullptr);

          Node* a = p->left_;
          if (a) a->parent_ = nullptr;
          p->left_ = nullptr;

          Node* b = p->right_;
          if (b) b->parent_ = nullptr;
          p->right_ = nullptr;

          Node* c = p;

          bool is_p_left_child_of_parent = false;
          bool is_from_left_child = false;
          Node* parent = p->parent_;
          if (parent) {
            is_p_left_child_of_parent = (parent->left_ == p);
            if (is_p_left_child_of_parent) {
              parent->left_ = nullptr;
            } else {
              parent->right_ = nullptr;
            }
            p->parent_ = nullptr;
          }
          is_from_left_child = is_p_left_child_of_parent;
          p->Maintain();
          p = parent;

          while (p) {
            Node* parent = p->parent_;

            if (parent) {
              is_p_left_child_of_parent = (parent->left_ == p);
              if (is_p_left_child_of_parent) {
                parent->left_ = nullptr;
              } else {
                parent->right_ = nullptr;
              }
              p->parent_ = nullptr;
            }

            if (!is_from_left_child) {
              a = Merge(p, a);
            } else {
              b = Merge(b, p);
            }

            is_from_left_child = is_p_left_child_of_parent;
            p->Maintain();
            p = parent;
          }

          return {a, c, b};
        }
      };

     public:
      DynamicForest(int n) : n_(n), vertices_(n_), tree_edges_(n_) {
        assert(n_ > 0);

        for (int i = 0; i < n_; ++i) vertices_[i] = AllocateNode(i, i);
      }

      ~DynamicForest() {
        for (int i = 0; i < n_; ++i) {
          for (auto p : tree_edges_[i]) {
            FreeNode(p.second);
          }
        }
        for (int i = 0; i < n_; ++i) {
          FreeNode(vertices_[i]);
        }
      }

      void Insert(int u, int v) {
        assert(!tree_edges_[u].count(v));
        assert(!tree_edges_[v].count(u));

        Node* vertex_u = vertices_[u];
        Node* vertex_v = vertices_[v];

        Node* edge_uv = AllocateNode(u, v);
        Node* edge_vu = AllocateNode(v, u);
        tree_edges_[u][v] = edge_uv;
        tree_edges_[v][u] = edge_vu;

        int position_u = Treap::GetPosition(vertex_u);
        int position_v = Treap::GetPosition(vertex_v);

        auto p1 = Treap::SplitUp2(vertex_u);
        auto p2 = Treap::SplitUp2(vertex_v);
        auto L11 = p1.first, L12 = p1.second;
        auto L21 = p2.first, L22 = p2.second;

        assert(GetSize(L11) == position_u);
        assert(GetSize(L21) == position_v);

        Node* result = nullptr;
        result = Treap::Merge(result, L12);
        result = Treap::Merge(result, L11);
        result = Treap::Merge(result, edge_uv);
        result = Treap::Merge(result, L22);
        result = Treap::Merge(result, L21);
        result = Treap::Merge(result, edge_vu);
      }

      void Delete(int u, int v) {
        assert(tree_edges_[u].count(v));
        assert(tree_edges_[v].count(u));

        Node* edge_uv = tree_edges_[u][v];
        Node* edge_vu = tree_edges_[v][u];
        tree_edges_[u].erase(v);
        tree_edges_[v].erase(u);

        int position_uv = Treap::GetPosition(edge_uv);
        int position_vu = Treap::GetPosition(edge_vu);
        if (position_uv > position_vu) {
          std::swap(edge_uv, edge_vu);
          std::swap(position_uv, position_vu);
        }

        auto p1 = Treap::SplitUp3(edge_uv);
        auto L1 = std::get<0>(p1), uv = std::get<1>(p1);
        assert(GetSize(L1) == position_uv - 1);
        assert(GetSize(uv) == 1);

        auto p2 = Treap::SplitUp3(edge_vu);
        auto L2 = std::get<0>(p2), vu = std::get<1>(p2), L3 = std::get<2>(p2);
        assert(GetSize(L2) == position_vu - position_uv - 1);
        assert(GetSize(vu) == 1);

        L1 = Treap::Merge(L1, L3);

        FreeNode(edge_uv);
        FreeNode(edge_vu);
      }

      bool IsConnected(int u, int v) {
        Node* vertex_u = vertices_[u];
        Node* vertex_v = vertices_[v];
        return FindRoot(vertex_u) == FindRoot(vertex_v);
      }

      std::string to_string() const {
        std::stringstream ss;

        ss << "DynamicForest [\n";

        std::function<void(Node*)> dfs = [&](Node* p) {
          if (!p) return;
          dfs(p->left_);
          ss << "(" << p->from_ << "," << p->to_ << "),";
          dfs(p->right_);
        };
        for (int i = 0; i < n_; ++i) {
          if (vertices_[i]->parent_ == nullptr) {
            ss << "  Component [";
            dfs(vertices_[i]);
            ss << "]\n";
          }
        }
        for (int i = 0; i < n_; ++i) {
          for (auto p : tree_edges_[i]) {
            if (p.second->parent_ == nullptr) {
              ss << "  Component [";
              dfs(p.second);
              ss << "]\n";
            }
          }
        }

        ss << "]\n\n";

        return ss.str();
      }

     private:
      int n_;
      std::vector<Node*> vertices_;
      std::vector<std::map<int, Node*>> tree_edges_;
    };

    std::mt19937 DynamicForest::rng_(std::random_device{}());

    void solve_case(int Case) {
      int n, m;
      std::cin >> n >> m;

      DynamicForest t(n + 1);
      std::string op;
      int u, v;
      for (int i = 1; i <= m; ++i) {
        std::cin >> op;
        std::cin >> u >> v;
        if (op[0] == 'Q') {
          std::cout << (t.IsConnected(u, v) ? "Yes" : "No") << "\n";
        } else if (op[0] == 'C') {
          t.Insert(u, v);
        } else if (op[0] == 'D') {
          t.Delete(u, v);
        }
      }
    }
    ```

## Maintaining Subtree Information

The subtree vertex count is used below as an example to illustrate this.

For each element in $\operatorname{ETR}(T)$, if this element corresponds to a vertex in the tree, assign its weight as $1$; if this element corresponds to an edge in the tree, assign its weight as $0$. Now the number of vertices in tree $T$ can be viewed as the sum of weights of elements in $\operatorname{ETR}(T)$, and we only need to maintain the prefix sum of sequence weights to maintain the subtree vertex count. Maintaining sequence weight sums is a classic operation in implicit Treaps.

Similarly, operations like subtree minimums can be transformed into classic balanced tree operations such as sequence minimums and then maintained.

### Example Problem [LOJ #2230. "BJOI2014" Great Fusion](https://loj.ac/p/2230)

??? note "Reference Code"
    ```cpp
    #include <cassert>
    #include <cstdint>
    #include <functional>
    #include <iostream>
    #include <map>
    #include <random>
    #include <sstream>

    using i64 = int64_t;
    using u64 = uint64_t;

    void solve_case(int Case);

    int main() {
      std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
      int T = 1;
      // std::cin >> T;
      for (int t = 1; t <= T; ++t) {
        solve_case(t);
      }
      return 0;
    }

    /**
     * Dynamic Forest Maintained With Euler Tour Tree.
     *
     * As said in reference, link and cut operation of dynamic trees can be
     * transformed into sequence split and sequence merge operation, which can be
     * easily maintained using balanced search trees like Treap.
     *
     * @reference: Dynamic trees as search trees via euler tours, applied to the
     * network simplex algorithm by Robert E. Tarjan.
     * https://link.springer.com/article/10.1007/BF02614369
     */
    class DynamicForest {
     private:
      static std::mt19937 rng_;

      struct Node {
        int size_;
        int priority_;

        Node* left_;
        Node* right_;
        Node* parent_;

        int from_;
        int to_;

        int num_vertex_;
        int num_edge_;

        Node(int from, int to)
            : size_(1),
              priority_(rng_()),
              left_(nullptr),
              right_(nullptr),
              parent_(nullptr),
              from_(from),
              to_(to),
              num_vertex_(from_ == to_ ? 1 : 0),
              num_edge_(from_ == to_ ? 0 : 1) {}

        void Maintain() {
          size_ = 1;
          num_vertex_ = from_ == to_ ? 1 : 0;
          num_edge_ = from_ == to_ ? 0 : 1;
          if (left_) {
            size_ += left_->size_;
            left_->parent_ = this;

            num_vertex_ += left_->num_vertex_;
            num_edge_ += left_->num_edge_;
          }
          if (right_) {
            size_ += right_->size_;
            right_->parent_ = this;

            num_vertex_ += right_->num_vertex_;
            num_edge_ += right_->num_edge_;
          }
        }
      };

      static int GetSize(Node* p) { return p == nullptr ? 0 : p->size_; }

      static Node* FindRoot(Node* p) {
        if (!p) return nullptr;

        while (p->parent_ != nullptr) p = p->parent_;
        return p;
      }

      static std::string to_string(Node* p) {
        std::stringstream ss;

        ss << "Node [\n";

        std::function<void(Node*)> dfs = [&](Node* p) {
          if (!p) return;
          dfs(p->left_);
          ss << "(" << p->from_ << "," << p->to_ << "),";
          dfs(p->right_);
        };
        dfs(p);

        ss << "]\n\n";

        return ss.str();
      }

      Node* AllocateNode(int u, int v) {
        Node* p = new Node(u, v);
        return p;
      }

      void FreeNode(Node*& p) {
        if (p) {
          delete p;
          p = nullptr;
        }
      }

      /*
       * Dynamic Sequence Maintained using Treap.
       */
      class Treap {
       public:
        /**
         * Merge two treap a and b into a single treap, with keys in a less than
         * keys in b.
         *
         * In the other word, concatenating sequence a and sequence b.
         */
        static Node* Merge(Node* a, Node* b) {
          if (a == nullptr) return b;
          if (b == nullptr) return a;

          if (a->priority_ < b->priority_) {
            a->right_ = Merge(a->right_, b);
            a->Maintain();
            return a;
          } else {
            b->left_ = Merge(a, b->left_);
            b->Maintain();
            return b;
          }
        }

        /**
         * Get the number of nodes with keys less than or equal to the key of p.
         *
         * In the other word, the 1-based index of p inside the sequence
         * containing p.
         */
        static int GetPosition(Node* p) {
          assert(p != nullptr);

          int position = GetSize(p->left_) + 1;
          while (p) {
            if (p->parent_ && p == p->parent_->right_)
              position += GetSize(p->parent_->left_) + 1;
            p = p->parent_;
          }
          return position;
        }

        /**
         * Split sequence containing p into two sequences, the first one contains
         * the first k elements, the second one contains the remaining elements.
         */
        static std::pair<Node*, Node*> Split(Node* p, int k) {
          if (!p) return {nullptr, nullptr};

          std::pair<Node*, Node*> result;

          if (GetSize(p->left_) < k) {
            auto right_result = Split(p->right_, k - GetSize(p->left_) - 1);
            p->right_ = right_result.first;

            result.first = p;
            result.second = right_result.second;
          } else {
            auto left_result = Split(p->left_, k);
            p->left_ = left_result.second;

            result.first = left_result.first;
            result.second = p;
          }

          p->Maintain();

          if (result.first) result.first->parent_ = nullptr;

          if (result.second) result.second->parent_ = nullptr;

          return result;
        }

        /*
         * Bottom up split treap p into 2 treaps a and b.
         *   - a: a treap containing nodes with position less than or equal to p.
         *   - b: a treap containing nodes with position greater than p.
         *
         * In the other word, split sequence containing p into two sequences, the
         * first one contains elements before p and element p, the second one
         * contains elements after p.
         */
        static std::pair<Node*, Node*> SplitUp2(Node* p) {
          assert(p != nullptr);

          Node *a = nullptr, *b = nullptr;
          b = p->right_;
          if (b) b->parent_ = nullptr;
          p->right_ = nullptr;

          bool is_p_left_child_of_parent = false;
          bool is_from_left_child = false;
          while (p) {
            Node* parent = p->parent_;

            if (parent) {
              is_p_left_child_of_parent = (parent->left_ == p);
              if (is_p_left_child_of_parent) {
                parent->left_ = nullptr;
              } else {
                parent->right_ = nullptr;
              }
              p->parent_ = nullptr;
            }

            if (!is_from_left_child) {
              a = Merge(p, a);
            } else {
              b = Merge(b, p);
            }

            is_from_left_child = is_p_left_child_of_parent;
            p->Maintain();
            p = parent;
          }

          return {a, b};
        }

        /*
         * Bottom up split treap p into 3 treaps a, b and c.
         *   - a: a treap containing nodes with key less than p.
         *   - b: a treap containing nodes with key greater than p.
         *   - c: a treap containing nodes with key equal p.
         *
         * In the other word, split sequence containing p into three sequences, the
         * first one contains elements before p, the second one contains element p,
         * the third one contains elements after p.
         */
        static std::tuple<Node*, Node*, Node*> SplitUp3(Node* p) {
          assert(p != nullptr);

          Node* a = p->left_;
          if (a) a->parent_ = nullptr;
          p->left_ = nullptr;

          Node* b = p->right_;
          if (b) b->parent_ = nullptr;
          p->right_ = nullptr;

          Node* c = p;

          bool is_p_left_child_of_parent = false;
          bool is_from_left_child = false;
          Node* parent = p->parent_;
          if (parent) {
            is_p_left_child_of_parent = (parent->left_ == p);
            if (is_p_left_child_of_parent) {
              parent->left_ = nullptr;
            } else {
              parent->right_ = nullptr;
            }
            p->parent_ = nullptr;
          }
          is_from_left_child = is_p_left_child_of_parent;
          p->Maintain();
          p = parent;

          while (p) {
            Node* parent = p->parent_;

            if (parent) {
              is_p_left_child_of_parent = (parent->left_ == p);
              if (is_p_left_child_of_parent) {
                parent->left_ = nullptr;
              } else {
                parent->right_ = nullptr;
              }
              p->parent_ = nullptr;
            }

            if (!is_from_left_child) {
              a = Merge(p, a);
            } else {
              b = Merge(b, p);
            }

            is_from_left_child = is_p_left_child_of_parent;
            p->Maintain();
            p = parent;
          }

          return {a, c, b};
        }
      };

     public:
      DynamicForest(int n) : n_(n), vertices_(n_), tree_edges_(n_) {
        assert(n_ > 0);

        for (int i = 0; i < n_; ++i) vertices_[i] = AllocateNode(i, i);
      }

      ~DynamicForest() {
        for (int i = 0; i < n_; ++i) {
          for (auto p : tree_edges_[i]) {
            FreeNode(p.second);
          }
        }
        for (int i = 0; i < n_; ++i) {
          FreeNode(vertices_[i]);
        }
      }

      void MakeRoot(int u) {
        Node* vertex_u = vertices_[u];

        int position_u = Treap::GetPosition(vertex_u);

        auto p1 = Treap::SplitUp2(vertex_u);
        auto L1 = p1.first, L2 = p1.second;
        assert(GetSize(L1) == position_u);

        Treap::Merge(L2, L1);
      }

      void Insert(int u, int v) {
        assert(!tree_edges_[u].count(v));
        assert(!tree_edges_[v].count(u));

        Node* vertex_u = vertices_[u];
        Node* vertex_v = vertices_[v];

        Node* edge_uv = AllocateNode(u, v);
        Node* edge_vu = AllocateNode(v, u);
        tree_edges_[u][v] = edge_uv;
        tree_edges_[v][u] = edge_vu;

        int position_u = Treap::GetPosition(vertex_u);
        int position_v = Treap::GetPosition(vertex_v);

        auto p1 = Treap::SplitUp2(vertex_u);
        auto p2 = Treap::SplitUp2(vertex_v);
        auto L11 = p1.first, L12 = p1.second;
        auto L21 = p2.first, L22 = p2.second;

        assert(GetSize(L11) == position_u);
        assert(GetSize(L21) == position_v);

        Node* result = nullptr;
        result = Treap::Merge(result, L12);
        result = Treap::Merge(result, L11);
        result = Treap::Merge(result, edge_uv);
        result = Treap::Merge(result, L22);
        result = Treap::Merge(result, L21);
        result = Treap::Merge(result, edge_vu);
      }

      void Delete(int u, int v) {
        assert(tree_edges_[u].count(v));
        assert(tree_edges_[v].count(u));

        Node* edge_uv = tree_edges_[u][v];
        Node* edge_vu = tree_edges_[v][u];
        tree_edges_[u].erase(v);
        tree_edges_[v].erase(u);

        int position_uv = Treap::GetPosition(edge_uv);
        int position_vu = Treap::GetPosition(edge_vu);
        if (position_uv > position_vu) {
          std::swap(edge_uv, edge_vu);
          std::swap(position_uv, position_vu);
        }

        auto p1 = Treap::SplitUp3(edge_uv);
        auto L1 = std::get<0>(p1), uv = std::get<1>(p1);
        assert(GetSize(L1) == position_uv - 1);
        assert(GetSize(uv) == 1);

        auto p2 = Treap::SplitUp3(edge_vu);
        auto L2 = std::get<0>(p2), vu = std::get<1>(p2), L3 = std::get<2>(p2);
        assert(GetSize(L2) == position_vu - position_uv - 1);
        assert(GetSize(vu) == 1);

        L1 = Treap::Merge(L1, L3);

        FreeNode(edge_uv);
        FreeNode(edge_vu);
      }

      bool IsConnected(int u, int v) {
        Node* vertex_u = vertices_[u];
        Node* vertex_v = vertices_[v];
        return FindRoot(vertex_u) == FindRoot(vertex_v);
      }

      int GetComponentSize(int u) {
        Node* vertex_u = vertices_[u];
        Node* root_of_vertex_u = FindRoot(vertex_u);
        return GetSize(root_of_vertex_u);
      }

      int GetComponentNumberOfVertex(int u) {
        Node* vertex_u = vertices_[u];
        Node* root_of_vertex_u = FindRoot(vertex_u);
        return root_of_vertex_u ? root_of_vertex_u->num_vertex_ : 0;
      }

      std::string to_string() const {
        std::stringstream ss;

        ss << "DynamicForest [\n";

        std::function<void(Node*)> dfs = [&](Node* p) {
          if (!p) return;
          dfs(p->left_);
          ss << "(" << p->from_ << "," << p->to_ << "),";
          dfs(p->right_);
        };
        for (int i = 0; i < n_; ++i) {
          if (vertices_[i]->parent_ == nullptr) {
            ss << "  Component [";
            dfs(vertices_[i]);
            ss << "]\n";
          }
        }
        for (int i = 0; i < n_; ++i) {
          for (auto p : tree_edges_[i]) {
            if (p.second->parent_ == nullptr) {
              ss << "  Component [";
              dfs(p.second);
              ss << "]\n";
            }
          }
        }

        ss << "]\n\n";

        return ss.str();
      }

     private:
      int n_;
      std::vector<Node*> vertices_;
      std::vector<std::map<int, Node*>> tree_edges_;
    };

    std::mt19937 DynamicForest::rng_(std::random_device{}());

    void solve_case(int Case) {
      int n, q;
      std::cin >> n >> q;

      DynamicForest t(n + 1);
      std::string op;
      int u, v;
      for (int i = 1; i <= q; ++i) {
        std::cin >> op >> u >> v;
        if (op[0] == 'A') {
          t.Insert(u, v);
        } else if (op[0] == 'Q') {
          t.Delete(u, v);
          int ans = i64(1) * t.GetComponentNumberOfVertex(u) *
                    t.GetComponentNumberOfVertex(v);
          t.Insert(u, v);
          std::cout << ans << "\n";
        }
      }
    }
    ```

## Maintaining Path Information

A common technique is to use the properties of bracket sequences to transform tree path information into interval information, and then use data structures to maintain the sequence, thereby maintaining tree path information. However, this technique requires the maintained information to satisfy **invertibility** (subtraction property).

The sequence operations corresponding to the dynamic tree operations introduced earlier may move right brackets before left brackets in the bracket sequence. Therefore, extra care must be taken when maintaining information such as the sum of vertex weights along a path: the operation must not change the relative order of the corresponding left and right brackets. This may require rethinking the sequence operations corresponding to the dynamic tree operations, or even rethinking which DFS sequence to maintain.

In addition, it is very difficult for ETT to maintain path updates.

### Example Problem ["Interstellar Exploration"](https://hydro.ac/p/bzoj-P3786)

The only dynamic tree operation in this problem is changing the parent, which can be viewed as deleting an edge and then adding an edge, but doing so may change the relative order of the corresponding brackets.

We can convert vertex weights into edge weights, maintain the bracket sequence of the tree, and transform the parent-changing operation into shifting the entire bracket sequence corresponding to the subtree immediately after the left bracket of the new parent.

??? note "Reference Code"
    ```cpp
    /*
    Although block-based linked list implementation of ETT
    might be simpler in some cases, its complexity might time out for this problem and the implementation is cumbersome, so this code uses
    FHQ Treap.
    */
    #include <iostream>
    #include <vector>
    constexpr int N = 1000000;
    using namespace std;
    /*FHQ TREAP*/
    long long rt, tot, f[N], rnd[N], ls[N], rs[N], siz[N], tag[N], val[N], sum[N],
        pd[N], pds[N];

    void pushup(long long x) {
      siz[x] = siz[ls[x]] + siz[rs[x]] + 1;
      sum[x] = sum[ls[x]] + sum[rs[x]] + val[x];
      pds[x] = pds[ls[x]] + pds[rs[x]] + pd[x];
    }

    void link(long long x, long long c, long long y) {
      if (c)
        rs[x] = y;
      else
        ls[x] = y;
      if (y) f[y] = x;
      pushup(x);
    }

    long long newNode(long long x, long long y) {
      siz[++tot] = 1;
      val[tot] = sum[tot] = x;
      pd[tot] = pds[tot] = y;
      rnd[tot] = rand();
      return tot;
    }

    void setTag(long long x, long long v) {
      tag[x] += v;
      sum[x] += v * pds[x];
      val[x] += v * pd[x];
    }

    void pushdown(long long x) {
      if (ls[x]) setTag(ls[x], tag[x]);
      if (rs[x]) setTag(rs[x], tag[x]);
      tag[x] = 0;
    }

    void split(long long now, long long k, long long &x, long long &y) {
      f[now] = 0;
      if (!now) {
        x = y = 0;
        return;
      }
      pushdown(now);
      if (siz[ls[now]] + 1 <= k) {
        x = now;
        split(rs[now], k - siz[ls[now]] - 1, rs[x], y);
        link(x, 1, rs[x]);
      } else {
        y = now;
        split(ls[now], k, x, ls[y]);
        link(y, 0, ls[y]);
      }
    }

    long long merge(long long x, long long y) {
      if (!x || !y) return x | y;
      if (rnd[x] < rnd[y]) {
        pushdown(x);
        link(x, 1, merge(rs[x], y));
        return x;
      } else {
        pushdown(y);
        link(y, 0, merge(x, ls[y]));
        return y;
      }
    }

    long long rnk(long long x) {
      long long c = 1, ans = 0;
      while (x) {
        if (c) ans += siz[ls[x]] + 1;
        c = (rs[f[x]] == x);
        x = f[x];
      }
      return ans;
    }

    /*ETT*/
    long long s[N], e[N];

    void add(long long x, long long v) {
      long long a, b, c;
      split(rt, rnk(s[x]) - 1, a, b);
      split(b, rnk(e[x]) - rnk(s[x]) + 1, b,
            c);  // Here b is the bracket sequence of the subtree we want to operate on.
      setTag(b, v);
      rt = merge(merge(a, b), c);
    }

    long long query(long long x) {
      long long a, b;
      split(rt, rnk(s[x]), a, b);
      long long ans = sum[a];
      rt = merge(a, b);
      return ans;
    }

    void changeFa(long long x, long long y) {
      long long a, b, c, d;
      split(rt, rnk(s[x]) - 1, a, b);
      split(b, rnk(e[x]) - rnk(s[x]) + 1, b, c);
      a = merge(
          a,
          c);  // Since we cannot determine which side of the bracket sequence the node to be set as parent is on, we merge both sides first.
      split(a, rnk(s[y]), a, d);
      rt = merge(merge(a, b), d);  // Put the subtree to be operated on at the very front of the parent's bracket sequence.
    }

    /*main function*/
    long long n, m, w[N];
    vector<long long> v[N];

    void dfs(long long x) {
      rt = merge(rt, s[x] = newNode(w[x], 1));
      for (auto to : v[x]) dfs(to);
      rt = merge(rt, e[x] = newNode(-w[x], -1));
    }

    signed main() {
      cin >> n;
      for (long long i = 2; i <= n; i++) {
        long long f;
        cin >> f;
        v[f].push_back(i);
      }
      for (long long i = 1; i <= n; i++) cin >> w[i];
      dfs(1);
      cin >> m;
      for (long long i = 1; i <= m; i++) {
        char c;
        cin >> c;
        if (c == 'Q') {
          long long d;
          cin >> d;
          cout << query(d) << endl;
        } else if (c == 'C') {
          long long x, y;
          cin >> x >> y;
          changeFa(x, y);
        } else {
          long long p, q;
          cin >> p >> q;
          add(p, q);
        }
      }
      return 0;
    }
    ```

## References

-   Dynamic trees as search trees via euler tours, applied to the network simplex algorithm - Robert E. Tarjan
-   Randomized fully dynamic graph algorithms with polylogarithmic time per operation - Henzinger et al.
