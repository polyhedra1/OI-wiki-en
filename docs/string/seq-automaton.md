Before reading this article, please first read [Finite State Automaton](../misc/fsm.md).

## Definition

A sequence automaton is an automaton that accepts and only accepts the subsequences of a given string.

In this article, $s$ denotes this string.

### States

If $s$ contains $n$ characters, then the sequence automaton contains $n+1$ states.

Let $t$ be a subsequence of $s$. Then $\delta(start, t)$ is the ending position of the first occurrence of $t$ in $s$.

In other words, a state $i$ represents the difference set between the subsequences of prefix $s[1..i]$ and the subsequences of prefix $s[1..i-1]$.

All states in a sequence automaton are accepting states.

### Transitions

From the definition of states, we can derive that $\delta(u, c)=\min\{i|i>u,s[i]=c\}$, which is the next occurrence position of character $c$.

Why is it the "next" occurrence position? Because if $i>j$, the subsequences of suffix $s[i..|s|]$ are a subset of the subsequences of suffix $s[j..|s|]$, and choosing the one as early as possible is always optimal.

## Implementation

Scan from right to left while maintaining the earliest occurrence position of each character:

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{A string } S\\
2 & \textbf{Output. } \text{The state transition of the sequence automaton of }S \\
3 & \textbf{Method. }  \\
4 & \textbf{for }c\in\Sigma\\
5 & \qquad next[c]\gets null\\
6 & \textbf{for }i\gets|S|\textbf{ downto }1\\
7 & \qquad next[S[i]]\gets i\\
8 & \qquad \textbf{for }c\in\Sigma\\
9 & \qquad\qquad \delta(i-1,c)\gets next[c]\\
10 & \textbf{return }\delta
\end{array}
$$

The complexity of building it this way is $O(n|\Sigma|)$.

## Example Problems

???+ example "[HEOI2015] Shortest Uncommon Substring](https://loj.ac/problem/2123)"
    You are given two strings $A$ and $B$ consisting of lowercase English letters ($1\le |A|, |B|\le 2000$). Find:
    
    1. The shortest substring of $A$ that is not a substring of $B$;
    2. The shortest substring of $A$ that is not a subsequence of $B$;
    3. The shortest subsequence of $A$ that is not a substring of $B$;
    4. The shortest subsequence of $A$ that is not a subsequence of $B$.
    
    ??? note "Solution"
        Questions 1 and 3 require a Suffix Automaton and have similar approaches, so only questions 2 and 4 will be explained here.
        
        Question 2 is relatively simple: iterate over all substrings of $A$ and feed them into the sequence automaton of $B$. If not accepted, record it into the answer.
        
        Question 4 requires DP. Let $f(i, j)$ denote the minimum number of characters that need to be appended such that it is no longer a common subsequence, given that we are at state $i$ in the sequence automaton of $A$ and state $j$ in the sequence automaton of $B$. The state transition equation is:
        
        $$
        f(i, j)=\min_{\delta_A(i,c)\ne \textit{null}}f(\delta_A(i, c), \delta_B(j, c))+1.
        $$
        
        The base case for the transitions is $f(i, \textit{null})=0$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstring>
        #include <iostream>
        #include <string>
        using namespace std;
        
        constexpr int N = 2005;
        
        string s, t;
        int na[N][26], nb[N][26], nxt[26];
        int n, m, a[N], b[N], tot = 1, p = 1, f[N][N << 1];
        
        struct SAM {
          int par, ch[26], len;
        } sam[N << 1];
        
        void insert(int x) {
          int np = ++tot;  // New node
          sam[np].len = sam[p].len + 1;
          while (p && !sam[p].ch[x]) {
            sam[p].ch[x] = np;
            p = sam[p].par;
          }
          if (p == 0)
            sam[np].par = 1;
          else {
            int q = sam[p].ch[x];
            if (sam[q].len == sam[p].len + 1)
              sam[np].par = q;
            else {
              int nq = ++tot;
              sam[nq].len = sam[p].len + 1;
              memcpy(sam[nq].ch, sam[q].ch, sizeof(sam[q].ch));
              sam[nq].par = sam[q].par;
              sam[q].par = sam[np].par = nq;
              while (p && sam[p].ch[x] == q) {
                sam[p].ch[x] = nq;
                p = sam[p].par;
              }
            }
          }
          p = np;
        }
        
        int main() {
          cin >> s >> t;
        
          n = s.size();
          m = t.size();
          s = " " + s;
          t = " " + t;
        
          for (int i = 1; i <= n; ++i) a[i] = s[i] - 'a';
          for (int i = 1; i <= m; ++i) b[i] = t[i] - 'a';
        
          for (int i = 1; i <= m; ++i) insert(b[i]);
        
          // nxt[S[i]]<-i
          for (int i = 0; i < 26; ++i) nxt[i] = n + 1;
          for (int i = n; i >= 0; --i) {
            memcpy(na[i], nxt, sizeof(nxt));
            nxt[a[i]] = i;
          }
        
          for (int i = 0; i < 26; ++i) nxt[i] = m + 1;
          for (int i = m; i >= 0; --i) {
            memcpy(nb[i], nxt, sizeof(nxt));
            nxt[b[i]] = i;
          }
        
          // Calculate answers for four cases
          //  1
          int ans = N;
          for (int l = 1; l <= n; ++l) {
            for (int r = l, u = 1; r <= n; ++r) {
              u = sam[u].ch[a[r]];
              if (!u) {
                ans = min(ans, r - l + 1);
                break;
              }
            }
          }
        
          cout << (ans == N ? -1 : ans) << '\n';
        
          // 2
          ans = N;
        
          for (int l = 1; l <= n; ++l) {
            for (int r = l, u = 0; r <= n; ++r) {
              u = nb[u][a[r]];
              if (u == m + 1) {
                ans = min(ans, r - l + 1);
                break;
              }
            }
          }
        
          cout << (ans == N ? -1 : ans) << '\n';
        
          // 3
          for (int i = n; i >= 0; --i) {
            for (int j = 1; j <= tot; ++j) {
              f[i][j] = N;
              for (int c = 0; c < 26; ++c) {
                int u = na[i][c];
                int v = sam[j].ch[c];
                if (u <= n) f[i][j] = min(f[i][j], f[u][v] + 1);
              }
            }
          }
        
          cout << (f[0][1] == N ? -1 : f[0][1]) << '\n';
        
          // 4
          memset(f, 0, sizeof(f));
        
          for (int i = n; i >= 0; --i) {
            for (int j = 0; j <= m; ++j) {
              f[i][j] = N;
              for (int c = 0; c < 26; ++c) {
                int u = na[i][c];
                int v = nb[j][c];
                if (u <= n) f[i][j] = min(f[i][j], f[u][v] + 1);
              }
            }
          }
        
          cout << (f[0][0] == N ? -1 : f[0][0]) << '\n';
        
          return 0;
        }
        ```
