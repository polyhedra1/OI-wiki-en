author: cutekibry, woruo27, tinjyu, 2008verser, Backl1ght, billchenchina, Enter-tainer, FFjet, Ir1d, Molmin, orzAtalod, ouuan, SaMiiKaaaa, SamZhangQingChuan, Tiphereth-A, chu-yuehan

Prerequisites: [Introduction to Game Theory](./intro.md)

This article discusses [Impartial Games](./intro.md#impartial-games).

In impartial games, the most fundamental and important game is the normal Nim game. The Sprague–Grundy theorem states that every impartial game under normal play convention is equivalent to a single-pile Nim game. From this, the concepts of the Sprague–Grundy function and Nim-values can be developed, which completely characterize an impartial game under normal play. Therefore, this article first establishes the conclusions of the normal Nim game and Sprague–Grundy theory. Subsequently, this article discusses some common impartial games encountered in competitive programming.

Finally, this article briefly discusses misere Nim games. Misere games are much more complex than normal games and rarely appear in competitive programming. Unless otherwise specified, all games mentioned in this article are assumed to be impartial games under normal play.

???+ info "“State”, “Position”, and “Game”"
    This article uses these three terms interchangeably. In game theory, the state of a game usually includes all information relevant to the game up to a certain point. In general cases, the state of a game includes the past actions of both players, the values of realized random variables, and the content of information known to both sides. The term "position" is not a standard term in game theory and usually refers to the situation faced by both players at a certain moment in the game, such as the locations of pieces in a board game. For impartial games (or more generally, zero-sum, deterministic, perfect-information games), since the game does not involve randomness and both the set of future actions and the payoff function are independent of the historical path (i.e., previous actions), there is no distinction between a "state" and a "position". Both can be viewed as a node in a game graph. Since a game can always be described by its initial position, the term "position" is sometimes used to refer to the game itself.

## Nim Game

The rules of the Nim game are simple:

???+ abstract "Nim Game"
    There are $n$ piles of stones, with the $i$-th pile containing $a_i$ stones. Two players take turns removing any number of stones from any single pile, but they must remove at least one. The player who removes the last stone wins.

It is easy to verify that the Nim game is an impartial game under normal play.

???+ example "Example"
    For instance, suppose there are $3$ piles of stones with quantities $2, 5, 4$. One could remove $2$ stones from the first pile, changing the position to $0, 5, 4$; or remove $4$ stones from the second pile, changing the position to $2, 1, 4$. If at some point the position becomes $0, 0, 5$ and it is Player A's turn, Player A can remove all $5$ stones from the third pile, thereby taking the last stone and winning the game.

### Game Graph and States

In the Nim game, the possible changes in a position can be described using a game graph.

By treating every possible state as a node in the graph and drawing edges to its successor states (i.e., states reachable by a single move), we obtain a Directed Acyclic Graph (DAG), which is the game graph. The graph is acyclic because in the Nim game, the total number of stones strictly decreases with every operation.

???+ example "Example"
    For example, for a Nim game with an initial position of $3$ piles containing $1, 1, 2$ stones, the game graph can be drawn as follows:
    
    ![Example of a Game Graph](./images/nim.svg)
    
    As will be mentioned shortly, red nodes in the graph represent winning states, and black nodes represent losing states.

Since the Nim game is an impartial game, whether a player has a winning strategy depends only on the current state of the game, not on the identity of the player. Therefore, all states can be classified into **winning states** (for the first player) and **losing states** (for the first player), denoted as $\mathcal N$-states and $\mathcal P$-states respectively[^n-vs-p]. This definition applies to all impartial games.

Using the following lemma, all states can be inductively labeled as winning or losing:

???+ note "Lemma"
    In an impartial game under normal play:
    
    1.  A state with no successor states is a losing state $\mathcal P$.
    2.  A state is a winning state $\mathcal N$ if and only if there exists at least one successor state that is a losing state $\mathcal P$.
    3.  A state is a losing state $\mathcal P$ if and only if all its successor states are winning states $\mathcal N$.
    
    ??? note "Proof"
        For the first point, if a player has no available moves, the player has already lost the game.
        
        For the second point, if a state has at least one successor state that is a losing state, the player can move to that losing state; at this point, the opponent faces a losing state, and the player wins.
        
        For the third point, if there is no successor state that is a losing state, then regardless of the move, the player must move to a winning state; at this point, the opponent faces a winning state, and the player loses.

In all impartial games, the game graph is a DAG. Therefore, using these three properties, one can calculate whether each state is a winning or losing state in $O(|V|+|E|)$ time after drawing the game graph, where $|V|$ is the number of states and $|E|$ is the number of edges (the total number of possible actions from all states).

This lemma can be extended to misere games and cases where the game graph may contain cycles. See the [Directed Graph Games](#games-on-directed-graphs) section for details.

### Nim-Sum

Let us continue to examine the Nim game.

By drawing the game graph, one can determine whether a position is a winning state for the first player. However, this requires $\Omega(\prod_{i=1}^n(a_i+1))$ time, which is too high for practical application. In fact, it turns out that whether a Nim game state is a winning state depends only on the Nim-sum of the stone counts in the current position.

???+ abstract "Nim-Sum"
    The **Nim-sum** of natural numbers $a_1, a_2, \dots, a_n$ is defined as $a_1 \oplus a_2 \oplus \dots \oplus a_n$.

The Nim-sum is simply the [XOR operation](../bit.md#bitwise-operations).

???+ note "Theorem"
    In the Nim game, a state $(a_1, a_2, \dots, a_n)$ is a losing state $\mathcal P$ if and only if the Nim-sum
    
    $$
    a_1\oplus a_2\oplus\cdots\oplus a_n = 0.
    $$
    
    ??? note "Proof"
        Apply induction to all possible states:
        
        1.  If $a_i=0$ for all $i=1, \dots, n$, the state has no successor states, and the Nim-sum is $0$, so the proposition holds.
        2.  If $k = a_1 \oplus a_2 \oplus \dots \oplus a_n \neq 0$, we need to prove that the state is a winning state. That is, we need to construct a legal move such that the successor state is a losing state. By the inductive hypothesis, it suffices to prove that there exists a successor state satisfying $a'_1 \oplus a'_2 \oplus \dots \oplus a'_n = 0$. Using the properties of the Nim-sum (XOR), this is equivalent to saying that there exists a pile $i$ such that after removing some stones, the quantity becomes $a_i \oplus k$, which implies $a_i > a_i \oplus k$.
        
            In fact, let the highest set bit of $k$ be at position $d$. Then there must exist some $a_i$ such that its $d$-th bit is $1$. For this pile, we must have $a_i > a_i \oplus k$, because the $d$-th bit of $a_i \oplus k$ is $0$, and all higher bits are the same as in $a_i$.
        3.  If $a_1 \oplus a_2 \oplus \dots \oplus a_n = 0$, we need to prove that the state is a losing state. By the inductive hypothesis, it suffices to prove that the Nim-sum of all its successor states is non-zero. This is necessarily true, as any legal move changing $a_i$ to $a'_i \neq a_i$ will inevitably change the Nim-sum to $a'_i \oplus a_i \neq 0$.

Thus, one can determine whether a Nim game state is a winning state in $O(n)$ time.

## Sprague–Grundy Theory

Sprague–Grundy theory states that all impartial games under normal play are equivalent to a single-pile Nim game. The primary application of this conclusion is when a game consists of multiple independent subgames. In such cases, one can calculate the Nim-sum of the SG function values of the subgames to determine the state of the game. If the game does not have such a structure, one only needs to apply the lemma from the [Game Graph](#game-graph-and-states) section to determine winning and losing states.

### Game Notation

As previously stated, all impartial games can be described by a game graph. Since the properties of each state in the game graph are determined solely by its successor states, a state $S$ in the game graph can be represented by the set of its successor states.

???+ example "Example (Continued)"
    Taking the game graph from above as an example, we can obtain the following state representation:
    
    $$
    \begin{aligned}
    S_{0,0,0} &= \{\},\\
    S_{0,1,0} &= \{S_{0,0,0}\} = \{\{\}\},\\
    S_{0,0,1} &= \{S_{0,0,0}\} = \{\{\}\},\\
    S_{0,0,2} &= \{S_{0,0,0},S_{0,0,1}\} = \{\{\},\{\{\}\}\},\\
    S_{0,1,1} &= \{S_{0,1,0},S_{0,0,1}\} = \{\{\{\}\}\},\\
    S_{0,1,2} &= \{S_{0,0,2},S_{0,1,0},S_{0,1,1}\} = \{\{\{\},\{\{\}\}\},\{\{\}\},\{\{\{\}\}\}\}.
    \end{aligned}
    $$
    
    where $S_{0,1,0} = S_{0,0,1}$.

A game can be represented by its initial state.

Although the representation of impartial games can be quite complex, a single-pile Nim game is relatively simple. When there is only one pile of stones with $n$ stones, it can be represented as

$$
*0 = \{\},~*n = \{*m : m<n,~m\in\mathbf N\} = \{*0,*1,\cdots,*(n-1)\}.
$$

where the notation $*n$ denotes a single-pile Nim game (initial state) with $n$ stones.

???+ example "Example (Continued)"
    Using this notation, the states in the example above can be simply represented as
    
    $$
    S_{0,0,0} = *0,~
    S_{0,1,0} = S_{0,0,1} = *1,~
    S_{0,0,2} = *2,~
    S_{0,1,1} = \{*1\},~
    S_{0,1,2} = \{*1, *2, \{*1\}\}.
    $$

In the following discussion, the notation $T \in S$ should be understood as "state $T$ is a successor state of state $S$".

### Game Sums and Equivalence

The equivalence relation of games depends on the concept of the sum of games[^more-sums].

???+ note "Sum of Games"
    The **sum** (or combined game) of games $G$ and $H$, denoted by $G+H$, is the game
    
    $$
    G + H = \{g + H : g \in G\} \cup \{G + h : h \in H\}.
    $$

    The sum of games can be understood as a game composed of two subgames played simultaneously and independently. In each turn, a player must choose exactly one subgame and make a move in it. The game ends when no moves are possible in either subgame. The concept of the sum of games can be extended to any number of games and satisfies the associative and commutative laws—that is, the result of combining multiple games is independent of the order of combination or the sequence of the games. The Nim game is the sum of multiple single-pile Nim games.

    An observation is that although all single-pile Nim games (except for the case with no stones) are winning positions for the first player, these different single-pile Nim games are not identical when combined with other single-pile Nim games. For example, the game $*n$ only results in a losing position when combined with another $*n$; when combined with any other single-pile Nim game $*n' \neq *n$, the resulting game is a winning position.

    This observation suggests that we can study the properties of a game by examining its sum with other games. This leads to the concept of game equivalence.

???+ abstract "Game Equivalence Relation"
    If for all games $H$, the games $G_1+H$ and $G_2+H$ are both in a losing position or both in a winning position, then $G_1$ and $G_2$ are said to be **equivalent**, denoted as $G_1 \approx G_2$.

    It is easy to verify that the $\approx$ defined this way is indeed an [equivalence relation](../order-theory.md#binary-relations) on the set of all impartial games.

### Sprague–Grundy Theorem

The analysis of the Nim game shows that different single-pile Nim games are not equivalent to each other. However, all impartial games are equivalent to some single-pile Nim game. Thus, we can assign a number to every impartial game, which is the Sprague–Grundy function.

To prove these conclusions, we first need to establish two lemmas regarding the game equivalence relation. First, combining a losing game with any game is equivalent to the original game.

???+ note "Lemma 1"
    For any game $G$ and any losing game $A \in \mathcal{P}$, $G \approx G + A$.
    
    ??? note "Proof"
        By definition, we only need to prove that for any game $H$, $G+H$ and $G+A+H$ are both in a losing position or both in a winning position.
        
        If $G+H$ has a winning strategy, then $G+A+H$ also has a winning strategy. If the opponent moves in subgame $A$, we move in subgame $A$ to restore it to a losing position; otherwise, we follow the winning strategy in $G+H$. This ensures a final victory.
        
        If $G+H$ is a losing game, then $G+A+H$ is also a losing game. Because no matter whether the move in this turn is in subgame $G+H$ or subgame $A$, the opponent can restore the corresponding subgame to a losing position in the next turn. Eventually, the first player will not be able to win.

Second, two games are equivalent if and only if their sum is a losing game. This lemma provides a method to prove that two games are equivalent.

???+ note "Lemma 2"
    Games $G$ and $G'$ are equivalent if and only if $G+G' \in \mathcal{P}$ is a losing game.
    
    ??? note "Proof"
        If $G$ and $G'$ are equivalent, then $G+G'$ and $G+G$ are both winning or both losing, and the game $G+G$ is a losing game. This is because for any move by the first player, the second player can make the same move in the other subgame, and eventually, the first player will have no moves left.
        
        Conversely, if $G+G'$ is a losing game, then by Lemma 1, $G \approx G+(G+G') = (G+G)+G' \approx G'$.

Using these lemmas, we can obtain the following theorem:

???+ note "Theorem (Sprague–Grundy)"
    For any (finite) impartial game $G$, there exists $n \in \mathbf{N}$ such that $G \approx *n$.
    
    ??? note "Proof"
        To prove the theorem, we apply mathematical induction. Let $G = \{G_1, G_2, \dots, G_k\}$. According to the inductive hypothesis, there exist $n_1, n_2, \dots, n_k$ such that $G_i \approx *n_i$. Then, we consider the game
        
        $$
        G' = \{*n_1,*n_2,\cdots,*n_k\}.
        $$
        
        We want to prove that $G' \approx *m$, where $m = \operatorname{mex}\{n_1, n_2, \dots, n_k\}$ is the smallest natural number not appearing in the set.
        
        First, we need to show $G \approx G'$. According to Lemma 2, we only need to prove that $G+G'$ is a losing game. Assume $G \neq *0$. If the first player chooses $G_i$, the second player can choose $*n_i$; conversely, if the first player chooses $*n_i$, the second player can choose $G_i$. In short, after these two moves, the game becomes $G_i + *n_i$, which is a losing game according to Lemma 2 and $G_i \approx *n_i$. This proves $G \approx G'$.
        
        Second, we need to show $G' \approx *m$. According to Lemma 2, we only need to prove that $G'+*m$ is a losing game. Assume $G' \neq *0$. If the first player chooses $*n_i \in *m$, then by the definition of $m$, the second player can choose $*n_i \in G'$, turning the game state into $*n_i + *n_i \in \mathcal{P}$, which is a losing position for the first player. If the first player chooses $*n_i \in G'$ and $n_i < m$, the second player can choose $*n_i \in *m$, and the game state similarly becomes $*n_i + *n_i \in \mathcal{P}$. Finally, if the first player chooses $*n_i \in G'$ and $n_i > m$, the second player can choose $*m \in *n_i$, and the game state becomes $*m + *m \in \mathcal{P}$. This proves $G' \approx *m$.
        
        By the transitivity of the equivalence relation, $G \approx *m$. This completes the induction, proving that all games $G$ are equivalent to a single-pile Nim game.

This conclusion shows that we can assign a natural number $n$ to every impartial game $G$ such that $G \approx *n$.

???+ abstract "Nim-value"
    The **nimber** (or nim-value) corresponding to an impartial game $G$ is the unique natural number $n$ such that $G \approx *n$.

This function mapping impartial games to nimbers is called the **Sprague–Grundy function**, abbreviated as **SG function**, denoted as $\operatorname{SG}(\cdot)$. Since every state of an impartial game is itself an impartial game, we can calculate the corresponding nimber for every state of an impartial game, also known as the SG function value.

According to the proof of the theorem in this section, the Sprague–Grundy function can be calculated recursively as follows:

???+ note "Corollary"
    The Sprague–Grundy function value $\operatorname{SG}(x)$ for a state $x$ in an impartial game $G$ satisfies
    
    $$
    \operatorname{SG}(x) = \operatorname{mex}\{\operatorname{SG}(x'): x'\in x\}.
    $$
    
    where $\operatorname{mex}(A) := \min\{n \in \mathbf{N} : n \notin A\}$ is the smallest natural number not appearing in the set $A$.

In other words, the SG function value of a state is equal to the $\operatorname{mex}$ of the SG function values of all its successor states.

Using SG function values (i.e., nimbers), we can determine whether a state is a winning position for the first player.

???+ note "Corollary"
    A state $x$ in an impartial game $G$ is a winning position for the first player if and only if $\operatorname{SG}(x) \neq 0$.

Finally, the SG function value of the sum of games is the Nim-sum (i.e., XOR) of the SG function values of the subgames.

???+ note "Theorem (Sprague–Grundy)"
    For impartial games $G_1, G_2, \dots, G_n$, we have
    
    $$
    \operatorname{SG}(G_1+ G_2+\cdots + G_n) = \operatorname{SG}(G_1)\oplus \operatorname{SG}(G_2)\oplus\cdots\oplus\operatorname{SG}(G_n).
    $$
    
    ??? note "Proof"
        Because $*a_1 + *a_2 + \dots + *a_n$ is a Nim game with stone counts $(a_1, a_2, \dots, a_n)$, according to the conclusions of the Nim game, the game
        
        $$
        *a_1+ *a_2 + \cdots + *a_n + *(a_1\oplus a_2\oplus\cdots\oplus a_n)
        $$
        
        is a losing position for the first player. According to Lemma 2, we have
        
        $$
        *a_1+ *a_2 + \cdots + *a_n \approx *(a_1\oplus a_2\oplus\cdots\oplus a_n).
        $$
        
        Therefore, we have
        
        $$
        \operatorname{SG}(*a_1 + *a_2 + \cdots + *a_n) = a_1\oplus a_2\oplus\cdots\oplus a_n.
        $$
        
        Let $a_i = \operatorname{SG}(G_i)$, then $G_i \approx *a_i$. Using the algebraic properties of $\approx$, we have
        
        $$
        (G_1+ G_2+\cdots + G_n) + (*a_1 + *a_2 + \cdots + *a_n) = \sum_{i=1}^n(G_i+*a_i) \in\mathcal P.
        $$
        
        Therefore, we have
        
        $$
        \begin{aligned}
        \operatorname{SG}(G_1+ G_2+\cdots + G_n) &= \operatorname{SG}(*a_1 + *a_2 + \cdots + *a_n) \\
        &= a_1\oplus a_2\oplus \cdots \oplus a_n \\
        &= \operatorname{SG}(G_1)\oplus \operatorname{SG}(G_2)\oplus\cdots\oplus\operatorname{SG}(G_n).
        \end{aligned}
        $$

Using this theorem, the calculation of the SG function value for the sum of games can be greatly simplified.

Thus, we can summarize the method for calculating SG function values:

-   For multiple independent games, calculate their SG function values separately and then take their Nim-sum;
-   For a single game, the SG function value of each state is the $\operatorname{mex}$ of the SG function values of all its successor states;
-   In particular, the SG function value of a terminal state (a state with no successors) is $\operatorname{mex}\varnothing = 0$.

[^more-sums]: See the section on game theory in standard references like *Winning Ways for your Mathematical Plays*.

### Nim-Sum

Every impartial game corresponds uniquely to a Nim-sum. The set of (finite) Nim-sums is the set of natural numbers $\mathbf N$. However, its algebraic properties differ from those of the natural numbers. Specifically, two operations can be defined on Nim-sums: Nim-sum $\oplus$ and Nim-product $\otimes$.

???+ abstract "Operations on Nim-sums"
    For Nim-sums $a$ and $b$, we define:
    
    -   Nim-sum $a\oplus b=\operatorname{mex}(\{a'\oplus b:a'<a,~a'\in\mathbf N\}\cup\{a\oplus b':b'<b,~b'\in\mathbf N\})$,
    -   Nim-product $a\otimes b=\operatorname{mex}(\{(a'\otimes b)\oplus(a\otimes b')\oplus(a'\otimes b'):a'<a,~b'<b,~a',b'\in\mathbf N\})$.

The set of all Nim-sums under the operations $\oplus$ and $\otimes$ forms a [field](../algebra/basic.md#field) of characteristic $2$. Furthermore, these operations and their inverses are closed for the first $2^{2^n}$ Nim-sums; this yields a series of [finite fields](../algebra/field-theory.md#finite-fields) $\mathbf F_{2^{2^n}}$ of size $2^{2^n}$.

## Common Impartial Games

Although the Sprague–Grundy theorem completely solves the problem of impartial games, applying it directly to compute values for practical games is often inefficient. For instance, in the game of Nim, the complexity of calculating Sprague–Grundy values via brute force is exponential. Therefore, it is often necessary to construct a table and conjecture the conclusion for a specific impartial game.

This section lists some common impartial games and their conclusions. When stating the conclusions, this section only provides the criteria for determining winning and losing states. As for the winning strategy, it involves making an appropriate move that leaves the opponent in a losing state. Since variants of these games frequently appear in competitive programming, mastering the proofs of these conclusions is also important.

???+ info "Proof Methods for Conclusions in this Section"
    The proofs of the conclusions in this section are verificational. For a given game, the conclusion describes its P-positions (previous player winning, i.e., losing for the current player) and N-positions (next player winning). In the proof, one only needs to verify that starting from a P-position, one can only reach an N-position; and from an N-position, one can always reach at least one P-position. To rewrite these as rigorous proofs, one needs to construct a game graph and apply mathematical induction to the states on the graph, where these verification steps constitute the inductive part.

### Bachet's Game

Compared to the single-pile Nim game, Bachet's game restricts the number of stones that can be removed in each turn.

???+ abstract "Bachet's Game"
    There is a pile of $n$ stones. Two players take turns removing at least $1$ and at most $k$ stones. The player who removes the last stone wins.

For this, we have the following conclusion:

???+ note "Theorem"
    The game is a P-position if and only if $n\equiv 0\pmod {k+1}$.
    
    ??? note "Proof 1"
        When $n\not\equiv 0\pmod {k+1}$, one can simply remove $n\bmod{(k+1)}\in[1,k]$ stones to ensure the opponent is left in a P-position. Therefore, this is an N-position.
        
        Conversely, when $n\equiv 0\pmod {k+1}$, either there are no moves left, or after removing $k'$ stones, the opponent can immediately remove $k+1-k'$ stones, returning the state to a P-position.
    
    ??? note "Proof 2"
        As an application of the Sprague–Grundy theorem, let $f(n)$ be the SG function value for a state with $n$ stones remaining.
        
        For $n\le k$, we can inductively prove $f(n)=n$. This is the same as the single-pile Nim game because the restriction on the number of stones removed does not take effect. For $n>k$, we need to prove $f(n)=n\bmod{(k+1)}$. Since one can remove $1$ to $k$ stones, we have
        
        $$
        f(n) = \operatorname{mex}\{f(n-k),f(n-k+1),\cdots,f(n-1)\}.
        $$
        
        By the inductive hypothesis, this traverses all residues modulo $k+1$ except for $n\bmod{(k+1)}$. Therefore, $f(n) = n\bmod{(k+1)}$.

### Moore's Nim-k Game

Compared to the Nim game, Moore's Nim-$k$ game allows removing stones from up to $k$ piles at once.

???+ abstract "Moore's Nim-$k$ Game"
    There are $n$ piles of stones, with the $i$-th pile containing $a_i$ stones. Two players take turns removing any number of stones from at least $1$ and at most $k$ piles, but they must remove at least one stone. The player who removes the last stone wins.

For this, we have the following conclusion:

???+ note "Theorem"
    Represent the number of stones in each pile as a binary number. For each bit position $d$, count how many piles have a $1$ at that position, and calculate this count modulo $(k+1)$. If this remainder is $0$ for every bit position, the state is a P-position; otherwise, it is an N-position.
    
    ??? note "Proof"
        Following the proof of the Nim game conclusion, it is easy to prove this result. Let $d$ be the highest binary bit position where the remainder is non-zero, and let the corresponding remainder be $k'\le k$. The winning strategy is to select $k'$ piles that have a $1$ at the $d$-th bit and remove a number of stones such that in the opponent's resulting state, the remainder at every bit position is $0$. The only thing to verify is that the choice of the number of stones to remove is always feasible.
        
        In fact, by changing the $d$-th bit of the $k'$ selected piles to $0$, the remainder at the $d$-th bit becomes $0$; since higher bits remain unchanged, the lower bits of these piles can be set arbitrarily. For lower bit positions, process from high to low: suppose $c$ piles have already been selected, and the remainder of the remaining piles at this bit is $r$. If $c\ge k+1-r$, set the $d$-th bit of exactly $k+1-r$ of the selected piles to $1$; otherwise, since $c+r\le k$, select $r$ additional piles that have a $1$ at this bit and change their bit to $0$, while setting the bits of the previously selected piles to $0$. In this way, the number of selected piles never exceeds $k$.

### Staircase Nim

Staircase Nim is slightly more complex, as it allows stones to be moved between adjacent piles.

???+ abstract "Staircase Nim"
    There are $n$ piles of stones, with the $i$-th pile containing $a_i$ stones. Two players take turns; in each turn, one can either remove any number of stones from the $1$st pile, or move any number of stones from the $i$-th pile ($i>1$) to the $(i-1)$-th pile. One must make a move. The player who removes the last stone wins.

For this, we have the following conclusion:

???+ note "Theorem"
    The game is a P-position if and only if the Nim-sum of the stones in odd-numbered piles $a_1\oplus a_3\oplus\cdots\oplus a_{n-1+(n\bmod 2)}=0$.
    
    ??? note "Proof"
        Whenever a player moves stones from an even-numbered pile to an odd-numbered pile, the opponent can move those same stones to the next even-numbered pile (or remove them), so such moves do not affect the state of the odd-numbered piles. At this point, each move of stones from an odd-numbered pile to an adjacent even-numbered pile (or removal) can be viewed as an independent single-pile Nim game. According to the Sprague–Grundy theorem regarding the sum of games, the SG function value of Staircase Nim is the Nim-sum of the SG values of these subgames. This leads to the conclusion above.

### Fibonacci Nim

Fibonacci Nim is similar to Bachet's game in that there is only one pile of stones and a restriction on the number of stones that can be removed. Unlike Bachet's game, the restriction on the number of stones that can be removed in Fibonacci Nim is dynamic.

???+ abstract "Fibonacci Nim"
    There is a pile of $n$ stones. Two players take turns removing stones. The first player cannot remove all the stones; subsequently, the number of stones removed in each turn cannot exceed twice the number of stones removed in the previous turn (by the opponent). The number of stones removed must be at least $1$. The player who removes the last stone wins.

For this, we have the following conclusion:

???+ note "Theorem"
    At the start of the game, the state is a P-position if and only if the number of stones $n$ is a [Fibonacci number](../combinatorics/fibonacci.md).
    
    ??? note "Proof"
        Let $q$ be the quota of stones that can be removed in the current turn. In the first turn, $q=n-1$; in subsequent turns, $q$ is twice the number of stones removed in the previous turn. Consider the [Fibonacci representation](../combinatorics/fibonacci.md#fibonacci-coding) of the remaining stones $n$, which is the unique decomposition of $n$ into a sum of non-adjacent, positive Fibonacci numbers. We need to prove that the current state is an N-position if and only if $q$ is greater than or equal to the smallest Fibonacci number in the decomposition of $n$.
        
        The winning strategy is: if possible, remove all remaining stones; otherwise, remove the smallest Fibonacci number in the decomposition. Since the second-smallest Fibonacci number in the decomposition is strictly greater than twice the smallest, if the current turn cannot remove all stones, the opponent will not be able to remove the second-smallest Fibonacci number (which becomes the smallest in the next turn), ensuring the opponent is in a P-position.
        
        Conversely, if the current state is a P-position, let $k$ be the number of stones removed; it must be strictly less than the smallest Fibonacci number $F$ in the current decomposition. Suppose the smallest Fibonacci number in the next turn is $F'$, which must also be the smallest Fibonacci number in the decomposition of $F-k$. If $F'\le 2$, then since $k\ge 1$, the next turn's quota $2k\ge 2\ge F'$, which is already an N-position. Otherwise, let $F'=F''+F'''$ where $F''>F'''$, meaning $F''', F'', F'$ are three consecutive terms in the Fibonacci sequence. If $k<F''$, then using Fibonacci coding to calculate $k + (F-k)$ does not require carrying, so $F$ cannot be obtained. Therefore, $k\ge F''$. This shows that the next turn's quota $2k>F''+F'''=F'$, which is an N-position.

### Wythoff's Game

Wythoff's game allows removing items from multiple piles simultaneously, provided that the same number of items is removed from each pile.

???+ abstract "Wythoff's Game"
    There are two piles of stones with $a_1$ and $a_2$ stones respectively. Two players take turns removing stones from one pile or both piles. It is not allowed to take no stones, and when removing from both piles, the number of stones removed must be the same. The player who takes the last stone wins.

For this game, we have the following conclusion:

???+ note "Theorem"
    Let $a_1 \le a_2$. The first player loses if and only if $a_1 = \lfloor(a_2-a_1)\phi\rfloor$, where $\phi=(\sqrt{5}+1)/2$ is the golden ratio.

To prove this, we need the following lemma:

???+ abstract "Beatty Sequence"
    Let $r > 1$ be an irrational number. Its generated Beatty sequence is $\mathcal B_r = \{\lfloor kr\rfloor : k \in\mathbf N_+\}$.

???+ note "Rayleigh's Theorem"
    Let $r, s > 1$ be two irrational numbers such that $\dfrac{1}{r}+\dfrac{1}{s}=1$. Then, the sequences $\mathcal B_r$ and $\mathcal B_s$ form a partition of the set of positive integers $\mathbf N_+$. In this case, they are also called complementary Beatty sequences.
    
    ??? note "Proof"
        Let $\mathcal A_r=\{kr:k\in\mathbf N_+\}$. Consider sorting the elements in the set $\mathcal A=\mathcal A_r\cup\mathcal A_s$ to obtain the sequence $\{a_i\}_{i\in\mathbf N_+}$. We only need to prove that $i=\lfloor a_i\rfloor$ holds for all $i\in\mathbf N_+$, which implies that $\mathcal B_r\cup\mathcal B_s$ is a partition of $\mathbf N_+$.
        
        First, prove that there are no duplicate elements in the sequence. Suppose otherwise, that there exist $k, \ell \in \mathbf N_+$ such that $kr = \ell s$. Then, we have
        
        $$
        \dfrac{\ell}{k} = \dfrac{r}{s} = r - 1.
        $$
        
        However, the left side of the equation is a rational number, while the right side is an irrational number, which is a contradiction. Therefore, the numbers in the sequence are distinct.
        
        Next, prove that there are exactly $\lfloor a_i\rfloor$ numbers in the set $\mathcal A$ that are less than or equal to $a_i$. Suppose $a_i \in \mathcal A_r$, i.e., $a_i = kr$. By counting the elements in $\mathcal A_r$ and $\mathcal A_s$ separately, we find that the number of elements in $\mathcal A$ less than or equal to $a_i$ is exactly
        
        $$
        k + \left\lfloor\dfrac{kr}{s}\right\rfloor = k + \lfloor k(r-1)\rfloor = \lfloor kr\rfloor = \lfloor a_i\rfloor
        $$
        
        Furthermore, since the sequence $\{a_i\}$ is strictly increasing, there are exactly $i$ numbers less than or equal to $a_i$. This yields $i = \lfloor a_i \rfloor$.

From this, we can prove the aforementioned conclusion.

??? note "Proof of Wythoff's Game Conclusion"
    For all losing states $(a_1, a_2)$ with $a_1 < a_2$ as described in the theorem, let $k = a_2 - a_1 \in \mathbf N_+$. We have $a_1 = \lfloor k\phi \rfloor$ and $a_2 = \lfloor k(\phi+1) \rfloor$. Since $\phi$ is the golden ratio, $\dfrac{1}{\phi}+\dfrac{1}{\phi+1}=1$. By Rayleigh's Theorem, the sequences $\{\lfloor k\phi \rfloor\}$ and $\{\lfloor k(\phi+1) \rfloor\}$ form a partition of $\mathbf N_+$. This implies that in all losing states $(a_1, a_2)$ with $a_1 < a_2$, the components $a_1$ and $a_2$ cover all positive integers exactly once, and their difference $a_2 - a_1$ also covers all positive integers exactly once.
    
    In Wythoff's game, a legal move either keeps one component constant or keeps the difference between components constant. Thus, starting from a losing state, it is impossible to reach another losing state in one legal move. Conversely, for any winning state $(a_1, a_2)$, assume $a_1 \le a_2$ and let $k = a_2 - a_1$. If $a_1 > \lfloor k\phi \rfloor$, the first player can remove $(a_1 - \lfloor k\phi \rfloor)$ stones from both piles to reach a losing state. Otherwise, since $(a_1, a_2)$ is a winning state, we have $a_1 < \lfloor k\phi \rfloor$, implying $k \ge 1$. From the conclusion above (and the losing state $(0,0)$), for this $a_1$, there must exist a unique losing state $(a_1, a_2')$ (without requiring $a_1 \le a_2'$). Furthermore, if $a_1 \ge a_2'$, clearly $a_2' \le a_1 < a_2$; otherwise, if $a_1 < a_2'$, we can choose $k' = a_2' - a_1$ such that $a_1 = \lfloor k'\phi \rfloor$. Since $a_1 < \lfloor k\phi \rfloor$, we have $k' < k$, thus $a_2' = a_1 + k' < a_1 + k = a_2$. Therefore, as long as $a_1 < \lfloor k\phi \rfloor$, we must have $a_2' < a_2$, and the first player can remove $(a_2 - a_2')$ stones from the second pile to reach a losing state.

### Coin Flipping Games

Coin flipping games are also a common class of impartial games.

???+ abstract "Coin Flipping Game"
    Let $(S, \preceq)$ be a [well-founded partially ordered set](../order-theory.md), and let $f: S \rightarrow \mathcal P(\mathcal P S)$ be a mapping such that for all $s \in S$, the set $f(s)$ is non-empty, for every $T \in f(s)$, $s \in T$, and for all $t \in T$, $t \preceq s$. Each element of $S$ has a coin, which can be either heads-up or tails-up. Players take turns choosing a heads-up coin $s$ and a set $T \in f(s)$, and flipping all coins in $T$. The player who flips all coins to tails-up wins.

Coin flipping games represent a broad category of games. The specific form depends on the choice of the poset $S$ and the mapping $f$. The condition on $f$ ensures that in every move, there exists a heads-up coin $s$ such that all other elements in $T$ precede $s$, guaranteeing that the game terminates in a finite number of steps.

???+ example "Examples"
    1.  Let $S=\{1, 2, \dots, n\}$ and $f(s)=\{\{t, s\} : t \le s\}$. This is equivalent to having a row of $n$ coins where each move involves flipping a heads-up coin and optionally flipping one coin to its left.
    2.  Let $S=\{1, 2, \dots, n\}$ and $f(s)=\{[t, s] : t \le s\}$. This is equivalent to having a row of $n$ coins where each move involves flipping a contiguous segment of coins, provided the rightmost coin in the segment is heads-up before the flip.
    3.  Let $S=\{1, 2, \dots, n\}^2$ and $f(s)=\{\{s\}\}$. This is equivalent to having an $n \times n$ grid of coins where each move involves flipping exactly one heads-up coin.
    4.  Let $S$ be the set of nodes in a rooted tree, and $f(s)$ be the set of all subsets of the path from $s$ to the root that contain $s$. This is equivalent to having a coin at each node of a rooted tree, where each move involves flipping a heads-up coin and optionally flipping any number of its ancestors.

Despite their variety, the approach to solving these games is consistent. For a coin flipping game $(S, f)$, let $G_s$ be the position where only the coin at $s$ is heads-up. These are called basic positions. Any position $G$ can be viewed as the sum of games corresponding to these basic positions. That is, the following holds:

???+ note "Theorem"
    For a coin flipping game $(S, f)$ and a position $G$, let $H(G) \subseteq S$ be the set of positions where the coins are heads-up. The SG function value of position $G$ is
    
    $$
    \operatorname{SG}(G) = \bigoplus_{s\in H(G)}\operatorname{SG}(G_s).
    $$
    
    ??? note "Proof"
        Consider a related game: in a position $G'$, each element $s \in S$ has a number of stones. A move consists of removing one stone from $s$ and placing one stone at each element in $T \setminus \{s\}$ for some $T \in f(s)$. We define basic positions $G'_s$ as having exactly one stone at $s$. Every position in this game is the sum of games corresponding to its stones. Since the SG value of a position with multiple stones is the XOR sum of the SG values of the individual stones, and the SG value of a stone at $s$ is independent of the number of stones at $s$ (only parity matters), we have:
        
        $$
        \operatorname{SG}(G') = \bigoplus_{s\in H(G')} \operatorname{SG}(G'_s).
        $$
        
        We now establish the equivalence between game $G'$ and game $G$. As long as the set of positions with an odd number of stones in $G'$ is the same as the set of heads-up coins in $G$, $G'$ and $G$ are equivalent. According to Lemma 2 in the [Sprague–Grundy Function](#spraguegrundy-theory) section, this is equivalent to proving that $G+G'$ is a losing state. The second player's winning strategy is to mirror the first player's move: if the first player removes a stone from $s$ where there is more than one stone, the second player does the same; otherwise, the second player chooses the same $s$ and $T \in f(s)$ but in the "other" game (flipping coins if the first player removed a stone, and vice versa). The second player can always maintain the invariant that the set of positions with an odd number of stones in $G'$ matches the set of heads-up coins in $G$. Thus, the first player eventually runs out of moves and loses. The theorem is proved.

Using this result, to determine if a position is a winning state, one only needs to calculate the SG values of the basic positions for all heads-up coins and compute their Nim-sum. These SG values can be calculated inductively:

$$
\operatorname{SG}(G_s) = \operatorname{mex}\limits_{T\in f(s)}\bigoplus_{t\in T\setminus\{s\}}\operatorname{SG}(G_t).
$$

This provides a recurrence relation for the SG values of basic positions.

### Bipartite Graph Game

Prerequisite: [Maximum Bipartite Matching](../../graph/graph-matching/bigraph-match.md)

At the end of this section, we discuss the Bipartite Graph Game. Although this game is often called the Bipartite Graph Game, its description and the proof of its conclusion have nothing to do with the structure of bipartite graphs; therefore, the conclusion actually holds for general undirected graphs as well. However, since maximum matching in general graphs is more complex, this conclusion often appears in problems involving bipartite graphs.

???+ abstract "Bipartite Graph Game"
    Two players take turns moving. Each player faces a state consisting of an undirected graph $G=(V,E)$ and one of its vertices $v \in V$. In a player's turn, if the current state is $(G,v)$, the player must choose a vertex $u$ adjacent to $v$. Then, vertex $v$ and all its incident edges are removed from graph $G$, resulting in a residual graph $G'$. The new state is $(G',u)$, which is passed to the next player. If a player starts their turn and the current vertex $v$ has no adjacent vertices in the graph (i.e., no legal move exists), that player cannot move and thus loses the game.

For this, we have the following conclusion:

???+ note "Theorem"
    The first player has a winning strategy if and only if vertex $v$ is a critical vertex for the maximum matching of graph $G$, meaning that vertex $v$ is a matched vertex in all maximum matchings of graph $G$.
    
    ??? note "Proof"
        First, suppose vertex $v$ is a critical vertex for the maximum matching of $G$. Let $M$ be a maximum matching of $G$. The first player can move to the vertex $u$ that is matched with $v$ in $M$. Since $v$ appears in all maximum matchings of $G$, the size of the maximum matching of the residual graph $G'$ is at most $|M|-1$; furthermore, removing the edge $(u,v)$ from $M$ yields a matching $M'$ of size $|M|-1$ in $G'$. Combining these, $M'$ is a maximum matching of $G'$. However, in the state faced by the second player, vertex $u$ is not a matched vertex in $M'$. Therefore, the second player must be in a losing state.
        
        Conversely, suppose there exists a maximum matching $M$ such that $v$ is an unmatched vertex. Since $M$ does not contain vertex $v$, it is also a maximum matching of the residual graph $G'$; therefore, any maximum matching $N$ of $G'$ is a maximum matching of $G$ that does not contain $v$. The vertex $u$ adjacent to $v$ must be a matched vertex in $N$; otherwise, we could add the edge $(u,v)$ to $N$ to obtain a larger matching in $G$. This shows that $u$ is a critical vertex for the maximum matching of $G'$. Therefore, no matter what the first player chooses, the second player is in a winning state.

For the algorithm to find critical vertices of a maximum bipartite matching, see [Maximum Bipartite Matching](../../graph/graph-matching/bigraph-match.md#critical-points-of-maximum-matching).

Additionally, there is a variant of the Bipartite Graph Game:

???+ abstract "Variant of the Bipartite Graph Game"
    Let $G=(V,E)$ be an undirected graph, and a stone is placed on each vertex of the graph. Two players take turns removing stones. At the start of the game, the first player can remove any stone; in subsequent turns, the vertex from which a player removes a stone must be adjacent to the vertex from which the opponent removed a stone in the previous turn. The first player unable to remove a stone loses the game.

Clearly, this variant is equivalent to letting the first player choose the initial state in the Bipartite Graph Game described above, and then starting the Bipartite Graph Game from the second player's turn. Therefore, in this variant, the first player loses if and only if every vertex is a critical vertex for the maximum matching, which means graph $G$ has a [Perfect Matching](../../graph/graph-matching/graph-match.md#introduction).

## Misere Nim

This section discusses the solution to Misere Nim.

???+ abstract "Misere Nim"
    There are $n$ piles of stones, with the $i$-th pile having $a_i$ stones. Two players take turns removing any number of stones from any single pile, but they must remove at least one. The player who takes the last stone loses.

For this, we have the following conclusion:

???+ note "Theorem"
    In Misere Nim, the state $(a_1, a_2, \dots, a_n)$ is a losing state $\mathcal P$ if and only if:
    
    1.  There exists $i$ such that $a_i > 1$, and the Nim-sum $a_1 \oplus a_2 \oplus \dots \oplus a_n = 0$, or
    2.  For all $i$, $a_i \le 1$, and the number of remaining non-empty piles is odd.
    
    ??? note "Proof"
        Since the inability to move is a winning state $\mathcal N$ (in Misere play), we can prove by induction that if every pile has at most one stone, an odd number of non-empty piles corresponds to a losing state $\mathcal P$, and an even number corresponds to a winning state $\mathcal N$.
        
        Next, consider the case where some piles have more than 1 stone.
        
        Case A: If only one pile has more than 1 stone, the Nim-sum must be non-zero. Furthermore, the first player can choose to move to a state where all piles have at most 1 stone, and can control the parity of the remaining non-empty piles. Therefore, this is a winning state $\mathcal N$.
        
        Case B: If more than one pile has more than 1 stone, then no matter what move is made, the next state will still have at least one pile with more than 1 stone. According to the inductive hypothesis, in the next state, a losing state corresponds to a Nim-sum of zero, and a winning state corresponds to a non-zero Nim-sum. This is identical to the inductive hypothesis for normal Nim. Therefore, repeating the argument for Nim, we know that the current state also follows the conclusion that a Nim-sum of zero corresponds to a losing state.

## Games on Directed Graphs

The impartial games discussed in this article require that the same state cannot appear twice, and there is no possibility of a draw. Therefore, the corresponding game graphs are always Directed Acyclic Graphs (DAGs). This section relaxes this restriction and discusses how to determine whether each state is a win, loss, or draw in a general directed graph.

The rules for games on directed graphs are generally consistent with other impartial games: starting from an initial state, players take turns moving along the edges of the directed graph until no moves are possible. Depending on whether the game follows normal or misere rules, the player unable to move is either the loser or the winner. In such games, there are three possibilities for the outcome of each state: win, loss, or draw. In a draw, the game never terminates. Although slightly more complex, the [Lemma on Game Graphs and States](#game-graph-and-states) regarding losing and winning states still holds, and the remaining states are draw states:

-   If a state has successor states, it is a winning state if and only if at least one successor state is a losing state;
-   If a state has successor states, it is a losing state if and only if all successor states are winning states;
-   If a state cannot be classified as a winning or losing state, it is a draw state.

To classify all states into these three categories, one can use an approach similar to [Topological Sort](../../graph/topo.md):

1.  Initialize by recording the out-degree of all states, push all states with an out-degree of zero into a queue, and set them as losing or winning states based on whether the game follows normal or misere rules.
2.  Pop a state from the queue. If it is a losing state, set all unclassified predecessor states to winning states; otherwise, the current state is a winning state, decrement the out-degree of all its predecessor states, and set any predecessor state whose out-degree becomes zero to a losing state. Push any predecessor states that can now be classified as winning or losing into the queue.
3.  The algorithm terminates when the queue is empty. Any states not classified as winning or losing are draw states.

This algorithm can classify all states in $O(|V|+|E|)$ time.

## Example Problems

This section discusses some typical example problems.

???+ example "[Luogu P2148 [SDOI2009] E&D](https://www.luogu.com.cn/problem/P2148)"
    There are $2n$ piles of stones. For $k=1, 2, \dots, n$, piles $2k-1$ and $2k$ form a group. Two players take turns choosing a group, removing one pile, and splitting the other pile into two non-empty piles, placing them in the two positions previously occupied by the group. If all piles have only one stone, the current player has no legal moves and loses. Given the number of stones in each pile $\{a_i\}_{i=1}^{2n}$, determine if it is a winning state for the first player.
    
    ??? note "Solution"
        Clearly, the games for different groups are independent, so we only need to calculate the SG value for each group to compute the SG value of the entire game and determine if it is a winning state. The key is how to calculate the SG value for a group of piles. This is not easy. A common approach for such game theory problems is to generate a table. Let the SG value be $f(i,j)$ when the number of stones in a group is $(i,j)$. Writing a brute-force program to generate the table yields:
        
        ```text
        0 1 0 2 0 1 0 3 0 1 0 2 0 1 0 4 
        1 1 2 2 1 1 3 3 1 1 2 2 1 1 4 4
        0 2 0 2 0 3 0 3 0 2 0 2 0 4 0 4
        2 2 2 2 3 3 3 3 2 2 2 2 4 4 4 4
        0 1 0 3 0 1 0 3 0 1 0 4 0 1 0 4
        1 1 3 3 1 1 3 3 1 1 4 4 1 1 4 4
        0 3 0 3 0 3 0 3 0 4 0 4 0 4 0 4
        3 3 3 3 3 3 3 3 4 4 4 4 4 4 4 4
        0 1 0 2 0 1 0 4 0 1 0 2 0 1 0 4
        1 1 2 2 1 1 4 4 1 1 2 2 1 1 4 4
        0 2 0 2 0 4 0 4 0 2 0 2 0 4 0 4
        2 2 2 2 4 4 4 4 2 2 2 2 4 4 4 4
        0 1 0 4 0 1 0 4 0 1 0 4 0 1 0 4
        1 1 4 4 1 1 4 4 1 1 4 4 1 1 4 4
        0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4
        4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
        ```
        
        This table has a clear pattern. A simple observation: the table is divided into several $2 \times 2$ matrices, where the top-left corner is always $0$, and the other three values are identical. Thus, we can compress this table by representing each $2 \times 2$ matrix with that common value (excluding the top-left corner):
        
        ```text
        1 2 1 3 1 2 1 4 
        2 2 3 3 2 2 4 4 
        1 3 1 3 1 4 1 4 
        3 3 3 3 4 4 4 4 
        1 2 1 4 1 2 1 4 
        2 2 4 4 2 2 4 4 
        1 4 1 4 1 4 1 4 
        4 4 4 4 4 4 4 4 
        ```
        
        We can see that this compressed table contains the values of the original table at corresponding positions plus one. The problem is actually solved. If we use 0-based indexing, the value $g(i,j)$ at $(i,j)$ in the table can be given by the following recurrence:
        
        $$
        g(i,j) =
        \begin{cases}
        0, & \text{if }2\mid i\text{ and }2\mid j,\\
        g(\lfloor i/2\rfloor,\lfloor j/2\rfloor)+1,& \text{otherwise}.
        \end{cases}
        $$
        
        The required SG function is $f(i,j) = g(i-1, j-1)$. Using this recurrence, the algorithm can compute $f(i,j)$ in $O(\log \max\{i,j\})$ time.
        
        Alternatively, by simple induction, $g(i,j)$ is the minimum number of times $i$ and $j$ can be repeatedly divided by 2 until both become even. In other words, it is the number of consecutive 1s at the end of the bitwise OR of $i$ and $j$. Thus, one can directly use `__builtin_ctz(~(i | j))` to calculate this value.
        
        In such problems, as long as the SG function expression is obtained through table observation, it is usually easy to prove by induction. The key to solving the problem lies in obtaining these conclusions in some form rather than deriving them. For example, given the conclusion, the recurrence relation in this problem can be proven by induction. Let $S_k$ be the set of SG values reachable by splitting $k$ stones into two non-empty piles; then $f(i,j) = \operatorname{mex}(S_i \cup S_j)$. Thus, $S_k$ has the recurrence:
        
        $$
        S_k = \{\operatorname{mex}(S_i \cup S_j) : i + j = k,~i,j\in\mathbf N_+\}.
        $$
        
        We need to prove that $d \in S_k$ if and only if the $d$-th bit (the lowest bit is the 0-th bit) of the binary representation of $(k-1)$ is 1.
        
        Using mathematical induction: the base case $S_1 = \varnothing$ is clearly true. Assume the proposition holds for all positive integers less than $k$. Then $d \in S_k$ if and only if there exist $i, j \in \mathbb{N}_+$ such that $i+j=k$, the $d$-th bits of $(i-1)$ and $(j-1)$ are both 0, and for every $d' < d$, at least one of them has a 1 at the $d'$-th bit. Clearly, such a split exists if and only if, considering only the bits from $0$ to $d$ (i.e., modulo $2^{d+1}$), the value of $(k-1) = (i-1) + (j-1) + 1$ is in the range $[2^d, 2^{d+1})$. This condition is equivalent to the $d$-th bit of $(k-1)$ being 1. Thus, the inductive step holds. The original proposition is proven.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <vector>
        
        int g(int i, int j) {
          return i % 2 == 0 && j % 2 == 0 ? 0 : g(i / 2, j / 2) + 1;
        }
        
        int f(int i, int j) { return g(i - 1, j - 1); }
        
        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            int n;
            std::cin >> n;
            int v = 0;
            for (int i = 0; i < n / 2; ++i) {
              int x, y;
              std::cin >> x >> y;
              v ^= f(x, y);
            }
            std::cout << (v ? "YES" : "NO") << '\n';
          }
          return 0;
        }
        ```

???+ example "[Luogu P5675 [GZOI2017] Stone Taking Game](https://www.luogu.com.cn/problem/P5675)"
    There are $n$ piles of stones, with the $i$-th pile having $a_i$ stones. Two people play Nim. Now, one can arbitrarily specify a subset of piles as the initial state and designate one pile from which the first player must remove stones in the first round, without specifying the number of stones to remove. How many such specifications exist such that the first player cannot win? Data constraints: $n, a_i \le 200$.
    
    ??? note "Solution"
        This type of problem requires combining conclusions from common games with other knowledge. Suppose the first player is required to remove stones from the $i$-th pile, and the Nim-sum of all specified piles is $v$. The first player cannot win if and only if $a_i \le a_i \oplus v$, meaning the number of stones in the $i$-th pile $a_i$ does not exceed the Nim-sum of the remaining piles $a_i \oplus v$. Since the data range is small, we can iterate over the pile designated for the first move. When iterating over the $i$-th pile, the number of ways to choose a subset of the remaining piles to get different Nim-sums can be calculated via DP. Finally, sum the number of ways where the resulting Nim-sum is greater than or equal to $a_i$.
    
    ??? note "Reference Code"
        ```cpp
        #include <array>
        #include <iostream>
        #include <vector>
        
        int main() {
          constexpr int M = 1e9 + 7;
          constexpr int L = 256;
          int n;
          std::cin >> n;
          std::vector<int> a(n);
          for (auto& x : a) std::cin >> x;
          int res = 0;
          for (int i = 0; i < n; ++i) {
            std::array<int, L> dp = {};
            dp[0] = 1;
            for (int j = 0; j < n; ++j) {
              if (j == i) continue;
              std::array<int, L> _dp = {};
              for (int v = 0; v < L; ++v) {
                _dp[v] = (dp[v] + dp[v ^ a[j]]) % M;
              }
              dp = std::move(_dp);
            }
            for (int v = a[i]; v < L; ++v) {
              res = (res + dp[v]) % M;
            }
          }
          std::cout << res << std::endl;
          return 0;
        }
        ```

???+ example "[Luogu P2599 [ZJOI2009] Stone Taking Game](https://www.luogu.com.cn/problem/P2599)"
    There are $n$ piles of stones, with the $i$-th pile having $a_i$ stones. Two players take turns removing stones, each time choosing one of the two piles at the ends and removing any number of stones, but at least one. The player who takes the last stone wins. Determine if the first player wins.
    
    ??? note "Solution"
        Since there are no independent subgames in this problem, it essentially relies on the [Lemma on Game Graphs and States](#game-graph-and-states). Start by analyzing the simplest cases. When $n \le 2$, it is Nim. When $n \ge 3$, the problem becomes complex. However, since only the piles at the ends can be operated on, let their stone counts be $x$ and $y$. Further, let $f(x,y)$ be the indicator function for a winning state for the first player ($f(x,y)=1$ if winning, $0$ otherwise). It is easy to find that $f(x,y)$ satisfies the recurrence: $f(x,y)=0$ if and only if for all $s < x$ and $t < y$, $f(x,t)=f(s,y)=1$. The base cases are when $x=0$ or $y=0$, where the game has fewer than $n$ piles, requiring consideration of the number of intermediate piles. Thus, assume $f(x,0)$ and $f(0,y)$ are known, and consider how to derive all $f(x,y)$ values. This is not difficult. Consider an infinite matrix with index set $\mathbb{N} \times \mathbb{N}$; finding $f(x,y)$ is equivalent to filling it with 0s and 1s such that each row and column has at most one 0, and if no 0 has appeared in the same row or column previously, the position must be 0. The position of 0 in each row effectively defines a function from row index $x$ to column index $y$. After trying a few examples (i.e., generating a table), one can find that if $x_0$ is the unique $x$ such that $f(x,0)=0$, and $y_0$ is the unique $y$ such that $f(0,y)=0$, then for any positive integer $x$, the condition $f(x,y)=0$ holds if:
        
        $$
        y = \begin{cases}
        0, & x = x_0,\\
        x - 1, & x_0 < x \le y_0,\\
        x + 1, & y_0 \le x < x_0,\\
        x, & \text{otherwise}.
        \end{cases}
        $$
        
        That is, once $x_0$ and $y_0$ are known, any $f(x,y)$ can be calculated in $O(1)$ time. $x_0$ and $y_0$ can be calculated recursively. For example, $x_0$ is the unique solution to $f(x,0)=0$, but $f(x,0)$ can be calculated by removing the rightmost pile and considering the remaining $n-1$ piles; i.e., considering only the first $n-1$ piles, one can calculate $f_{1,n-1}(x,y)$, and clearly $f(x,0) = f_{1,n-1}(x, a_{n-1})$. Similarly, removing the leftmost pile and calculating $f_{2,n}(x,y)$ gives $f(0,y) = f_{2,n}(a_2, y)$. The inner functions $f_{1,n-1}(x,y)$ and $f_{2,n}(x,y)$ depend on even deeper functions. This is a typical [Interval DP](../../dp/interval.md). Each layer only needs to maintain the $x_0$ and $y_0$ of the corresponding function.
    
    ??? note "Reference Code"
        ```cpp
        #include <array>
        #include <iostream>
        #include <vector>
        
        int main() {
          // Transition helper as explained above.
          auto calc = [](int x0, int y0, int x) -> int {
            return x == x0 ? 0
                           : ((x < x0 && x < y0) || (x > x0 && x > y0)
                                  ? x
                                  : (x0 < y0 ? x - 1 : x + 1));
          };
        
          int t;
          std::cin >> t;
          for (; t; --t) {
            int n;
            std::cin >> n;
            std::vector<int> a(n);
            for (auto& x : a) std::cin >> x;
        
            // dp[i][j][0] = the unique value x such that
            //     f_{i-1,j}(x, a_j) = 0
            // i.e. the interval game [i, j] is in a P-position
            // when a pile of size x is attached to the LEFT.
            //
            // dp[i][j][1] = the unique value y such that
            //     f_{i,j+1}(a_i, y) = 0
            // i.e. the interval game [i, j] is in a P-position
            // when a pile of size y is attached to the RIGHT.
            std::vector<std::vector<std::array<int, 2>>> dp(
                n, std::vector<std::array<int, 2>>(n));
        
            // Base case: single-element interval [i, i].
            // The "left" and "right" pile values both equal a[i].
            for (int i = 0; i < n; ++i) dp[i][i][0] = dp[i][i][1] = a[i];
        
            // Build up intervals of increasing length d.
            for (int d = 1; d < n; ++d) {
              for (int i = 0; i + d < n; ++i) {
                dp[i][i + d][0] =
                    calc(dp[i][i + d - 1][1], dp[i][i + d - 1][0], a[i + d]);
                dp[i][i + d][1] = calc(dp[i + 1][i + d][0], dp[i + 1][i + d][1], a[i]);
              }
            }
        
            // The original game corresponds to attaching nothing on the left.
            // It is a P-position if and only if the unique value x satisfying
            //     f_{-1, n-1}(x, a_{n-1}) = 0
            // is x = 0.
            std::cout << (dp[0][n - 1][0] != 0) << '\n';
          }
          return 0;
        }
        ```

## Practice Problems

First, here are some template problems. They are simple applications of the conclusions in this article:

-   [Luogu P2197 [Template] Nim Game](https://www.luogu.com.cn/problem/P2197)
-   [Luogu P2252 [SHOI2002] Stone Taking Game](https://www.luogu.com.cn/problem/P2252)
-   [Luogu P2594 [ZJOI2009] Coloring Game](https://www.luogu.com.cn/problem/P2594)
-   [Luogu P3185 [HNOI2007] Splitting Game](https://www.luogu.com.cn/problem/P3185)
-   [Luogu P3480 [POI 2009] KAM-Pebbles](https://www.luogu.com.cn/problem/P3480)
-   [Luogu P4101 [HEOI2014] Everyone Says Jiangnan is Good](https://www.luogu.com.cn/problem/P4101)
-   [Luogu P4279 [SHOI2008] Little John's Game](https://www.luogu.com.cn/problem/P4279)
-   [Luogu P6487 [COCI 2010/2011 #4] HRPA](https://www.luogu.com.cn/problem/P6487)
-   [Luogu P6560 [SBCOI2020] The Passage of Time](https://www.luogu.com.cn/problem/P6560)
-   [Luogu P7589 Othello (2021 CoE-II B)](https://www.luogu.com.cn/problem/P7589)
-   [AtCoder Regular Contest 168 B - Arbitrary Nim](https://atcoder.jp/contests/arc168/tasks/arc168_b)

Next are some problems that are more thought-provoking or comprehensive:

-   [Luogu P2490 [SDOI2011] Othello](https://www.luogu.com.cn/problem/P2490)
-   [Luogu P3179 [HAOI2015] Array Game](https://www.luogu.com.cn/problem/P3179)
-   [Luogu P5363 [SDOI2019] Moving Coins](https://www.luogu.com.cn/problem/P5363)
-   [Luogu P5970 [POI 2016] Nim z utrudnieniem](https://www.luogu.com.cn/problem/P5970)
-   [Luogu P6791 [SNOI2020] Stone Taking](https://www.luogu.com.cn/problem/P6791)
-   [Luogu P7864 [EVOI-RD1] Picking Leaves](https://www.luogu.com.cn/problem/P7864)
-   [Luogu P8347 [Wdoi-6] The Moon on the Other Side](https://www.luogu.com.cn/problem/P8347)
-   [AtCoder Grand Contest 002 E - Candy Piles](https://atcoder.jp/contests/agc002/tasks/agc002_e)
-   [AtCoder Grand Contest 010 F - Tree Game](https://atcoder.jp/contests/agc010/tasks/agc010_f)
-   [AtCoder Grand Contest 017 D - Game on Tree](https://atcoder.jp/contests/agc017/tasks/agc017_d)
-   [AtCoder Beginner Contest 278 G - Generalized Subtraction Game](https://atcoder.jp/contests/abc278/tasks/abc278_g)
-   [SPOJ COT3 - Combat on a tree](https://www.spoj.com/problems/COT3/)
-   [Codeforces 494 E. Sharti](https://codeforces.com/problemset/problem/494/E)
-   [Codeforces 1149 E. Election Promises](https://www.luogu.com.cn/problem/CF1149E)
-   [Codeforces 1451 F. Nullify The Matrix](https://codeforces.com/problemset/problem/1451/F)
-   [Codeforces 1704 F. Colouring Game](https://codeforces.com/problemset/problem/1704/F)

Finally, here are some problems on Bipartite Graph Games. Since they require algorithms for bipartite matching, they are listed separately:

-   [Luogu P4136 Who Can Win?](https://www.luogu.com.cn/problem/P4136)
-   [Luogu P4617 [COCI 2017/2018 #5] Planinarenje](https://www.luogu.com.cn/problem/P4617)
-   [Luogu P4055 [JSOI2009] Game](https://www.luogu.com.cn/problem/P4055)
-   [Luogu P1971 [NOI2011] Rabbit and Egg Game](https://www.luogu.com.cn/problem/P1971)
-   [Codeforces 1147 F. Zigzag Game](https://codeforces.com/problemset/problem/1147/F)

## References

-   [(Repost) Nim Game Theory (Complete Collection) by exponent - Cnblogs](http://www.cnblogs.com/exponent/articles/2141477.html)
-   [[Combinatorial Games and Game Theory] [Study Notes] by Candy? - Cnblogs](https://www.cnblogs.com/candy99/p/6548836.html)
-   [Nim - Wikipedia](https://en.wikipedia.org/wiki/Nim)
-   [Sprague–Grundy theorem - Wikipedia](https://en.wikipedia.org/wiki/Sprague%E2%80%93Grundy_theorem)
-   [Nimber - Wikipedia](https://en.wikipedia.org/wiki/Nimber)
-   [Beatty Sequence - Wikipedia](https://en.wikipedia.org/wiki/Beatty_sequence)
-   [Games on arbitrary graphs - CP Algorithms](https://cp-algorithms.com/game_theory/games_on_graphs.html)
-   [Algorithm Study Notes (74): Bipartite Graph Games by Pecco - Zhihu](https://zhuanlan.zhihu.com/p/359334008)
-   Conway, John H. On numbers and games. AK Peters/CRC Press, 2000.
-   Berlekamp, Elwyn R., John H. Conway, and Richard K. Guy. Winning ways for your mathematical plays, volume 1-4. AK Peters/CRC Press, 2001-2004.

[^n-vs-p]: The terms "$\mathcal N$-position" and "$\mathcal P$-position" stand for "Next player wins" and "Previous player wins," respectively.

[^more-sums]: The "sums" discussed in this article are **disjunctive sums** under **long rules**. This is the most common way to combine games. There are other ways to combine games; for a detailed discussion, refer to Chapter 14 of the book *On Numbers and Games* by John H. Conway (AK Peters/CRC Press, 2000).
