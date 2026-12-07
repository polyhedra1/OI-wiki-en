## Definition

A Palindromic Tree (EER Tree, also known as a eertree or palindrome automaton) is an efficient data structure that can store all distinct palindromic substrings of a given string. It was originally introduced by Mikhail Rubinchik and Arseny M. Shur in 2015. Inspired by suffix trees and other string suffix data structures, a palindromic tree can be used to solve a series of problems involving palindromic strings simply and efficiently.

## Structure

A palindromic tree looks roughly like this:

![](./images/pam-1.svg)

Similar to other automata, a palindromic tree consists of transition edges and suffix links (fail pointers), where each node represents a palindromic substring.

Because the lengths of palindromic strings can be either odd or even, we could insert a character not present in the alphabet (such as `#`) as a delimiter—similar to Manacher's algorithm—to make the lengths of all palindromic strings odd. However, this is overly cumbersome. Is there a better way?

Naturally, yes. The better approach is to build two trees: the nodes in one tree correspond to palindromic substrings of odd lengths, while the nodes in the other tree correspond to palindromic substrings of even lengths.

Like other automata, the fail pointer of a node points to the node corresponding to the longest palindromic suffix of the palindromic string represented by the current node. However, the transition edges do not simply represent appending a character to the back of the palindromic string; instead, they represent adding the same character to both the front and the back of the palindromic string represented by the original node (which is easily understood, as we must ensure the result remains a palindrome).

We also need to maintain the length `len` of the palindromic substring corresponding to each node. This information guarantees that we can construct the palindromic tree easily.

## Construction

A palindromic tree has two initial states, representing palindromic strings of lengths $-1$ and $0$ respectively. We can call them the odd root and the even root. They do not represent any actual substrings and exist solely as initial states, which is conceptually similar to the root nodes of other automata.

The fail pointer of the even root points to the odd root, while we do not care about the fail pointer of the odd root because the odd root can never mismatch (the next state transitioned from the odd root has length $1$, i.e., a single character, which is always a palindromic substring).

Similar to the Suffix Automaton, we construct the palindromic tree incrementally.

Consider building the palindromic tree for the first $p-1$ characters, and then adding the character at position $p$ in the original string.

We start from the node corresponding to the longest palindromic substring ending with the previous character, and continuously walk along the fail pointers until we find a node that satisfies $s_{p} = s_{p - \text{len} - 1}$, meaning that the character immediately preceding the palindromic substring represented by this node is the same as the character to be added.

Here is the diagram from the paper:

![](./images/pam-2.svg)

Following the fail pointers to find the node corresponding to $A$, and then adding `X` on both sides, we obtain the current palindromic string (i.e., `XAX`). Clearly, this node is the tree node corresponding to the longest palindromic substring ending at $p$. (At the same time, this is where the length $-1$ node shows its advantage: if no `X` satisfies the condition, we match $s_p = s_p$ at the same position, which naturally yields the node representing the character `X`.) If this node does not exist, we need to create a new one.

Then we also need to find the fail pointer for the newly created node. The specific method is similar to the process above: continuously jump the fail pointers starting from `A` to find the longest palindromic suffix `XBX` of `XAX`, and set the corresponding node as the target pointed to by the fail pointer.

Clearly, this node does not need to be newly created. The first $\text{len}_B$ characters and the last $\text{len}_B$ characters of $A$ are both $B$, and both ends of the first $\text{len}_B$ characters are `X` according to the palindrome correspondence. Since the back is also designated as `X`, the node `XBX` must already be included.

If the fail matching fails, we link it to the node of length $0$, which is clearly feasible (as this is a suffix of all nodes).

## Proof of Linear Number of States

### Theorem

For a string $s$, the number of its distinct palindromic substrings is at most $|s|$.

### Proof

Consider using mathematical induction.

-   When $|s| = 1$, $s$ has only one character and also only one substring, and this substring is a palindrome, so the statement holds.

-   When $|s| > 1$, let $t = sc$, where $t$ represents the string formed by appending a character $c$ to the end of $s$. Assume the statement holds for string $s$. Consider the palindromic substrings ending with the last character $c$, and assume their left endpoints sorted in ascending order are $l_1, l_2, \dots, l_k$. Since $t[l_1..|t|]$ is a palindrome, for all positions $l_1 \le p \le |t|$, we have $t[p..|t|] = t[l_1..l_1+|t|-p]$. Therefore, for $1 < i \le k$, $t[l_i..|t|]$ has already appeared in $t[1..|t|-1]$. Consequently, each time a character is added, the number of distinct palindromic substrings increases by at most $1$.

By mathematical induction, the theorem holds.

Thus, the number of states in the palindromic tree is $O(|s|)$. For each state, it actually represents only one distinct palindromic substring, meaning the state transitioning to it is unique; hence the total number of transitions is also $O(|s|)$.

## Proof of Correctness

Taking the diagram above as an example, when we add the current character `X`, by the proof of linear states, we only need to find the longest palindromic suffix containing the last character `X`, which is `XAX`. We then continue to find the longest palindromic suffix `XBX` of `XAX` and establish the suffix link. The state corresponding to `XBX` has already appeared in the palindromic tree, and the palindromic suffixes containing the last character are `XAX`, `XBX` itself, and all ancestors of its corresponding state on the fail tree.

For constructing the palindromic tree of $s$, let $n = |s|$. Obviously, all operations other than jumping fail pointers take $O(n)$ time.

When adding a character, based on the previous state, each fail jump decreases the depth of the corresponding node in the fail tree by $1$. Connecting the fail pointer only increases the depth by $1$ (except when the fail pointer is $0$ (i.e., reaching $-1$ to match), where the depth effectively increases by $+2$ relative to $-1$).

Since we only add $n$ characters, we will only add to the depth $n$ times, and jump fail pointers at most $2n$ times.

Therefore, the time complexity of constructing the palindromic tree for $s$ is $O(|s|)$.

## Applications

### Number of Distinct Palindromic Substrings

From the proof of linear states, it is easy to see that the number of distinct palindromic substrings of a string equals the number of states in the palindromic tree (excluding the odd and even root states).

### Occurrences of Palindromic Substrings

Build the palindromic tree and use a method similar to suffix automata to count the occurrences.

Since nodes are inserted in topological order during the construction of the palindromic tree, we only need to iterate through all states in reverse order, adding the occurrence count of the current state to the occurrence count of the state corresponding to its fail pointer.

Example Problem: [Luogu P3649 [APIO2014] Palindromes](https://www.luogu.com.cn/problem/P3649)

Define the existence value of a substring of $s$ as the number of occurrences of this substring in $s$ multiplied by its length. Given a string $s$, find the maximum existence value among all palindromic substrings.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    #include <string>
    using namespace std;
    constexpr int MAXN = 300000 + 5;

    namespace pam {
    int sz, tot, last;
    int cnt[MAXN], ch[MAXN][26], len[MAXN], fail[MAXN];
    char s[MAXN];

    int node(int l) {  // Create a new node of length l
      sz++;
      memset(ch[sz], 0, sizeof(ch[sz]));
      len[sz] = l;
      fail[sz] = cnt[sz] = 0;
      return sz;
    }

    void clear() {  // Initialize
      sz = -1;
      last = 0;
      s[tot = 0] = '$';
      node(0);
      node(-1);
      fail[0] = 1;
    }

    int getfail(int x) {  // Find suffix palindrome
      while (s[tot - len[x] - 1] != s[tot]) x = fail[x];
      return x;
    }

    void insert(char c) {  // Build the tree
      s[++tot] = c;
      int now = getfail(last);
      if (!ch[now][c - 'a']) {
        int x = node(len[now] + 2);
        fail[x] = ch[getfail(fail[now])][c - 'a'];
        ch[now][c - 'a'] = x;
      }
      last = ch[now][c - 'a'];
      cnt[last]++;
    }

    long long solve() {
      long long ans = 0;
      for (int i = sz; i >= 0; i--) {
        cnt[fail[i]] += cnt[i];
      }
      for (int i = 1; i <= sz; i++) {  // Update the answer
        ans = max(ans, 1ll * len[i] * cnt[i]);
      }
      return ans;
    }
    }  // namespace pam

    string s;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      pam::clear();
      cin >> s;
      for (int i = 0; i < s.size(); i++) {
        pam::insert(s[i]);
      }
      cout << pam::solve() << '\n';
      return 0;
    }
    ```

### Minimum Palindromic Partition

> Given a string $s (1 \le |s| \le 10^5)$, find the minimum $k$ such that there exist $s_1, s_2, \dots, s_k$ satisfying that each $s_i (1 \le i \le k)$ is a palindromic string, and the string obtained by concatenating $s_1, s_2, \dots, s_k$ in order equals $s$.

Consider dynamic programming. Let $dp[i]$ denote the minimum partition count for the prefix of $s$ of length $i$. The transition only needs to enumerate all palindromic strings ending at the $i$-th character:

$$
dp[i]=1+\min_{ s[j+1..i] \text{ is a palindrome} } dp[j]
$$

Since a string can have up to $O(n^2)$ palindromic substrings, the time complexity of the above algorithm is $O(n^2)$, which is unacceptable. To optimize the transition process, some lemmas are given below.

Let the prefix of string $s$ of length $i$ be $\text{pre}(s, i)$, and the suffix of length $i$ be $\text{suf}(s, i)$.

Period: If $0 < p \le |s|$ and $\forall 1 \le i \le |s|-p, s[i] = s[i+p]$, then $p$ is called a period of $s$.

Border: If $0 \le r < |s|$ and $\text{pre}(s, r) = \text{suf}(s, r)$, then $\text{pre}(s, r)$ is called a border of $s$.

Relationship between period and border: $t$ is a border of $s$ if and only if $|s| - |t|$ is a period of $s$.

???+ note "Proof"
    If $t$ is a border of $s$, then $\text{pre}(s, |t|) = \text{suf}(s, |t|)$. Therefore, $\forall 1 \le i \le |t|, s[i] = s[|s| - |t| + i]$, so $|s| - |t|$ is a period of $s$.
    
    If $|s| - |t|$ is a period of $s$, then $\forall 1 \le i \le |s| - (|s| - |t|) = |t|, s[i] = s[|s| - |t| + i]$, so $\text{pre}(s, |t|) = \text{suf}(s, |t|)$, which means $t$ is a border of $s$.

#### Lemma 1

$t$ is a suffix of the palindromic string $s$. $t$ is a border of $s$ if and only if $t$ is a palindrome.

???+ note "Proof"
    For $1 \le i \le |t|$, since $s$ and $t$ are palindromes, we have $s[i] = s[|s| - i + 1] = s[|s| - |t| + i]$, so $t$ is a border of $s$.
    
    For $1 \le i \le |t|$, since $t$ is a border of $s$, we have $s[i] = s[|s| - |t| + i]$. Since $s$ is a palindrome, we have $s[i] = s[|s| - i + 1]$, thus $s[|s| - i + 1] = s[|s| - |t| + i]$, so $t$ is a palindrome.

In the diagram below, positions of the same color represent identical characters.

![](./images/pam-3.svg)

#### Lemma 2

$t$ is a border of string $s$ ($|s| \le 2|t|$). $s$ is a palindrome if and only if $t$ is a palindrome.

???+ note "Proof"
    If $s$ is a palindrome, by Lemma 1, $t$ is also a palindrome.
    
    If $t$ is a palindrome, since $t$ is a border of $s$, $\forall 1 \le i \le |t|, s[i] = s[|s| - |t| + i] = s[|s| - i + 1]$. Because $|s| \le 2|t|$, $s$ is also a palindrome.

#### Lemma 3

$t$ is a border of the palindromic string $s$, then $|s| - |t|$ is a period of $s$. Furthermore, $|s| - |t|$ is the minimum period of $s$ if and only if $t$ is the longest proper palindromic suffix of $s$.

#### Lemma 4

$x$ is a palindrome, $y$ is the longest proper palindromic suffix of $x$, and $z$ is the longest proper palindromic suffix of $y$. Let $u$ and $v$ be strings satisfying $x = uy$ and $y = vz$ respectively. Then the following three properties hold:

1.  $|u| \ge |v|$;

2.  If $|u| > |v|$, then $|u| > |z|$;

3.  If $|u| = |v|$, then $u = v$.

![](./images/pam-4.svg)

???+ note "Proof"
    1.  By the corollary of Lemma 3, $|u| = |x| - |y|$ is the minimum period of $x$, and $|v| = |y| - |z|$ is the minimum period of $y$. Consider proof by contradiction: suppose $|u| < |v|$. Since $y$ is a suffix of $x$, $|u|$ is both a period of $x$ and a period of $y$, but $|v|$ is the minimum period of $y$, which is a contradiction. Therefore, $|u| \ge |v|$.
    2.  Since $y$ is a border of $x$, $v$ is a prefix of $x$. Let string $w$ satisfy $x = vw$ (as shown in the diagram below), where $z$ is a border of $w$. Consider proof by contradiction: suppose $|u| \le |z|$, then $|zu| \le 2|z|$. By Lemma 2, $w$ is a palindrome, and by Lemma 1, $w$ is a border of $x$. Also, since $|u| > |v|$, we have $|w| > |y|$, which is a contradiction. Therefore, $|u| > |z|$.
    3.  Both $u$ and $v$ are prefixes of $x$, and $|u| = |v|$, so $u = v$.
    
    ![](./images/pam-5.svg)

#### Corollary

All palindromic suffixes of $s$, when sorted by length, can be partitioned into $\log |s|$ arithmetic progressions.

???+ note "Proof"
    Let the lengths of all palindromic suffixes of $s$ sorted from smallest to largest be $l_1, l_2, \dots, l_k$. For any $2 \le i \le k-1$, if $l_i - l_{i-1} = l_{i+1} - l_i$, then $l_{i-1}, l_i, l_{i+1}$ form an arithmetic progression. Otherwise, $l_i - l_{i-1} \neq l_{i+1} - l_i$. By Lemma 4, we have $l_{i+1} - l_i > l_i - l_{i-1}$, and $l_{i+1} - l_i > l_{i-1}$, meaning $l_{i+1} > 2l_{i-1}$. Therefore, whenever the difference in length between two adjacent pairs of palindromic suffixes changes, the maximum length at least doubles relative to the minimum length. Obviously, length doubling can occur at most $O(\log |s|)$ times, which means the lengths of the palindromic suffixes of $s$ can be partitioned into $\log |s|$ arithmetic progressions.

This corollary can also be proved by using the Weak Periodicity Lemma, classifying all borders of the longest palindromic suffix of $s$ by length $x$ into intervals $x \in [2^0, 2^1), [2^1, 2^2), \dots, [2^k, n)$, and considering the longest border in each of these $\log |s|$ groups. For detailed proofs, refer to Jin Ce's "Selected Lectures on String Algorithms" and Chen Sunli's 2019 IOI National Candidate Team Paper "Algorithms Related to Substring Period Query Problems and Their Applications".

With this conclusion, we can now consider how to optimize the DP transitions.

#### Optimization

Each node $u$ on the palindromic tree needs to maintain two additional pieces of information: $\text{diff}[u]$ and $\text{slink}[u]$. $\text{diff}[u]$ represents the length difference between the palindromic string represented by node $u$ and that represented by $\text{fail}[u]$, i.e., $\text{len}[u] - \text{len}[\text{fail}[u]]$. $\text{slink}[u]$ represents the first node $v$ reached by repeatedly climbing up the fail pointers from $u$ such that $\text{diff}[v] \neq \text{diff}[u]$, which is the node with the shortest length in the arithmetic progression containing $u$.

According to the proven conclusion above, if we climb up via $\text{slink}$ pointers, when adding one character at a time, we only need to climb up $O(\log |s|)$ times. Therefore, we can consider recording the sum of DP values (which refers to $\min$ in the original problem) for all palindromic strings represented by an arithmetic progression onto the node corresponding to the longest one.

Let $g[v]$ denote the sum of DP values for the arithmetic progression where $v$ is the longest node. Then $g[v] = \sum_{\text{slink}[x] = \text{slink}[v]} dp[i - \text{len}[x]]$, where $i$ is the currently enumerated index.

Now let us consider how to update the $g$ array and the $dp$ array. Taking the diagram below as an example, suppose we are currently enumerating the $i$-th character, and the corresponding node on the palindromic tree is $x$. $g[x]$ is the sum of DP values at the three orange positions (the shortest palindrome $\text{slink}[x]$ is counted in the next arithmetic progression). The last occurrence position of $\text{fail}[x]$ is $i - \text{diff}[x]$ (ending at $i - \text{diff}[x]$), and the DP values included in $g[\text{fail}[x]]$ are at the blue positions. Therefore, $g[x]$ is actually equal to the sum of $g[\text{fail}[x]]$ and the DP value at one extra position, which is $i - (\text{len}[\text{slink}[x]] + \text{diff}[x])$. Finally, use $g[x]$ to update $dp[i]$. The contribution of this part of the arithmetic progression is now calculated; continuously jumping $\text{slink}[x]$ and repeating this process completes the step. For specific implementation details, refer to the example code.

![](./images/pam-6.svg)

Finally, the correctness of the above approach relies on: if $x$ and $\text{fail}[x]$ belong to the same arithmetic progression, then the last occurrence position of $\text{fail}[x]$ is $i - \text{diff}[x]$.

???+ note "Proof"
    According to Lemma 1, $\text{fail}[x]$ is a border of $x$, so it appears at $i - \text{diff}[x]$.
    
    Suppose $\text{fail}[x]$ appears at some position $j$ within $(i - \text{diff}[x], i)$. Since $x$ and $\text{fail}[x]$ belong to the same arithmetic progression, $2|\text{fail}[x]| \ge |x|$. The extra $\text{fail}[x]$ overlaps with the $\text{fail}[x]$ at $i - \text{diff}[x]$. Let the overlap be $w$, and let string $u$ satisfy $uw = \text{fail}[x]$. Using a method similar to Lemma 1, one can prove that $w$ is a palindrome. Meanwhile, the prefix $s[i - \text{len}[x] + 1..j] = uwu$ of $x$ is also a palindrome, which contradicts the fact that $\text{fail}[x]$ is the longest palindromic prefix (suffix) of $x$.

Example Problem: [Codeforces 932G Palindrome Partition](https://codeforces.com/problemset/problem/932/G)

Given a string $s$, require partitioning $s$ into $t_1, t_2, \dots, t_k$, where $k$ is even, and $t_i = t_{k-i+1}$. Find the number of such partition schemes.

??? note "Solution"
    Construct string $t = s[0]s[n-1]s[1]s[n-2]s[2]s[n-3] \dots s[n/2-1]s[n/2]$. The problem is equivalent to finding the number of even palindromic partitions for $t$. Modify the above transition equation into a summation form and update the $dp$ array only at even positions. Time complexity $O(n \log n)$, space complexity $O(n)$.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <string>
    using namespace std;
    using ll = long long;
    constexpr int mod = 1e9 + 7;
    constexpr int MAXN = 1000000 + 5;

    int add(int x, int y) {
      x += y;
      return x >= mod ? x -= mod : x;
    }

    namespace pam {
    int sz, tot, last;
    int ch[MAXN][26], len[MAXN], fail[MAXN];
    int cnt[MAXN], dep[MAXN], dif[MAXN], slink[MAXN];
    char s[MAXN];

    int node(int l) {  // Create a new node of length l
      sz++;
      memset(ch[sz], 0, sizeof(ch[sz]));
      len[sz] = l;
      fail[sz] = 0;
      cnt[sz] = 0;
      dep[sz] = 0;
      return sz;
    }

    void clear() {  // Initialize
      sz = -1;
      last = 0;
      s[tot = 0] = '$';
      node(0);
      node(-1);
      fail[0] = 1;
    }

    int getfail(int x) {  // Find the suffix palindrome
      while (s[tot - len[x] - 1] != s[tot]) x = fail[x];
      return x;
    }

    void insert(char c) {  // Build the tree
      s[++tot] = c;
      int now = getfail(last);
      if (!ch[now][c - 'a']) {
        int x = node(len[now] + 2);
        fail[x] = ch[getfail(fail[now])][c - 'a'];
        dep[x] = dep[fail[x]] + 1;
        ch[now][c - 'a'] = x;
        dif[x] = len[x] - len[fail[x]];
        if (dif[x] == dif[fail[x]])
          slink[x] = slink[fail[x]];
        else
          slink[x] = fail[x];
      }
      last = ch[now][c - 'a'];
      cnt[last]++;
    }
    }  // namespace pam

    using pam::dif;
    using pam::fail;
    using pam::len;
    using pam::slink;
    int n, dp[MAXN], g[MAXN];
    string s;
    char t[MAXN];

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      pam::clear();
      cin >> s;
      n = s.size();
      s = " " + s;
      for (int i = 1, j = 0; i <= n; i++) t[++j] = s[i], t[++j] = s[n - i + 1];
      dp[0] = 1;
      for (int i = 1; i <= n; i++) {
        pam::insert(t[i]);
        for (int x = pam::last; x > 1; x = slink[x]) {
          g[x] = dp[i - len[slink[x]] - dif[x]];
          if (dif[x] == dif[fail[x]]) g[x] = add(g[x], g[fail[x]]);
          if (i % 2 == 0) dp[i] = add(dp[i], g[x]);  // Update the dp array at even positions
        }
      }
      cout << dp[n];
      return 0;
    }
    ```

## Example Problems

-   [Longest Double Palindromic String](https://www.luogu.com.cn/problem/P4555)

-   [Cheerleader Rehearsal](https://www.luogu.com.cn/problem/P1659)

-   [「SHOI2011」Double Palindrome](https://www.luogu.com.cn/problem/P4287)

-   [HDU 5421 Victor and String](https://acm.hdu.edu.cn/showproblem.php?pid=5421)

-   [CodeChef Palindromeness](https://www.codechef.com/LTIME23/problems/PALPROB)

## References

-   [EERTREE: An Efficient Data Structure for Processing Palindromes in Strings](https://arxiv.org/pdf/1506.04862)

-   [Palindromic tree](http://adilet.org/blog/palindromic-tree/)

-   Palindromic Tree and Its Applications, Weng Wentao, 2017 IOI National Training Team Papers

-   Related Algorithms and Applications for Substring Period Query Problems, Chen Sunli, 2019 IOI National Training Team Papers

-   Selected Topics in String Algorithms, Jin Ce

-   [A bit more about palindromes](https://codeforces.com/blog/entry/19193)

-   [A Subquadratic Algorithm for Minimum Palindromic Factorization](https://arxiv.org/pdf/1403.2431.pdf)
