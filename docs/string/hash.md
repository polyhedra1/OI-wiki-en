## Definition

We define a function $f$ that maps a string to an integer; this $f$ is called a Hash function.

We hope that this function $f$ can help us conveniently determine whether two strings are equal.

## The Idea of Hashing

The core idea of Hashing is to map an input to a range with a smaller domain that is easy to compare.

??? warning "Warning"
    The term "smaller domain" has different meanings in different contexts.
    
    In [Hash Tables](../ds/hash.md), the domain needs to be small enough to accept linear space and time complexity.
    
    In string hashing, the domain needs to be small enough for fast comparison ($10^9$ and $10^{18}$ are both fast to compare).
    
    At the same time, to reduce the hash collision rate, the domain should not be too small.

## Properties

Specifically, the most important properties of a hash function can be summarized as follows:

1.  If the Hash function values are different, the two strings must be different.

2.  If the Hash function values are the same, the two strings are not necessarily the same (but they are highly likely to be, and we certainly hope they are always the same).

    We call the phenomenon where the Hash function values are the same but the original strings are different a hash collision.

## Explanation

What do we need to focus on?

Time complexity and the accuracy of the Hash.

Polynomial Hash is commonly used. For a string $s$ of length $l$, we can define the polynomial Hash function as: $f(s) = \sum_{i=1}^{l} s[i] \times b^{l-i} \pmod M$. For example, for the string $xyz$, its hash function value is $xb^2+yb+z$.

It is worth noting that many people use another definition of the Hash function, namely $f(s) = \sum_{i=1}^{l} s[i] \times b^{i-1} \pmod M$. Under this definition, the hash value of the same string $xyz$ becomes $x+yb+zb^2$.

Obviously, both of the above definitions of hash functions are feasible, but they use different formulas for calculating substring hash values (which will be discussed later), so be very careful **not to confuse these two different Hash methods**.

Since the former Hash definition is easier to calculate, used by more people, and can be understood by analogy to a base-$b$ number, this article will discuss Hash functions defined as $f(s) = \sum_{i=1}^{l} s[i] \times b^{l-i} \pmod M$.

Also, sometimes for convenience and to expand the modulus, we use `unsigned long long` in C++ to define the result of the Hash function. Due to the characteristics of C++, we are effectively setting the modulus $M$ to $2^{64}$, which is also a good choice.

Accuracy will be discussed later.

## Hash Error Rate Analysis

### Hash Collisions

A Hash collision refers to two different strings mapping to the same Hash value.

Let $d$ be the Hash value space (the number of all possible Hash values) and $n$ be the number of calculations (the number of strings to be calculated).

Then the probability of a Hash collision is:

$$
p(n,d) = 1 - \frac{d!}{d^n\left(d-n\right)!} \approx 1 - \exp(-\frac{n(n-1)}{2d} )
$$

??? note "Proof"
    When the probability of generating each value in the Hash is the same, the probability that no Hash collision occurs is:
    
    $$
    \overline{p}(n,d) = 1 \cdot \left (1 - \frac{1}{d} \right) \cdot \left ( 1- \frac{2}{d}\right) \cdots \left ( 1- \frac{n-1}{d}\right)
    $$
    
    Simplifying this, we get:
    
    $$
    \begin{aligned}
    \overline{p}(n,d) 
    & = \frac{d}{d}\cdot \frac{d-1}{d}\cdot \frac{d-2}{d} \cdots \frac{d-n+1}{d}\\
    & = \frac{d\cdot (d-1)\cdot (d-2)\cdots(d-n+1)}{d^n}\\
    & = \frac{d!}{d^n\left(d-n\right)!}
    \end{aligned}
    $$
    
    Then the probability of a Hash collision is:
    
    $$
    p(n,d) = 1 - \frac{d!}{d^n\left(d-n\right)!}
    $$
    
    This formula is still too complex, so we simplify it further.
    
    According to the Taylor series:
    
    $$
    \exp(x) = \sum_{k=0}^{\infty}\frac{x^k}{k!}=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\frac{x^4}{24}+\cdots
    $$
    
    When $x$ is a very small value, $\exp(x)$ approaches $1+x$.
    
    Substituting this into the original formula for no Hash collision:
    
    $$
    \overline{p}(n,d) \approx 1 \cdot \exp(-\frac{1}{d}) \cdot \exp(-\frac{2}{d}) \cdots \exp(-\frac{n-1}{d})
    $$
    
    Simplifying:
    
    $$
    \begin{aligned}
    \overline{p}(n,d) & \approx \exp(-\frac{1}{d} - \frac{2}{d} - \cdots -\frac{n-1}{d})\\
    &=\exp(-\frac{n(n-1)}{2d} )
    \end{aligned}
    $$
    
    Then the probability of a Hash collision is:
    
    $$
    p(n,d) \approx 1 - \exp(-\frac{n(n-1)}{2d})
    $$

### Attacking Large Modulus Hash

Notice this formula:

$$
p(n,d) \approx 1 - \exp(-\frac{n(n-1)}{2d} )
$$

To break the Hash, we need to satisfy the following conditions:

1.  The number of possible strings must be greater than the modulus.
2.  $1-p(n,d)$ should be as small as possible.

For example:

If the character set consists of **uppercase letters, lowercase letters, and digits**, and the modulus is $10^9+7$:

$\log_{62}(10^9+7)\approx 5.02$, so we choose a string length of $6$.

$p(10^6,10^9+7) \approx 1$

Therefore, for this range, if we randomly generate $10^6$ strings of length $6$, the probability that two strings have the same Hash value is almost $100\%$.

### Attacking Natural Overflow Hash

Since the modulus of this Hash is too large, it cannot be broken using the method above, so we need another approach.

First, this Hash is of the form $f(s) = \sum_{i=1}^{l} s[i] \times b^{l-i}$. We discuss it by classifying $b$.

#### b is even

In this case, $f(s) = s_1\cdot b^l + s_2\cdot b^{l-1} + \cdots + s_l\cdot b \pmod M$, where $M$ is $2^{64}$.

It is easy to see that if $l \ge 64$, $s_i\cdot b^l \equiv 0 \pmod M$.

So we just need to construct strings of the form:

`aaa...a`

`baa...a`

with a length greater than $64$ to cause a collision.

#### b is odd

Define $!s_i$ as the string obtained by flipping all characters in $s_i$.

Example:

$s_i = abaab$

$!s_i = babba$

That is, change `a` to `b` and `b` to `a`.

Further define $hash_i$ as the Hash value of $s_i$, and $!hash_i$ as the Hash value of $!s_i$.

Continuously construct $s_i = s_{i-1} + !s_{i-1}$.

$s_{12}$ and $!s_{12}$ are the two strings we need.

??? note "Derivation"
    First, we have:
    
    $$
    \begin{aligned}
    hash_i = hash_{i-1}\cdot base^{2^{i-2}} + !hash_{i-1}\\
    !hash_{i} = !hash_{i-1}\cdot base^{2^{i-2}}+hash_{i-1}
    \end{aligned}
    $$
    
    Attempt to subtract:
    
    $$
    \begin{aligned}
    &hash_i - !hash_i\\
    =\ &hash_{i-1}\cdot base^{2^{i-2}} + !hash_{i-1}-(!hash_{i-1}\cdot base^{2^{i-2}}+hash_{i-1})\\
    =\ &(hash_{i-1}-!hash_{i-1})\cdot (base^{2^{i-2}}-1)
    \end{aligned}
    $$
    
    We find that $2^i$ appears, but the original formula is too complex, so try substitution:
    
    Let:
    
    $$
    \begin{aligned}
    f_i = hash_i - !hash_i\\
    g_i = base^{2^{i-2}}-1
    \end{aligned}
    $$
    
    According to the original formula:
    
    $$
    \begin{aligned}
    f_i &= f_{i-1} \cdot g_i\\
        &=f_1 \cdot g_2 \cdot g_3 \cdots g_{i}\\
    \end{aligned}
    $$
    
    Because $base^{2^{i-2}}$ must be odd, $g_i$ must be even.
    
    Therefore:
    
    $$
    2^{i-1} | f_i
    $$
    
    But this is too large; we need $i-1\ge 64$ to break it. Continue simplifying:
    
    $$
    g_i = base^{2^{i-2}}-1 = (base^{2^{i-3}}-1)\cdot(base^{2^{i-3}}+1)\\
    $$
    
    That is, $g_i$ is in the form $g_{i-1} \cdot c\ (c \equiv 0 \pmod 2)$.
    
    So $2 | g_2$, $4 | g_3$, ..., that is:
    
    $$
    \begin{aligned}
    & 2^{i-1} &| g_i\\
    &2^1\cdot2^2\cdot2^3\cdots2^{i-1} &| f_i\\
    &2^{i(i-1)/2} &| f_i
    \end{aligned}
    $$
    
    Thus, when $i=12$, we can make $2^{64} | hash_i - !hash_i$ to satisfy the requirement.

### Example Problems

???+ note "[Example Problem: BZOJ 3097 Hash Killer I](https://hydro.ac/p/bzoj-P3097)"
    Given a Hash implementation using **natural overflow**, construct a string to cause a collision.

???+ note "[Example Problem: BZOJ 3098 Hash Killer II](https://hydro.ac/p/bzoj-P3098)"
    Given a Hash implementation using a **large modulus**, construct a string to cause a collision.

???+ note "[Example Problem: Luogu U461211 String Hash (Data Enhanced)](https://www.luogu.com.cn/problem/U461211)"
    Given $n$ strings, determine how many distinct strings there are.

## Improvements to Hashing

### Multi-Hash

Having seen the various ways to break hashing, there are, of course, solutions.

Multi-Hash involves using multiple Hash functions, each with a different modulus, which helps resolve Hash collisions.

When comparing, if the Hash values differ in any of the functions, the strings are considered different; if all Hash values are identical, the strings are considered the same.

Generally, a Double-Hash is sufficient.

### Multiple Substring Hash Queries

Calculating the hash of a string takes $O(n)$ time, where $n$ is the string length, which is no different from a brute-force match. If you need to query the hash of substrings multiple times, recalculating from scratch is highly inefficient.

The standard approach is to precompute the hash value of every prefix of the entire string. By treating the hash value as a number in base $b$ modulo $M$, we can quickly compute the hash of any substring:

Let $f_i(s)$ denote $f(s[1..i])$, the hash value of the prefix of the original string of length $i$. By definition, $f_i(s)=s[1]\cdot b^{i-1}+s[2]\cdot b^{i-2}+\dots+s[i-1]\cdot b+s[i]$.

Now, we want to use a prefix-sum-like approach to quickly compute $f(s[l..r])$. By definition, the hash value of the substring $s[l..r]$ is $f(s[l..r])=s[l]\cdot b^{r-l}+s[l+1]\cdot b^{r-l-1}+\dots+s[r-1]\cdot b+s[r]$.

Comparing these two expressions, we find that $f(s[l..r])=f_r(s)-f_{l-1}(s) \times b^{r-l+1}$ holds (you can verify this by manual substitution). Thus, we can quickly obtain the hash value of a substring using this formula. Here, $b^{r-l+1}$ can be precomputed in $O(n)$ time to answer each query in $O(1)$ time (or alternatively, answered in $O(\log n)$ time using binary exponentiation).

## Implementation

### Modulo Hash:

Note: Efficiency is low; not recommended for practical use.

=== "C++"
    ```cpp
    using std::string;
    
    constexpr int M = 1e9 + 7;
    constexpr int B = 233;
    
    using ll = long long;
    
    int get_hash(const string& s) {
      int res = 0;
      for (int i = 0; i < s.size(); ++i) {
        res = ((ll)res * B + s[i]) % M;
      }
      return res;
    }
    
    bool cmp(const string& s, const string& t) {
      return get_hash(s) == get_hash(t);
    }
    ```

=== "Python"
    ```python
    M = int(1e9 + 7)
    B = 233
    
    
    def get_hash(s):
        res = 0
        for char in s:
            res = (res * B + ord(char)) % M
        return res
    
    
    def cmp(s, t):
        return get_hash(s) == get_hash(t)
    ```

### Double-Hash:

=== "C++"
    ```cpp
    using ull = unsigned long long;
    ull base = 131;
    ull mod1 = 212370440130137957, mod2 = 1e9 + 7;
    
    ull get_hash1(std::string s) {
      int len = s.size();
      ull ans = 0;
      for (int i = 0; i < len; i++) ans = (ans * base + (ull)s[i]) % mod1;
      return ans;
    }
    
    ull get_hash2(std::string s) {
      int len = s.size();
      ull ans = 0;
      for (int i = 0; i < len; i++) ans = (ans * base + (ull)s[i]) % mod2;
      return ans;
    }
    
    bool cmp(const std::string s, const std::string t) {
      bool f1 = get_hash1(s) != get_hash1(t);
      bool f2 = get_hash2(s) != get_hash2(t);
      return f1 || f2;
    }
    ```

=== "Python"
    ```python
    def get_hash1(s: str) -> int:
        base = 131
        mod1 = 212370440130137957
        ans = 0
        for char in s:
            ans = (ans * base + ord(char)) % mod1
        return ans
    
    
    def get_hash2(s: str) -> int:
        base = 131
        mod2 = 1000000007
        ans = 0
        for char in s:
            ans = (ans * base + ord(char)) % mod2
        return ans
    
    
    def cmp(s: str, t: str) -> bool:
        f1 = get_hash1(s) != get_hash1(t)
        f2 = get_hash2(s) != get_hash2(t)
        return f1 or f2
    ```

## Applications of Hashing

### String Matching

After calculating the hash value of the pattern string, calculate the hash value of every substring of the text string that has the same length as the pattern, and compare them with the pattern's hash value.

### String Matching with $k$ Mismatches

Problem: Given a source string $s$ of length $n$ and a pattern string $p$ of length $m$, find how many substrings in the source string match the pattern. $s'$ matches $p$ if and only if $s'$ and $p$ have the same length and differ in at most $k$ positions. Here $1\leq n,m\leq 10^6$ and $0\leq k\leq 5$.

This problem cannot be solved using KMP, but it can be solved using Hashing + Binary Search.

Enumerate all possible matching substrings. Suppose the current substring is $s'$. Using Hashing + Binary Search, we can quickly find the first mismatch position between $s'$ and $p$. Then, remove the parts of $s'$ and $p$ at and before this mismatch position and continue searching for the next mismatch. This process is performed at most $k$ times.

The total time complexity is $O(m+kn\log_2m)$.

### Longest Palindromic Substring

Binary search on the answer. To check feasibility, enumerate the palindrome center (axis of symmetry) and use Hashing to check if the two sides are equal. This requires precomputing the hash values for both the original and reversed strings. The time complexity is $O(n\log n)$.

This problem can be solved in $O(n)$ time using the [Manacher's Algorithm](./manacher.md).

It can also be solved in $O(n)$ using Hashing. Specifically, let $R_i$ be the length of the longest palindrome ending at $i$; then the answer is $\max_{i=1}^nR_i$. Considering $R_i\leq R_{i-1}+2$, we only need to brute-force decrement from $R_{i-1}+2$ until the first palindrome is found. Let $z$ be the current enumerated $R_i$, initially $0$. $z$ increases by $2$ each time $i$ increases, and then decreases by $1$ in each brute-force step. Thus, the brute-force loop runs at most $2n$ times, resulting in a total time complexity of $O(n)$.

### Longest Common Substring

Problem: Given $m$ non-empty strings with a total length not exceeding $n$, find the longest common substring of all strings. If there are multiple, output any one of them. Here $1\leq m, n\leq 10^6$.

Clearly, if a longest common substring of length $k$ exists, a common substring of length $k-1$ must also exist. Therefore, we can binary search on the length of the longest common substring. Suppose the current length is $k$. The logic for `check(k)` is to hash all substrings of length $k$ in each string and store these hash values in $m$ hash tables. Then, find their intersection.

The time complexity is $O(m+n\log n)$.

### Counting the Number of Distinct Substrings in a String

Problem: Given a string of length $n$ consisting only of lowercase English letters, find the number of distinct substrings in the string.

To solve this problem, we iterate through all substring lengths $l = 1, \dots, n$. For each length $l$, we multiply the hash values of all substrings of that length by a common power of $b$ and store them in an array. The number of distinct elements in the array equals the number of distinct substrings of that length, which is then added to the final answer.

For convenience, we use $h[i]$ as the prefix hash and define $h[0] = 0$.

??? note "Reference Code"
    ```cpp
    int count_unique_substrings(string const& s) {
      int n = s.size();
    
      constexpr static int b = 31;
      constexpr static int m = 1e9 + 9;
      vector<long long> b_pow(n);
      b_pow[0] = 1;
      for (int i = 1; i < n; i++) b_pow[i] = (b_pow[i - 1] * b) % m;
    
      vector<long long> h(n + 1, 0);
      for (int i = 0; i < n; i++)
        h[i + 1] = (h[i] + (s[i] - 'a' + 1) * b_pow[i]) % m;
    
      int cnt = 0;
      for (int l = 1; l <= n; l++) {
        set<long long> hs;
        for (int i = 0; i <= n - l; i++) {
          long long cur_h = (h[i + l] + m - h[i]) % m;
          cur_h = (cur_h * b_pow[n - i - 1]) % m;
          hs.insert(cur_h);
        }
        cnt += hs.size();
      }
      return cnt;
    }
    ```

### Example Problem

???+ note "[CF1200E Compress Words](http://codeforces.com/contest/1200/problem/E)"
    You are given several strings, and the answer string is initially empty. In the $i$-th step, you append the $i$-th string to the end of the answer string, but remove the overlapping part as much as possible (i.e., remove the longest string that is both a suffix of the current answer string and a prefix of the $i$-th string). Find the final resulting string.
    
    The number of strings does not exceed $10^5$, and the total length does not exceed $10^6$.
    
    ??? note "Solution"
        In each step, we need to find the longest string that is both a suffix of the current answer string and a prefix of the $i$-th string. We can enumerate the length of this overlap and compare the hashes.
        
        Of course, this problem can also be solved using the [KMP Algorithm](./kmp.md).
    
    ??? note "Reference Code"
        ```cpp
        #include <cassert>
        #include <cstring>
        #include <iostream>
        #include <vector>
        using namespace std;

        constexpr int L = 1e6 + 5;
        constexpr int HASH_CNT = 2;

        int hashBase[HASH_CNT] = {29, 31};
        int hashMod[HASH_CNT] = {int(1e9 + 9), 998244353};

        struct StringWithHash {
          char s[L];
          int ls;
          int hsh[HASH_CNT][L];
          int pwMod[HASH_CNT][L];

          void init() {  // Initialize
            ls = 0;
            for (int i = 0; i < HASH_CNT; ++i) {
              hsh[i][0] = 0;
              pwMod[i][0] = 1;
            }
          }

          StringWithHash() { init(); }

          void extend(char c) {
            s[++ls] = c;                          // Record character count and each character
            for (int i = 0; i < HASH_CNT; ++i) {  // Preprocessing for double hashing
              pwMod[i][ls] =
                  1ll * pwMod[i][ls - 1] * hashBase[i] % hashMod[i];  // Get b^ls
              hsh[i][ls] = (1ll * hsh[i][ls - 1] * hashBase[i] + c) % hashMod[i];
            }
          }

          vector<int> getHash(int l, int r) {  // Get hash value
            vector<int> res(HASH_CNT, 0);
            for (int i = 0; i < HASH_CNT; ++i) {
              int t =
                  (hsh[i][r] - 1ll * hsh[i][l - 1] * pwMod[i][r - l + 1]) % hashMod[i];
              t = (t + hashMod[i]) % hashMod[i];
              res[i] = t;
            }
            return res;
          }
        };

        bool equal(const vector<int> &h1, const vector<int> &h2) {
          assert(h1.size() == h2.size());
          for (unsigned i = 0; i < h1.size(); i++)
            if (h1[i] != h2[i]) return false;
          return true;
        }

        int n;
        StringWithHash s, t;
        char str[L];

        void work() {
          int len = strlen(str);  // Get string length
          t.init();
          for (int j = 0; j < len; ++j) t.extend(str[j]);
          int d = 0;
          for (int j = min(len, s.ls); j >= 1; --j) {
            if (equal(t.getHash(1, j), s.getHash(s.ls - j + 1, s.ls))) {  // Compare hash values
              d = j;
              break;
            }
          }
          for (int j = d; j < len; ++j) s.extend(str[j]);  // Update answer array
        }

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n;
          for (int i = 1; i <= n; ++i) {
            cin >> str;
            work();
          }
          cout << s.s + 1 << '\n';
          return 0;
        }
        ```

**Some content on this page is translated from the blog post [String Hashing](https://github.com/e-maxx-eng/e-maxx-eng/blob/61aff51f658644424c5e1b717f14fb7bf054ae80/src/string/string-hashing.md) and its English translation [String Hashing](https://cp-algorithms.com/string/string-hashing.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
