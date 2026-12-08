2D Mo's Algorithm, as the name suggests, is a variant where each state can be extended in four directions.

In 2D Mo's Algorithm, moving the pointers each time requires operating on a row or a column of numbers. The specific implementation method is similar to the standard 1D Mo's Algorithm and will not be repeated here. We will focus on the selection of the block size.

## Block Size Selection

Let the number of queries be $q$, the top-left coordinate of the current subgrid be $(x_1,\ y_1)$, the bottom-right coordinate be $(x_2,\ y_2)$, and the block size be $B$.

Then the pointer $x_1$ moves $\Theta(q\cdot B)$ times, while the pointer $y_2$ moves $\Theta(n^4\cdot B^{-3})$ times.

Thus, we simply set $q\cdot B = n^4\cdot B^{-3}$, which gives $B = n\cdot q^{-\frac{1}{4}}$.

Note that the calculated result of $B$ **may be $0$**, so **be sure to handle this edge case**.

Finally, the time complexity of the calculation part is $\Theta(n^2\cdot q^{\frac{3}{4}})$. Adding the sorting process for the queries, the overall time complexity is $\Theta(n^2\cdot q^{\frac{3}{4}} + q\log q)$.

## Example 1

???+ note "[BZOJ 2639 Matrix Calculation](https://hydro.ac/p/bzoj-P2639)"
    Given an $n\times m$ matrix where each element is an integer, there are $q$ queries. Each query asks for the weight of a submatrix. The weight of a matrix is defined as follows: for an integer $x$, if it appears $p$ times in the matrix, it contributes $p^2$ to the weight of the matrix.
    
    Data constraints: $1\leq n,\ m\leq 200$, $0\leq q\leq 10^5$, $|$ matrix element value $| \leq 2\times 10^9$.
    
    ??? note "Solution"
        First, perform coordinate compression. During 2D Mo's Algorithm, use an array to record the current frequency of each number.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cmath>
        #include <iostream>
        using namespace std;
        
        int n, m, q, a[201][201];
        long long ans[100001];
        int disc[250001], cntdisc;  // For discretization
        
        int blocklen, counts[40001];
        long long now;
        
        struct Question {
          int x1, y1, x2, y2, qid;
        
          bool operator<(Question tmp) const {
            if (x1 / blocklen != tmp.x1 / blocklen) return x1 < tmp.x1;
            if (y1 / blocklen != tmp.y1 / blocklen) return y1 < tmp.y1;
            if (x2 / blocklen != tmp.x2 / blocklen) return x2 < tmp.x2;
            return y2 < tmp.y2;
          }
        } Q[100001];
        
        int Qcnt;
        
        void mo_algo_row(int id, int val, int Y1, int Y2) {
          for (int i = Y1; i <= Y2; i++)
            now -= (long long)counts[a[id][i]] * counts[a[id][i]],
                counts[a[id][i]] += val,
                now += (long long)counts[a[id][i]] * counts[a[id][i]];
        }
        
        void mo_algo_column(int id, int val, int X1, int X2) {
          for (int i = X1; i <= X2; i++)
            now -= (long long)counts[a[i][id]] * counts[a[i][id]],
                counts[a[i][id]] += val,
                now += (long long)counts[a[i][id]] * counts[a[i][id]];
        }
        
        void mo_algo() {
          blocklen = pow(n * m, 0.5) / pow(q, 0.25);
          if (blocklen < 1) blocklen = 1;
          sort(Q + 1, Q + 1 + Qcnt);
        
          int X1 = 1, Y1 = 1, X2 = 0, Y2 = 0;
          for (int i = 1; i <= Qcnt; i++) {
            while (X1 > Q[i].x1) mo_algo_row(--X1, 1, Y1, Y2);
            while (X2 < Q[i].x2) mo_algo_row(++X2, 1, Y1, Y2);
            while (Y1 > Q[i].y1) mo_algo_column(--Y1, 1, X1, X2);
            while (Y2 < Q[i].y2) mo_algo_column(++Y2, 1, X1, X2);
            while (X1 < Q[i].x1) mo_algo_row(X1++, -1, Y1, Y2);
            while (X2 > Q[i].x2) mo_algo_row(X2--, -1, Y1, Y2);
            while (Y1 < Q[i].y1) mo_algo_column(Y1++, -1, X1, X2);
            while (Y2 > Q[i].y2) mo_algo_column(Y2--, -1, X1, X2);
            ans[Q[i].qid] = now;
          }
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m;
          for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++) cin >> a[i][j], disc[++cntdisc] = a[i][j];
          sort(disc + 1, disc + 1 + cntdisc);
          cntdisc = unique(disc + 1, disc + cntdisc + 1) - disc - 1;
          for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
              a[i][j] = lower_bound(disc + 1, disc + 1 + cntdisc, a[i][j]) - disc;
          cin >> q;
          for (int i = 1; i <= q; i++) {
            int x1, y1, x2, y2;
            cin >> x1 >> y1 >> x2 >> y2;
            if (x1 > x2) swap(x1, x2);
            if (y1 > y2) swap(y1, y2);
            Q[++Qcnt] = {x1, y1, x2, y2, i};
          }
        
          mo_algo();
          for (int i = 1; i <= q; ++i) cout << ans[i] << '\n';
          return 0;
        }
        ```

## Example 2

???+ note "[Luogu P1527 [National Training Team] Matrix Multiplication](https://www.luogu.com.cn/problem/P1527)"
    Given an $n\times n$ matrix and $q$ queries, each query asks for the $k$-th smallest number in a subrectangle.
    
    Data constraints: $1\leq n\leq 500$, $1\leq q\leq 6\times 10^4$, $0\leq a_{i,j}\leq 10^9$.

First, just like the previous problem, we need to coordinate compress the entire matrix. However, note that in this problem, besides blocking the spatial coordinates, we also need to block the value domain in order to find the answer.

Here, we also need to use parity-based sorting optimization; for details, please refer to [Standard Mo's Algorithm Optimizations](../misc/mo-algo.md#optimizations-for-standard-mos-algorithm).

In this problem, the time limit is relatively tight, so pay attention to constant factor optimizations in the code. The calculated optimal block size is generally small; when $n$ and $q$ take their maximum values, the block size is around $11$, so it can be set directly as a constant to save running time.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <vector>
    using namespace std;

    int n, q, a[501][501], ans[60001];
    int disc[250001], cntdisc;  // For discretization
    int nn;

    int blockId[501], blocklen;               // Block decomposition
    int rangeblockId[250001], rangeblocklen;  // Value range block
    int counts[250001], countsum[501];        // Frequency of the value and sum of the value range block

    struct Position {
      int x, y;
    };

    vector<Position> pos[250001];

    struct Question {
      int x1, y1, x2, y2, k, qid;

      bool operator<(Question tmp) const {
        if (blockId[x1] != blockId[tmp.x1]) return blockId[x1] < blockId[tmp.x1];
        if (blockId[y1] != blockId[tmp.y1])
          return blockId[x1] & 1 ? y1 < tmp.y1 : y1 > tmp.y1;
        if (blockId[y2] != blockId[tmp.y2])
          return blockId[y1] & 1 ? y2 < tmp.y2 : y2 > tmp.y2;
        else
          return blockId[y2] & 1 ? x2 < tmp.x2 : x2 > tmp.x2;
      }
    } Q[60001];

    int Qcnt;

    void mo_algo() {
      blocklen = 11;
      for (int i = 1; i <= n; ++i) blockId[i] = (i - 1) / blocklen + 1;
      rangeblocklen = n + 1;
      for (int i = 1; i <= nn; ++i) rangeblockId[i] = (i - 1) / rangeblocklen + 1;
      counts[a[1][1]] = countsum[rangeblockId[a[1][1]]] = 1;
      sort(Q + 1, Q + 1 + Qcnt);

      int L = 1, R = 1, D = 1, U = 1;
      for (int i = 1; i <= q; ++i) {
        while (R < Q[i].y2) {
          ++R;
          for (int i = U; i <= D; ++i)
            ++counts[a[i][R]], ++countsum[rangeblockId[a[i][R]]];
        }
        while (L > Q[i].y1) {
          --L;
          for (int i = U; i <= D; ++i)
            ++counts[a[i][L]], ++countsum[rangeblockId[a[i][L]]];
        }
        while (D < Q[i].x2) {
          ++D;
          for (int i = L; i <= R; ++i)
            ++counts[a[D][i]], ++countsum[rangeblockId[a[D][i]]];
        }
        while (U > Q[i].x1) {
          --U;
          for (int i = L; i <= R; ++i)
            ++counts[a[U][i]], ++countsum[rangeblockId[a[U][i]]];
        }
        while (R > Q[i].y2) {
          for (int i = U; i <= D; ++i)
            --counts[a[i][R]], --countsum[rangeblockId[a[i][R]]];
          --R;
        }
        while (L < Q[i].y1) {
          for (int i = U; i <= D; ++i)
            --counts[a[i][L]], --countsum[rangeblockId[a[i][L]]];
          ++L;
        }
        while (D > Q[i].x2) {
          for (int i = L; i <= R; ++i)
            --counts[a[D][i]], --countsum[rangeblockId[a[D][i]]];
          --D;
        }
        while (U < Q[i].x1) {
          for (int i = L; i <= R; ++i)
            --counts[a[U][i]], --countsum[rangeblockId[a[U][i]]];
          ++U;
        }
        int res = 1, cnt = 0;
        while (cnt + countsum[res] < Q[i].k && res <= rangeblockId[nn])
          cnt += countsum[res], ++res;
        res = (res - 1) * rangeblocklen + 1;
        while (cnt + counts[res] < Q[i].k && res <= nn) cnt += counts[res], ++res;
        ans[Q[i].qid] = disc[res];
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> q;
      nn = n * n;
      for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= n; ++j) {
          int x;
          cin >> x;
          a[i][j] = disc[++cntdisc] = x;
        }
      sort(disc + 1, disc + 1 + cntdisc);
      cntdisc = unique(disc + 1, disc + cntdisc + 1) - disc - 1;
      for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= n; ++j)
          a[i][j] = lower_bound(disc + 1, disc + 1 + cntdisc, a[i][j]) - disc;
      for (int i = 1; i <= q; ++i) {
        int x1, y1, x2, y2, k;
        cin >> x1 >> y1 >> x2 >> y2 >> k;
        Q[++Qcnt] = {x1, y1, x2, y2, k, i};
      }

      mo_algo();
      for (int i = 1; i <= q; ++i) cout << ans[i] << '\n';
      return 0;
    }
    ```
