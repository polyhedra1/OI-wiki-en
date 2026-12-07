## Introduction

???+ note "Introductory Example"
    Suppose there are $10$ students in a class who like mathematics, $15$ who like Chinese, and $21$ who like programming. How many students like at least one of these subjects?

Is it $10+15+21=46$? No, because some students might like both mathematics and Chinese, or Chinese and programming, or even all three.

For convenience, let $A, B,$ and $C$ be the sets of students who like Chinese, mathematics, and programming, respectively. The total number of students is $|A\cup B\cup C|$. As mentioned, if we simply add the sizes of these three sets $|A|, |B|, |C|$, some elements are counted multiple times. Therefore, we must subtract $|A\cap B|, |B\cap C|,$ and $|C\cap A|$. However, this causes a small portion to be subtracted too many times, so we must add back $|A\cap B\cap C|$. That is:

$$
|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|B\cap C|-|C\cap A|+|A\cap B\cap C|
$$

![Inclusion-Exclusion Principle - Venn Diagram Example](./images/incexcp.svg)

Generalizing this to the general case gives us the well-known Principle of Inclusion-Exclusion (PIE).

## Definition

Let $U$ be a set where elements have $n$ different properties, and the $i$-th property is denoted by $P_i$. Let $S_i$ be the set of elements possessing property $P_i$. Then:

$$
\begin{aligned}
\left|\bigcup_{i=1}^{n}S_i\right|=&\sum_{i}|S_i|-\sum_{i<j}|S_i\cap S_j|+\sum_{i<j<k}|S_i\cap S_j\cap S_k|-\cdots\\
&+(-1)^{m-1}\sum_{a_i<a_{i+1} }\left|\bigcap_{i=1}^{m}S_{a_i}\right|+\cdots+(-1)^{n-1}|S_1\cap\cdots\cap S_n|
\end{aligned}
$$

That is:

$$
\left|\bigcup_{i=1}^{n}S_i\right|=\sum_{m=1}^n(-1)^{m-1}\sum_{a_i<a_{i+1} }\left|\bigcap_{i=1}^mS_{a_i}\right|
$$

### Proof

For each element, calculate the number of times it appears using the Binomial Theorem. For an element $x$, suppose it appears in the sets $T_1, T_2, \dots, T_m$. Its total count is:

$$
\begin{aligned}
Cnt=&|\{T_i\}|-|\{T_i\cap T_j|i<j\}|+\cdots+(-1)^{k-1}\left|\left\{\bigcap_{i=1}^{k}T_{a_i}|a_i<a_{i+1}\right\}\right|\\
&+\cdots+(-1)^{m-1}|\{T_1\cap\cdots\cap T_m\}|\\
=&\dbinom{m}{1}-\dbinom{m}{2}+\cdots+(-1)^{m-1}\dbinom{m}{m}\\
=&\dbinom{m}{0}-\sum_{i=0}^m(-1)^i\dbinom{m}{i}\\
=&1-(1-1)^m=1
\end{aligned}
$$

Thus, each element appears exactly once, and the union is formed. Q.E.D.

### Complement

The **union of sets** within a universal set $U$ can be calculated using PIE, while the intersection of sets can be found by subtracting the **union of complements** from the universal set:

$$
\left|\bigcap_{i=1}^{n}S_i\right|=|U|-\left|\bigcup_{i=1}^n\overline{S_i}\right|
$$

The right side can be evaluated using PIE.

Readers familiar with PIE likely know the above; the focus here is on its applications. We will now present three examples of varying difficulty to demonstrate the application of PIE.

## Counting Non-negative Integer Solutions to Indeterminate Equations

???+ note "Counting Non-negative Integer Solutions to Indeterminate Equations"
    Given the indeterminate equation $\sum_{i=1}^nx_i=m$ and $n$ constraints $x_i\leq b_i$, where $m, b_i \in \mathbb{N}$, find the number of non-negative integer solutions.

### Without Constraints

If there are no constraints $x_i\leq b_i$, the number of non-negative integer solutions to $\sum_{i=1}^nx_i=m$ is $\dbinom{m+n-1}{n-1}$.

Brief proof: Stars and Bars method.

This is equivalent to distributing $m$ balls into $n$ boxes, where boxes are allowed to be empty. We add $n-1$ balls to the total, turning the problem into choosing $n-1$ positions out of a sequence of length $m+n-1$ to act as dividers. The number of ways to choose $n-1$ positions from $m+n-1$ is $\dbinom{m+n-1}{n-1}$.

### PIE Model

We abstract the PIE model as follows:

1.  Universal set $U$: Non-negative integer solutions to $\sum_{i=1}^nx_i=m$.
2.  Elements: Variables $x_i$.
3.  Properties: The condition $x_i$ satisfies, i.e., $x_i \leq b_i$.

Goal: The size of the set where all variables satisfy their corresponding properties, i.e., $|\bigcap_{i=1}^nS_i|$.

This can be solved using $\left|\bigcap_{i=1}^{n}S_i\right|=|U|-\left|\bigcup_{i=1}^n\overline{S_i}\right|$. $|U|$ is calculated using combinations, and the latter part is expanded using PIE.

The problem reduces to finding the size of the intersection of some $\overline{S_{a_i}}$. The complement $\overline{S_{a_i}}$ represents the number of solutions where $x_{a_i} \geq b_{a_i}+1$. The intersection represents solutions satisfying these conditions simultaneously. Some variables now have **lower bound constraints**, while others do not.

To eliminate these lower bounds, since we require non-negative integer solutions, we simply **subtract the lower bound** from the total sum $m$. Thus, for:

$$
\left|\bigcap_{a_i<a_{i+1} }^{1\leq i\leq k}\overline{S_{a_i}}\right|
$$

the indeterminate equation becomes:

$$
\sum_{i=1}^nx_i=m-\sum_{i=1}^k(b_{a_i}+1)
$$

This can also be calculated using combinations. The array $a$ of length $k$ corresponds to enumerating subsets.

## HAOI2008 Coin Shopping

???+ note "HAOI2008 Coin Shopping"
    There are 4 types of coins with values $C_i$. Given $n$ queries, each providing the quantity $D_i$ of each coin and a target price $S$, find the number of ways to pay.
    
    $n\leq 10^3, S\leq 10^5$.

Using a knapsack DP approach results in a complexity of $O(4nS)$, which is too slow. The key feature is that there are only four types of coins. Abstractly, we are solving $\sum_{i=1}^4C_ix_i=S$ with $x_i\leq D_i$.

Using the same PIE approach, the property for $x_i$ is $x_i\leq D_i$. Applying the PIE formula, we need to solve:

$$
\sum_{i=1}^4C_ix_i=S-\sum_{i=1}^kC_{a_i}(D_{a_i}+1)
$$

This is an infinite knapsack problem. It can be precomputed, resulting in a total complexity of $O(4S+2^4n)$.

??? note "Reference Implementation"
    ```cpp
    #include <iostream>
    using namespace std;
    constexpr long long S = 1e5 + 5;
    long long c[5], d[5], n, s;
    long long f[S];

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> c[1] >> c[2] >> c[3] >> c[4] >> n;
      f[0] = 1;
      for (long long j = 1; j <= 4; j++)
        for (long long i = 1; i < S; i++)
          if (i >= c[j]) f[i] += f[i - c[j]];  // f[i]: number of ways to make change for amount i
      for (long long k = 1; k <= n; k++) {
        cin >> d[1] >> d[2] >> d[3] >> d[4] >> s;
        long long ans = 0;
        for (long long i = 1; i < 16;
             i++) {  // Inclusion-Exclusion: iterate from 1 to 2^4-1=15 for the 4 item types
          long long m = s, bit = 0;
          for (long long j = 1; j <= 4; j++) {
            if ((i >> (j - 1)) % 2 == 1) {
              m -= (d[j] + 1) * c[j];
              bit++;
            }
          }
          if (m >= 0) ans += (bit % 2 * 2 - 1) * f[m];
        }
        cout << f[s] - ans << '\n';
      }
      return 0;
    }
    ```

## Complete Graph Subgraph Coloring Problem

The previous three problems were direct applications of PIE; this problem requires reverse analysis.

???+ note "Complete Graph Subgraph Coloring Problem"
    A and B like to color graphs (not necessarily connected), with the rule that adjacent nodes must have the same color. For an $n$-order **complete graph** $G=(V,E)$, they define an evaluation function $F(S)$, where $S$ is a non-empty edge set, $\varnothing\neq S\subseteq E$. $F(S)$ is the number of ways to color the graph $G'=(V,S)$ with $m$ colors. Another rule: if $|S|$ is odd, A's score increases by $F(S)$; otherwise, B's score increases by $F(S)$. Find the difference between A's and B's scores.

### Mathematical Form

The algorithm is not immediately obvious, so we first abstract the mathematical form. The score difference is an alternating sum, which can be represented using powers of $-1$. We seek:

$$
Ans=\sum_{\varnothing\neq S\subseteq E}(-1)^{|S|-1}F(S)
$$

### PIE Model

Treat the condition "adjacent nodes must have the same color" as a property. Ignore the coloring rules initially and assume we color the graph with $m$ colors. For a graph $G'=(V,S)$, treat it as an **element**. The property $x_i=x_j$ means nodes $i$ and $j$ have the same color (note: no edge is required between $i$ and $j$).

The **set** corresponding to property $x_i=x_j$ is $Q_{i,j}$, defined as the set of all colorings satisfying this property. The size of the set is the number of such colorings.

Returning to the problem, "adjacent nodes must have the same color" is the intersection of several $Q$ sets. Thus:

$$
F(S)=\left|\bigcap_{(i,j)\in S}Q_{i,j}\right|
$$

The right side represents the number of colorings where every edge $(i,j)$ in $S$ satisfies $x_i=x_j$, which is $F(S)$.

Since PIE does not inherently use binary tuples, we map **all** edges $(i,j)$ to $T=\frac{n(n-1)}{2}$ integers. Map $(i,j)$ to $k$ ($1\leq k\leq T$) and $Q_{i,j}$ to $Q_k$. The property $x_i=x_j$ is defined as $P_k$.

$S$ can be represented as a set of indices $K=\{k_1, k_2, \dots, k_m\}$. $E$ corresponds to the set $M=\{1, 2, \dots, \frac{n(n-1)}{2}\}$. Thus:

$$
F(S)\iff F(\{ {k_i}\})=\left|\bigcap_{k_i}Q_{k_i}\right|
$$

### Reverse Analysis

Expanding the required expression:

$$
\begin{aligned}
Ans &= \sum_{\varnothing\neq K\subseteq M}(-1)^{|K|-1}\left|\bigcap_{k_i\in K}Q_{k_i}\right|\\
    &= \sum_{i}|Q_i|-\sum_{i<j}|Q_i\cap Q_j|+\sum_{i<j<k}|Q_i\cap Q_j\cap Q_k|-\cdots+(-1)^{T-1}\left|\bigcap_{i=1}^TQ_i\right|
\end{aligned}
$$

This is the expanded form of PIE. We reverse the derivation:

$$
Ans=\left|\bigcup_{i=1}^TQ_i\right|
$$

The right side represents the number of colorings where at least one condition from $1 \sim T$ is satisfied, i.e., there exist two nodes with the same color (not necessarily adjacent). The universal set of colorings is $U$, where $|U|=m^n$. The complement is the number of colorings where all nodes have distinct colors, which is $A_m^n=\frac{m!}{(m-n)!}$. Therefore:

$$
Ans=m^n-A_m^n
$$

To solve this, we abstracted the mathematical form, used the definition of $F(S)$ to convert it into set intersections, transformed the expression into the PIE form, and **reversed the derivation** to find the result. This demonstrates the reverse application of PIE.

## Inclusion-Exclusion in Number Theory

The Principle of Inclusion-Exclusion (PIE) can be used to cleverly solve certain number theory problems.

### Counting Pairs with a Given Greatest Common Divisor $k$ using PIE

Consider the following problem:

???+ note "Count pairs with a greatest common divisor of $k$"
    Given $1 \le x, y \le N$, let $f(k)$ be the number of ordered pairs $(x, y)$ such that $\gcd(x, y) = k$. Find the values of $f(1)$ to $f(N)$.

This problem can also be solved using Euler's totient function or Möbius inversion, but neither is as straightforward as PIE.

From PIE, we know that we can first find all pairs that have $k$ as a **common divisor**, and then subtract all pairs that have a multiple of $k$ as a **common divisor**. The remaining pairs are those whose **greatest common divisor** is $k$. That is, $f(k) =$ (number of pairs with $k$ as a common divisor) $-$ (number of pairs with a multiple of $k$ as a common divisor).

Furthermore, we can observe that the number of pairs with a multiple of $k$ as a common divisor is equal to the sum of the number of pairs whose **greatest common divisor** is a multiple of $k$. Thus, we can write the following expression:

$$
f(k)= \lfloor (N/k) \rfloor ^2 - \sum_{i=2}^{i*k \le N} f(i*k)
$$

Since $f(k) = \lfloor (N/k) \rfloor^2$ when $k > N/2$, we can calculate $f(k)$ by iterating backwards from $N$ to $1$. Thus, we have solved the problem using PIE.

```cpp
for (long long k = N; k >= 1; k--) {
  f[k] = (N / k) * (N / k);
  for (long long i = k + k; i <= N; i += k) f[k] -= f[i];
}
```

The time complexity of the above method is $O(\sum_{i=1}^{N} N/i) = O(N \sum_{i=1}^{N} 1/i) = O(N \log N)$.

Here are three related problems for practice:

-   [Luogu P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398)
-   [Luogu P2158 [SDOI2008] Honor Guard](https://www.luogu.com.cn/problem/P2158)
-   [Luogu P1447 [NOI2010] Energy Collection](https://www.luogu.com.cn/problem/P1447)

### Deriving Euler's Totient Function using PIE

Consider the following problem:

???+ note "Euler's Totient Function Formula"
    Find Euler's totient function $\varphi(n)$, where $\varphi(n) = |\{1 \le x \le n \mid \gcd(x, n) = 1\}|$.

Calculating this directly takes $O(n \log n)$, using a linear sieve takes $O(n)$, and Du's sieve takes $O(n^{2/3})$ (though it's overkill to use Du's sieve for an introductory number theory problem). Let's consider deriving the formula for Euler's totient function using PIE.

To determine if two numbers are coprime, first perform prime factorization:

$$
n=\prod_{i=1}^k{p_i}^{c_i}
$$

We require that for any $p_i$, $x$ is not a multiple of $p_i$, i.e., $p_i \nmid x$. Treating this as a property, the corresponding set is $S_i$. Thus, we have:

$$
\varphi(n)=\left|\bigcap_{i=1}^kS_i\right|=|U|-\left|\bigcup_{i=1}^k\overline{S_i}\right|
$$

The size of the universal set is $|U| = n$. $\overline{S_i}$ represents the set where $p_i \mid x$. Clearly, $|\overline{S_i}| = \frac{n}{p_i}$, which leads to:

$$
\left|\bigcap_{a_i<a_{i+1}}\overline{S_{a_i}}\right|=\frac{n}{\prod p_{a_i}}
$$

Therefore, we obtain:

$$
\begin{aligned}
\varphi(n)&=n-\sum_{i}\frac{n}{p_i}+\sum_{i<j}\frac{n}{p_ip_j}-\cdots+(-1)^k\frac{n}{p_1p_2 \cdots p_k}\\
&=n\left(1-\frac{1}{p_1}\right)\left(1-\frac{1}{p_2}\right)\cdots\left(1-\frac{1}{p_k}\right)\\
&=n\prod_{i=1}^k\left(1-\frac{1}{p_i}\right)
\end{aligned}
$$

This is the mathematical representation of Euler's totient function.

## Generalization of the Principle of Inclusion-Exclusion

PIE is often used for counting problems involving sets. For two functions $f(S)$ and $g(S)$ defined on sets, if:

$$
f(S)=\sum_{T\subseteq S}g(T)
$$

Then:

$$
g(S)=\sum_{T\subseteq S}(-1)^{|S|-|T|}f(T)
$$

### Proof

Let's provide a brief proof. We start from the right side of the equation:

$$
\begin{aligned}
&\sum_{T\subseteq S}(-1)^{|S|-|T|}f(T)\\
=&\sum_{T\subseteq S}(-1)^{|S|-|T|}\sum_{Q\subseteq T}g(Q)\\
=&\sum_{Q}g(Q)\sum_{Q\subseteq T\subseteq S}(-1)^{|S|-|T|}\\
\end{aligned}
$$

We observe that the latter summation is independent of $Q$, so we can factor out $Q$:

$$
=\sum_{Q}g(Q)\sum_{T\subseteq (S\setminus Q)}(-1)^{|S\setminus Q|-|T|}
$$

Let $F(P) = \sum_{T \subseteq P} (-1)^{|P| - |T|}$ be a function of set $P$. Simplifying this function:

$$
\begin{aligned}
F(P)&=\sum_{T\subseteq P}(-1)^{|P|-|T|}\\
&=\sum_{i=0}^{|P|}\dbinom{|P|}{i}(-1)^{|P|-i}=\sum_{i=0}^{|P|}\dbinom{|P|}{i}1^i(-1)^{|P|-i}\\
&=(1-1)^{|P|}=0^{|P|}
\end{aligned}
$$

Thus, the value of the original expression is:

$$
\sum_{Q}g(Q)\sum_{T\subseteq (S\setminus Q)}(-1)^{|S\setminus Q|-|T|}=\sum_{Q}g(Q)F(S\setminus Q)=\sum_{Q}g(Q)\cdot 0^{|S\setminus Q|}
$$

Analysis shows that $0^0 = 1$ only when $|S \setminus Q| = 0$, which means $Q = S$, contributing $g(S)$ to the answer. In all other cases, $0^{|S \setminus Q|} = 0$, contributing nothing. Thus, we get:

$$
\sum_{Q}g(Q)\cdot 0^{|S\setminus Q|}=g(S)
$$

In summary, the proof is complete.

### Corollary

This form has a corollary. In a universal set $U$, for functions $f(S)$ and $g(S)$, if:

$$
f(S)=\sum_{S\subseteq T}g(T)
$$

Then:

$$
g(S)=\sum_{S\subseteq T}(-1)^{|T|-|S|}f(T)
$$

This corollary is simply the complement set form, and the proof is similar.

## Counting DAGs

???+ note "Counting DAGs"
    Count the number of labeled Directed Acyclic Graphs (DAGs) with $n$ vertices, modulo $10^9 + 7$, where $n \le 5 \times 10^3$.

### Direct DP

Consider DP: define $f[i, j]$ as the number of DAGs with $i$ vertices having $j$ vertices with an in-degree of $0$. Suppose that after removing these $j$ vertices, $k$ vertices have an in-degree of $0$. Before removal, these $k$ vertices must have had at least one edge connected to the $j$ vertices, resulting in $2^j - 1$ possibilities. The $j$ vertices can have arbitrary edges connected to the remaining vertices, resulting in $2^{i-j-k}$ possibilities. Thus, the equation is:

$$
f[i,j]=\binom{i}{j}\sum_{k=1}^{i-j}(2^j-1)^k2^{(i-j-k)j}f[i-j,k]
$$

The complexity of calculating the above is $O(n^3)$.

### Relaxing Constraints

The definition of the DP above is "exactly $j$ vertices have an in-degree of $0$," which is too strict. We can relax this to "at least $j$ vertices have an in-degree of $0$." Let $f[i]$ be the number of DAGs with $i$ vertices. We can use PIE directly. Consider choosing $j$ vertices; these $j$ vertices can have arbitrary edges connected to the remaining $i-j$ vertices, resulting in $(2^{i-j})^j = 2^{(i-j)j}$ possibilities:

$$
f[i]=\sum_{j=1}^i(-1)^{j-1}\binom{i}{j}2^{(i-j)j}f[i-j]
$$

The complexity of calculating the above is $O(n^2)$.

## Min-Max Inclusion-Exclusion

For a sequence $\{x_i\}$ of length $n$ that satisfies a [total order](../order-theory.md#partially-ordered-sets) and where elements support addition and subtraction, let $S = \{1, 2, 3, \dots, n\}$. Then:

$$
\max_{i\in S}{x_i}=\sum_{T\subseteq S}{(-1)^{|T|-1}\min_{j\in T}{x_j}}
$$

$$
\min_{i\in S}{x_i}=\sum_{T\subseteq S}{(-1)^{|T|-1}\max_{j\in T}{x_j}}
$$

**Proof:** Consider a mapping to the general PIE. For $x \in S$, assume $x$ is the $k$-th smallest element. Define a mapping $f: x \mapsto \{1, 2, \dots, k\}$. This is clearly a bijection.

It is easy to see that for $x, y \in S$, $f(\min(x, y)) = f(x) \cap f(y)$ and $f(\max(x, y)) = f(x) \cup f(y)$. Thus, we obtain:

$$
\begin{aligned}
\left|f\left(\max_{i\in S}{x_i}\right)\right|
&= \left| \bigcup_{i\in S} f(x_i) \right|\\
&= \sum_{T\subseteq S}(-1)^{|T|-1} \left|\bigcap_{j\in T}f(x_j)\right|\\
&= \sum_{T\subseteq S}(-1)^{|T|-1} \left|f\left(\min_{j\in T}{x_j}\right)\right|\\
\end{aligned}
$$

Mapping $|f(\max_{i \in S} x_i)|$ back to $\max_{i \in S} x_i$ (and similarly for $\min$) completes the proof.

You might think this formula is trivial, as the maximum can be found directly. The reason Min-Max PIE is important is that it also holds for expectations:

$$
E\left(\max_{i\in S}{x_i}\right)=\sum_{T\subseteq S}{(-1)^{|T|-1}E\left(\min_{j\in T}{x_j} \right)}
$$

$$
E\left(\min_{i\in S}{x_i}\right)=\sum_{T\subseteq S}{(-1)^{|T|-1}E\left(\max_{j\in T}{x_j} \right)}
$$

**Proof:** Consider a method for calculating expectation:

$$
E\left(\max_{i\in S}{x_i}\right)=\sum_{y}{P(y=x)\max_{j\in S}{y_j}}
$$

where $y$ is a sequence of length $n$.

Apply the previous formula to the $\max$ on the right:

$$
\begin{aligned}E\left(\max_{i\in S}{x_i}\right)&=\sum_{y}{P(y=x)\max_{j\in S}{y_j}}\\
&=\sum_{y}{P(y=x)\sum_{T\subseteq S}{(-1)^{|T|-1}\min_{j\in T}{y_j}}} \end{aligned}
$$

Swap the order of summation:

$$
\begin{aligned}E\left(\max_{i\in S}{x_i}\right)
&=\sum_{y}{P(y=x)\sum_{T\subseteq S}{(-1)^{|T|-1}\min_{j\in T}{y_j}}}\\
&=\sum_{T\subseteq S}{(-1)^{|T|-1}\sum_y{P(y=x)\min_{j\in T}{y_j}}}\\
&=\sum_{T\subseteq S}{(-1)^{|T|-1}E\left(\min_{j\in T}{y_j}\right)} \end{aligned}
$$

The proof for $\min$ is similar.

There is an even stronger version:

$$
\underset{i\in S}{\operatorname{kthmax}{x_i}}=\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}\min_{j\in T}{x_j}}
$$

$$
\underset{i\in S}{\operatorname{kthmin}{x_i}}=\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}\max_{j\in T}{x_j}}
$$

$$
E\left(\underset{i\in S}{\operatorname{kthmax}{x_i}}\right)=\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}E\left(\min_{j\in T}{x_j}\right)}
$$

$$
E\left(\underset{i\in S}{\operatorname{kthmin}{x_i}}\right)=\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}E\left(\max_{j\in T}{x_j}\right)}
$$

Define $\binom{n}{m} = 0$ if $n < m$.

**Proof:** Assume $\forall 1 \le i < n, x_i \le x_{i+1}$. Then:

$$
\begin{aligned}
\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}\min_{j\in T}{x_j}}
&=\sum_{i\in S}{x_i\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}\left[x_i=\min_{j\in T}{x_j} \right]}}\\
&=\sum_{i\in S}{x_i\sum_{j=k}^n{\dbinom {n-i}{j-1}\dbinom {j-1}{k-1}(-1)^{j-k}}}
\end{aligned}
$$

Using the combinatorial identity $\binom{a}{b}\binom{b}{c} = \binom{a}{c}\binom{a-c}{b-c}$, we have:

$$
\begin{aligned}
\sum_{T\subseteq S}{(-1)^{|T|-k}\dbinom {|T|-1}{k-1}\min_{j\in T}{x_j}}
&=\sum_{i\in S}{x_i\sum_{j=k}^n{\dbinom {n-i}{j-1}\dbinom {j-1}{k-1}(-1)^{j-k}}}\\
&=\sum_{i\in S}{x_i\sum_{j=k}^n{\dbinom {n-i}{k-1}\dbinom {n-i-k+1}{j-k}(-1)^{j-k}}}\\
&=\sum_{i\in S}{\dbinom {n-i}{k-1}x_i\sum_{j=k}^n{\dbinom {n-i-k+1}{j-k}(-1)^{j-k}}}\\
&=\sum_{i\in S}{\dbinom {n-i}{k-1}x_i\sum_{j=0}^{n-i-k+1}{\dbinom {n-i-k+1}j(-1)^{j}}}
\end{aligned}
$$

When $i = n - k + 1$:

$$
\dbinom {n-i}{k-1}\sum_{j=0}^{n-i-k+1}{\dbinom {n-i-k+1}j(-1)^{j}}=1
$$

Otherwise:

$$
\dbinom {n-i}{k-1}\sum_{j=0}^{n-i-k+1}{\dbinom {n-i-k+1}j(-1)^{j}}=0
$$

Therefore:

$$
\sum_{i\in S}{\dbinom {n-i}{k-1}x_i\sum_{j=0}^{n-i-k+1}{\dbinom {n-i-k+1}j(-1)^{j}}}=\underset{i\in S}{\operatorname{kthmax}}{x_i}
$$

The other three are similar.

The proof is complete.

Based on Min-Max PIE, we can also derive the following:

$$
\underset{i\in S}{\operatorname{lcm}}{x_i}=\prod_{T\subseteq S}{\left(\gcd_{j\in T}{x_j} \right)^{(-1)^{|T|-1}}}
$$

Since $\operatorname{lcm}, \gcd, a^1, a^{-1}$ correspond to $\max, \min, +, -$ respectively, this is equivalent to performing Min-Max PIE on the exponents, which is naturally correct.

## PKUWC2018 Random Walk

???+ note "[PKUWC2018 Random Walk](https://loj.ac/problem/2542)"
    Given a tree with $n$ nodes, you start at node $x$. In each step, you move to an adjacent node chosen uniformly at random.
    
    There are $Q$ queries. Each query provides a set $S$. Calculate the expected number of steps to visit all nodes in set $S$ at least once, starting from $x$.
    
    Specifically, we assume that the starting node $x$ has already been visited once.
    
    The result should be modulo $998244353$.
    
    $1\le n\le 18, 1\le Q\le 5000, 1\le |S|\le n$.

The expected number of steps is the expected time of the walk. Let $x_i$ be the random variable representing the first time node $i$ is visited. We want to find:

$$
E\left(\max_{i\in S}x_i\right)
$$

Using the Min-Max Inclusion-Exclusion Principle, we get:

$$
E\left(\max_{i\in S}x_i\right)
=E\left(\sum_{T\subseteq S}(-1)^{|T|-1}\min_{i\in T}x_i\right)
=\sum_{T\subseteq S}(-1)^{|T|-1}E\left(\min_{i\in T}x_i\right)
$$

For a set $T \subseteq [n]$, consider calculating $F(T) = E(\min_{i\in T} x_i)$.

The meaning of $E(\min_{i\in T} x_i)$ is the expected time to reach any node in $T$ for the first time. Let $f(i)$ be the expected time to reach some node in $T$ starting from node $i$.

- For $i \in T$, $f(i) = 0$.
- For $i \notin T$, $f(i) = 1 + \frac{1}{\text{deg}(i)} \sum_{(i,j)\in E} f(j)$.

If we use Gaussian elimination directly, the complexity is $O(n^3)$. Calculating $F(T)$ for all $T$ would result in a total complexity of $O(2^n n^3)$, which is unacceptable. We use the tree elimination technique.

Let the root be node $1$, and let $p_u$ be the parent of node $u$. For a leaf node $i$, $f(i)$ only depends on its parent (or $f(i)=0$, which is even simpler). Therefore, we can express $f(i)$ in the form $f(i) = A_i + B_i f(p_i)$, where $A_i$ and $B_i$ can be calculated quickly.

For a non-leaf node $i$, consider its children $j_1, \dots, j_k$. Since $f(j_e) = A_{j_e} + B_{j_e} f(i)$, we have:

$$
f(i)=1+\frac{1}{\deg(i)}\sum_{e=1}^k\left(A_{j_e}+B_{j_e}f(i)\right)+\frac{f(p_i)}{\deg(i)}
$$

Rearranging this, we get:

$$
f(i)=\frac{\deg(i)+\sum_{e=1}^kA_{j_e}}{\deg(i)-\sum_{e=1}^kB_{j_e}}+
\frac{f(p_i)}{\deg(i)-\sum_{e=1}^kB_{j_e}}
$$

Thus, we have expressed $f(i)$ in the form $A_i + B_i f(p_i)$. This can be propagated up to the root. Since the root has no parent, we have:

$$
f(1)=\frac{\deg(1)+\sum_{e=1}^kA_{j_e}}{\deg(1)-\sum_{e=1}^kB_{j_e}}
$$

Solving this equation gives us $f(1)$, and we can then propagate downwards to find $f(i)$ for all nodes. Thus, $F(T) = f(x)$. The time complexity is $O(n)$.

This allows us to calculate $F(T)$ for every $T$ in $O(2^n n)$ time.

Returning to the inclusion-exclusion part, we know $E(\max_{i\in S} x_i) = \sum_{T\subseteq S} (-1)^{|T|-1} F(T)$.

Let $F'(T) = (-1)^{|T|-1} F(T)$. Then $E(\max_{i\in S} x_i) = \sum_{T\subseteq S} F'(T)$. We can use FMT (also known as Subset Sum, or FWT) to calculate $E(\max_{i\in S} x_i)$ for every $S$ in $O(2^n n)$ time, allowing us to answer each query in $O(1)$.

### Practice Problems

- [ABC331 - G - Collect Them All](https://atcoder.jp/contests/abc331/tasks/abc331_g)
- [Luogu P4707 Return to the World](https://www.luogu.com.cn/problem/P4707)

## References

[A Brief Exploration of the Inclusion-Exclusion Principle - Wang Di](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2013%E8%AE%BA%E6%96%87%E9%9B%86.pdf), 2013 Chinese National Team Candidate Papers.

[Series of Problems on Counting Labeled DAGs - Cyhlnj](https://www.cnblogs.com/cjoieryl/p/10078167.html)

[Total Order - Wikipedia](https://en.wikipedia.org/wiki/Total_order)
