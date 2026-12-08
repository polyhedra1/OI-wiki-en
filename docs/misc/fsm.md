author: CCXXXI, countercurrent-time, Enter-tainer, FFjet, H-J-Granger, Ir1d, mgt, NachtgeistW, orzAtalod, ouuan, SukkaW

Prerequisite knowledge: [Languages and Decision Problems](./cc-basic.md#computability)

A **Finite State Automaton** (FSM, also referred to as an automaton in this article) is the simplest class of computational models, characterized by extremely limited descriptive power and resources. Automata are widely used in OI and computer science, and their core ideas are involved in many string algorithms. Therefore, it is recommended to learn automata before studying certain string algorithms ([KMP](../string/kmp.md), [AC Automaton](../string/ac-automaton.md), [SAM](../string/sam.md)).

## Introduction to Automata

First, let's understand what an automaton is used for: an automaton is a mathematical model for determining whether a signal sequence satisfies a certain specific pattern or rule.

Some terminology in this statement can be explained more concretely. A "signal sequence" refers to a series of signals arranged in order, such as each character of a string from front to back, each number of an array from $1$ to $n$, or each digit of a number from most significant to least significant. "Determining whether it satisfies a certain rule" can be understood as: we care about whether this sequence belongs to a specific set. This set is defined by rules we set up in advance, such as "all binary strings of even length" or "all palindromic strings".

Sometimes we need to answer questions of this type: Does a given sequence possess a certain property? For example, is a binary number odd, is a string a palindrome, or is it a subsequence of another string, and so on. An automaton is the mathematical tool used to solve these kinds of problems.

The working principle of an automaton is very similar to a flowchart. Suppose you want to order a cup of milk tea on a delivery platform; all your choices constitute a sequence. The following flowchart is an example:

![order fsm](./images/fsm1.svg)

For example, your choice sequence is "Open ordering interface -> Select milk tea -> Have enough money for milk tea". The states you pass through in order might be "Delivery platform -> Ordering interface -> Pay for milk tea -> Get milk tea". This "milk tea automaton" determines whether you successfully bought milk tea based on the choice sequence. There may be more than one path leading to the same state. Similarly, failing to buy milk tea could mean you exited directly at the ordering interface, or you lacked the money for milk tea so you couldn't buy it.

Through this automaton, we divide the signal sequences into two categories: signal sequences that successfully bought milk tea, and signal sequences that did not buy milk tea. Depending on the final state reached, we have completed a decision problem.

Although we just used a flowchart to analogize the working process of an automaton, a flowchart itself is only an intuitive visualization tool and does not constitute a mathematical definition of an automaton. To characterize the structure of an automaton more precisely, we need to abstract the elements in the flowchart. After abstraction, we find that the structure of a flowchart can actually be simplified into a directed graph, where each node represents a state and each directed edge represents a transition between states.

Therefore, the core structure of an automaton can be formally viewed as a directed graph, which we call a **state graph**.

The working method of an automaton is similar to a flowchart, with the differences being: every node of an automaton is a decision node; the nodes of an automaton are simply pure states rather than tasks; and the edges of an automaton can accept multiple characters (not limited to `T` or `F`).

For example, the automaton that accomplishes "determining whether a binary number is even" is as follows:

![example fsm](./images/fsm2.svg)

Starting from the initial node, accept the binary sequence of this number from most significant to least significant, and then look at where it finally stops. If it finally stops at the red circled node, it is even; otherwise, it is not.

Here, we need to emphasize that terms like "characters" and "alphabet" will be mentioned multiple times below. This does not mean automata can only be applied to the field of strings. Characters are not necessarily letters like $\tt abc\cdots z$; they can also be choices.

If it is necessary to determine the relationship between a finite signal sequence and another signal sequence (for example, whether this finite signal sequence is a substring of another signal sequence), then the common method is to construct an automaton specifically for this finite signal sequence. This will be covered when learning KMP.

It should be noted that an automaton is merely a **mathematical model**, **not an algorithm**, and **not a data structure**. There are many ways to implement the same automaton, which may yield different time and space complexities.

Next, you can choose to continue studying automata further on this page, or go learn specific examples such as [KMP](../string/kmp.md), [AC Automaton](../string/ac-automaton.md), or [SAM](../string/sam.md).

FSMs are divided into two categories: Deterministic Finite Automata and Nondeterministic Finite Automata.

## Deterministic Finite Automaton

A **Deterministic Finite Automaton** (DFA) is characterized by the fact that its decision process is deterministic. Taking the "milk tea automaton" as an example, as long as you open the ordering interface, you will enter the ordering interface; unexpected situations like a network crash preventing it from opening or the phone running out of battery and turning black will not occur.

???+ abstract "DFA"
    A DFA is a 5-tuple $(Q,\Sigma,\delta,q_0,F)$, consisting of:
    
    1.  A **finite set of states** $Q$. If a DFA is viewed as a directed graph, the states in the DFA correspond to the vertices on the graph.
    2.  An **alphabet** $\Sigma$. The automaton can only take these characters as input.
    3.  A **transition function** $\delta:Q\times \Sigma \to Q$, which is a function taking two parameters and returning a value, where the first parameter and the return value are both states, and the second parameter is a character from the alphabet. If a DFA is viewed as a directed graph, the transition function in the DFA corresponds to the edges between vertices, with each edge labeled by a character.
    4.  A **start state** $q_0\in Q$, which is a special state. In different papers and articles, the start state is generally denoted by $s$, $\textit{start}$, or $q_0$. In this article, we choose to use $q_0$.
    5.  A **set of accept states** $F\subseteq Q$, which is a distinguished set of states.

A DFA can be simply represented by the following structure:

???+ example "Reference Implementation"
    ```cpp
    // Deterministic Finite Automaton (DFA)
    struct DFA {
      int m;                                // Alphabet size.
      int n;                                // Number of states.
      int q0;                               // Initial state.
      std::vector<std::vector<int>> trans;  // Transitions: trans[c][q].
      std::vector<int> acc;                 // Acceptance labels per state:
                                            // - 0 = non-accepting

      DFA(int m, int n = 0, int q0 = 0)
          : m(m), n(n), q0(q0), trans(m, std::vector<int>(n)), acc(n) {}

      // Returns minimized DFA via Hopcroft's algorithm.
      DFA hopcroft_minimize() const;
    };
    ```

The process of finding the sequence of states in the DFA for an input string $w$ and determining whether it is accepted is called **computation**.

???+ abstract "Computation Process of a DFA"
    Let $M=(Q,\Sigma,\delta,q_0,F)$ be a DFA and $w=w_1w_2\cdots w_n\in\Sigma^*$ be a string. If there exists a sequence of states $r_0,r_1,\cdots,r_n$ in $Q$ satisfying
    
    -   $r_0=q_0$,
    -   $\delta(r_i,w_{i+1})=r_{i+1}$ holds for all $i=0,1,\cdots,n-1$,
    -   $r_n\in F$,
    
    then $M$ is said to **accept** $w$. Otherwise, $M$ is said to **reject** $w$.

When a DFA reads a string, it transitions character by character from the initial state according to the transition function. If, after reading all the characters of a string, it resides in an accept state, we say this DFA **accepts** the string; otherwise, we say this DFA **rejects** the string.

???+ abstract "Formal Language"
    A **formal language**, or simply **language**, over an alphabet $\Sigma$ is a set $L$ of strings over $\Sigma$.

???+ abstract "Language Recognized by an Automaton"
    For an automaton $M$, the language it recognizes, denoted $L(M)$, is defined as the set of all strings it accepts $\{w\mid M\text{ accepts }w\}$.

Not all languages can be recognized by DFAs.

???+ abstract "Regular Language"
    If a language can be recognized by some DFA, it is called a **regular language**.

As mentioned above, an automaton can be represented by a state graph. Below is a DFA that accepts only and exclusively the strings $\tt a$, $\tt ab$, and $\tt aac$:

![](./images/fsm3.svg)

(Mismatch states are omitted in the figure; all undrawn transitions point to the mismatch state)

## Nondeterministic Finite Automaton

A **Nondeterministic Finite Automaton**[^nfa-and-nfaepsilon] (NFA) is a natural generalization of a DFA. In an NFA, for any state and any character, there may be zero, one, or multiple successor states. At the same time, the NFA discussed in this section allows accepting empty characters, meaning it can transition from a state to one of its successor states without consuming any characters.

For example, consider the "milk tea automaton" again. After placing an order, even if you have enough money for the milk tea, you might fail to buy it due to a poor network connection—this represents multiple successors. Alternatively, due to slow reaction time, even if the input string (i.e., the operation sequence) is the same, you might fail to buy milk tea because it is sold out; this is the presence of the empty character, which can be taken or bypassed. By slightly modifying the previous automaton, the above functionality can be implemented:

![order nfa](./images/fsm4.svg)

Clearly, every DFA is an NFA, so an NFA can recognize at least all regular languages. However, as an extension of a DFA, can an NFA recognize more languages? As it turns out, no; we will explore the equivalence between DFAs and NFA later.

???+ abstract "NFA"
    Let $\mathcal{P}(Q)$ denote the power set of $Q$. Let $\varepsilon\notin\Sigma$ denote the empty string, and write $\Sigma_\varepsilon = \Sigma\cup\{\varepsilon\}$. An NFA is a 5-tuple $(Q,\Sigma,\delta,q_0,F)$, consisting of:
    
    1.  A **finite set of states** $Q$,
    2.  An **alphabet** $\Sigma$,
    3.  A **transition function** $\delta:Q\times \Sigma_{\varepsilon} \to \mathcal{P}(Q)$, which is a function taking two parameters and returning a **set of states**, where the first parameter is a state and the second parameter is a character from the alphabet or the empty string $\varepsilon$, and the return value is the set of all possible successor states (possibly empty),
    4.  A **start state** $q_0\in Q$,
    5.  A **set of accept states** $F\subseteq Q$.

The computation process of an NFA is equivalent to running multiple DFAs simultaneously. Every step of the operation exhaustively explores all possibilities. Finally, as long as a single branch reaches an accept state, the NFA accepts the entire string.

???+ abstract "Computation Process of an NFA"
    Let $N=(Q,\Sigma,\delta,q_0,F)$ be an NFA. If a string $w$ can be expressed as some $y_1y_2\cdots y_m$ (where $y_i\in\Sigma_\varepsilon$), and there exists a sequence of states $r_0,r_1,\cdots,r_m$ in $Q$ satisfying
    
    -   $r_0=q_0$,
    -   $r_{i+1}\in\delta(r_i,y_{i+1})$ holds for all $i=0,1,\cdots,m-1$,
    -   $r_m\in F$,
    
    then $N$ is said to **accept** $w$. Otherwise, $N$ is said to **reject** $w$.

Because empty characters are allowed, when expressing a string $w$ as $y_1y_2\cdots y_m\in\Sigma^*_\varepsilon$, any number of empty characters can be inserted. For example, the string $\texttt{abc}$ can be expressed as $\texttt{a}\varepsilon\texttt{bc}\varepsilon\varepsilon\in\Sigma^*_\varepsilon$. Compared to a DFA where each input corresponds to a single result, each input in an NFA may correspond to multiple results, forming a result set.

[^nfa-and-nfaepsilon]: In some literature, automata that allow empty character $\varepsilon$ transitions are specifically called $\varepsilon$-NFA, while those without are called NFA. Here, we do not distinguish between them, following the treatment in Hopcroft et al.'s *Introduction to Automata Theory, Languages, and Computation*.

## Equivalence between DFA and NFA

Two automata are defined to be equivalent if and only if they recognize the same language. DFA and NFA are equivalent, meaning that every NFA is equivalent to some DFA; therefore, the class of languages recognized by NFA is also the set of all regular languages. Every DFA can be directly viewed as an NFA; conversely, an NFA can be converted into a DFA via the **powerset construction**.

???+ abstract "Powerset Construction"
    Suppose the NFA is $N = (Q, \Sigma, \delta, q_0, F)$. Define $E(q)$ as the set of states reachable from state $q$ by following only $\varepsilon$-transitions (including $q$ itself), which is the $\varepsilon$-closure of $q$.
    
    Construct the DFA $M = (Q', \Sigma, \delta', E(q_0), F')$, where:
    
    -   **Finite set of states** $Q' = \mathcal{P}(Q)$,
    -   **Transition function** $\delta' : Q' \times \Sigma \to Q'$ satisfies $\delta'(S, c) = \bigcup_{q \in S,~q' \in \delta(q, c)} E(q')$,
    -   **Set of accepting states** $F' = \{ S \subseteq Q \mid S \cap F \neq \varnothing \}$.
    
    Clearly, at each step of the computation, the state in which $M$ resides corresponds to the set of states that $N$ could possibly be in.

Although NFAs and DFAs have the same language recognition power, NFAs still have their uses: for certain regular languages, the number of states required to represent them using an NFA is far smaller than the number required by a DFA. For example, one can construct an NFA with $n$ states such that its corresponding minimum DFA has $\Theta(2^n)$ states. In this case, computing directly with the NFA has a better time complexity.

## Time Complexity of Computing DFA and NFA

Let the given string length be $n$, the number of states in the automaton be $s$, and the alphabet size be a constant. Then obviously, the time complexity of DFA computation is $O(n)$, which only requires simulating the process described above.

The naive time complexity for computing an NFA is $O(ns^2)$, because it is necessary to consider every successor and the complexity required for state merging. Of course, one can use bitsets or the Method of Four Russians to optimize the computational complexity to $O\left(\dfrac{ns^2}{w}\right)$ or $O\left(\dfrac{ns^2}{w\cdot \log n}\right)$.

## Regular Expressions and Regular Languages

This section discusses the definitions and properties of regular expressions and regular languages, and explores the relationship between regular expressions and FSMs.

### Regular Expressions

A **regular expression** (regex) is another commonly used method for describing regular languages. Although we can see this name in many modern languages (such as Python), these languages actually implement a superset of regular expressions.

???+ abstract "Regular Expression"
    Given an alphabet $\Sigma$, a regular expression is a string of symbols inductively defined by the following rules:
    
    1.  Any character $c \in \Sigma$ is a regular expression;
    2.  The empty string symbol $\varepsilon$ is a regular expression;
    3.  The empty language symbol $\varnothing$ is a regular expression;
    4.  If $R_1$ and $R_2$ are regular expressions, then $(R_1 + R_2)$, $(R_1 R_2)$ (also denoted as $(R_1 \cdot R_2)$), and $(R_1^\ast)$ are all regular expressions.

The goal of a regular expression is to describe a language through these symbols. Each regular expression has a corresponding formal language.

???+ abstract "Language Represented by a Regular Expression"
    Let the formal language corresponding to each regular expression $R$ be $L(R)$, then we have:
    
    1.  If $R = c$, where $c \in \Sigma$, then $L(R) = \{c\}$;
    2.  If $R = \varepsilon$, then $L(R) = \{\varepsilon\}$;
    3.  If $R = \varnothing$, then $L(R) = \varnothing$;
    4.  If $R = (R_1 + R_2)$, then $L(R) = L(R_1) \cup L(R_2)$;
    5.  If $R = (R_1 R_2) = (R_1\cdot R_2)$, then $L(R) = \{ uv \mid u \in L(R_1),~ v \in L(R_2) \}$, where $uv$ refers to concatenating the two strings together;
    6.  If $R = (R_1^\ast)$, then $L(R) = \{u_1 u_2 \cdots u_n \mid u_i \in L(R_1),\ n \in \mathbf{N}_+\}\cup\{\varepsilon\}$, also called the **Kleene star** or **Kleene closure**, referred to as closure for short.

Of course, once operator precedence is established, these parentheses can be omitted when no ambiguity arises.

???+ example "Example"
    Let $L(R_1) = \{0,\ 01\}$ and $L(R_2) = \{\varepsilon,\ 1,\ 11,\ 111,\ \dots\}$, then we have:
    
    -   $L(R_1R_2) = \{0,\ 01,\ 011,\ 0111,\ \dots\}$,
    -   $L(R_2^\ast) = L(R_2)$,
    -   $L(R_1 + R_2) = \{0,\ 01,\ \varepsilon,\ 1,\ 11,\ 111,\ \dots\}$.

Every regular expression can be converted into an NFA via [Thompson's construction](https://en.wikipedia.org/wiki/Thompson%27s_construction), and every DFA can be converted into a regular expression via the [State Elimination Method][^state-elimination-method]. Therefore, regular expressions and FSMs are equivalent.

### Regular Languages

In this subsection, we do not consider specific regular expressions, but instead consider regular expressions parameterized by variables (where variables can be any regular languages). Applying algebraic laws of regular expressions helps simplify them.

???+ note "Algebraic Properties of Regular Languages"
    1.  Commutativity of union: $L + M = M + L$
    2.  Associativity of union: $(L + M) + N = L + (M + N)$
    3.  Associativity of concatenation: $(LM)N = L(MN)$
    4.  $\varnothing$ is the identity element for union: $\varnothing + L = L + \varnothing = L$
    5.  $\varepsilon$ is the identity element for concatenation: $\varepsilon L = L \varepsilon = L$
    6.  $\varnothing$ is the zero element for concatenation: $\varnothing L = L \varnothing = \varnothing$
    7.  Distributive laws: $L(M + N) = LM + LN$, $(M + N)L = ML + NL$
    8.  Idempotence of union: $L + L = L$
    9.  Closure-related laws: $(L^\ast)^\ast = L^\ast$, $\varnothing^\ast = \varepsilon$, $\varepsilon^\ast = \varepsilon$

The **closure properties** of regular languages are also important properties. These properties allow us to start from some simple automata and construct finite state machines (FSMs) capable of recognizing other languages through certain operations. In short, closure properties can serve as tools for constructing complex FSMs.

Regarding the closure properties of regular languages, we have:

???+ note "Closure Properties of Regular Languages"
    Let $L$ and $M$ be two regular languages over the alphabet $\Sigma$, and let $h:\Sigma\to\Sigma^*$ be a mapping. Define the homomorphism of a string $s=s_1s_2\cdots s_n$ as $h(s)=h(s_1)h(s_2)\cdots h(s_n)$. Then,
    
    1.  The union of two regular languages $L + M$ is regular,
    2.  The concatenation of two regular languages $LM$ is regular,
    3.  The closure of a regular language $L^*$ is regular,
    4.  The complement of a regular language $\Sigma^*\setminus L$ is regular,
    5.  The intersection of two regular languages $L\cap M$ is regular,
    6.  The difference of two regular languages $L\setminus M$ is regular,
    7.  The reversal of a regular language $L^R=\{s_n\cdots s_2s_1 \mid s=s_1s_2\cdots s_n\in L\}$ is regular,
    8.  The homomorphism of a regular language $h(L)=\{h(s)\mid s\in L\}$ is regular,
    9.  The inverse homomorphism of a regular language $h^{-1}(L) = \{ s \in \Sigma^\ast \mid h(s) \in L \}$ is regular.

A simple corollary is that all finite languages are regular languages. In fact, the [Trie](../string/trie.md) is an automaton that recognizes them.

## Myhill–Nerode Theorem

The Myhill–Nerode theorem provides a criterion for whether a language is regular. This theorem describes the structural characteristics of regular languages through the concept of equivalence classes.

???+ abstract "Nerode Equivalence Relation"
    For a language $L$ and arbitrary strings $x, y \in \Sigma^\ast$, if for all $z \in \Sigma^*$, $xz \in L \iff yz \in L$, then strings $x$ and $y$ are said to be equivalent with respect to $L$, denoted as $x \equiv_L y$.

In other words, if for two strings $x$ and $y$, appending the same arbitrary string $z$ (including the empty string) to both always results in either both belonging to $L$ or both not belonging to $L$, we say that $x$ and $y$ are equivalent with respect to $L$.

According to the above definition, we partition the set of all finite strings into one or more equivalence classes. A DFA recognizing the language can be constructed using these equivalence classes if and only if the number of such equivalence classes is finite. The number of states in this DFA equals the number of equivalence classes. Furthermore, this number of states is the minimum among all DFAs that can recognize the language. This is the Myhill–Nerode theorem.

???+ note "Myhill–Nerode Theorem"
    A language $L$ is regular if and only if the number of equivalence classes into which $\Sigma^\ast$ is partitioned by the equivalence relation $\equiv_L$ is finite.
    
    For any DFA that recognizes language $L$, any two strings $x$ and $y$ that drive it to the same state must belong to the same equivalence class.
    
    Furthermore, the number of equivalence classes is the number of states of the minimum DFA that can recognize $L$. Each equivalence class corresponds to exactly one state in the minimum DFA. This minimum DFA is unique up to isomorphism.

This theorem provides a method to construct a DFA using equivalence relations:

-   The set of states consists of all equivalence classes obtained from the partition by the equivalence relation. A representative string is chosen arbitrarily for each equivalence class (e.g., a string of the minimum length).
-   To construct the transition function, simply append a transition character to the chosen representative string, and find the state corresponding to the equivalence class of the resulting string; this gives the target state of the transition. Since all strings in the same equivalence class are equivalent, an arbitrarily chosen representative string does not affect the transition result.
-   The initial state is the equivalence class corresponding to the empty string $\varepsilon$.
-   The set of accepting states is the set of equivalence classes whose representative string belongs to the given language.

As a classic example, the [Suffix Automaton](../string/sam.md) is the minimum DFA constructed using the Myhill–Nerode theorem.

The Myhill–Nerode theorem is typically applied to the construction of DFAs corresponding to some infinite regular languages. In many cases, the conditions of the problem are relatively simple, and one can construct the automaton recognizing the entire language by only examining the set of strings of relatively short lengths.

### Example Problem

This section introduces how to practically apply the Myhill–Nerode theorem through an example problem.

???+ example "[P12294 [THUPC 2025 Final] A 01-String with n Ternary Operations, Resulting in 1 (Enhanced Version)](https://www.luogu.com.cn/problem/P12294)"
    The ternary operation table $s_0s_1\cdots s_7$ for $a, b, c$ (where $s$ consists only of $0, 1$) means that if the $(a+2b+4c)$-th bit of $s$ is $1$, it returns $1$, otherwise $0$.
    
    Given the operation table $s$ and $q$ 01-strings of length $2n+1$, you need to answer for each 01-string separately:
    
    Can we perform operations $n$ times, each time replacing three consecutive digits with their corresponding operation value, such that the final result of the operation is $1$? Provide a construction plan, or determine that it is impossible.
    
    $1 \le 2n+1 \le 10^5, ~ \sum(2n+1) \le 3 \times 10^5$.
    
    ??? note "Solution"
        The set of 01-strings that can be reduced to $1$ is a regular language (i.e., there exists a DFA capable of determining whether a 01-string can be reduced to $1$) [^prove-regular-language]. Therefore, consider using the Myhill–Nerode theorem. Since the conditions are relatively simple, through experimentation, it suffices to partition 01-strings of length $\le 9$ into equivalence classes; to determine whether two strings are equivalent, it suffices to enumerate suffixes of length $\le 6$, append them to the strings, and determine the outcome. As long as two strings, when appended with any suffix of length $\le 6$, either both can reduce to our desired string or neither can reduce to our desired string, then these two strings are equivalent.
        
        Each transition is equivalent to appending a new 01-character to the current string, and then transforming this new string into the string of minimum length within its equivalence class. Design an automaton based on the above transitions. This automaton can determine in $O(n)$ time whether there exists a way of evaluation for a string of length $n$ such that the result is $1$. At the same time, the number of states in the automaton is very small.
        
        For convenience, we will build $6$ automata, which respectively represent whether we can reduce the string to $0, 1, 00, 01, 10, 11$ through some evaluation process. For all possible operation tables, the maximum number of states for the automata is $47$.
        
        Using the automata and appropriate preprocessing, we can consider using binary lifting or Cat Tree to implement static range queries: determining whether a range can be evaluated to $1$. The former query takes $O(\log n)$ time, while the latter takes $O(1)$ time.
        
        Consider using divide and conquer to solve the construction problem. Let $f(l, r, t)$ represent the construction plan for range $[l, r]$ to evaluate to $t \in \{0, 1, 00, 01, 10, 11\}$. Here, we use heuristic splitting, maintaining two pointers $i$ and $j$ scanning from left to right and right to left respectively, to enumerate the split point $\textit{mid}$ as $i$ or $j$. For $t \in \{0, 1\}$, we enumerate how $t$ is split into left and right parts, where one part has length $2$ and the other has length $1$. (For example, for the median operation table $s = 00010111$, $1$ can be split into $01$ and $1$.) For $t \in \{00, 01, 10, 11\}$, $t$ is directly split into left and right parts.
        
        If the left and right parts are $t_1$ and $t_2$ respectively, we further check whether $[l, \textit{mid}]$ can generate $t_1$ and $[\textit{mid}+1, r]$ can generate $t_2$. If so, we recursively continue the divide and conquer. If $O(1)$ Cat Tree queries are used, the complexity of this heuristic splitting construction is $O(n \log n)$; otherwise, using binary lifting for checking, the construction complexity is $O(n \log^2 n)$.
        
        If a Cat Tree is used, the total complexity is $O(n|Q|\log n + n\log n)$, where $|Q| \le 47$. For convenience, the reference code uses binary lifting and reduces the constant factor via bottom-level blocking (chunking), leading to a total complexity of $O(n|Q|\log n + n\log^2 n)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <array>
        #include <iostream>
        #include <unordered_map>
        #include <vector>
        
        constexpr int L = 3;
        std::array<int, 1 << L> op;
        constexpr int X = (1 << L) - 2;
        
        // Build a DFA that accepts binary strings which evaluate to a given string.
        //   0b000 → "00"
        //   0b001 → "01"
        //   0b010 → "10"
        //   0b011 → "11"
        //   0b100 → "0"
        //   0b101 → "1"
        DFA build(int x) {
          constexpr int L1 = 9, L2 = 6;
          // The result for string `st` of length `len` is stored at (1 << len) | st.
          const auto idx = [](int len, int st) -> int { return (1 << len) | st; };
        
          // Compute which bit strings are accepted using dynamic programming.
          std::vector<bool> acc(1 << (L1 + L2 + 1));
          acc[(x >> 2) ? idx(1, x & 1) : idx(2, x)] = true;
        
          for (int len = (x >> 2) ? 3 : 4; len <= L1 + L2; len += 2) {
            for (int st = 0; st < (1 << len); ++st) {
              for (int i = 0; i + L <= len; ++i) {
                // Replace st[i..i+2] using the op[] rule, and check if the result is
                // accepted. Result = st[0..i-1] + op[st[i..i+2]] + st[i+3..end]
                int pr =
                    ((((st >> (i + L)) << 1) | op[(st >> i) & ((1 << L) - 1)]) << i) |
                    (st & ((1 << i) - 1));
                if (acc[idx(len - 2, pr)]) {
                  acc[idx(len, st)] = true;
                  break;
                }
              }
            }
          }
        
          // Construct a DFA using the Myhill-Nerode theorem.
          DFA dfa(2);
          std::unordered_map<std::vector<bool>, int>
              mp;                // Maps characteristic vectors to state IDs.
          std::vector<int> sts;  // Representative 01 strings for each state.
          std::vector<int> ids(1 << (L1 + 1));  // Maps 01 strings to DFA state IDs.
        
          for (int len = 0; len <= L1; ++len) {
            for (int st = (1 << len); st < (2 << len); ++st) {
              // Construct characteristic vector for this prefix.
              std::vector<bool> key(1 << (L2 + 1));
              for (int nxt = 0; nxt <= L2; ++nxt)
                std::copy(acc.begin() + (st << nxt), acc.begin() + ((st + 1) << nxt),
                          key.begin() + (1 << nxt));
              if (!mp.count(key)) {
                mp[key] = dfa.n++;
                sts.push_back(st);
                dfa.acc.push_back(key[idx(0, 0)]);
              }
              ids[st] = mp[key];
            }
          }
        
          // Build transitions.
          for (int c = 0; c < 2; ++c) {
            dfa.trans[c].resize(dfa.n);
            for (int i = 0; i < dfa.n; ++i) dfa.trans[c][i] = ids[(sts[i] << 1) | c];
          }
        
          return dfa;
        }
        
        std::vector<DFA> dfa;
        
        // Initialize the DFA's.
        void init() {
          std::string s;
          std::cin >> s;
          for (int i = 0; i < (1 << L); ++i) op[i] = s[i] - '0';
          std::swap(op[1], op[4]);
          std::swap(op[3], op[6]);
          for (int x = 0; x < X; ++x) dfa.push_back(build(x));
        }
        
        std::string s;
        constexpr int B = 5;  // Block size is 2^B.
        std::vector<std::vector<std::array<std::vector<int>, X>>> pre;
        
        void precompute() {
          int n = s.size();
          for (int i = 0; i < n; ++i) s[i] -= '0';
          int nn = ((n - 1) >> B) + 1;
          pre.clear();
        
          // Compute transitions over single blocks (2^B characters) for each DFA.
          pre.emplace_back(nn);
          for (int i = 0; i < nn; ++i) {
            for (int x = 0; x < X; ++x) {
              pre[0][i][x].resize(dfa[x].n);
              for (int j = 0; j < dfa[x].n; ++j) {
                int cr = j;
                for (int ii = (i << B); ii < ((i + 1) << B) && ii < n; ++ii)
                  cr = dfa[x].trans[s[ii]][cr];
                pre[0][i][x][j] = cr;
              }
            }
          }
        
          // Build higher-level transitions using binary lifting.
          for (int d = 1; (1 << d) <= nn; ++d) {
            pre.emplace_back(nn - (1 << d) + 1);
            for (int i = 0; i <= nn - (1 << d); ++i) {
              for (int x = 0; x < X; ++x) {
                pre[d][i][x].resize(dfa[x].n);
                for (int j = 0; j < dfa[x].n; ++j)
                  pre[d][i][x][j] =
                      pre[d - 1][i + (1 << (d - 1))][x][pre[d - 1][i][x][j]];
              }
            }
          }
        }
        
        // Check if the x-th DFA accepts s[l...r].
        bool check(int l, int r, int x) {
          if (l > r) return false;
          int cr = dfa[x].q0;
          if ((l >> B) == (r >> B)) {
            for (; l <= r; ++l) cr = dfa[x].trans[s[l]][cr];
          } else {
            for (; (l & ((1 << B) - 1)) && (l <= r); ++l) cr = dfa[x].trans[s[l]][cr];
            int d = (r >> B) - (l >> B);
            for (int z = 0; z < (int)pre.size(); ++z)
              if ((d >> z) & 1) {
                cr = pre[z][l >> B][x][cr];
                l += 1 << (z + B);
              }
            for (; l <= r; ++l) cr = dfa[x].trans[s[l]][cr];
          }
          return dfa[x].acc[cr];
        }
        
        // Construct expression for s[l...r].
        void calc(int l, int r, int x) {
          if (l == r) return (void)(std::cout << (x & 1));
          if (x >> 2) {
            for (int i = l, j = r; i <= j; i += 2, j -= 2) {
              for (int k = 0; k < (1 << L); ++k) {
                if (op[k] != (x & 1)) continue;
                if (check(l, i, (k >> 2) | 4) && check(i + 1, r, k & 3)) {
                  std::cout << '(';
                  calc(l, i, (k >> 2) | 4);
                  calc(i + 1, r, k & 3);
                  std::cout << ')';
                  return;
                }
                if (check(l, j - 1, k >> 1) && check(j, r, (k & 1) | 4)) {
                  std::cout << '(';
                  calc(l, j - 1, k >> 1);
                  calc(j, r, (k & 1) | 4);
                  std::cout << ')';
                  return;
                }
              }
            }
          } else {
            for (int i = l, j = r; i <= j; i += 2, j -= 2) {
              if (check(l, i, (x >> 1) | 4) && (check(i + 1, r, (x & 1) | 4))) {
                calc(l, i, (x >> 1) | 4);
                calc(i + 1, r, (x & 1) | 4);
                return;
              }
              if (check(l, j - 1, (x >> 1) | 4) && check(j, r, (x & 1) | 4)) {
                calc(l, j - 1, (x >> 1) | 4);
                calc(j, r, (x & 1) | 4);
                return;
              }
            }
          }
        }
        
        void solve() {
          std::cin >> s;
          int n = s.size();
          precompute();
          if (!check(0, n - 1, 0b101)) {
            std::cout << -1 << '\n';
            return;
          }
          calc(0, n - 1, 0b101);
          std::cout << '\n';
        }
        
        int main() {
          init();
          int q;
          std::cin >> q;
          for (; q; --q) {
            solve();
          }
          return 0;
        }
        ```

### Practice Problems

-   [Median Replace Hard](https://qoj.ac/problem/12010)
-   [JOISC 2024 Card Collection](https://www.luogu.com.cn/problem/P10436) (Building automata via the Myhill–Nerode theorem; this problem allows multiple range queries)

## DFA Minimization

As mentioned earlier, two DFAs are equivalent if and only if they recognize the same regular language. Based on the languages they recognize, all DFAs are partitioned into infinitely many equivalence classes. When using algorithms like DP-on-DP, the $|Q|$ of the constructed DFA may become too large, making the outer DP transition complexity too high. Therefore, it is often necessary to find the minimum DFA belonging to the DFA's equivalence class to reduce the outer DP transition complexity.

The Myhill–Nerode theorem from the previous section provides a construction method. However, for some more complex problems, direct construction via the Myhill–Nerode theorem requires traversing a fairly large set of strings, spending a significant amount of time. Therefore, we need a method that can directly construct a minimum DFA starting from an already constructed DFA (which is usually easier to obtain). This is known as the **DFA minimization** problem.

The commonly used algorithm for DFA minimization is **Hopcroft's algorithm**. The Myhill–Nerode theorem states that for any DFA recognizing a language, strings that drive it to the same state must be Nerode-equivalent. All Nerode-equivalent strings correspond to the same state in the minimum DFA. Therefore, the states of the minimum DFA must be collections of several states from the current DFA (assuming here that all states of the current DFA are reachable from $q_0$; otherwise, unreachable states must be removed first). We can start from the state set of the existing DFA and partition them into several equivalence classes without examining specific strings. Hopcroft's algorithm starts with the coarsest partition $\{F, Q \setminus F\}$ and refines this partition using a series of evidence $A$ until no further refinement is possible. This is the core idea of Hopcroft's algorithm.

A piece of **evidence** $A$ is a set of states such that it and its complement $Q \setminus A$ must correspond to different Nerode equivalence classes. That is, for any $u \in A$ and $v \in Q \setminus A$, there exists some string $s \in \Sigma^*$ such that starting from $u$ and $v$ respectively and reading the string $s$, exactly one of them ends up in an accepting state. Therefore, if there are two states $u, v \in Q$ such that on some character $c$, exactly one of them transitions into evidence $A$ and the other transitions outside of evidence $A$—that is, $\delta(u, c) \in A$ and $\delta(v, c) \in A$ holds for exactly one of them—then $u$ and $v$ are likewise not equivalent (after reading the string $cs$ starting from $u$ and $v$ respectively, exactly one ends up in an accepting state). Thus, using whether $\delta(u, c) \in A$ holds or not, we can refine the partition. Specifically, let

$$
S_x = \{u\mid u\in P_x,~\delta(u,c)\in A\}.
$$

If both $S_x$ and $P_x \setminus S_x$ are non-empty, then the state set $P_x$ in the current partition can be refined into $S_x$ and $P_x \setminus S_x$.

Initially, put the accepting state set $F$ as a piece of evidence into the evidence set $W$, i.e., $W \gets \{F\}$, and maintain the current partition as $P \gets \{F, Q \setminus F\}$. The initial evidence is obviously true: states in $F$ and $Q \setminus F$ can never be equivalent. In each step, arbitrarily pop a set $A$ from the evidence set $W$ to refine the current partition. Enumerate all characters $c \in \Sigma$. For each state set $P_x$ in the current partition $P$, compute the $S_x$ described above. If $S_x \neq \varnothing$ and $|S_x| \neq |P_x|$, it means $P_x$ can be further split into two sets $S_x$ and $P_x \setminus S_x$, and we directly replace $P_x$ in $P$ with them.

Whenever a finer partition is obtained, it means new evidence has been acquired. In principle, both newly obtained $S_x$ and $P_x \setminus S_x$ can be pushed into the evidence set $W$ awaiting subsequent verification. But this is unnecessary. It is easy to understand that among the three pieces of evidence $P_x, S_x, P_x \setminus S_x$, we only need to verify any two of them to ensure the correctness of the result: since there are only three outcomes—$\delta(u, c) \in S_x$, $\delta(u, c) \in P_x \setminus S_x$, and $\delta(u, c) \notin P_x$—and partitioning a set into three parts only requires two judgments. Therefore, when splitting $P_x$ into $S_x$ and $P_x \setminus S_x$, if $P_x$ is still in the evidence set $W$, it means evidence $P_x$ has not been verified yet, and we need to replace $P_x$ in the evidence set $W$ with $S_x$ and $P_x \setminus S_x$; otherwise, the current partition must be equivalent to[^smaller-evidence] having already verified the result of $P_x$, so we only need to push the smaller of $S_x$ and $P_x \setminus S_x$ into the evidence set $W$. Similar to heuristic splitting, this yields excellent complexity.

Writing the above process as pseudo-code gives:

$$
\begin{array}{l}
\textbf{Algorithm } \text{Hopcroft's Algorithm}(Q, \Sigma, \delta, q_0, F): \\
\textbf{Input. } \text{DFA } M=(Q, \Sigma, \delta, q_0, F). \\
\textbf{Output. } \text{A partition of } Q \text{ into equivalence classes of the minimal DFA.} \\
\textbf{Method. } \\
\begin{array}{ll}
1 & P \gets \{F,\; Q \setminus F\} \\
2 & W \gets \{F\} \\
3 & \textbf{while } W \ne \varnothing \\
4 & \quad \text{choose and remove any } A \in W \\
5 & \quad \textbf{for each } c \in \Sigma \\
6 & \quad \quad S \gets \{ q \in Q \mid \delta(q,c) \in A \} \\
7 & \quad \quad \textbf{for each } Y \in P \text{ such that } S \cap Y \ne \varnothing \text{ and } Y \setminus S \ne \varnothing \\
8 & \quad \quad \quad Y_1 \gets S \cap Y,~Y_2 \gets Y \setminus S \\
9 & \quad \quad \quad P \gets (P \setminus \{Y\}) \cup \{Y_1, Y_2\} \\
10 & \quad \quad \quad \textbf{if } Y \in W \\
11 & \quad \quad \quad \quad W \gets (W \setminus \{Y\}) \cup \{Y_1, Y_2\} \\
12 & \quad \quad \quad \textbf{else} \\
13 & \quad \quad \quad \quad \text{add the smaller of } Y_1 \text{ and } Y_2 \text{ to } W \\
14 & \textbf{return } P
\end{array}
\end{array}
$$

When implementing the algorithm, the bottleneck of complexity lies in the computation of $S$. Directly iterating over all $q \in Q$ to determine whether $\delta(q, c) \in A$ holds is infeasible. Therefore, we need to preprocess reverse transition edges $\{q \in Q \mid \delta(q, c) = a\}$ before the algorithm runs. Using these reverse transitions and iterating over $a \in A$, we can obtain the set $S$. This ensures that each transition $\delta(q, c) = a$ is traversed only when $a$ belongs to some evidence; and the aforementioned evidence filtering method guarantees that the sequence of actual evidence containing $a$ used in the algorithm $A_1 \supset A_2 \supset \cdots \supset A_k$ has the property that each is at least twice the size of the next, hence $k \in O(\log |Q|)$. That is, each transition edge is traversed at most $O(\log |Q|)$ times, and the total number of transitions is $|Q||\Sigma|$, so the total complexity is $O(|Q||\Sigma|\log |Q|)$.

The reference implementation is as follows:[^detail]

??? example "Reference Implementation"
    ```cpp
    // DFA minimization via Hopcroft's algorithm.
    // Complexity: O(n * m * log(n)).
    DFA DFA::hopcroft_minimize() const {
      // Construct inverse transition maps:
      // - pre[c] stores states sorted by the target of transition c.
      // - pos[c][s] is the start index in pre[c] of transitions going to state s.
      std::vector<std::vector<int>> pre(m), pos(m);
      for (int c = 0; c < m; ++c) {
        pre[c].assign(n, 0);
        pos[c].assign(n + 1, 0);
        // Counting sort.
        for (int i = 0; i < n; ++i) ++pos[c][trans[c][i]];
        for (int i = 0; i < n; ++i) pos[c][i + 1] += pos[c][i];
        for (int i = 0; i < n; ++i) pre[c][--pos[c][trans[c][i]]] = i;
      }

      // Partition element structure:
      // - os: starting index in the state list.
      // - sz: number of states in this class.
      // - cnt: temporary count of marked states during refinement.
      // - mv: temporary count of marked states moved to the front.
      struct EquivClasses {
        int os, sz, cnt, mv;

        EquivClasses(int os, int sz, int cnt) : os(os), sz(sz), cnt(cnt), mv(0) {}
      };

      // Partition and helper data structures.
      std::vector<EquivClasses> ec;  // Current list of equivalence classes.
      std::vector<int> ids(n);       // Permutation of states, grouped by ECs.
      std::vector<int> par(n);       // Maps state to its EC index.
      std::vector<int> loc(n);       // Position of each state in ids.
      std::vector<bool> tag(n);      // Temporary marking for splitting.
      std::queue<int> evidences;     // Worklist of ECs to check.

      // Initial partition by acceptance label.
      std::iota(ids.begin(), ids.end(), 0);
      std::sort(ids.begin(), ids.end(),
                [&](int l, int r) { return acc[l] < acc[r]; });
      for (int l = 0, r; l < n; l = r) {
        for (r = l; r < n && acc[ids[r]] == acc[ids[l]]; ++r)
          par[ids[r]] = ec.size();
        if (l) evidences.push(ec.size());  // Add all but first class to worklist.
        ec.emplace_back(l, r - l, 0);
      }
      for (int i = 0; i < n; ++i) loc[ids[i]] = i;

      // Refinement loop.
      while (!evidences.empty()) {
        int cr = evidences.front();
        evidences.pop();
        for (int c = 0; c < m; ++c) {
          std::vector<int> todo, marked;
          for (int i = ec[cr].os; i < ec[cr].os + ec[cr].sz; ++i) {
            for (int k = pos[c][ids[i]]; k < pos[c][ids[i] + 1]; ++k) {
              int j = pre[c][k];
              if (!tag[j]) {
                if (!ec[par[j]].cnt) todo.push_back(par[j]);
                ++ec[par[j]].cnt;
                tag[j] = true;
                marked.push_back(j);
              }
            }
          }
          // Move marked states to the front of their ECs, in O(#marked).
          for (int j : marked) {
            int e = par[j], d = ec[e].os + ec[e].mv++;
            int k = ids[d];
            std::swap(ids[loc[j]], ids[d]);
            loc[k] = loc[j];
            loc[j] = d;
          }
          // Perform splits: the smaller segment becomes a new EC.
          for (int i : todo) {
            int cnt = ec[i].cnt;
            if (cnt != ec[i].sz) {
              bool small_tagged = cnt * 2 <= ec[i].sz;
              int l = small_tagged ? ec[i].os : ec[i].os + cnt;
              int len = small_tagged ? cnt : ec[i].sz - cnt;
              for (int j = l; j < l + len; ++j) par[ids[j]] = ec.size();
              evidences.push(ec.size());
              if (small_tagged) ec[i].os += cnt;
              ec[i].sz -= len;
              ec.emplace_back(l, len, 0);
            }
            ec[i].cnt = ec[i].mv = 0;
          }
          // Clear temporary tags.
          for (int j : marked) tag[j] = false;
        }
      }

      // Build minimized DFA.
      DFA res(m, ec.size(), par[q0]);
      for (const auto& e : ec) {
        int i = ids[e.os];  // Representative state.
        res.acc[par[i]] = acc[i];
        for (int c = 0; c < m; ++c) res.trans[c][par[i]] = par[trans[c][i]];
      }
      return res;
    }
    ```

This reference implementation allows the states of the automaton to have labels of any integer value, rather than simple binary labels of "accepting" and "not accepting". As can be seen from the reference implementation, the only difference from the basic Hopcroft's algorithm lies in the construction of the initial partition and the evidence set. This generalized automaton is also known as a [Moore machine](https://en.wikipedia.org/wiki/Moore_machine). One of its applications can be found in the second example problem of this section.

### Example Problems

This section introduces how to apply DFA minimization techniques in practice through two example problems.

???+ example "Example Problem"
    Given a $01?$ string $a$ of length $n$, and an initial variable $x = 0$, we iterate through each bit $a_i$ in order and perform the following operations:
    
    1.  If $a_i = 0$, set $x \gets x - \text{lowbit}(x)$;
    2.  If $a_i = 1$, set $x \gets x + \text{lowbit}(2^k - 1 - x)$;
    3.  If $a_i = ?$, we can freely choose $0$ or $1$, corresponding to one of the two operations above.
    
    Finally, if $x \in [0, r]$, the operation sequence is called good.
    
    Now, for each $i = 1 \ldots n$, we need to find the number of "good" complete sequences under the premise that $a_i = 0$ is forced. Specifically, when $a_i = 1$, the answer is $0$.
    
    $1\le n\le 10^5,~1\le k\le 20,~0\le r<2^k$. Output the answer modulo $998244353$.
    
    ??? note "Solution"
        Consider naive DP. Let $f_{i,j}$ be the number of ways starting from $x=0$, after operations in $[1,i]$, such that the current number is $j$. Let $g_{i,j}$ be the number of ways starting from $x=j$, after operations in $[i,n]$, such that the final $x \in [0, r]$. The answer when $a_i=0$ is forced is $\sum_j f_{i-1,j}g_{i+1,j - \text{lowbit}(j)}$. The time complexity is $O(n2^k)$.
        
        We can directly build a DFA for the transitions of $j$, run DFA minimization, and then perform DP.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <string>
        #include <vector>
        
        int main() {
          constexpr int M = 998244353;
          // Initialize the DFA.
          const auto lowbit = [](int x) { return x & -x; };
          int n, k, r;
          std::cin >> n >> k >> r;
          DFA raw_dfa(2, 1 << k);
          for (int x = 0; x < (1 << k); ++x) {
            raw_dfa.trans[0][x] = x - lowbit(x);
            raw_dfa.trans[1][x] = x + lowbit((1 << k) - 1 - x);
            if (x <= r) raw_dfa.acc[x] = 1;
          }
          // DFA minimization.
          auto dfa = raw_dfa.hopcroft_minimize();
          // DP.
          std::string s;
          std::cin >> s;
          for (int i = 0; i < n; ++i) s[i] -= '0';
          std::vector<std::vector<int>> f(n + 1, std::vector<int>(dfa.n, 0));
          f[0][dfa.q0] = 1;
          for (int i = 0; i < n; ++i) {
            for (int c = 0; c < 2; ++c) {
              if (s[i] != 1 - c) {
                for (int j = 0; j < dfa.n; ++j) {
                  (f[i + 1][dfa.trans[c][j]] += f[i][j]) %= M;
                }
              }
            }
          }
          std::vector<std::vector<int>> g(n + 1, std::vector<int>(dfa.n, 0));
          for (int j = 0; j < dfa.n; ++j) {
            if (dfa.acc[j]) g[n][j] = 1;
          }
          for (int i = n - 1; i >= 0; --i) {
            for (int c = 0; c < 2; ++c) {
              if (s[i] != 1 - c) {
                for (int j = 0; j < dfa.n; ++j) {
                  (g[i][j] += g[i + 1][dfa.trans[c][j]]) %= M;
                }
              }
            }
          }
          for (int i = 0; i < n; ++i) {
            long long res = 0;
            if (s[i] != 1) {
              for (int j = 0; j < dfa.n; ++j) {
                (res += (long long)f[i][j] * g[i + 1][dfa.trans[0][j]]) %= M;
              }
            }
            std::cout << res << '\n';
          }
          return 0;
        }
        ```

???+ example "[Minimal Subset Difference](https://codeforces.com/contest/956/problem/F)"
    Define $f(n)$ as the minimum possible absolute value obtained by inserting plus or minus signs between all digits of a decimal number $n$.
    
    There are $T$ queries. Each query gives $l, r, k$, and asks for the number of $m$ such that $l \le m \le r$ and $f(m) \le k$.
    
    $1 \le T \le 5\times 10^4$, $1 \le l \le r \le 10^{18}$, $0 \le k \le 9$.
    
    ??? note "Solution"
        First, we present a greedy method to compute $f(n)$. Consider a number from most significant digit to least significant digit. Initially, let the sum of the obtained numbers be $0$. When processing a certain digit, if the currently synthesized number is less than or equal to $0$, add the current digit; otherwise, subtract the current digit. Handled this way, the absolute value of the greedily computed result is guaranteed to be less than or equal to $9$. Therefore, the absolute value of the true $f(n)$ is also guaranteed to be less than or equal to $9$.
        
        Thinking further, what is the maximum possible intermediate value that can be synthesized during the process to produce the final answer? Since the answer is at most $9$, and there are at most $19$ digits, with each step adding or subtracting at most $9$, the numbers that can be synthesized during the process must be no greater than $90$; otherwise, they could not be canceled out in the end. In fact, this upper bound can be even lower[^upper-bound].
        
        Consider DP of DP. First, think about how the inner DP determines the answer for a number: define $g_{i,c}$ as whether the number can synthesize $c$ using only its first $i$ digits. According to the preceding discussion, $c$ only needs to include numbers less than or equal to $90$. If the current digit filled is $v$, the transition is:
        
        $$
        g_{i+1,c+v}\gets g_{i+1,c+v}\lor g_{i,c},~
        g_{i+1,|c-v|}\gets g_{i+1,|c-v|}\lor g_{i,c}.
        $$
        
        The outer DP considers digit DP. Difference the queries. Let the state be $f_{\textit{len},\textit{lim},\textit{sta}}$, where the indices represent that we have considered the first $\textit{len}$ digits, whether there is an upper bound restriction, and whether the current automaton state is at $\textit{sta}$, etc.
        
        Unlike standard DFAs, we need to record the corresponding answer for each state of the automaton. Running a brute-force search reveals that the number of inner DP states is only $19564$. Then, running DFA minimization directly reduces the number of states to $715$.
        
        At this point, we preprocess the digit DP answers for $\textit{lim}=0$, so that for multiple queries we only need to handle the $\textit{lim}=1$ cases, allowing us to find the answers very quickly.
        
        Time complexity is $O(|S||\Sigma|\log |S|+(|Q||\Sigma|+T)|\Sigma|\log_{10} V)$ ($|S|=19564$, $|Q|=715$).
    
    ??? note "Reference Code"
        ```cpp
        #include <bitset>
        #include <cmath>
        #include <iostream>
        #include <unordered_map>
        #include <vector>
        
        constexpr int B = 10, L = 91;
        
        using state = std::bitset<L>;
        DFA raw_dfa(B), dfa(B);
        std::unordered_map<state, int> ids;
        
        // Construct a DFA by DFS.
        int dfs(const state& cr) {
          if (ids.count(cr)) return ids[cr];
          int id = ids[cr] = raw_dfa.n++;
          // Check if accepted.
          for (int i = 0; i < B; ++i) {
            if (cr[i]) {
              raw_dfa.acc.push_back(i);
              break;
            }
          }
          // Construct transitions recursively.
          for (int c = 0; c < B; ++c) {
            raw_dfa.trans[c].push_back(0);
          }
          for (int c = 0; c < B; ++c) {
            state nt;
            for (int i = 0; i < L; ++i) {
              if (cr[i]) {
                if (i + c < L) nt[i + c] = true;
                nt[std::abs(i - c)] = true;
              }
            }
            raw_dfa.trans[c][id] = dfs(nt);
          }
          return id;
        };
        
        // DP.
        std::vector<long long> memo;
        std::vector<int> nums;
        
        long long sol(int x, int len, bool lim, int k) {
          if (!len) return dfa.acc[x] <= k;
          auto key = (x * 20 + len) * B + k;
          if (!lim && memo[key] != -1) return memo[key];
          long long res = 0;
          for (int c = 0; c <= (lim ? nums[len - 1] : B - 1); ++c)
            res += sol(dfa.trans[c][x], len - 1, lim && c == nums[len - 1], k);
          return lim ? res : memo[key] = res;
        };
        
        long long calc(long long n, int k) {
          nums.clear();
          for (; n; n /= B) nums.push_back(n % B);
          return sol(dfa.q0, nums.size(), true, k);
        };
        
        int main() {
          // Construct a DFA.
          for (int c = 0; c < B; ++c) raw_dfa.trans[c].reserve(20000);
          dfs(1);
          // DFA minimization.
          dfa = raw_dfa.hopcroft_minimize();
          memo.assign(dfa.n * 20 * B, -1);
          // Queries.
          int t;
          std::cin >> t;
          for (; t; --t) {
            long long l, r;
            int k;
            std::cin >> l >> r >> k;
            std::cout << (calc(r, k) - calc(l - 1, k)) << '\n';
          }
          return 0;
        }
        ```

### Practice Problems

-   [Language Recognition](http://poj.org/problem?id=3576)
-   [Equanimous](https://qoj.ac/problem/7083)

## Common Applications of Automata

This section lists some common applications of automata in competitive programming[^is-dfa].

### Trie

[Trie](../string/trie.md) is the first automaton most OIers encounter, accepting and only accepting elements within a specified set of strings. The transition function is the edges on the Trie, and the accepting states are the states reached when inserting each string into the Trie.

### KMP Automaton

The [KMP algorithm](../string/kmp.md) can be viewed as an automaton. The KMP automaton based on a string $s$ accepts and only accepts strings that have $s$ as a suffix, with its accepting state being $|s|$.

The transition function is as follows, where the indices of $s$ start from $1$, and $\pi(i)$ denotes the length of the longest proper common prefix-suffix of the prefix $s[1..i]$ (i.e., $\pi[i-1]$ in the [prefix function](../string/kmp.md)):

$$
\delta(i, c)=
\begin{cases}
i+1&i<|s|\land s[i+1]=c\\
0&s[1]\ne c\land i=0\\
\delta(\pi(i),c)&(i=|s|\lor s[i+1]\ne c)\land i>0
\end{cases}
$$

### Aho-Corasick Automaton

The [Aho-Corasick Automaton](../string/ac-automaton.md) accepts and only accepts strings that have some element from a specified set of strings as a suffix. That is, Trie + KMP.

### Suffix Automaton

The [Suffix Automaton](../string/sam.md) accepts and only accepts the suffixes of a specified string.

### Generalized Suffix Automaton

The [Generalized Suffix Automaton](../string/general-sam.md) accepts and only accepts the suffixes of some element in a specified set of strings. That is, Trie + SAM.

The relationship between Generalized SAM and SAM is the same as the relationship between the Aho-Corasick Automaton and the KMP Automaton.

### Palindromic Tree

The [Palindromic Tree (Eertree)](../string/pam.md) is quite special; it cannot be very conveniently defined strictly as a standard automaton.

If we need to define it, it accepts and only accepts the **center and right half** of all palindromic substrings of a certain string.

"Center and right half" literally means what it says for odd-length palindromic strings, and is defined as a special character plus the right half for even-length palindromic strings. This definition looks strange, but it allows the PAM to genuinely become an automaton rather than just two trees.

### Sequence Automaton

The [Sequence Automaton](../string/seq-automaton.md) accepts and only accepts the subsequences of a specified string.

### DP of DP

[DP of DP](../dp/dp-of-dp.md) is an application of automata, which can be viewed as a technique where an automaton is first built via an inner DP, and then counting or optimization tasks are implemented on the outer layer via DP on the automaton.

## Suffix Links

Because automata and matching are inextricably linked, and a basic idea of matching is "if this string doesn't work, try its suffix", many automata (KMP, Aho-Corasick Automaton, SAM, PAM) incorporate the concept of suffix links.

A state corresponds to several strings. Its suffix link points to the state corresponding to the longest proper common suffix among the strings corresponding to that state in the automaton. Generally, suffix links form a tree, and the suffix link trees of different automata share some identical properties, which can be noted during study.

## Further Reading

-   [Computation Complexity (1) Warming Up: Automaton Models](https://lingeros-tot.github.io/2019/03/05/Warming-Up-自动机模型/) (in Chinese)
-   [National Training Team 2021 Paper - Zheran Xu: An Introduction to Finite State Automata and Their Applications](https://github.com/OIerTFX/IOI/blob/master/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2021%E8%AE%BA%E6%96%87%E9%9B%86/pdf-files/%E5%BE%90%E5%93%B2%E5%AE%89%20%E6%B5%85%E8%B0%88%E6%9C%89%E9%99%90%E7%8A%B6%E6%80%81%E8%87%AA%E5%8A%A8%E6%9C%BA%E5%8F%8A%E5%85%B6%E5%BA%94%E7%94%A8.pdf) (in Chinese)
-   [Myhill–Nerode theorem - Wikipedia](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem)
-   Knuutila, Timo. "Re-describing an algorithm by Hopcroft." Theoretical Computer Science 250, no. 1-2 (2001): 333-363.
-   Hopcroft, John E., Rajeev Motwani, and Jeffrey D. Ullman. "Introduction to automata theory, languages, and computation." 2nd ed. Addison-Wesley, 2001.

[^nfa-and-nfaepsilon]: In this definition, we allow transitions between states via empty characters ($\varepsilon$), so more accurately, this is a Nondeterministic Finite Automaton with $\varepsilon$-transitions (NFA-$\varepsilon$). Some textbooks refer to it simply as an NFA; for simplicity, this article adopts this usage. Theoretically, NFAs and NFA-$\varepsilon$'s are distinct, but practically their computational capabilities are identical.

[^state-elimination-method]: See Section 3.2 of [National Training Team 2021 Paper - Zheran Xu: An Introduction to Finite State Automata and Their Applications](https://github.com/OIerTFX/IOI/blob/master/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2021%E8%AE%BA%E6%96%87%E9%9B%86/pdf-files/%E5%BE%90%E5%93%B2%E5%AE%89%20%E6%B5%85%E8%B0%88%E6%9C%89%E9%99%90%E7%8A%B6%E6%80%81%E8%87%AA%E5%8A%A8%E6%9C%BA%E5%8F%8A%E5%85%B6%E5%BA%94%E7%94%A8.pdf) (in Chinese).

[^prove-regular-language]: See the [Official Solution](https://qoj.ac/download.php?type=attachments&id=2079&r=1) (in Chinese).

[^smaller-evidence]: "Equivalent to" here means that although $P_x$ might not have been actually tested, even if $P_x$ were tested against the current partition, it would yield no improvement. Simply understood, on the tree of evidence sets obtained by splitting, some ancestor and all side branches along the path have already been tested, so by induction, it is equivalent to saying that it has also been tested.

[^detail]: There is a subtle detail in the implementation of the algorithm: for a piece of evidence $A$, after testing some characters, the evidence set might have already split into $B$ and $C$. Let's assume $|B|\ge |C|$. In the reference implementation, the smaller set $C$ is inserted at the end of the evidence queue, while the larger evidence set $B$ replaces $A$'s original position in the set. When the algorithm continues to run, it actually only uses evidence $B$ to test the remaining characters. This is correct because for the characters already tested, at least two sets, $A$ and $C$, have been verified; and for the untested characters, at least two sets, $B$ and $C$, have been verified.

[^upper-bound]: See Example Problem 5.2 in [National Training Team 2021 Paper - Zheran Xu: An Introduction to Finite State Automata and Their Applications](https://github.com/OIerTFX/IOI/blob/master/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2021%E8%AE%BA%E6%96%87%E9%9B%86/pdf-files/%E5%BE%90%E5%93%B2%E5%AE%89%20%E6%B5%85%E8%B0%88%E6%9C%89%E9%99%90%E7%8A%B6%E6%80%81%E8%87%AA%E5%8A%A8%E6%9C%BA%E5%8F%8A%E5%85%B6%E5%BA%94%E7%94%A8.pdf) (in Chinese).

[^is-dfa]: The definition of an automaton in this article requires it to be complete, meaning that every state must have a transition under any character. In descriptions of these string-related automata, mismatch states are usually omitted. Trie, SAM, etc., are such examples. To be consistent with the definition provided in this article, mismatch states need to be explicitly added in the descriptions of these automata.
