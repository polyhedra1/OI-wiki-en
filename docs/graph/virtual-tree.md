author: HeRaNO, Ir1d, konnyakuxzy, ksyx, Xeonacid, konnyakuxzy, greyqz, sshwy, y-kx-b

## Introduction

???+ note "[SDOI2011] Consumption War"
    In a war, the battlefield consists of $n$ islands and $n-1$ bridges, ensuring that there is exactly one path between any two islands. Our army has discovered that the enemy headquarters is on island 1, and they lack sufficient energy to sustain combat. We are on the verge of victory. It is known that $k$ other islands contain abundant energy. To prevent the enemy from obtaining this energy, our mission is to destroy some bridges such that the enemy cannot reach any energy-rich island. Since different bridges have different materials and structures, destroying different bridges incurs different costs. We want to minimize the total cost while satisfying the objective.
    
    The reconnaissance department also discovered that the enemy has a mysterious machine. Even after we cut off all energy sources, they can use this machine. The machine's effect not only repairs all the bridges we destroyed but also randomly redistributes the resources (though it is guaranteed that resources will not be distributed to island 1). However, the reconnaissance department also found that this machine can only be used $m$ times, so we only need to complete each task.
    
    For all data, $2\le n\le 2.5\times 10^5, 1\le m\le 5\times 10^5, \sum k_i\le 5\times 10^5, 1\le k_i\le n-1$.

### Naive Approach

In the problem above, if the number of nodes in the tree is small, we can directly run DP.

First, we call the nodes selected in a query **"Key Nodes"**.

Let $Dp(i)$ be the **minimum cost** to make $i$ disconnected from any key node in its subtree.

Let $w(a, b)$ be the weight of the edge between $a$ and $b$.

Then, for each child $v$ of $i$:

-   If $v$ is not a key node: $Dp(i) = Dp(i) + \min \{Dp(v), w(i, v)\}$;
-   If $v$ is a key node: $Dp(i) = Dp(i) + w(i, v)$.

Great, this gives us an $O(nq)$ solution.

Sounds interesting.

### Optimized Approach

It is not hard to see that many nodes are actually useless. Take the following figure as an example:

![vtree-1](images/vtree-tree.svg)

If the selected key nodes are:

![vtree-2](images/vtree-key-vertex.svg)

Only the two red nodes in the figure are **key nodes**, while all other nodes are "non-key nodes".

This problem only requires ensuring that the red nodes cannot reach node 1.

Observing the figure, the right subtree of node 1 (though there might actually be multiple subtrees, we call it this for now) does not contain any red nodes, **so there is no need to DP it**.

Observing the conditions given in the problem, the total number of red nodes (key nodes) is of the same order as $n$. That is to say, in a single query, the red nodes are actually very sparse relative to the whole tree. Therefore, it would be ideal if we could make the complexity depend on the total number of red nodes.

Thus, we need to **condense the information, compressing a large tree into a small tree**.

## Virtual Tree

This leads us to the concept of a **"Virtual Tree"**.

Let's first look at what a virtual tree looks like intuitively.

In the figure below, the red nodes are the key nodes we selected. Both red and black nodes are nodes in the virtual tree. The black edges are the edges of the virtual tree.

![vtree-3](images/vtree-vtree1.svg)

![vtree-4](images/vtree-vtree2.svg)

![vtree-5](images/vtree-vtree3.svg)

![vtree-6](images/vtree-vtree4.svg)

Since the LCA of any two key nodes also needs to store important information, we need to preserve their LCA. Therefore, the virtual tree does not necessarily contain only key nodes.

It is not hard to see that the ancestor-descendant relationships in the virtual tree do not change. (That is, situations where $a$ was originally an ancestor of $b$ but later becomes a descendant of $b$ will not occur.)

However, we cannot brute-force the LCA of all $O(k^2)$ pairs. Thus, it is natural to think: first sort the key nodes by DFS order, then find the LCA of adjacent key nodes (adjacent in the sorted sequence) and add them to the virtual tree.

Our urgent task is how to construct the virtual tree.

Before proposing a scheme, let's confirm a fact: in a virtual tree, as long as the ancestor-descendant relationships are preserved, we can add nodes at will.

That is to say, even if we add all nodes of the original tree to the virtual tree, it will not lead to a WA (though it will lead to TLE).

Therefore, for convenience, we can first add node 1 to the virtual tree, which will not affect the answer.

### First Construction Method: Double Sorting + LCA Edge Connection

Since the LCA of multiple nodes might be the same, we cannot add it to the virtual tree multiple times.

A very intuitive method is:

-   Sort the key nodes by DFS order;
-   Traverse the sorted list, find the LCA of any two adjacent key nodes, and remove duplicates;
-   Build the tree based on the ancestor-descendant relationships in the original tree.

In terms of implementation, in the **key node sequence**, enumerate **adjacent pairs**, find the LCA for each pair, and add them to a sequence $A$.

Due to the properties of DFS order, the sequence $A$ now contains **all nodes in the virtual tree**, but there may be duplicates.

So, we **sort the sequence $A$ by DFS order and remove duplicates**.

Finally, in the sequence $A$, enumerate **adjacent** pairs of **node indices** $x, y$, find their LCA, and connect $\operatorname{LCA}(x, y)$ to $y$. The virtual tree is then constructed.

Why does connecting $\operatorname{LCA}(x, y)$ and $y$ ensure no omissions or duplicates?

??? note "Proof"
    If $x$ is an ancestor of $y$, then connect $x$ directly to $y$. Because the DFS order ensures that the DFS order of $x$ and $y$ are adjacent, there are no key nodes on the path from $x$ to $y$.
    
    If $x$ is not an ancestor of $y$, then treat $\operatorname{LCA}(x, y)$ as the ancestor of $y$. Based on the previous case, it can also be proven that there are no key nodes on the path from $\operatorname{LCA}(x, y)$ to $y$.
    
    Therefore, connecting $\operatorname{LCA}(x, y)$ and $y$ will neither omit nor duplicate nodes.
    
    Also, does the fact that the first node is not connected by any node have an impact? Since the first node must be the root of the tree, it has no impact. Thus, the total number of edges is $m-1$.

Since at least two real nodes are needed to "summon" a virtual node, plus the root node, the number of nodes in the virtual tree is twice the number of real nodes.

The time complexity is $O(m\log n)$, where $m$ is the number of key nodes and $n$ is the total number of nodes.

#### Implementation

```cpp
int dfn[MAXN];
int h[MAXN], m, a[MAXN], len;  // Store key points

bool cmp(int x, int y) {
  return dfn[x] < dfn[y];  // Sort by DFS order
}

void build_virtual_tree() {
  sort(h + 1, h + m + 1, cmp);  // Sort key points by DFS order
  for (int i = 1; i < m; ++i) {
    a[++len] = h[i];
    a[++len] = lca(h[i], h[i + 1]);  // Insert LCA
  }
  a[++len] = h[m];
  sort(a + 1, a + len + 1, cmp);  // Sort all virtual tree nodes by DFS order
  len = unique(a + 1, a + len + 1) - a - 1;  // Remove duplicates
  for (int i = 1, lc; i < len; ++i) {
    lc = lca(a[i], a[i + 1]);
    conn(lc, a[i + 1]);  // Add edges, weight is distance(lc, a[i+1])
  }
}
```

Actually, this is sufficient to construct a virtual tree.

### Second Construction Method: Using a Monotonic Stack

How to use a monotonic stack to construct a virtual tree?

First, clarify the goal: use a monotonic stack to maintain a chain on the virtual tree.

That is, any two adjacent nodes in the stack are also adjacent in the virtual tree, and the stack is monotonically increasing from the bottom to the top (referring to the DFS order of the nodes in the stack). In other words, the parent of a node is the node directly below it in the stack.

First, add node 1 to the stack.

Then, add the key nodes in order of their DFS order.

If the LCA of the current node and the stack top node is the stack top node itself, it means they are on the same chain. So, simply push the current node onto the stack.

![vtree-7](./images/vtree-add1.svg)

If the LCA of the current node and the stack top node is not the stack top node:

![vtree-8](./images/vtree-add2.svg)

At this point, the chain maintained by the monotonic stack is:

![vtree-9](./images/vtree-add3.svg)

And we need to change the chain to:

![vtree-10](./images/vtree-add4.svg)

Then we pop the nodes marked with dashed lines. Before popping, don't forget to connect them to their parent in the virtual tree.

![vtree-11](./images/vtree-add5.svg)

If after popping, the new stack top is not the LCA, push the LCA onto the stack.

Then push the current node onto the stack.

Below is a concrete example. Suppose we want to build a virtual tree for nodes 4, 6, and 7 of the following tree:

![vtree-12](./images/vtree-construction1.svg)

The steps are as follows:

-   Sort the 3 key nodes $6, 4, 7$ by DFS order to get the sequence $[4, 6, 7]$.
-   Push 1 onto the stack.

![vtree-13](./images/vtree-construction2.svg)

We use red dots to represent nodes in the stack and cyan dots to represent nodes popped from the stack.

-   Take the first node in the sequence as the current node, which is 4. Take the stack top element, which is 1. Find the LCA of 1 and 4: $\operatorname{LCA}(1, 4) = 1$.
-   Since $\operatorname{LCA}(1, 4) =$ stack top element, they are on the same chain in the virtual tree. Push the current node 4 onto the stack. The current stack is $4, 1$.

![vtree-14](./images/vtree-construction3.svg)

-   Take the second node in the sequence as the current node, which is 6. Take the stack top element, which is 4. Find the LCA of 6 and 4: $\operatorname{LCA}(6, 4) = 1$.
-   Since $\operatorname{LCA}(6, 4) \neq$ stack top element, enter the judgment phase.
-   Judgment phase: The DFS order of the stack top node 4 is greater than $\operatorname{LCA}(6, 4)$, but the DFS order of the second-to-top node 1 is equal to the LCA (actually, equal DFS order implies the same node). This means the LCA is already in the stack. Connect the edge $1 \to 4$ (the edge from LCA to the stack top element) and pop 4 from the stack.

![vtree-15](./images/vtree-construction4.svg)

-   End the judgment phase, push 6 onto the stack. The current stack is $6, 1$.

![vtree-16](./images/vtree-construction5.svg)

-   Take the third node in the sequence as the current node, which is 7. Take the stack top element, which is 6. Find the LCA of 7 and 6: $\operatorname{LCA}(7, 6) = 3$.
-   Since $\operatorname{LCA}(7, 6) \neq$ stack top element, enter the judgment phase.
-   Judgment phase: The DFS order of the stack top node 6 is greater than $\operatorname{LCA}(7, 6)$, but the DFS order of the second-to-top node 1 is less than the LCA. This means the LCA has not been pushed onto the stack yet. Connect the edge $3 \to 6$ (the edge from LCA to the stack top element), pop 6 from the stack, and push $\operatorname{LCA}(6, 7)$ onto the stack.
-   End the judgment phase, push 7 onto the stack. The current stack is $1, 3, 7$.

![vtree-17](./images/vtree-construction6.svg)

-   All 3 nodes in the sequence have been added to the stack, exit the loop.
-   There are 3 nodes left in the stack: $1, 3, 7$. Clearly, they are on a chain, so connect the edges: $1 \to 3$ and $3 \to 7$.
-   The virtual tree is built!

![vtree-18](./images/vtree-construction7.svg)

We then remove the nodes that were never in the stack (non-cyan nodes). The resulting virtual tree looks like this:

![vtree-19](./images/vtree-construction8.svg)

There are many details in the implementation. For example, when using an adjacency list to store the virtual tree, you need to clear it. But clearing the entire adjacency list is slow, so **only clear the adjacency list of an element when it is pushed onto the stack for the first time**.

The time complexity is also $O(m\log n)$ (due to sorting), where $m$ is the number of key nodes and $n$ is the total number of nodes.

#### Implementation

The C++ code for building a virtual tree looks roughly like this:

???+ note "Code Implementation"
    ```cpp
    bool cmp(const int x, const int y) { return id[x] < id[y]; }
    
    void build() {
      sort(h + 1, h + k + 1, cmp);
      sta[top = 1] = 1, g.sz = 0, g.head[1] = -1;
      // Push node 1 to stack, clear its adjacency list, reset edge count to 0
      for (int i = 1, l; i <= k; ++i)
        if (h[i] != 1) {
          // Do not add node 1 if it is already a key node
          l = lca(h[i], sta[top]);
          // Calculate LCA of current node and stack top
          if (l != sta[top]) {
            // If LCA differs from stack top, current node is not on the current chain
            while (id[l] < id[sta[top - 1]])
              // When the second-to-top node's DFS order is greater than LCA's
              g.push(sta[top - 1], sta[top]), top--;
            // Connect and pop chains not overlapping with the current node's chain
            if (id[l] > id[sta[top - 1]])
              // If LCA is not the second-to-top node
              g.head[l] = -1, g.push(l, sta[top]), sta[top] = l;
            // LCA is pushed for the first time; clear adjacency list, connect, pop top, and push LCA
            // Push to stack
            else
              g.push(l, sta[top--]);
            // LCA is the second-to-top node; pop stack top
          }
          g.head[h[i]] = -1, sta[++top] = h[i];
          // Current node is pushed for the first time; clear adjacency list and push
        }
      for (int i = 1; i < top; ++i)
        g.push(sta[i], sta[i + 1]);  // Connect the remaining last chain
      return;
    }
    ```

Thus, we have learned how to build a virtual tree!

For the Consumption War problem, simply run the DP mentioned at the beginning on the virtual tree. We have effectively used the virtual tree to exclude useless non-key nodes! Still consider all children $v$ of $i$:

-   If $v$ is not a key node: $Dp(i) = Dp(i) + \min \{Dp(v), w(i, v)\}$
-   If $v$ is a key node: $Dp(i) = Dp(i) + w(i, v)$

This problem is then easily solved.

## Practice Problems

-   [SDOI2011] Consumption War (https://www.luogu.com.cn/problem/P2495)
-   [HEOI2014] Great Engineering (https://www.luogu.com.cn/problem/P4103)
-   [CF613D] Kingdom and its Cities (http://codeforces.com/contest/613/problem/D/)
-   [HNOI2014] World Tree (https://www.luogu.com.cn/problem/P3233)
