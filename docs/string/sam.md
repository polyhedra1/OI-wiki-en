author: GoodCoder666, abc1763613206, ksyx

## Notation

- $\Sigma$: The alphabet. The size of the alphabet is denoted by $|\Sigma|$.
- $s$: A string. The length of the string is $|s| = n$, with indices starting from $0$.
- $t_0$: The initial state.
- $\operatorname{endpos}(t)$: The set of end positions of substring $t$ in string $s$.
- $\operatorname{link}(v)$: The suffix link of state $v$.
- $\operatorname{len}(v)$: The length of the longest substring corresponding to state $v$.
- $\operatorname{longest}(v)$: The longest substring corresponding to state $v$.
- $\operatorname{minlen}(v)$: The length of the shortest substring corresponding to state $v$.
- $\operatorname{shortest}(v)$: The shortest substring corresponding to state $v$.

## Suffix Automaton Overview

A **Suffix Automaton (SAM)** is a powerful data structure that can solve many string-related problems.

For example, the following string problems can be solved in linear time using a SAM:

- Searching for all occurrences of a string in another string.
- Calculating the number of distinct substrings in a given string.

Intuitively, the SAM of a string can be understood as a compressed form of **all substrings** of the given string. It is a notable fact that the SAM stores all this information in a highly compressed form. For a string of length $n$, its space complexity is only $O(n)$. Furthermore, the time complexity to construct a SAM is also $O(n)$. Specifically, for $n \ge 3$, a SAM has at most $2n-1$ states and $3n-4$ transition edges.

## Definition

The SAM of a string $s$ is the minimal [DFA](../misc/fsm.md#deterministic-finite-automaton) that accepts all suffixes of $s$.

In other words:

- A SAM is a directed acyclic graph. The nodes are called **states**, and the edges are called **transitions** between states.
- The graph has a source node $t_0$, called the **initial state**, from which all other nodes are reachable.
- Each **transition** is labeled with a character. All transitions from a single node are **distinct**.
- There exist one or more **terminal states**. If we start from the initial state $t_0$ and end at a terminal state, the concatenation of the labels on the path must be a suffix of string $s$. Conversely, every suffix of $s$ can be formed by a path from $t_0$ to some terminal state.
- Among all automata satisfying the above conditions, the SAM has the minimum number of states.

The key to the SAM lies in this minimality. In fact, building a [Trie](./trie.md) of all suffixes of string $s$ (i.e., a suffix Trie) would also result in a DFA that accepts all suffixes of $s$. However, in the worst case, such an automaton has $\Theta(n^2)$ states, which is computationally unacceptable. As shown in the example below, many states in the DFA built from a suffix Trie are redundant and can be merged. The SAM pushes this state merging to the limit, thereby controlling the size of the resulting DFA to $O(n)$. In this sense, the SAM is a "compressed" Trie of all suffixes of a string.

### Substrings and Paths

The simplest and most important property of a SAM is that it contains information about all substrings of string $s$. Any path starting from the initial state $t_0$, if we write down the labels of all transitions on the path, will form a **substring** of $s$. Conversely, every substring of $s$ corresponds to some path starting from $t_0$.

To simplify the expression, we say a substring **corresponds** to this path (which starts from $t_0$ and whose transition labels form the substring). Conversely, we say any path **corresponds** to the string formed by its labels.

There may be more than one path reaching a certain state, so we say a state corresponds to a set of strings, where each string in the set corresponds to one of these paths.

### Simple Examples

We will show the suffix automata for some simple strings here.

We use blue to represent the initial state and green to represent the terminal states.

For the string $s=\varepsilon$:

![](./images/SAM/SA.svg)

For the string $s=\texttt{a}$:

![](./images/SAM/SAa.svg)

For the string $s=\texttt{aa}$:

![](./images/SAM/SAaa.svg)

For the string $s=\texttt{ab}$:

![](./images/SAM/SAab.svg)

For the string $s=\texttt{abb}$:

![](./images/SAM/SAabb.svg)

For the string $s=\texttt{abbb}$:

![](./images/SAM/SAabbb.svg)

In this last example, we can see that if we were to build a Trie of all its suffixes directly, the path $\texttt{bbb}$ and the path $\texttt{abbb}$ would lead to different nodes. However, both nodes are terminal states, and adding any further character would not result in a longer match. This indicates that the two nodes exhibit the same properties regarding transitions in the automaton and can therefore be merged into a single node. This leads to the SAM shown in the figure. The following discussion will extend this idea of merging nodes to all cases and demonstrate that, with reasonable merging, the resulting SAM has only $O(n)$ states and transitions.

## Linear-Time Construction Algorithm

Before describing the algorithm for constructing a SAM in linear time, we need to introduce two concepts that are crucial for understanding the construction process and briefly prove their properties. Among them, the end position $\operatorname{endpos}$ defines the states in the SAM (i.e., it points out the necessary and sufficient conditions for merging nodes), while the suffix link $\operatorname{link}$ is simply the natural correspondence of the [failure link](./ac-automaton.md#failure-pointers) from the Aho-Corasick automaton in the context of a SAM.

### End Position `endpos`

Consider any non-empty substring $t$ of a string $s$. We denote $\operatorname{endpos}(t)$ as the set of all end positions of $t$ in $s$ (assuming the string is zero-indexed). For example, for the string $\texttt{abcbc}$, we have $\operatorname{endpos}(\texttt{bc})=\{2,4\}$.

Two substrings $t_1$ and $t_2$ may have the exact same set of end positions: $\operatorname{endpos}(t_1)=\operatorname{endpos}(t_2)$. This defines an equivalence relation among the substrings of $s$. All non-empty substrings of $s$ can be partitioned into several **equivalence classes** based on their $\operatorname{endpos}$ sets.

A key fact is that each such equivalence class corresponds to a state in the SAM[^state-endpos]. That is, as long as two substrings have the same end positions, their paths in the SAM lead to the same state. In other words, every non-initial state in the SAM corresponds to one or more non-empty substrings with the same $\operatorname{endpos}$. In summary, the states of a SAM are the equivalence classes of all non-empty substrings, plus the initial state.

Accepting this fact for now, we will use it to introduce the algorithm for constructing a SAM. We will also show that all properties required by a SAM are satisfied, except for minimality, which follows from the [Myhill–Nerode Theorem](../misc/fsm.md#myhillnerode-theorem).

From the values of $\operatorname{endpos}$, we can derive several important conclusions that explain the relationship between different substrings corresponding to the same state.

???+ note "Lemma 1"
    Two non-empty substrings $u$ and $w$ of a string $s$ (assume $|u| \le |w|$) have the same $\operatorname{endpos}$ if and only if every occurrence of $u$ in $s$ occurs as a suffix of $w$.
    
    ??? note "Proof"
        The lemma is clearly true. If $u$ and $w$ have the same $\operatorname{endpos}$, then $u$ is a suffix of $w$ and only appears in $s$ as a suffix of $w$. Conversely, by definition, if $u$ is a suffix of $w$ and only appears in $s$ as a suffix of $w$, then the two substrings have the same $\operatorname{endpos}$.

???+ note "Lemma 2"
    Consider two non-empty substrings $u$ and $w$ (assume $|u| \le |w|$). Then, either $\operatorname{endpos}(u) \cap \operatorname{endpos}(w) = \varnothing$, or $\operatorname{endpos}(w) \subseteq \operatorname{endpos}(u)$, depending on whether $u$ is a suffix of $w$:
    
    $$
    \begin{cases}
    \operatorname{endpos}(w) \subseteq \operatorname{endpos}(u), & \text{if } u \text{ is a suffix of } w, \\
    \operatorname{endpos}(w) \cap \operatorname{endpos}(u) = \varnothing, & \text{otherwise}.
    \end{cases}
    $$
    
    ??? note "Proof"
        If the sets $\operatorname{endpos}(u)$ and $\operatorname{endpos}(w)$ share at least one common element, then since the substrings $u$ and $w$ end at the same position, $u$ must be a suffix of $w$. Therefore, every time $w$ occurs, the substring $u$ also occurs. Thus, $\operatorname{endpos}(w) \subseteq \operatorname{endpos}(u)$.

???+ note "Lemma 3"
    Consider an equivalence class of substrings with the same $\operatorname{endpos}$. Sort all substrings in the class by length in descending order. Then, each substring is exactly $1$ shorter than the previous one, and each substring is a suffix of the previous one. In other words, for any two substrings in the same equivalence class, the shorter one is a suffix of the longer one, and the lengths of the substrings in the class form a continuous range of integers.
    
    ??? note "Proof"
        If the equivalence class contains only one substring, the lemma holds trivially. Now consider an equivalence class with more than one substring.
        
        By Lemma 1, among two different strings with the same $\operatorname{endpos}$, one must be longer and one shorter, and the shorter one is always a proper suffix of the longer one. This means there are no two strings of the same length in an equivalence class.
        
        Let $w$ be the longest string in the equivalence class, and $u$ be the shortest. By Lemma 1, $u$ is a proper suffix of $w$. Now consider any suffix of $w$ with a length in the interval $[|u|, |w|]$. It is easy to see that this suffix is also in the same equivalence class, because this suffix can only exist in $s$ as a suffix of $w$ (since the shorter suffix $u$ only exists in $s$ as a suffix of $w$). Therefore, by Lemma 1, this suffix and the string $w$ have the same $\operatorname{endpos}$.

In summary, the substrings corresponding to the same state have different lengths, which form a continuous range of natural numbers, where the shorter ones are always suffixes of the longer ones.

### Suffix Link `link`

Consider a state $v \neq t_0$ in the SAM. We already know that state $v$ corresponds to an equivalence class of substrings with the same $\operatorname{endpos}$ set. If we define $w$ as the longest string in this class, then all other strings in the class are suffixes of $w$.

We also know that the first few suffixes of $w$ (considered in descending order of length) all belong to this equivalence class, while the other suffixes (at least one—the empty suffix) belong to other equivalence classes. Let $t$ be the longest suffix among those belonging to other classes; we then connect the suffix link of $v$ to the state corresponding to the equivalence class of $t$.

In other words, the **suffix link** $\operatorname{link}(v)$ of a state $v$ connects to the state that corresponds to the longest suffix of $w$ that has a different $\operatorname{endpos}$ set than $v$, which is also the longest suffix of $w$ that appears more frequently in $s$ than $w$ does.

For convenience, we define the initial state $t_0$ to correspond to an equivalence class containing only the empty string, with $\operatorname{endpos}(t_0) = \{-1, 0, \ldots, |s|-1\}$.

???+ note "Lemma 4"
    All suffix links form a tree rooted at $t_0$.
    
    ??? note "Proof"
        Consider any state $v \neq t_0$. The suffix link $\operatorname{link}(v)$ connects to a state corresponding to a strictly shorter string (by the definition of suffix links and Lemma 3). Therefore, by following the suffix links, we will always reach the initial state $t_0$ corresponding to the empty string.

???+ note "Lemma 5"
    The tree constructed with $\operatorname{endpos}$ sets as nodes and set inclusion as edges (where each child's $\operatorname{endpos}$ set is a subset of its parent's $\operatorname{endpos}$ set) is identical to the tree constructed via suffix links $\operatorname{link}$.
    
    ??? note "Proof"
        By Lemma 2, the $\operatorname{endpos}$ sets of any SAM form a tree (because any two sets are either disjoint or one is a subset of the other).
        
        Now consider any state $v \neq t_0$ and its suffix link $\operatorname{link}(v)$. From the definition of suffix links and Lemma 2, we have:
        
        $$
        \operatorname{endpos}(v)\subsetneq \operatorname{endpos}(\operatorname{link}(v)).
        $$
        
        Note that this should be $\subsetneq$ rather than $\subseteq$, because if $\operatorname{endpos}(v) = \operatorname{endpos}(\operatorname{link}(v))$, then $v$ and $\operatorname{link}(v)$ should have been merged into a single node.
        
        Furthermore, $\operatorname{endpos}(\operatorname{link}(v))$ is exactly the smallest $\operatorname{endpos}$ set that strictly contains $\operatorname{endpos}(v)$.

Combining the previous lemmas, the tree formed by suffix links is essentially the tree formed by $\operatorname{endpos}$ sets.

Below is an **example** of the suffix link tree generated when constructing a SAM for the string $\texttt{abcbc}$, where nodes are labeled with the longest substring in their corresponding equivalence class.

![](./images/SAM/SA_suffix_links.svg)

Combining this with the diagram, developing an intuition for the suffix automaton will be helpful for understanding its construction algorithm and applications later on.

???+ example "Explanation of the Diagram"
    - There exists a longest path in the SAM whose labels form the string $\texttt{abcbc}$ itself. This path starts from the initial state, and every state it passes through corresponds to a prefix of $\texttt{abcbc}$ ($\varepsilon, \texttt{a}, \texttt{ab}, \texttt{abc}, \texttt{abcb}, \texttt{abcbc}$). These states are crucial in the subsequent [Applications](#suffix-link-tree) section.
    - The suffix link tree can be viewed as the "compression" of the paths formed by moving these "prefix states" along suffix links to the root (the initial state).
    
    - Along each path, the set of strings corresponding to the nodes constitutes a partition of all suffixes of the corresponding prefix. For example, the path from the node labeled $\texttt{abcbc}$ to the root via suffix links is $\texttt{abcbc} \rightarrow \texttt{bc} \rightarrow \varepsilon$. Here, the node $\texttt{abcbc}$ actually corresponds to the set of strings $\{\texttt{abcbc}, \texttt{bcbc}, \texttt{cbc}\}$, the node $\texttt{bc}$ corresponds to $\{\texttt{bc}, \texttt{c}\}$, and the node $\varepsilon$ corresponds to the empty string.
    - Different paths may share the same node, which is why "compression" occurs. For example, the path $\texttt{abc} \rightarrow \texttt{bc} \rightarrow \varepsilon$ and the path $\texttt{abcbc} \rightarrow \texttt{bc} \rightarrow \varepsilon$ share the node $\texttt{bc}$. This is because $\operatorname{endpos}(\texttt{bc}) = \{2, 4\}$. The occurrence of $\texttt{bc}$ ending at position 2 is preceded by 'a', while the occurrence ending at position 4 is preceded by 'c'. Therefore, when adding characters to the front (i.e., moving against the suffix links), the end position set (the state) splits.
    - The suffix link tree only needs to "compress" these suffix paths reasonably; it does not need to consider other nodes. This is because all substrings are suffixes of some prefix and thus must appear in one of these paths. The construction algorithm described later is essentially adding characters one by one, constructing such a suffix path for each new prefix, and "compressing" it into the existing paths (i.e., without redundantly creating existing states and transitions).
    - The terminal states are exactly all nodes on the suffix path of the string $\texttt{abcbc}$ itself.
    - Transitions reaching the same state must have the same label, and the starting points of these transitions must lie on a (continuous) path in the suffix link tree. For example, there are two states that transition to state $\texttt{abcb}$: $\texttt{abc}$ and $\texttt{bc}$. They lie on the path $\texttt{abc} \rightarrow \texttt{bc}$ in the suffix link tree. Note that they correspond to the string sets $\{\texttt{abc}\}$ and $\{\texttt{bc}, \texttt{c}\}$ respectively; adding the character 'b' to these strings results in the string set $\{\texttt{abcb}, \texttt{bcb}, \texttt{cb}\}$ corresponding to state $\texttt{abcb}$.
    
    - After adding a character, different states may transition to the same state because, after appending a character, the number of occurrences only decreases, and previously distinct end position sets may become identical.
    - In the suffix link tree, the $\operatorname{endpos}$ set of each node is the union of the $\operatorname{endpos}$ sets of its children, plus at most one additional position. This new position exists if and only if the node corresponds to a prefix of the original string ending at that position. Since none of the non-root, non-leaf nodes in the diagram correspond to prefixes of $\texttt{abcbc}$, this situation does not occur here.

A suffix automaton stores information about all substrings of a string. This can be understood from two perspectives:

- The SAM itself can be viewed as a compressed version of the trie of all suffixes of the string. Therefore, it stores information about all prefixes of all suffixes of the string, which is equivalent to storing all substrings of the string.
- The suffix link tree of the SAM can be viewed as a compressed version of the suffix paths of all prefixes of the string. Therefore, it stores information about all suffixes of all prefixes of the string, which is also equivalent to storing all substrings of the string.

These two perspectives are useful when dealing with different types of problems.

### Summary

Before discussing the algorithm itself, let us summarize the previous content and introduce some auxiliary notation.

- The substrings of $s$ can be partitioned into equivalence classes based on their set of end positions, $\operatorname{endpos}$.
- A SAM consists of an initial state $t_0$ and a state corresponding to each $\operatorname{endpos}$ equivalence class (of non-empty substrings).
- Each state $v$ matches one or more substrings. We denote $\operatorname{longest}(v)$ as the longest string among them, and $\operatorname{len}(v)$ as its length. Similarly, we denote $\operatorname{shortest}(v)$ as the shortest substring, with length $\operatorname{minlen}(v)$. All strings corresponding to this state are distinct suffixes of the string $\operatorname{longest}(v)$, and their lengths take on every integer value in the interval $[\operatorname{minlen}(v), \operatorname{len}(v)]$.
- For any state $v \neq t_0$, the suffix link is defined as an edge connecting to the state corresponding to the suffix of $\operatorname{longest}(v)$ with length $\operatorname{minlen}(v) - 1$. All suffix links form a tree rooted at $t_0$. This tree also represents the inclusion relationship between $\operatorname{endpos}$ sets.
- For any state $v \neq t_0$, $\operatorname{minlen}(v)$ can be expressed using the suffix link $\operatorname{link}(v)$:

    $$
    \operatorname{minlen}(v)=\operatorname{len}(\operatorname{link}(v))+1.
    $$

- If we traverse the suffix links starting from any state $v_0$, we will always reach the initial state $t_0$. In this case, we obtain a sequence of disjoint intervals $[\operatorname{minlen}(v_i), \operatorname{len}(v_i)]$, and their union forms the continuous interval $[0, \operatorname{len}(v_0)]$.

### Algorithm

Now we can discuss the algorithm for constructing a SAM. This algorithm is **online**; we can add each character of the string one by one and maintain the SAM at each step.

Before discussing the detailed implementation, let us first get an intuitive feel for the changes that may occur in the SAM when adding a new character $c$ through a diagram.

???+ note "Intuitive Understanding of the Incremental Construction Process"
    Based on the SAM of string $s$, we can construct the SAM of string $s+c$. According to the previous explanation of the diagrams, we only need to construct the suffix path of the newly added prefix (i.e., $s+c$) and compress it onto the existing paths. Furthermore, as described previously, all nodes on the new suffix path must be reachable via transitions on character $c$ from nodes on the suffix path of the original string $s$.
    
    Let us first consider the form of the suffix path of the original string $s$ before adding the new character $c$, and how it transitions via character $c$. The most general case is shown in the diagram below:
    
    ![](./images/SAM/sam-suffix-path-1.svg)
    
    In the figure, the suffix path of the original string $s$ is $p_0 \rightarrow p_1 \rightarrow \cdots \rightarrow p_6 \rightarrow t_0$, and suffix links are represented by red arrows. Some nodes (i.e., $p_2 \sim p_6$) already have transitions via character $c$; because adding the same character to consecutive suffix strings results in another set of consecutive suffixes, the destinations of these transitions form another suffix path $q_1 \rightarrow q_2 \rightarrow q_3 \rightarrow t_0$. At this point, there are two observations:
    
    - On the suffix path of the original string $s$, the nodes that do not have a transition via $c$ must be the initial few nodes. As long as there exists a transition via $c$ starting from a certain node (node $p_2$ in the figure), all subsequent nodes must also have transitions via $c$.
    
    **Explanation**: Let $s_2 = \operatorname{longest}(p_2)$. Then all subsequent nodes correspond to suffixes of $s_2$. Thus, if $s_2+c$ also appears in $s$, then the result of adding $c$ to any suffix of $s_2$ must also appear in $s$; therefore, these nodes all have transitions via $c$.
    - Although the nodes that can reach node $q_i$ via character $c$ must form a contiguous segment in the suffix link tree, this segment does not necessarily lie entirely on the suffix path from $p_0$ to the root. Specifically, only the initial few nodes in the segment corresponding to the first node $q_1$ **might** not be on this suffix path. For example, node $q_1$ in the figure corresponds to $p_1' \rightarrow p_2 \rightarrow p_3$, where $p_1'$ is not on the suffix path of $p_0$.
    
    **Explanation**: Let $s_2 = \operatorname{longest}(p_2)$. Then $s_2+c$ corresponds to $q_1$, but it is clear from the figure that $s_2+c \neq \operatorname{longest}(q_1)$, because the latter is $\operatorname{longest}(p_1') + c$. This indicates that the partial strings corresponding to $q_1$ cannot be reached from $s_2$ and its suffixes. Conversely, the strings in $q_2$ must be suffixes of $s_2+c$, so removing the trailing $c$ must result in a suffix of $s_2$. That is, nodes transitioning to $q_2$ via $c$ must lie on the suffix path starting from $p_2$. This is why only the initial nodes in the segment corresponding to $q_1$ might not be on the suffix path of $p_0$.
    
    For this diagram, if we add a character $c$ to the end of the original string $s$ and construct the corresponding suffix path, what changes occur? The answer is shown in the diagram below:
    
    ![](./images/SAM/sam-suffix-path-2.svg)
    
    Because node $q_0$ is reached from the original node $p_0$ via character $c$, it corresponds to the new string $s+c$. Therefore, its suffix path $q_0 \rightarrow q_1'' \rightarrow q_2 \rightarrow q_3 \rightarrow t_0$ is the newly added suffix path. If nodes $p_i$ on the original suffix path already had transitions via $c$, the new suffix path must pass through the nodes reached by these transitions, so we can directly reuse the old nodes. The new suffix path has exactly one newly created node $q_0$, which accepts transitions from those initial nodes on the original suffix path that did not have transitions via $c$.
    
    Besides these obvious facts, it is worth noting that the original node $q_1$ has also been copied, or rather, split into two nodes $q_1' \rightarrow q_1''$. This is because the new suffix path only partially overlaps with the existing path: among the strings corresponding to the original node $q_1$, only the shorter ones (i.e., those reachable from nodes $p_2$ and $p_3$) appear on the new suffix path, while the longer ones (i.e., those reachable from $p_1'$) do not. Thus, the new suffix path can only pass through a portion of $q_1$, forcing it to split into two nodes to represent this situation. By the same logic, as explained before, nodes $q_2$ and $q_3$ after $q_1$ cannot be reached from nodes not on the suffix path of $p_0$, so all strings corresponding to these nodes appear on the new suffix path, and no splitting is required.
    
    From the perspective of what states represent in a SAM, each state is an $\operatorname{endpos}$ set. Let the new end position when extending the string be $i$. Then the new node $q_0$ is the set $\{i\}$, while the split nodes $q_1'$ and $q_1''$ correspond to the sets $\operatorname{endpos}(q_1)$ and $\operatorname{endpos}(q_1) \cup \{i\}$, respectively. The subsequent nodes $q_2$ and $q_3$ have actually had $i$ added to their existing $\operatorname{endpos}$ sets. In other words, although $q_2$ and $q_3$ and their associated transitions have not changed, their corresponding $\operatorname{endpos}$ sets have indeed expanded.
    
    The above describes the most complex and general case (i.e., **Case 3** below). In actual operation, node $p_1'$ might not exist, so no splitting is required (i.e., **Case 2** below). To determine this, one only needs to check if $\operatorname{longest}(q_1) = \operatorname{longest}(p_2) + c$, which is equivalent to $\operatorname{len}(q_1) = \operatorname{len}(p_2) + 1$. It is also possible that no nodes on the suffix path of $p_0$ have transitions via $c$; in this case, we simply create $q_0$ (i.e., **Case 1** below).

Having mastered the idea of the new suffix path, let us now discuss the specific steps of the incremental construction.

#### Process

To ensure linear space complexity, we will only store the values of $\operatorname{len}$ and $\operatorname{link}$ and the transition list for each state. We will not mark terminal states (though we will show how to assign these marks after constructing the SAM later).

Initially, the SAM contains only one state $t_0$, numbered $0$ (other states are numbered $1, 2, \ldots$). For convenience, we set $\operatorname{len}(t_0) = 0$ and $\operatorname{link}(t_0) = -1$ (where $-1$ represents a virtual state).

Now, we only need to implement the process of adding a character $c$ to the current string. The algorithm flow is as follows:

???+ note "SAM Incremental Construction Process"
    - Let $\textit{last}$ be the state corresponding to the entire string before adding character $c$ (initially we set $\textit{last} = 0$, and update $\textit{last}$ in the final step of the algorithm).
    - Create a new state $\textit{cur}$, and set $\operatorname{len}(\textit{cur}) = \operatorname{len}(\textit{last}) + 1$. At this point, the value of $\operatorname{link}(\textit{cur})$ is unknown.
    - Next, starting from state $\textit{last}$, if the current state does not yet have a transition labeled with character $c$, we add a transition via $c$ to state $\textit{cur}$ and move along the suffix link. If we encounter a state that already has a transition via $c$, we stop and mark this state as $p$.
    - **Case 1**: If no such state $p$ is found, we have reached the virtual state $-1$. We set $\operatorname{link}(\textit{cur}) = 0$ and proceed to the final step.
    - Suppose we have found a state $p$ that has a transition via character $c$. Let the state reached be $q$. At this point, either $\operatorname{len}(p) + 1 = \operatorname{len}(q)$ or $\operatorname{len}(p) + 1 < \operatorname{len}(q)$.
    - **Case 2**: If $\operatorname{len}(p) + 1 = \operatorname{len}(q)$, we simply set $\operatorname{link}(\textit{cur}) = q$ and proceed to the final step.
    - **Case 3**: Otherwise, it is more complex and requires **copying** state $q$: we create a new state $\textit{clone}$, and copy all information from $q$ (suffix links and transitions) except for the $\operatorname{len}$ value. We set $\operatorname{len}(\textit{clone}) = \operatorname{len}(p) + 1$.
    
    After copying, we set the suffix link of $\textit{cur}$ to $\textit{clone}$, and also set the suffix link of $q$ to $\textit{clone}$.
    
    Finally, we need to traverse back along the suffix links starting from state $p$; as long as the current state has a transition to state $q$, we redirect that transition to state $\textit{clone}$.
    - After handling the three cases above, we update the value of $\textit{last}$ to state $\textit{cur}$.

If we also want to know which states are **terminal states** and which are not, we can find all terminal states after constructing the complete SAM for string $s$. To do this, we start from the state corresponding to the entire string (stored in the variable $\textit{last}$) and traverse its suffix links until we reach the initial state. We mark all states visited during this traversal as terminal states. It is easy to understand that by doing this, we accurately mark all suffixes of string $s$, and these states are indeed the terminal states.

Since we only create one or two new states for each character of $s$, the SAM contains only a **linear number** of states. The fact that the SAM has a linear number of transitions and the overall algorithm has a linear running time has not yet been fully explained, which will be addressed later.

#### Explanation

We explain the details of each step of the algorithm and clarify its **correctness**.

???+ note "Detailed Explanation of the Algorithm"
    - If a transition $(p, q)$ satisfies $\operatorname{len}(p)+1=\operatorname{len}(q)$, we call this transition **continuous**. Otherwise, i.e., when $\operatorname{len}(p)+1<\operatorname{len}(q)$, this transition is called **discontinuous**.
    
    As can be seen from the algorithm description, continuous and discontinuous transitions are handled differently. Continuous transitions are fixed and will not be changed further. In contrast, when inserting a new character into the string, discontinuous transitions may change (the endpoints of the transition edges may change).
    - To avoid ambiguity, we denote the string before inserting the current character $c$ into the SAM as $s$.
    - The algorithm begins by creating a new state $\textit{cur}$, corresponding to the entire string $s+c$. The reason for creating a new node is clear. At the same time, we also create a new equivalence class.
    - After creating the new state, we move along the suffix links from the state $\textit{last}$ that corresponds to the entire string $s$. For every state we pass through, we attempt to add a transition via character $c$ to the new state $\textit{cur}$.
    
    However, we can only add transitions that do not conflict with existing ones. Therefore, we must stop as soon as we find an existing transition for $c$.
    - The simplest case is when we reach the virtual state $-1$, which means we have added a transition for $c$ for all suffixes of $s$. This also means that the character $c$ has never appeared in string $s$ before. Therefore, the suffix link of $\textit{cur}$ is state $0$.
    - Otherwise (i.e., Case 2 and Case 3), we have found an existing transition $(p, q)$. This means we are attempting to add an **already existing** string $x+c$ to the automaton (where $x=\operatorname{longest}(p)$ is a suffix of $s$, and the string $x+c$ has already appeared as a substring of $s$). Since we assume the construction of the automaton for string $s$ is correct, we should not add a new transition here.
    
    However, the difficulty lies in determining which state the suffix link from state $\textit{cur}$ should connect to. We want to connect the suffix link to a state whose corresponding longest string is exactly $x+c$, meaning the $\operatorname{len}$ of this state should be $\operatorname{len}(p)+1$. However, such a state might not exist, i.e., $\operatorname{len}(q)>\operatorname{len}(p)+1$. In this case, we must create such a state by splitting state $q$.
    - Of course, if the transition $(p, q)$ is continuous, then $\operatorname{len}(q)=\operatorname{len}(p)+1$. In this case, everything is simple. We just need to point the suffix link of $\textit{cur}$ to state $q$.
    - Otherwise, the transition is discontinuous, i.e., $\operatorname{len}(q)>\operatorname{len}(p)+1$, which means state $q$ corresponds not only to the suffix $x+c$ of length $\operatorname{len}(p)+1$ but also to longer substrings of $s$. We have no choice but to split state $q$ into two sub-states, so the length of the first sub-state is $\operatorname{len}(p)+1$.
    
    How do we split a state? We **copy** state $q$ to create a state $\textit{clone}$, and we assign $\operatorname{len}(\textit{clone}) = \operatorname{len}(p)+1$. Since we do not want to change the paths passing through $q$, we copy all transitions of $q$ to $\textit{clone}$. We also set the suffix link of $\textit{clone}$ to the target of $q$'s suffix link, and set $q$'s suffix link to $\textit{clone}$.
    
    After splitting the state, we set the suffix link of $\textit{cur}$ to $\textit{clone}$.
    
    In the final step, we reconnect some transitions that originally pointed to $q$ to $\textit{clone}$. Which transitions do we need to modify? It is sufficient to reconnect all transitions corresponding to the suffixes of the string $x+c$ (where $x=\operatorname{longest}(p)$). That is, we need to continue moving along the suffix links from node $p$ until we reach the virtual state $-1$ or until the current state's transition via $c$ no longer points to state $q$.

### Linear Time Complexity

We assume the alphabet size is **constant**, meaning that searching for a transition, adding a transition, or finding the next transition for a given character all take $O(1)$ time. If we store the transitions of each node as an array of length $\left|\Sigma\right|$ (for fast lookup of transitions by label) and a dynamic list (for fast traversal of all available transitions), trading space for time, the time complexity[^time-complexity] of the algorithm is $O(n)$, and the space complexity is $O(n\left|\Sigma\right|)$.

??? note "Proof"
    If we consider the various parts of the algorithm, there are three places where the time complexity is not obviously linear:
    
    - The first is traversing the suffix links of all states $\textit{last}$ to add transitions for character $c$.
    - The second is the process of copying transitions when a state $q$ is cloned into a new state $\textit{clone}$.
    - The third is the process of modifying transitions pointing to $q$ and reconnecting them to $\textit{clone}$.
    
    We use the fact that the size of the SAM (number of states and transitions) is **linear** (the proof that the number of states is linear is the algorithm itself, and the proof that the number of transitions is linear will be provided after implementing the algorithm).
    
    Therefore, the total complexity of the **first and second parts** is clearly linear, as each operation amortized adds only one new transition to the automaton.
    
    We still need to estimate the total complexity for the **third part**, where we reconnect transitions initially pointing to $q$ to $\textit{clone}$. Let $v=\operatorname{longest}(p)$, which is a suffix of string $s$. With each iteration, the length of $v$ decreases, so the starting position of $v$ as a suffix of $s$ must move backward. Thus, the number of times $p$ moves along suffix links in the loop does not exceed the distance that the starting position of $v$ as a suffix of $s$ moves backward. Because $p$ must move backward at least once to terminate the loop, and $p$ is at least the result of moving $\textit{last}$ along a suffix link once, the starting position of $v$ as a suffix of $s$ when the loop terminates is no further forward than the starting position of the string $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{last})))$. Furthermore, when the loop terminates, the starting position of string $v$ as a suffix of $s$ will be exactly the starting position of $v+c$ as a suffix of $s+c$, and as a suffix of $s+c$, the string $v+c$ is exactly the string $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{cur})))$. Since $\textit{cur}$ is the updated value of $\textit{last}$, the number of moves in the loop will not exceed the distance the starting position of $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{last})))$ as a suffix of the current string moves backward before and after the update, plus one (the move required to terminate the loop).
    
    Because the position of the string $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{last})))$ as a suffix of the current string increases monotonically throughout the SAM construction process[^monotone-loc], its total movement distance must not exceed $n$. This shows that the number of iterations in the loop that modifies transitions pointing to $q$ does not exceed $2n$. This is exactly what we needed to prove.

Of course, if the alphabet size is not constant and you do not wish to pay $O(n\left|\Sigma\right|)$ in space, the time complexity of the SAM is not linear. Transitions from a node must be stored in a balanced binary search tree that supports fast lookup and insertion. Therefore, if we denote $\Sigma$ as the alphabet and $\left|\Sigma\right|$ as the alphabet size, the asymptotic time complexity of the algorithm is $O(n\log\left|\Sigma\right|)$, and the space complexity is $O(n)$.

### Implementation

First, we implement a data structure that stores all information for a single transition. If necessary, you can add a termination flag here, or other information. We will use a `map` to store the list of transitions, allowing us to process the entire string in $O(n)$ total space complexity and $O(n\log\left|\Sigma\right|)$ time complexity. Of course, when the alphabet size $\left|\Sigma\right|=K$ is a small constant (e.g., 26), it is more convenient to declare `next` as `int[K]`.

```cpp
struct state {
  int len, link;
  std::map<char, int> next;
};
```

The SAM itself will be stored in an array of `state` structures. We record the current size of the automaton `sz` and the variable `last`, which is the state corresponding to the current entire string.

```cpp
constexpr int MAXLEN = 100000;
state st[MAXLEN * 2];
int sz, last;
```

We define a function to initialize the SAM (creating a SAM with only the initial state).

```cpp
void sam_init() {
  for (int i = 0; i < sz; i++) st[i].next.clear();
  st[0].len = 0;
  st[0].link = -1;
  sz = 1;
  last = 0;
}
```

Finally, we provide the implementation of the main function: adding a character to the end of the current string and building the automaton based on the previous state.

???+ note "Implementation"
    ```cpp
    void sam_extend(char c) {
      int cur = sz++;
      st[cur].len = st[last].len + 1;
      int p = last;
      while (p != -1 && !st[p].next.count(c)) {
        st[p].next[c] = cur;
        p = st[p].link;
      }
      if (p == -1) {
        st[cur].link = 0;
      } else {
        int q = st[p].next[c];
        if (st[p].len + 1 == st[q].len) {
          st[cur].link = q;
        } else {
          int clone = sz++;
          st[clone].len = st[p].len + 1;
          st[clone].next = st[q].next;
          st[clone].link = st[q].link;
          while (p != -1 && st[p].next[c] == q) {
            st[p].next[c] = clone;
            p = st[p].link;
          }
          st[q].link = st[cur].link = clone;
        }
      }
      last = cur;
    }
    ```

As mentioned earlier, if you trade memory for time (space complexity $O(n\left|\Sigma\right|$, where $\left|\Sigma\right|$ is the alphabet size), you can construct a SAM for an arbitrary alphabet size in $O(n)$ time[^time-complexity]. However, this requires storing an array of size $\left|\Sigma\right|$ for each state (to quickly find the corresponding transition based on a character) and a list containing all available transitions (to quickly traverse all available transitions).

## Further Properties

### Number of States

For a string $s$ of length $n$, the number of states in its SAM **does not exceed** $2n-1$ (assuming $n \ge 2$).

??? note "Proof"
    The algorithm itself proves this conclusion. Initially, the automaton contains one state. In the first and second iterations, only one node is created, and in the remaining $n-2$ steps, at most 2 states are created per step.
    
    However, we can **prove** this estimate **without relying on the algorithm**. If $s$ consists of only one type of character, the number of states is $n+1$, and the conclusion is obvious. Below, we assume $s$ contains at least two types of characters. Recall that the number of states equals the number of distinct $\operatorname{endpos}$ sets. These $\operatorname{endpos}$ sets form a tree (the $\operatorname{endpos}$ set of a parent node contains the $\operatorname{endpos}$ sets of its children). Consider slightly deforming this tree: whenever an internal node has only one child (which means the child's set misses at least one position from its parent's set), we create a child node containing these missing positions. Finally, we obtain a tree where every internal node has more than one child, and the number of leaf nodes does not exceed $n$. Such a tree has at most $2n-1$ nodes; therefore, the number of distinct $\operatorname{endpos}$ sets also does not exceed $2n-1$.
    
    The string $\texttt{abbb} \cdots \texttt{bbb}$ reaches this upper bound: from the third iteration onwards, each iteration splits a state, eventually producing exactly $2n-1$ states.

### Number of Transitions

For a string $s$ of length $n$, the number of transitions in its SAM **does not exceed** $3n-4$ (assuming $n \ge 3$).

??? note "Proof"
    We first estimate the number of continuous transitions. Consider the spanning tree consisting of the longest paths from state $t_0$ to all other states in the automaton. The spanning tree contains only continuous edges, so their count is less than the number of states, meaning the number of edges does not exceed $2n-2$.
    
    Now we estimate the number of non-continuous transitions. Let the current non-continuous transition be $(p, q)$ with character $c$. We take its corresponding string $u+c+w$, where $u$ corresponds to the longest path from the initial state to $p$, and $w$ corresponds to the longest path from $q$ to any terminal state. On one hand, the strings of the form $u+c+w$ corresponding to each non-continuous transition are distinct (because $u$ consists only of continuous transitions, and the first non-continuous transition encountered along $u+c+w$ is exactly $(p, q)$). On the other hand, by the definition of terminal states, every string of the form $u+c+w$ is a suffix of the entire string $s$. Since $s$ has only $n$ non-empty suffixes, and no string of the form $u+c+w$ is equal to $s$ (because the path corresponding to $s$ contains only continuous transitions), the total number of non-continuous transitions does not exceed $n-1$.
    
    Adding these two estimates, we obtain an upper bound of $3n-3$. However, the maximum number of states is only achieved in cases similar to $\texttt{abbb} \cdots \texttt{bbb}$, where the number of transitions is clearly less than $3n-3$.
    
    Therefore, we can obtain a tighter upper bound for the number of transitions in a SAM: $3n-4$. The string $\texttt{abbb} \cdots \texttt{bbbc}$ reaches this upper bound.

### Suffix Link Tree

Although the SAM is constructed to obtain information about its states and transitions, the suffix links $\operatorname{link}$ and the length of the longest substring corresponding to each state $\operatorname{len}$ recorded during construction are often more important in applications and can even be used independently of the transitions.

When building a SAM, we need to update the value of the $\textit{last}$ state. It corresponds to the string before (and after) adding each character, which represents all prefixes of the entire string $s$. Let the state corresponding to the $i$-th prefix be $v_i$; this gives $n$ states $v_0, v_1, \cdots, v_{n-1}$. Additionally, define the initial state $t_0$ as $v_{-1}$, corresponding to the empty prefix. These states are referred to as "prefix nodes."

Lemma 4 mentions that all states and all suffix links form a tree rooted at $t_0$, which is also called the **suffix link tree** (often referred to as the **parent tree** by competitive programmers in China). It records information about all suffixes of all prefixes of the string, which is equivalent to information about all substrings.

The suffix link tree has the following properties:

- The string corresponding to an ancestor node is always a suffix of the string corresponding to a descendant node.
- The $\operatorname{endpos}$ set at each node is the set of indices $i$ of all "prefix nodes" $v_i$ within its subtree.
- The $\operatorname{endpos}$ set of an ancestor node in the suffix link tree always strictly contains the $\operatorname{endpos}$ sets of its descendant nodes.
- The value of $\operatorname{len}$ at each node is the length of the longest common suffix of the prefixes corresponding to all "prefix nodes" $v_i$ in its subtree.
- Excluding the root $t_0$, the number of distinct substrings corresponding to each node is its $\operatorname{len}$ value minus the $\operatorname{len}$ value of its parent, i.e., $\operatorname{len}(v) - \operatorname{len}(\operatorname{link}(v))$.

These properties have many applications. For example, the string corresponding to the longest common suffix of the $i$-th prefix and the $j$-th prefix is the longest string corresponding to the LCA of $v_i$ and $v_j$.

Finally, the suffix link tree built for string $s$ has the same structure as the [Suffix Tree](./suffix-tree.md) built for its reverse $s_R$. This fact is often used for offline construction of suffix trees.

## Applications

Below we look at some problems that can be solved using a SAM. For simplicity, assume the alphabet size $|\Sigma|$ is a constant. This allows us to consider the complexity of adding a character and traversing an edge as constant.

### Checking if a String Occurs

???+ example "Problem"
    Given a text string $T$ and multiple pattern strings $P$, we want to check if the string $P$ appears as a substring of $T$.
    
    ??? note "Solution"
        We construct the Suffix Automaton for the text string $T$ in $O(\left|T\right|)$ time. To check if a pattern string $P$ appears in $T$, start from $t_0$ and follow the transitions according to the characters of $P$. If at any point there is no transition, then the pattern string $P$ is not a substring of $T$. If we can process the entire string $P$ this way, then the pattern string has appeared in $T$.
        
        For each string $P$, the time complexity of the algorithm is $O(\left|P\right|)$. Additionally, this algorithm also finds the length of the longest prefix of the pattern string that appears in the text string.

### Number of Distinct Substrings

???+ example "Problem"
    Given a string $S$, calculate the number of distinct substrings.
    
    ??? note "Solution 1"
        Construct the Suffix Automaton for the string $S$.
        
        Each substring of $S$ corresponds to a path in the automaton. Therefore, the number of distinct substrings is equal to the number of distinct non-empty paths starting from $t_0$ in the automaton.
        
        Since the SAM is a Directed Acyclic Graph (DAG), the number of distinct paths can be calculated using dynamic programming. Let $d_{v}$ be the number of paths starting from state $v$ (including the path of length zero). We have the following recurrence relation:
        
        $$
        d_{v}=1+\sum_{w:(v,w,c)\in \text{SAM}}d_{w}
        $$
        
        That is, $d_{v}$ is equal to $1$ plus the sum of $d$ values of all endpoints of transitions from $v$, where $(v,w,c)\in \text{SAM}$ denotes the existence of a transition from $v$ to $w$ via character $c$ in the Suffix Automaton.
        
        Thus, the number of distinct substrings is $d_{t_0}-1$ (since we must exclude the empty substring).
        
        The total time complexity is $O(\left|S\right|)$.
    
    ??? note "Solution 2"
        Another method is to use the information from the suffix link tree after constructing the Suffix Automaton. The number of substrings corresponding to each node is $\operatorname{len}(v)-\operatorname{len}(\operatorname{link}(v))$. Summing this over all nodes except $t_0$ gives the result.
        
        The total time complexity remains $O(\left|S\right|)$.

Example Problems: [[Template] Suffix Automaton](https://www.luogu.com.cn/problem/P3804), [SDOI2016 Spell Casting](https://loj.ac/problem/2033)

### Total Length of All Distinct Substrings

???+ example "Problem"
    Given a string $S$, calculate the total length of all distinct substrings.
    
    ??? note "Solution 1"
        The approach for this problem is similar to the previous one, except that we now need to perform dynamic programming in two parts: the number of distinct substrings $d_{v}$ and their total length $ans_{v}$.
        
        We have already introduced how to calculate $d_{v}$ in the previous problem. The value of $ans_{v}$ can be calculated using the following recurrence:
        
        $$
        ans_{v}=\sum_{w:(v,w,c)\in \text{SAM}}(d_{w}+ans_{w})
        $$
        
        We take the answer for each adjacent node $w$ and add $d_{w}$ (because all substrings starting from state $v$ have one additional character).
        
        The time complexity of the algorithm remains $O(\left|S\right|)$.
    
    ??? note "Solution 2"
        Similarly, we can use the information from the suffix link tree. The sum of lengths of all suffixes of the longest substring corresponding to a node is
        
        $$
        \dfrac{\operatorname{len}(v)\times (\operatorname{len}(v)+1)}{2},
        $$
        
        Subtracting the corresponding value of its $\operatorname{link}$ node gives the net contribution of that node. Summing this over all nodes except $t_0$ gives the result.
        
        The total time complexity remains $O(\left|S\right|)$.

### Lexicographically $k$-th Smallest Substring

???+ example "Problem"
    Given a string $S$. There are multiple queries, each providing a number $K_i$, to find the $K_i$-th lexicographically smallest substring among all distinct substrings of $S$.
    
    ??? note "Solution"
        The idea for solving this problem can be developed from the approaches used for the previous two problems. The $K_i$-th lexicographically smallest substring corresponds to the $K_i$-th lexicographically smallest non-empty path in the SAM. Therefore, after calculating the number of paths for each state, we can easily find the $K_i$-th path starting from the root of the SAM.
        
        The preprocessing time complexity is $O(\left|S\right|)$, and the complexity per query is $O(\left|ans\right|\cdot\left|\Sigma\right|)$ (where $ans$ is the answer to the query, and $\left|\Sigma\right|$ is the size of the alphabet).

??? info "Note"
    Although this is a classic problem for Suffix Automata, it is actually most convenient to solve using a Suffix Array because it involves lexicographical order.

Example Problems: [SPOJ - SUBLEX](https://www.spoj.com/problems/SUBLEX/), [TJOI2015 String Theory](https://loj.ac/problem/2102)

### Smallest Cyclic Shift

???+ example "Problem"
    Given a string $S$, find the lexicographically smallest cyclic shift.
    
    ??? note "Solution"
        It is easy to see that the string $S+S$ contains all cyclic shifts of $S$ as substrings.
        
        Therefore, the problem simplifies to finding the smallest path of length $|S|$ in the Suffix Automaton of $S+S$. This can be done in a trivial way: starting from the initial state, greedily visit the smallest character.
        
        The total time complexity is $O(|S|)$.

### Number of Occurrences

???+ example "Problem"
    Given a text string $T$, answer multiple queries. Each query provides a pattern string $P$, and you need to return how many times $P$ occurs as a substring in $T$.
    
    ??? note "Solution 1"
        Using information from the suffix link tree, perform a DFS to preprocess the size of the $\operatorname{endpos}$ set for each node.
        
        The initial set size for all "prefix nodes" is $1$, and for non-prefix nodes, it is $0$. Then, while backtracking from bottom to top along the suffix links, add the set size of each child to its parent (do not forget the parent's own initial value). The value obtained at each node is the size of its $\operatorname{endpos}$ set. The reason why the set sizes of different children can be added directly is that the same $v_i$ will only appear in one subtree, so adding them will not result in duplicates.
        
        For queries, find the node corresponding to the pattern string $P$ in the automaton. If it exists, the answer is the size of that node's $\operatorname{endpos}$ set; if it does not exist, the answer is $0$.
        
        The preprocessing time complexity is $O(|T|)$. The time complexity for a single query is $O(|P|)$.
    
    ??? note "Solution 2"
        Construct a Suffix Automaton for the text string $T$.
        
        Next, perform preprocessing: for each state $v$ in the automaton, preprocess $cnt_{v}$ such that it equals the size of the $\operatorname{endpos}(v)$ set. In fact, all substrings corresponding to the same state $v$ appear the same number of times in the text string $T$, which corresponds to the number of positions in the $\operatorname{endpos}$ set.
        
        However, we cannot explicitly construct the $\operatorname{endpos}$ sets, so we only consider their sizes $cnt$.
        
        To calculate these values, follow these steps: For each state, if it was not created by cloning (and it is not the initial state $t_0$), initialize its $cnt$ to $1$. Then, traverse all states in descending order of their length $\operatorname{len}$, and add the current value of $cnt_{v}$ to the state pointed to by the suffix link, i.e.:
        
        $$
        cnt_{\operatorname{link}(v)}+=cnt_{v}
        $$
        
        This ensures the answer for each state is correct.
        
        Why is this correct? There are exactly $|T|$ states that were not obtained by cloning (excluding $t_0$), and the first $i$ of them are created when we insert the first $i$ characters, each corresponding to an end position. Therefore, we initially assign $cnt$ values of $1$ to these states and $0$ to others.
        
        Next, we perform the following operation for each $v$: $cnt_{\operatorname{link}(v)} += cnt_{v}$. The meaning behind this is that if the string corresponding to state $v$ appears $cnt_{v}$ times, then all its suffixes also end at exactly the same places, meaning they also appear $cnt_{v}$ times.
        
        Why do we not double-count (i.e., count certain positions twice) during this process? Because we only add the positions of a state to **one** other state, so a state cannot point its positions to another state in two different ways.
        
        Therefore, we can calculate the $cnt$ values for all states in $O(|T|)$ time.
        
        Finally, answering a query only requires looking up the value $cnt_{t}$, where $t$ is the state corresponding to the pattern string. If the pattern string does not exist, the answer is $0$. The time complexity for a single query is $O(|P|)$.

### First Occurrence Position

???+ example "Problem"
    Given a text string $T$, answer multiple queries. Each query asks for the first occurrence position (the starting position of $P$) of string $P$ in string $T$.
    
    ??? note "Solution 1"
        Using information from the suffix link tree, perform a DFS to preprocess the minimum value in the $\operatorname{endpos}$ set for each node.
        
        The initial value for all "prefix nodes" $v_i$ is $i$, and for non-prefix nodes, it is $\infty$. Then, while backtracking from bottom to top along the suffix links, compare the value of each parent with the values of all its children and take the minimum (do not forget the parent's own initial value). The value obtained at each node is the minimum value in its $\operatorname{endpos}$ set.
        
        For queries, find the node corresponding to the pattern string $P$ in the automaton. If it exists, the answer is the value of that node minus $|P|-1$; if it does not exist, the answer does not exist.
        
        The preprocessing time complexity is $O(|T|)$. The time complexity for a single query is $O(|P|)$.
    
    ??? note "Solution 2"
        We construct a Suffix Automaton. We preprocess the position $\operatorname{firstpos}$ for all states in the SAM. That is, for each state $v$, we want to find the end position of the first occurrence of this state, $\operatorname{firstpos}[v]$. In other words, we want to find the minimum element in each $\operatorname{endpos}$ set (obviously, we cannot explicitly maintain all $\operatorname{endpos}$ sets).
        
        To maintain these $\operatorname{firstpos}$ positions, we extend the `sam_extend()` function. When we create a new state $\textit{cur}$, we set:
        
        $$
        \operatorname{firstpos}(\textit{cur})=\operatorname{len}(\textit{cur})-1.
        $$
        
        When we copy node $q$ to $\textit{clone}$, we set:
        
        $$
        \operatorname{firstpos}(\textit{clone})=\operatorname{firstpos}(q).
        $$
        
        (Because the only other option for the value, $\operatorname{firstpos}(\textit{cur})$, is obviously too large).
        
        Then the answer to the query is $\operatorname{firstpos}(t) - |P| + 1$, where $t$ is the state corresponding to string $P$. A single query only requires $O(|P|)$ time.

### All Occurrences

???+ example "Problem"
    The problem is the same as above, but this time we need to find all positions where the pattern string $P$ occurs in the text string $T$.
    
    ??? note "Solution 1"
        After finding the state corresponding to the pattern string $P$, traverse the subtree in the suffix link tree. Whenever a "prefix node" is found, output it.
        
        The complexity of a single query is $O(|P|) + O(\textit{answer}(P))$, where $\textit{answer}(P)$ is the number of occurrences for this query. Similar to the [proof of linear number of states](#number-of-states), it can be shown that the size of the subtree in the suffix link tree does not exceed twice the size of the $\operatorname{endpos}$ set of that node. Therefore, the complexity of traversing the subtree is $O(\textit{answer}(P))$.
    
    ??? note "Solution 2"
        We construct a suffix automaton for the text string $T$. Similar to the previous problem, we calculate the $\operatorname{firstpos}$ position for all states.
        
        If $t$ is the state corresponding to the pattern string $P$, then $\operatorname{firstpos}(t)$ is clearly one of the answers. We have already found the state in the automaton corresponding to $P$. We still need to find other positions, which are the states that correspond to strings having $P$ as a suffix. In other words, we need to find all states that can reach state $t$ via suffix links.
        
        Therefore, we need to store all suffix links pointing to each state. The answer to the query includes the $\operatorname{firstpos}$ values of all states found by performing a DFS or BFS starting from state $t$ only along the reversed suffix links.
        
        The preprocessing complexity is $O(|T|)$, and the complexity of a single query is $O(|P| + \textit{answer}(P))$.
        
        We will not visit a state repeatedly (since each state has only one suffix link, there are no two different paths pointing to the same state).
        
        We only need to consider two different states that might have the same $\operatorname{firstpos}$ value. This situation only occurs when one state is cloned from another. However, this does not affect the complexity analysis. Similar to the [proof of linear number of states](#number-of-states), the number of all such states whose suffix is $P$ will not exceed $2\textit{answer}(P)$.
        
        Furthermore, we can remove duplicate positions by ignoring the $\operatorname{firstpos}$ values of cloned nodes. In fact, each occurrence in the subtree of $t$ corresponds exactly to one non-cloned state. Therefore, if we record a flag `is_clone` for each state to indicate whether it was cloned, we can simply ignore the cloned states and only output the $\operatorname{firstpos}$ values of the remaining states.
        
        The following is a rough implementation:
        
        ```cpp
        struct state {
          bool is_clone;
          int first_pos;
          std::vector<int> inv_link;
          // some other variables
        };
        
        // After constructing SAM
        for (int v = 1; v < sz; v++) st[st[v].link].inv_link.push_back(v);
        
        // Output all occurrences
        void output_all_occurrences(int v, int P_length) {
          if (!st[v].is_clone) cout << st[v].first_pos - P_length + 1 << endl;
          for (int u : st[v].inv_link) output_all_occurrences(u, P_length);
        }
        ```

### Shortest Non-occurring String

???+ example "Problem"
    Given a string $S$ and a specific character set, we want to find the shortest string that does not appear in $S$.
    
    ??? note "Solution"
        We perform dynamic programming on the suffix automaton of string $S$.
        
        Assume we have processed a part of the substring and are currently at state $v$. We want to find the minimum number of characters to add to encounter a non-existent transition, and we denote this number at node $v$ as $d_v$.
        
        Calculating $d_v$ is very simple. If there is at least one character in the character set for which there is no transition from $v$, then $d_v = 1$. Otherwise, adding one character is not enough, and we need to find the minimum among all transitions:
        
        $$
        d_{v}=1+\min_{w:(v,w,c)\in \text{SAM}}d_{w}
        $$
        
        The answer to the problem is $d_{t_0}$, and the string can be reconstructed by backtracking through the calculated array $d$.

### Longest Common Substring of Two Strings

???+ example "Problem"
    Given two strings $S$ and $T$, find the longest common substring, where a common substring is defined as a string $X$ that appears as a substring in both $S$ and $T$.
    
    ??? note "Solution"
        We construct a suffix automaton for string $S$.
        
        We now process string $T$. For each prefix, we look for its longest suffix that exists in $S$. In other words, for each position in string $T$, we want to find the length of the longest common substring of $S$ and $T$ ending at this position.
        
        To achieve this, we use two variables: **current state** $v$ and **current length** $l$. These two variables describe the current matched part: its length and the state it corresponds to.
        
        Initially, $v = t_0$ and $l = 0$, meaning the match is an empty string.
        
        Now we describe how to add a character $T_i$ and recalculate the answer:
        
        - If there is a transition from $v$ with character $T_i$, we simply transition and increment $l$ by one.
        - If there is no such transition, we need to shorten the current matched part, which means we need to transition along the suffix link:
        
        $$
        v=\operatorname{link}(v)
        $$
        
        At the same time, we need to shorten the current length. Obviously, we need to set $l$ to $\operatorname{len}(v)$, because the longest string corresponding to the state reached after this suffix link is a substring.
        - If there is still no transition using this character, we continue to repeat moving along suffix links and decreasing $l$ until we find a transition, or reach the initial state $t_0$ and it also has no such transition (this means the character $T_i$ does not appear in $S$ at all, in which case $v = l = 0$).
        
        Obviously, the answer to the problem is the maximum value of all $l$.
        
        The time complexity of this part is $O(|T|)$, because each move either increases $l$ by one or moves between suffix links several times, each time decreasing the value of $l$.
        
        Code implementation:
        
        ```cpp
        string lcs(const string &S, const string &T) {
          sam_init();
          for (int i = 0; i < S.size(); i++) sam_extend(S[i]);
        
          int v = 0, l = 0, best = 0, bestpos = 0;
          for (int i = 0; i < T.size(); i++) {
            while (v && !st[v].next.count(T[i])) {
              v = st[v].link;
              l = st[v].len;
            }
            if (st[v].next.count(T[i])) {
              v = st[v].next[T[i]];
              l++;
            }
            if (l > best) {
              best = l;
              bestpos = i;
            }
          }
          if (best == 0) return "";
          return T.substr(bestpos - best + 1, best);
        }
        ```

Example Problem: [SPOJ Longest Common Substring](https://www.spoj.com/problems/LCS/en/)

### Longest Common Substring of Multiple Strings

???+ example "Problem"
    Given $k$ strings $S_i$. We need to find their longest common substring, i.e., a string $X$ that appears as a substring in every string.
    
    ??? note "Solution 1"
        We concatenate all strings into one long string $T$, separating each string with a unique special character $D_i$ (one character per string):
        
        $$
        T=S_1+D_1+S_2+D_2+\cdots+S_k+D_k.
        $$
        
        Then, construct a Suffix Automaton (SAM) for the string $T$.
        
        Now, we need to find a string in the automaton that exists in all strings $S_i$. We can utilize the added special characters. If $S_j$ contains a substring $X$, then starting from the node $t$ corresponding to substring $X$, there must exist a path reaching $D_j$ without passing through any other special characters $D_1, \cdots, D_{j-1}, D_{j+1}, \cdots, D_k$. For a common substring $X$, such a path must exist for every special character $D_j$.
        
        Therefore, we need to calculate reachability: for each state in the automaton and each character $D_i$, does such a path exist? This can be easily calculated using DFS or BFS and dynamic programming. After this, the answer to the problem is the length of the longest string $\operatorname{longest}(v)$ among all states $v$ that can reach all special characters.
    
    ??? note "Solution 2"
        Let $S_1$ be the **shortest** string, and construct a SAM for it. Using the algorithm for the longest common substring of two strings, calculate the length of the longest common substring between each remaining string and $S_1$. During the matching process, every time a character from string $S_j$ is added, we move along the SAM; thus, we can directly record the **maximum length of the substring of $S_j$ that matches** each state in the SAM during the matching process.
        
        Because during matching, every time we match a state in the SAM, we necessarily match all its ancestor nodes in the suffix link tree, but the matching length information of the ancestor nodes is not updated. Therefore, after completing the matching for string $S_j$, we need to update the suffix links bottom-up, propagating the maximum matching length from child nodes to parent nodes. Note that the maximum matching length recorded by a parent node cannot exceed its own $\operatorname{len}$ value. This gives us the maximum length of the substring of $S_j$ that **actually matches** each state in the SAM of $S_1$.
        
        Finally, we just need to perform this matching for each $S_2, \cdots, S_k$, and then take the minimum of the actual matching lengths recorded for each state in the SAM. This gives the length of the longest common substring of $S_2, \cdots, S_k$ that matches each state. Then, iterate through all states of the SAM and take the maximum value, which is the length of the longest common substring of these $k$ strings.
        
        The time complexity of the algorithm is $O(\sum_i |S_i|)$. Although the SAM of $S_1$ is traversed $k$ times, since $|S_1|$ is the minimum, $k|S_1| \le \sum_i |S_i|$, so the dominant term of the complexity remains the matching process traversing all strings.

Example Problem: [SPOJ Longest Common Substring II](https://www.spoj.com/problems/LCS2/)

## Practice Problems

- [[Template] Suffix Automaton](https://www.luogu.com.cn/problem/P3804)
- [SDOI2016 Generating Spells](https://loj.ac/problem/2033)
- [SPOJ - SUBLEX](https://www.spoj.com/problems/SUBLEX/)
- [TJOI2015 String Theory](https://loj.ac/problem/2102)
- [SPOJ Longest Common Substring](https://www.spoj.com/problems/LCS/en/)
- [SPOJ Longest Common Substring II](https://www.spoj.com/problems/LCS2/)
- [Codeforces 1037H Security](https://codeforces.com/problemset/problem/1037/H)
- [Codeforces 666E Forensic Examination](https://codeforces.com/problemset/problem/666/E)
- [HDU4416 Good Article Good sentence](https://acm.hdu.edu.cn/showproblem.php?pid=4416)
- [HDU4436 str2int](https://acm.hdu.edu.cn/showproblem.php?pid=4436)
- [HDU6583 Typewriter](https://acm.hdu.edu.cn/showproblem.php?pid=6583)
- [Codeforces 235C Cyclical Quest](https://codeforces.com/problemset/problem/235/C)
- [CTSC2012 Familiar Article](https://www.luogu.com.cn/problem/P4022)
- [NOI2018 Your Name](https://uoj.ac/problem/395)

## References

We first provide some of the initial literature related to SAM:

- A. Blumer, J. Blumer, A. Ehrenfeucht, D. Haussler, R. McConnell. Linear Size Finite Automata for the Set of All Subwords of a Word. An Outline of Results. [1983]
- A. Blumer, J. Blumer, A. Ehrenfeucht, D. Haussler. The Smallest Automaton Recognizing the Subwords of a Text. [1984]
- Maxime Crochemore. Optimal Factor Transducers. [1985]
- Maxime Crochemore. Transducers and Repetitions. [1986]
- A. Nerode. Linear automaton transformations. [1958]

In addition, this topic can be found in more recent resources and many books on string algorithms:

- Maxime Crochemore, Wojciech Rytter. Jewels of Stringology. [2002]
- Bill Smyth. Computing Patterns in Strings. [2003]
- Bill Smyth. Methods and Algorithms for String Computing (Russian translation of the previous book). [2006]

Furthermore, there are some other resources:

- "Suffix Automaton", Chen Lijie.
- "Extensions of Suffix Automaton on Tries", Liu Yanyi.
- "Suffix Automaton and Its Applications", Zhang Tianyang.
- <https://www.cnblogs.com/zinthos/p/3899679.html>
- <https://codeforces.com/blog/entry/20861>
- <https://zhuanlan.zhihu.com/p/25948077>

**This page is mainly translated from the blog post [Суффиксный автомат](http://e-maxx.ru/algo/suffix_automata) and its English translation [Suffix Automaton](https://cp-algorithms.com/string/suffix-automaton.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**

[^state-endpos]: The reason why each state must be taken as an $\operatorname{endpos}$ equivalence class is actually due to the Myhill–Nerode theorem mentioned in the next section. Simply put, if two strings $t$ and $u$ have different $\operatorname{endpos}$ sets, they cannot correspond to the same state in the SAM: the path from the same state to the terminal state is always the same, which means the way to reach the end of $s$ by appending characters to the end of $t$ and $u$ is also the same, and this precisely indicates that $t$ and $u$ have the same end positions in string $s$. Conversely, as long as the $\operatorname{endpos}$ sets of two strings $t$ and $u$ are the same, they can be mapped to the same state in the SAM. This is feasible, which is the content of the proof of the Myhill–Nerode theorem, and will not be discussed further here. However, the discussion here at least allows us to believe that the SAM obtained by grouping strings with the same $\operatorname{endpos}$ set into the same state is definitely minimal, because further merging of nodes is impossible.

[^time-complexity]: If you do not use an additional list to record the available transitions for the current state, but instead use an array to store all possible transitions (regardless of whether they exist) and copy them directly when cloning a node, the time complexity is also $O(n\left|\Sigma\right|)$.

[^monotone-loc]: What is not explained in the main text here is whether the position of $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{last})))$ is also monotonically (weakly) increasing in Case 1 and Case 2. Case 1 is easy to verify because after the update $\operatorname{link}(\textit{last})=t_0$, and $\operatorname{link}(\operatorname{link}(\textit{last}))$ is the virtual state $-1$; we can treat the string corresponding to it as an empty string located at the end of the current string, with its position taking the maximum value. In Case 2, the transition is continuous, indicating $\operatorname{longest}(q) = \operatorname{longest}(p)+c$. However, appending a new character to the end of a substring only makes that substring less likely to appear in the string; that is to say, when the end position set of the suffix of string $\operatorname{longest}(p)$ with length $\operatorname{len}(\operatorname{link}(p))$ strictly contains $\operatorname{endpos}(p)$, the end position set of the suffix of string $\operatorname{longest}(q)$ with length $\operatorname{len}(\operatorname{link}(p))+1$ may still be the same as $\operatorname{endpos}(q)$. Therefore, $\operatorname{len}(\operatorname{link}(q))\le\operatorname{len}(\operatorname{link}(p))+1$, which means the starting position of $\operatorname{longest}(\operatorname{link}(p))$ as a suffix of $s$ must not be greater than the starting position of $\operatorname{longest}(\operatorname{link}(q))$ as a suffix of $s+c$. And when the state $p$ is first found such that there exists a transition via $c$, it must have moved at least once, which indicates that the starting position of $\operatorname{longest}(\operatorname{link}(p))$ as a suffix of $s$ is not less than the starting position of $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{last})))$ as a suffix of $s$. Finally, $\operatorname{longest}(\operatorname{link}(q))=\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{cur})))$. This shows that in Case 2, the position of $\operatorname{longest}(\operatorname{link}(\operatorname{link}(\textit{last})))$ is also monotonically (weakly) increasing.
