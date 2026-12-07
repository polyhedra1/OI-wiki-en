## Tandem Repetitions

### Definition

Given a string $s$ of length $n$.

A string formed by concatenating a string with itself is called a **tandem repetition**. To be precise, we refer to the repeated string as the "base string." In other words, a tandem repetition corresponds to a pair of indices $(i, j)$ such that $s[i \dots j]$ is the concatenation of two identical strings.

Your goal is to find all tandem repetitions in a given string $s$, or to solve a simpler problem: find any tandem repetition or the longest one.

The algorithm described below was proposed by Michael Main and Richard J. Lorentz in 1982.

???+ note "Convention"
    All string indices in this article are 0-based.
    
    In the following, let $\overline{s}$ denote the reverse of $s$. For example, $\overline{\tt abc} = \tt cba$.

### Explanation

Consider the string $\tt acababaee$. This string contains three tandem repetitions:

-   $s[2 \dots 5] = \tt abab$
-   $s[3 \dots 6] = \tt baba$
-   $s[7 \dots 8] = \tt ee$

Here is another example. Consider the string $\tt abaaba$. This string has only two tandem repetitions:

-   $s[0 \dots 5] = \tt abaaba$
-   $s[2 \dots 3] = \tt aa$

### Number of Tandem Repetitions

A string of length $n$ can have up to $O(n^2)$ tandem repetitions. An obvious example is a string consisting of $n$ identical characters, where every substring of even length is a tandem repetition. In most cases, strings with small periods have many tandem repetitions.

However, this does not prevent us from calculating the number of tandem repetitions in $O(n \log n)$ time. This is because the algorithm represents tandem repetitions in a compressed form, allowing us to group multiple repetitions together.

Here are some interesting conclusions regarding the number of tandem repetitions:

-   If the base string of a tandem repetition is not itself a tandem repetition, we call it a **primitive repetition**. It can be proven that there are at most $O(n \log n)$ primitive repetitions.
-   If we represent tandem repetitions using Crochemore triples $(i, p, r)$, where $i$ is the starting position, $p$ is the length of a period (note: not necessarily the length of the base string!), and $r$ is the number of times this period repeats, then all tandem repetitions of a string can be represented by $O(n \log n)$ Crochemore triples.
-   Fibonacci strings are defined as follows:

$$
\begin{align} t_0 &= a, \\ t_1 &= b, \\ t_i &= t_{i-1} + t_{i-2}, \end{align}
$$

It can be observed that Fibonacci strings are highly periodic. For a Fibonacci string $t_i$ of length $f_i$, even with Crochemore triple compression, there are $O(f_i \log f_i)$ triples. The number of primitive repetitions is also $O(f_i \log f_i)$.

## Main–Lorentz Algorithm

### Explanation

The core idea of the Main–Lorentz algorithm is **divide and conquer**.

The algorithm splits the string into left and right halves. It first calculates the number of tandem repetitions contained entirely within the left half (or the right half), and then calculates those that start in the left half and end in the right half. (In the following, we call these **crossing repetitions**.)

Calculating the number of crossing repetitions is the key point of the Main–Lorentz algorithm, which we will discuss in detail below.

### Algorithm

#### Finding Crossing Repetitions

Let the left part of the string be $u$ and the right part be $v$. Then $s = u + v$, where the lengths of $u$ and $v$ are approximately half the length of $s$.

For any tandem repetition, consider its middle character. Here, we define the middle character as the first character of the right half of the repetition. In other words, if $s[i \dots j]$ is a tandem repetition, its middle character is $s[(i + j + 1)/2]$. If the middle character of a tandem repetition is in $u$, we call the repetition **left-biased**; otherwise, we call it **right-biased**.

Next, we will discuss how to find all left-biased repetitions.

Let the length of a left-biased repetition be $2l$. Consider the first character of the repetition that falls into $v$ (i.e., $s[|u|]$). This character must match some character $u[\textit{cntr}]$ in $u$.

By fixing $\textit{cntr}$, we look for all qualifying repetitions. For example: for the string $\tt c \; \underset{\textit{cntr}}{a} \; c \; | \; a \; d \; a$ (where $\tt |$ is used to distinguish the left and right parts), fixing $cntr = 1$ yields the repetition $\tt caca$.

Clearly, once we fix $\textit{cntr}$, we also fix the value of $l$. Once we know how to find all such repetitions, we can iterate $\textit{cntr}$ from $0$ to $|u| - 1$ and find all qualifying repetitions.

#### Determining Left-Biased Repetitions

Even after fixing $\textit{cntr}$, there may be multiple qualifying repetitions. How do we find all of them?

Consider the string $\tt abcabcac$ and the repetition $\overbrace{\tt a}^{l_1} \overbrace{\underset{\textit{cntr}}{\tt b} \tt c}^{l_2} \overbrace{\tt a}^{l_1}  \; | \; \overbrace{\tt b \; \tt c}^{l_2}$. Let $l_1$ be the length of the substring from the start of the repetition to $s[\textit{cntr} - 1]$, and $l_2$ be the length of the substring from $s[\textit{cntr}]$ to the end of the left base string.

Thus, we can provide the **necessary and sufficient condition** for a substring of length $2l = 2(l_1 + l_2) = 2(|u| - \textit{cntr})$ to be a tandem repetition:

Let $k_1$ be the largest integer such that $u[\textit{cntr} - k_1 \dots \textit{cntr} - 1] = u[|u| - k_1 \dots |u| - 1]$, and $k_2$ be the largest integer such that $u[\textit{cntr} \dots \textit{cntr} + k_2 - 1] = v[0 \dots k_2 - 1]$. Then for any pair $(l_1, l_2)$ satisfying $l_1 \leq k_1$ and $l_2 \leq k_2$, we can find exactly one corresponding tandem repetition.

In summary:

-   Fix a $\textit{cntr}$.
-   The length of the tandem repetitions we are looking for is $2l = 2(|u| - \textit{cntr})$. There may be multiple qualifying repetitions depending on the values of $l_1$ and $l_2$.
-   Calculate the aforementioned $k_1$ and $k_2$.
-   All qualifying repetitions satisfy:

$$
\begin{align} l_1 + l_2 &= l = |u| - \textit{cntr} \\ l_1 &\le k_1, \\ l_2 &\le k_2. \\ \end{align}
$$

Next, we only need to consider how to calculate $k_1$ and $k_2$ quickly. With the help of the [Z-function](./z-func.md), we can calculate them in $O(1)$:

-   To calculate $k_1$: Simply calculate the Z-function of $\overline{u}$.
-   To calculate $k_2$: Simply calculate the Z-function of $v + \# + u$, where $\#$ is a character that appears in neither $u$ nor $v$.

#### Right-Biased Repetitions

The method for calculating right-biased repetitions is almost identical. Consider the first character of the repetition that falls into $u$ (i.e., $s[|u| - 1]$). It must match some character in $v$; let the position of this character in $v$ be $\textit{cntr}$.

Let $k_1$ be the largest integer such that $v[\textit{cntr} - k_1 + 1 \dots \textit{cntr}] = u[|u| - k_1 \dots |u| - 1]$, and $k_2$ be the largest integer such that $v[\textit{cntr} + 1 \dots \textit{cntr} + k_2] = v[0 \dots k_2 - 1]$. By calculating the Z-functions of $\overline{u} + \# + \overline{v}$ and $v$ respectively, we can obtain $k_1$ and $k_2$.

Iterate over $\textit{cntr}$ and use a similar method to find the right-biased repetitions.

### Implementation

The Main–Lorentz algorithm provides all tandem repetitions in the form of quadruples $(\textit{cntr}, l, k_1, k_2)$. If you only need to count the repetitions or find the longest one, this information is sufficient. According to the [Master Theorem](../basic/complexity.md#master-theorem), the time complexity of the Main–Lorentz algorithm is $O(n \log n)$.

Note that if you use these quadruples to find the start and end positions of all repetitions, the worst-case time complexity will reach $O(n^2)$. In the program below, we implement this by storing the start and end positions of all repetitions in `repetitions`.

```cpp
vector<int> z_function(string const& s) {
  int n = s.size();
  vector<int> z(n);
  for (int i = 1, l = 0, r = 0; i < n; i++) {
    if (i <= r) z[i] = min(r - i + 1, z[i - l]);
    while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }
  return z;
}

int get_z(vector<int> const& z, int i) {
  if (0 <= i && i < (int)z.size())
    return z[i];
  else
    return 0;
}

vector<pair<int, int>> repetitions;

void convert_to_repetitions(int shift, bool left, int cntr, int l, int k1,
                            int k2) {
  for (int l1 = max(1, l - k2); l1 <= min(l, k1); l1++) {
    if (left && l1 == l) break;
    int l2 = l - l1;
    int pos = shift + (left ? cntr - l1 : cntr - l - l1 + 1);
    repetitions.emplace_back(pos, pos + 2 * l - 1);
  }
}

void find_repetitions(string s, int shift = 0) {
  int n = s.size();
  if (n == 1) return;

  int nu = n / 2;
  int nv = n - nu;
  string u = s.substr(0, nu);
  string v = s.substr(nu);
  string ru(u.rbegin(), u.rend());
  string rv(v.rbegin(), v.rend());

  find_repetitions(u, shift);
  find_repetitions(v, shift + nu);

  vector<int> z1 = z_function(ru);
  vector<int> z2 = z_function(v + '#' + u);
  vector<int> z3 = z_function(ru + '#' + rv);
  vector<int> z4 = z_function(v);

  for (int cntr = 0; cntr < n; cntr++) {
    int l, k1, k2;
    if (cntr < nu) {
      l = nu - cntr;
      k1 = get_z(z1, nu - cntr);
      k2 = get_z(z2, nv + 1 + cntr);
    } else {
      l = cntr - nu + 1;
      k1 = get_z(z3, nu + 1 + nv - 1 - (cntr - nu));
      k2 = get_z(z4, (cntr - nu) + 1);
    }
    if (k1 + k2 >= l) convert_to_repetitions(shift, cntr < nu, cntr, l, k1, k2);
  }
}
```

**This page is primarily translated from the blog post [Поиск всех тандемных повторов в строке. Алгоритм Мейна-Лоренца](http://e-maxx.ru/algo/string_tandems) and its English translation [Finding repetitions](https://cp-algorithms.com/string/main_lorentz.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
