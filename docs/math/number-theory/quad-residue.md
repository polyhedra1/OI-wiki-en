author: hly1204, ShaoChenHeng, Chrogeek, Enter-tainer, Great-designer, iamtwz, monkeysui, nanmenyangde, rgw2010, sshwy, StudyingFather, TachikakaMin, Tiphereth-A, Xeonacid, xyf007, marscheng1, aberter0x3f

## Introduction

Quadratic residues can be thought of as studying the feasibility of the **square root** operation modulo an integer. For square roots of higher powers, please refer to [k-th Residues](./residue.md).

## Definition

???+ abstract "Quadratic Residue"
    Let integers $a$ and $p$ satisfy $(a,p)=1$. If there exists an integer $x$ such that
    
    $$
    x^2\equiv a\pmod p,
    $$
    
    then $a$ is called a quadratic residue modulo $p$, otherwise $a$ is called a quadratic non-residue modulo $p$. Later in contexts where modulo $p$ is clear, this may be abbreviated simply as quadratic (non-)residue.

## Euler's Criterion

When the modulus is an odd prime, we have the following theorem:

???+ abstract "Euler's Criterion"
    For an odd prime $p$ and an integer $a$ satisfying $(a,p)=1$, we have
    
    $$
    a^{\frac{p-1}{2}}\equiv\begin{cases}
    1 \pmod p, & (\exists x\in\mathbf{Z}),~~a\equiv x^2\pmod p,\\
    -1 \pmod p, & \text{otherwise}.\\
    \end{cases}
    $$
    
    That is, for the $p$ and $a$ mentioned above,
    
    1. $a$ is a quadratic residue modulo $p$ if and only if $a^{\frac{p-1}{2}}\equiv 1 \pmod p$.
    2. $a$ is a quadratic non-residue modulo $p$ if and only if $a^{\frac{p-1}{2}}\equiv -1 \pmod p$.
    
    ??? note "Proof"
        First, by [Fermat's Little Theorem](./fermat.md#fermats-little-theorem), we have $a^{p-1}\equiv 1\pmod p$, hence
        
        $$
        \left(a^{\frac{p-1}{2}}+1\right)\left(a^{\frac{p-1}{2}}-1\right)\equiv 0\pmod p,
        $$
        
        Therefore, for any $a \not\equiv 0 \pmod p$, we have $a^{\frac{p-1}{2}} \equiv \pm 1 \pmod p$. If $a$ is a quadratic residue modulo $p$, say $a \equiv x^2 \pmod p$, then $a^{\frac{p-1}{2}} \equiv x^{p-1} \equiv 1 \pmod p$ by Fermat's Little Theorem. Conversely, since $x^{\frac{p-1}{2}} - 1 \equiv 0 \pmod p$ has at most $\frac{p-1}{2}$ roots and there are exactly $\frac{p-1}{2}$ quadratic residues modulo $p$, the quadratic residues are precisely the solutions to $a^{\frac{p-1}{2}} \equiv 1 \pmod p$, while the quadratic non-residues satisfy $a^{\frac{p-1}{2}} \equiv -1 \pmod p$.

### Quadratic Reciprocity Law

???+ note "Quadratic Reciprocity Law"
    Let $p$ and $q$ be two distinct odd primes, then
    
    $$
    \left(\frac{p}{q}\right)\left(\frac{q}{p}\right)=(-1)^{\frac{p-1}{2}\frac{q-1}{2}}.
    $$

There are many ways to prove this[^ref5]. One method of proof is based on the following lemma[^ref6]:

???+ note "Gauss's Lemma"
    Let $p$ be an odd prime and $(n,p)=1$. For integers $k~\left(1\leq k\leq (p-1)/2\right)$, let $r_k=nk\bmod p$, and define $A=\{r_k:r_k < p/2\}$ and $B=\{r_k:r_k > p/2\}$. Then
    
    $$
    \left(\frac{n}{p}\right)=(-1)^{|B|}.
    $$
    
    ??? note "Proof"
        Let $\lambda=|A|$ and $\mu=|B|$. Clearly $\lambda+\mu=(p-1)/2$. Then
        
        $$
        n^{\frac{p-1}{2}}\left(\frac{p-1}{2}\right)!=\prod_{k=1}^{\frac{p-1}{2}} nk\equiv\prod_{a\in A}a\prod_{b\in B}b\pmod{p}.
        $$
        
        We know that for any element $b$ in $B$, $\dfrac{p}{2} < b < p$, so $0 < p-b < \dfrac{p}{2}$. Furthermore, for any element $b$ in $B$, we have $p-b\notin A$. Otherwise, if there exist elements $a\in A$ and $b\in B$ such that $a=p-b$, then there exist integers $1\leq k_1,k_2\leq (p-1)/2$ such that $a\equiv nk_1\pmod p$, $b\equiv nk_2\pmod p$, and $p\mid n(k_1+k_2)$. Since $(n,p)=1$, we have $p\mid (k_1+k_2)$. Noting that $0 < k_1+k_2 < p$, this yields a contradiction. Therefore,
        
        $$
        n^{\frac{p-1}{2}}\left(\frac{p-1}{2}\right)!\equiv(-1)^{\mu}\prod_{a\in A}a\prod_{b\in B}(p-b)=(-1)^{\mu}\left(\frac{p-1}{2}\right)!\pmod{p},
        $$
        
        that is,
        
        $$
        n^{\frac{p-1}{2}}\equiv(-1)^{\mu}\pmod{p}.
        $$
        
        from which the result follows immediately by [Property 1](#eulers-criterion) of the Legendre symbol.

??? tip "Extension"
    Gauss's Lemma can be generalized as follows[^ref7]:
    
    Let $p$ be an odd prime, and let $I\subset\mathbf{Z}_p^*$ satisfy $I\cup -I=\mathbf{Z}_p^*$ and $I\cap -I=\varnothing$, where $-I:=\{-i:i\in I\}$. Then for any integer $n$ coprime to $p$,
    
    $$
    \left(\frac{n}{p}\right)=(-1)^{|J|},
    $$
    
    where $J=\{j\in I:nj\in -I\}$.
    
    It is not difficult to see that choosing $I=\{1,2,\dots,(p-1)/2\}$ yields Gauss's Lemma. The method of proof is essentially the same as that of Gauss's Lemma, so it is omitted.

The following corollary is easily obtained:

???+ note "Corollary"
    For an odd prime $p$, we have
    
    $$
    \left(\frac{2}{p}\right)=(-1)^{\frac{p^2-1}{8}}=\begin{cases}
    1, & p\equiv \pm 1\pmod 8, \\
    -1, & p\equiv \pm 3\pmod 8. \\
    \end{cases}
    $$
    
    For an odd prime $p$ and an odd integer $n$ satisfying $(n,p)=1$, we have
    
    $$
    \left(\frac{n}{p}\right)=(-1)^{\sum_{i=1}^{(p-1)/2}\lfloor ni/p \rfloor}.
    $$
    
    ??? note "Proof"
        For $n, k, r_k, A, B, \lambda, \mu$ in Gauss's Lemma, we have $nk=p\left\lfloor\dfrac{nk}{p}\right\rfloor+r_k$, and consequently
        
        $$
        \begin{aligned}
        n\cdot\frac{p^2-1}{8}=\sum_{k=1}^{\frac{p-1}{2}}nk&=p\sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{nk}{p}\right\rfloor+\sum_{a\in A}a+\sum_{b\in B}b\\
        &=p\sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{nk}{p}\right\rfloor+\sum_{a\in A}a+\sum_{b\in B}(p-b)+2\sum_{b\in B}b-p\mu\\
        &=p\sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{nk}{p}\right\rfloor+\sum_{k=1}^{\frac{p-1}{2}}k+2\sum_{b\in B}b-p\mu\\
        &=p\sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{nk}{p}\right\rfloor+\frac{p^2-1}{8}+2\sum_{b\in B}b-p\mu,
        \end{aligned}
        $$
        
        Therefore,
        
        $$
        (n-1)\frac{p^2-1}{8}=p\sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{nk}{p}\right\rfloor+2\sum_{b\in B}b-p\mu.
        $$
        
        If $n=2$, then $0 < \dfrac{nk}{p}\leq\dfrac{p-1}{p} < 1$, which implies
        
        $$
        \frac{p^2-1}{8}\equiv\mu\pmod{2}.
        $$
        
        If $2\nmid n$, then
        
        $$
        \sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{nk}{p}\right\rfloor\equiv\mu\pmod{2}.
        $$

Based on the above corollary, proving the quadratic reciprocity law only requires verifying that

$$
\frac{p-1}{2}\frac{q-1}{2}=\sum_{k=1}^{\frac{p-1}{2}}\left\lfloor\dfrac{qk}{p}\right\rfloor+\sum_{k=1}^{\frac{q-1}{2}}\left\lfloor\dfrac{pk}{q}\right\rfloor.
$$

Consider the set $S$ formed by the points $(px,qy)$ for $1\leq x\leq \dfrac{q-1}{2}$ and $1\leq y\leq \dfrac{p-1}{2}$. Divide $S$ into two parts according to the relative magnitude of $px$ and $qy$ (clearly $px\neq qy$), and verify the sizes of the three sets respectively.

The quadratic reciprocity law can not only be used to determine whether a number $n$ is a quadratic residue modulo $p$, but also to determine the structure of the moduli for which a number $n$ is a quadratic residue.

???+ example "Example"
    - The odd primes $p$ for which $5$ is a quadratic residue satisfy $p\equiv \pm 1\pmod 5.$
    - The odd primes $p$ for which $-3$ is a quadratic residue satisfy $p\equiv 1\pmod 3.$
    - The odd primes $p$ for which $-2$ and $3$ are simultaneously quadratic residues satisfy $p\equiv 1\pmod{24}$ or $p\equiv 11\pmod{24}.$

In addition, we can also prove conclusions such as "there are infinitely many primes of the form $4k+1$". This class of conclusions is actually a simple corollary of [Dirichlet's Theorem on Arithmetic Progressions](https://en.wikipedia.org/wiki/Dirichlet%27s_theorem_on_arithmetic_progressions).

## Jacobi Symbol

Based on quadratic reciprocity, it is very natural to generalize the Legendre symbol as follows:

???+ abstract "Jacobi Symbol"
    For a **positive odd integer** $m=p_1^{\alpha_1}\dots p_k^{\alpha_k}$ and an integer $a$, where $p_1,\dots,p_k$ are primes and $\alpha_1,\dots,\alpha_k$ are positive integers, the Jacobi symbol is defined as:
    
    $$
    \left(\frac{a}{m}\right):=\prod_{i=1}^k\left(\frac{a}{p_i}\right)^{\alpha_i}.
    $$
    
    where $\left(\frac{a}{p_i}\right)$ on the right-hand side is the [Legendre Symbol](#definition). Additionally, for any integer $a$, $\left(\dfrac{a}{1}\right)=1.$

???+ warning "Warning"
    We generally do not distinguish between the Legendre symbol and the Jacobi symbol, because by complete multiplicativity, the Jacobi symbol shares the exact same properties as the Legendre symbol, making their calculation methods identical. However, one point requires attention: when $m$ is **not an odd prime**, the value of $\left(\dfrac{a}{m}\right)$ is **unrelated** to whether $a$ is a quadratic residue modulo $m$. Nevertheless, if $\left(\dfrac{a}{m}\right)=-1$, it implies that $m$ has at least one (in fact, an odd number of) prime factor $p$ such that $a$ is a quadratic non-residue modulo $p$, and thus $a$ is indeed a quadratic non-residue modulo $m$.

We can further generalize the modulus to an **integer** (by supplying definitions for $\left(\dfrac{a}{-1}\right)$, $\left(\dfrac{a}{0}\right)$, and $\left(\dfrac{a}{2}\right)$), which leads to the [Kronecker Symbol](https://en.wikipedia.org/wiki/Kronecker_symbol).

## Square Root Modulo $p$

This section discusses algorithms for extracting square roots modulo a number. Specifically, we mainly introduce the case where the modulus is a prime. For general moduli, refer to the discussion on [Higher-Degree Roots Modulo a Prime](./residue.md#extracting-roots-modulo-m).

### Algorithms for Special Cases

For the congruence equation $x^2\equiv a\pmod p$, where $p$ is an odd prime and $a$ is a quadratic residue, there is a simpler solution when $p\bmod 4=3$. Consider

$$
\begin{aligned}
\left(a^{(p+1)/4}\right)^2&\equiv a^{(p+1)/2}&\pmod p\\
&\equiv x^{p+1}&\pmod p\\
&\equiv \left(x^2\right)\left(x^{p-1}\right)&\pmod p\\
&\equiv x^2&\pmod p&\quad (\because{\text{Fermat's little theorem}})
\end{aligned}
$$

Then $a^{(p+1)/4}\bmod p$ is a solution.

#### Atkin's Algorithm

Still considering the above congruence equation, suppose $p\bmod 8=5$. Let $b\equiv (2a)^{(p-5)/8}\pmod p$ and $\mathrm{i}\equiv 2ab^2\pmod p$. Then $\mathrm{i}^2\equiv -1\pmod p$ and $ab(\mathrm{i}-1)\bmod p$ is a solution.

???+ note "Proof"
    $$
    \begin{aligned}
    \mathrm{i}^2&\equiv\left(2ab^2\right)^2&\pmod p\\
    &\equiv \left(2a\cdot \left(2a\right)^{(p-5)/4}\right)^2&\pmod p\\
    &\equiv \left(\left(2a\right)^{(p-1)/4}\right)^2&\pmod p\\
    &\equiv \left(2a\right)^{\frac{p-1}{2}}&\pmod p\\
    &\equiv -1&\pmod p
    \end{aligned}
    $$
    
    Then
    
    $$
    \begin{aligned}
    \left(ab(\mathrm{i}-1)\right)^2&\equiv a^2\cdot \left(2a\right)^{(p-5)/4}\cdot (-2\mathrm{i})&\pmod p\\
    &\equiv a\cdot (-\mathrm{i})\cdot \left(2a\right)^{(p-1)/4}&\pmod p\\
    &\equiv a&\pmod p
    \end{aligned}
    $$

### Cipolla's Algorithm

Cipolla's algorithm is used to solve the congruence equation $y^2\equiv a\pmod p$, where $p$ is an odd prime and $a$ is a quadratic residue.

This section considers operations in $\mathbf{F}_p\lbrack x\rbrack /(x^2-g)$, where $g \in \mathbf{F}_p$.

??? note "Calculation Method"
    Readers unfamiliar with [Polynomial Rings](../algebra/ring-theory.md#polynomial-rings) can simply understand that elements of this set have the form $a_0+a_1x$ with $a_0,a_1\in\mathbf F_p$, and follow these arithmetic rules:
    
    $$
    \begin{aligned}
    (a_0+a_1x)+(b_0+b_1x) &\equiv (a_0+b_0)+(a_1+b_1)x &\pmod{(x^2-g)}\\
    (a_0+a_1x)(b_0+b_1x) &\equiv (a_0b_0+a_1b_1g)+(a_1b_0+a_0b_1)x &\pmod{(x^2-g)}
    \end{aligned}
    $$
    
    Note that $x$ here is not a concrete number, but a formal symbol in polynomials. A crucial point in the computation is using $x^2 \equiv g \pmod{(x^2-g)}$ to reduce quadratic terms into linear and constant terms. Additionally, all integer operations must be taken modulo $p$.
    
    For more details on this structure, see pages like [Polynomials](../poly/intro.md) and [Field Theory](../algebra/field-theory.md).

The first step of the algorithm is to find an $r$ such that $r^2-a$ is a quadratic non-residue. Of course, such an $r$ cannot be found when $a \equiv 0 \pmod p$, which requires special handling. Below we only discuss the case $a \not\equiv 0 \pmod p$. In this case, we can randomly pick an $r$ and check it; the expected number of attempts to find one is $2$. Then, $(r-x)^{\frac{p+1}{2}}\bmod (x^2-(r^2-a))$ is a solution, which can be evaluated via binary exponentiation.

??? note "Why the expected number of steps is only two"
    Consider the case where $r^2-a$ is a quadratic residue. Then there exists an $x$ such that $r^2-a \equiv x^2 \pmod p$. Rearranging gives $(r+x)(r-x) \equiv a \pmod p$. It is not hard to see that each $(r+x) \in [1, p-1]$ corresponds uniquely to a set of solutions for $(r,x)$, so there are a total of $p-1$ sets of solutions satisfying the original equation. We divide into two cases: $x \equiv 0$ and $x \not\equiv 0$. For $x \equiv 0$, since $a$ is a quadratic residue, it corresponds to $2$ values of $r$. For $x \not\equiv 0$, there are $p-1-2$ cases, each $r$ corresponding to two of them, yielding a total of $\dfrac{p-3}{2}$ valid values of $r$. In summary, there are $2+\dfrac{p-3}{2}=\dfrac{p+1}{2}$ choices of $r$ making $r^2-a$ a quadratic residue. Thus, the probability of obtaining a quadratic non-residue on each random draw is $\dfrac{p-1}{2p}$, and the expected number of steps is $\dfrac{2p}{p-1} \approx 2$.

???+ note "Proof"
    For convenience, let $f(x)=x^2-(r^2-a)\in\mathbf{F}_p\lbrack x\rbrack$ first.
    
    What we need to prove is that $(r-x)^{\frac{p+1}{2}} \bmod f(x)$ is a solution to the original equation, and it belongs to $\mathbf{F}_p$. First, consider proving the former, which is $(r-x)^{p+1}\equiv a\pmod {f(x)}$. To do this, we first prove two lemmas:
    
    **Lemma 1:** $x^p \equiv -x \pmod {f(x)}$
    
    Proof:
    
    $$
    \begin{aligned}
    x^p&= x(x^2)^{\frac{p-1}{2}}\\
    &\equiv x(r^2-a)^{\frac{p-1}{2}}&\pmod{f(x)}&\quad (\because{x^2\equiv r^2-a\pmod{f(x)}})\\
    &\equiv -x&\pmod{f(x)}&\quad (\because{r^2-a}\text{ is quadratic non-residue})
    \end{aligned}
    $$
    
    **Lemma 2:** $(a+b)^p \equiv a^p+b^p \pmod p$
    
    Using the binomial theorem, it is easy to see that except for the first and last terms, the factor $p$ in the numerator cannot be eliminated, leaving only $a^p+b^p$.
    
    $$
    \begin{aligned}
    (a+b)^p&=\sum_{i=0}^p\binom{p}{i}a^ib^{p-i}\\
    &=\sum_{i=0}^p\frac{p!}{i!(p-i)!}a^ib^{p-i}\\
    &\equiv a^p+b^p\pmod p
    \end{aligned}
    $$
    
    With these two lemmas, we now prove the main formula:
    
    $$
    \begin{aligned}
    (r-x)^{p+1}
    &= (r-x)^p(r-x)\\
    &\equiv (r^p-x^p)(r-x)&\pmod{f(x)}\\
    &\equiv (r+x)(r-x)&\pmod{f(x)}\\
    &= r^2-x^2\\
    &\equiv r^2-(r^2-a)&\pmod{f(x)}\\
    &= a\\
    \end{aligned}
    $$
    
    Next, we use proof by contradiction to show that the solution we found belongs to $\mathbf{F}_p$, meaning its $x$ coefficient is $0$.
    
    Suppose there exists $(a_0+a_1x)^2 \equiv a \pmod {f(x)}$ with $a_1 \not\equiv 0 \pmod p$, that is, $a_0^2+2a_0a_1x+a_1^2x^2 \equiv a \pmod {f(x)}$. Rearranging and simplifying gives:
    
    $$
    a_0^2+a_1^2(r^2-a)-a \equiv -2a_0a_1x \pmod {f(x)}
    $$
    
    The coefficient of $x$ on the left side is $0$, so the coefficient of $x$ on the right side must also be $0$, which means $a_0a_1 \equiv 0 \pmod p$. Since we assumed $a_1 \not\equiv 0 \pmod p$, we must have $a_0 \equiv 0 \pmod p$. Then $(a_1x)^2 \equiv a \pmod {f(x)}$, which implies $r^2-a \equiv aa_1^{-2} \pmod p$.
    
    Since $a$ and $a_1^{-2}$ are both quadratic residues, by the multiplicativity of the Legendre symbol, $aa_1^{-2}$ is also a quadratic residue. This contradicts the fact that $r^2-a$ is a quadratic non-residue. Therefore, there is no solution with a non-zero $x$ coefficient, and the $x$ coefficient of our derived solution must be $0$.

??? example "Template Problem [Luogu P5491 [Template] Quadratic Residue](https://www.luogu.com.cn/problem/P5491)"
    ```cpp
    #include <iostream>
    #include <random>

    long long p, v;  // Modulus and the value of r^2 - a respectively

    struct Poly {
      long long a, b;

      Poly(long long _a = 0, long long _b = 0) : a(_a), b(_b) {}
    };

    Poly operator*(const Poly& x, const Poly& y) {
      // Overload multiplication, refer to the operation properties above
      return Poly((x.a * y.a + v * (x.b * y.b % p)) % p,
                  (x.a * y.b + x.b * y.a) % p);
    }

    // Polynomial exponentiation for calculating the answer
    Poly modpow(Poly a, long long b) {
      Poly res(1, 0);
      while (b) {
        if (b & 1) res = res * a;
        a = a * a;
        b >>= 1;
      }
      return res;
    }

    // Standard modular exponentiation for quadratic non-residue checking
    long long modpow(long long a, long long b) {
      long long res = 1;
      while (b) {
        if (b & 1) res = res * a % p;
        a = a * a % p;
        b >>= 1;
      }
      return res;
    }

    // Used to generate random numbers
    std::mt19937 rng(std::random_device{}());

    long long cipolla(long long a, long long _p) {
      p = _p;
      if (a == 0)
        return 0;  // Special case handling for 0
      else if (modpow(a, (p - 1) / 2) == p - 1)
        return -1;  // Check for quadratic non-residue, no solution if this fails
      else {
        // Randomize r such that r^2 - a is a quadratic non-residue
        long long r;
        for (r = rng() % p;; r = rng() % p) {
          if (modpow((r * r - a + p) % p, (p - 1) / 2) == p - 1) break;
        }
        v = (r * r - a + p) % p;
        return modpow(Poly(r, 1), (p + 1) / 2).a;  // Calculate the result based on the formula
      }
    }

    int main() {
      int t, a, p;
      std::cin >> t;
      while (t--) {
        std::cin >> a >> p;
        int ans = cipolla(a, p);
        if (ans == -1)
          std::cout << "Hola!" << std::endl;
        else if (ans == 0)
          std::cout << 0 << std::endl;
        else {
          // The negation is the other solution
          int ans2 = (p - ans) % p;
          if (ans2 < ans) std::swap(ans, ans2);
          std::cout << ans << " " << ans2 << std::endl;
        }
      }
      return 0;
    }
    ```

### Bostan–Mori Algorithm

This algorithm is based on Cipolla's algorithm. We can convert the problem into [Constant Coefficient Homogeneous Linear Recurrence](../poly/linear-recurrence.md) and then apply the Bostan–Mori algorithm. Consider another common description of Cipolla's algorithm: $b = x^{\left(p+1\right)/2} \pmod{\left(x^2-tx+a\right)}$ is a solution satisfying $b^2 \equiv a \pmod{p}$ [^ref3], where $x^2-tx+a \in \mathbf{F}_p\lbrack x\rbrack$ is an irreducible polynomial. The coefficient $t$ is also chosen randomly. The proof is omitted. Referring to the algorithm in Bostan and Mori's paper [^ref4], the problem can be transformed into finding a specific coefficient of the multiplicative inverse of a formal power series:

$$
b=\left\lbrack x^{(p+1)/2}\right\rbrack\dfrac{1}{1-tx+ax^2}
$$

and

$$
\left\lbrack x^n\right\rbrack\dfrac{k_0+k_1x}{1+k_2x+k_3x^2}=
\begin{cases}
\left\lbrack x^{(n-1)/2}\right\rbrack\dfrac{k_1-k_0k_2+k_1k_3x}{1+(2k_3-k_2^2)x+k_3^2x^2},&\text{if }n\bmod 2=1\\
\left\lbrack x^{n/2}\right\rbrack\dfrac{k_0+(k_0k_3-k_1k_2)x}{1+(2k_3-k_2^2)x+k_3^2x^2},&\text{else if }n\neq 0
\end{cases}
$$

When $n=0$, it is clear that $\left\lbrack x^0\right\rbrack\dfrac{k_0+k_1x}{1+k_2x+k_3x^2}=k_0$. Compared to Cipolla's algorithm, this algorithm requires fewer multiplications. Other related algorithms with fewer multiplications can be found in Müller's article [^ref2].

### Legendre Algorithm

For the congruence equation $x^2 \equiv a \pmod p$, where $p$ is an odd prime and $a$ is a quadratic residue, the Legendre algorithm can be described as finding $r$ such that $r^2-a$ is a quadratic non-residue, and letting $a_0+a_1x=(r-x)^{\frac{p-1}{2}}\bmod (x^2-a)$. Then $a_0 \equiv 0 \pmod p$ and $a_1^{-2} \equiv a \pmod p$.

???+ note "Proof"
    Consider choosing a $b$ satisfying $b^2 \equiv a \pmod p$. Then $(r-b)(r+b)=r^2-a$ is a quadratic non-residue, so
    
    $$
    (r-b)^{\frac{p-1}{2}}(r+b)^{\frac{p-1}{2}}\equiv -1\pmod p
    $$
    
    There exists a ring homomorphism
    
    $$
    \begin{aligned}
    \phi:\mathbf{F}_p\lbrack x\rbrack/(x^2-a)&\to \mathbf{F}_p\times \mathbf{F}_p\\
    x&\mapsto (b,-b)
    \end{aligned}
    $$
    
    Then
    
    $$
    \begin{aligned}
    (a_0+a_1b,a_0-a_1b)&=\phi(a_0+a_1x)\\
    &=\phi(r-x)^{\frac{p-1}{2}}\\
    &=((r-b)^{\frac{p-1}{2}},(r+b)^{\frac{p-1}{2}})\\
    &=(\pm 1,\mp 1)
    \end{aligned}
    $$
    
    Therefore, $2a_0=(\pm 1)+(\mp 1)=0$ and $2a_1b=(\pm 1)-(\mp 1)=\pm 2$.

### Tonelli–Shanks Algorithm

The Tonelli–Shanks algorithm is an algorithm based on discrete logarithms to solve the congruence equation $x^2 \equiv a \pmod p$ [^ref1], where $p$ is an odd prime and $a$ is a quadratic residue modulo $p$.

Let $p-1 = m2^n$, where $m$ is an odd number. Still use a randomized method to find $r \in \mathbf{F}_p$ such that $r$ is a quadratic non-residue. Let $g \equiv r^m \pmod p$ and $b \equiv a^{(m-1)/2} \pmod p$. Then there exists an integer $e \in \lbrace 0,1,2,\dots,2^n-1\rbrace$ satisfying $ab^2 \equiv g^e \pmod p$. If $a$ is a quadratic residue, then $e$ is even and $\left(abg^{-e/2}\right)^2 \equiv a \pmod p$.

???+ note "Proof"
    According to Fermat's Little Theorem,
    
    $$
    g^{2^n} \equiv r^{m2^n} = r^{p-1} \equiv 1 \pmod p.
    $$
    
    Also, since $r$ is a quadratic non-residue, we have
    
    $$
    g^{2^{n-1}} \equiv r^{m2^{n-1}} = r^{\frac{p-1}{2}} \equiv -1 \pmod p. 
    $$
    
    Therefore, the order of $g$ modulo $p$ is $2^n$. Moreover, since $ab^2 \equiv a^m \pmod p$ is a solution to $x^{2^n} \equiv 1 \pmod p$, $a^m$ is a power of $g$. Let $a^m \equiv g^e \pmod p$.
    
    Because $a$ is a quadratic residue,
    
    $$
    g^{e2^{n-1}} \equiv a^{m2^{n-1}} = a^{\frac{p-1}{2}} \equiv 1 \pmod p.
    $$
    
    From the properties of order, $2^n \mid e2^{n-1}$, so $e$ is even. Thus, $abg^{-e/2} \pmod p$ is well-defined, and
    
    $$
    \left(abg^{-e/2}\right)^2 = a^2b^2g^{-e} \equiv a^{m+1}g^{-e} \equiv a \pmod p.
    $$

The remaining problem is how to compute $e$. Tonelli and Shanks proposed determining one binary bit of $e$ at a time. Let the binary representation of $e$ be $e = e_0 + 2e_1 + 4e_2 + \cdots$, where $e_k \in \lbrace 0,1\rbrace$. Because $a$ is a quadratic residue, initially $e_0 = 0$. Then, the value of $e_k$ is determined bit by bit using the following property:

$$
\left(g^eg^{-(e\bmod 2^k)}\right)^{2^{n-1-k}}\equiv g^{2^{n-1}\cdot e_k}\equiv 
\begin{cases}
1\pmod p,&\text{if }e_k=0\\
-1\pmod p,&\text{if }e_k=1
\end{cases}
$$

where $g^e \equiv ab^2 \pmod p$ is known, and the value of $e \bmod 2^k$ can be computed from the previous bits $e_0, e_1, \dots, e_{k-1}$. Of course, when implementing the algorithm, one can simply maintain the product $g^eg^{-(e\bmod 2^k)} \pmod p$ directly.

## Practice Problems

- [Luogu P5491 [Template] Quadratic Residue](https://www.luogu.com.cn/problem/P5491)
- [Timus 1132: Square Root](https://acm.timus.ru/problem.aspx?space=1&num=1132)

## References and Notes

1. [Quadratic residue - Wikipedia](https://en.wikipedia.org/wiki/Quadratic_residue)
2. [Euler's criterion - Wikipedia](https://en.wikipedia.org/wiki/Euler%27s_criterion)

[^ref1]: Daniel. J. Bernstein. Faster Square Roots in Annoying Finite Fields.

[^ref2]: S. Müller, On the computation of square roots in finite fields, Design, Codes and Cryptography, Vol.31, pp. 301-312, 2004.

[^ref3]: A. Menezes, P. van Oorschot and S. Vanstone. Handbook of Applied Cryptography, 1996.

[^ref4]: Alin Bostan, Ryuhei Mori. A Simple and Fast Algorithm for Computing the N-th Term of a Linearly Recurrent Sequence. Available at <https://arxiv.org/abs/2008.08822>.

[^ref5]: [Proofs of quadratic reciprocity - Wikipedia](https://en.wikipedia.org/wiki/Proofs_of_quadratic_reciprocity)

[^ref6]: Carl Friedrich Gauss. Untersuchungen über höhere Arithmetik, 1965. Page 458-462.

[^ref7]: Kobi Kremnizer.[Lectures in number theory 2022](https://courses.maths.ox.ac.uk/pluginfile.php/29788/mod_resource/content/1/numbertheory-2022.pdf). Proposition 4.3.
