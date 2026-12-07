author: minghu6

Prerequisites: [Prefix Function and KMP Algorithm](./kmp.md).

The KMP algorithm utilizes prefix matching information to the extreme, while the BM (Boyer-Moore) algorithm uses suffix matching to obtain more information than prefix matching, thereby accelerating character skipping.

## Introduction

We place the pattern string $pat$ at the beginning of the text string $string$, aligning their first characters.

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\texttt{EXAMPLE} \\
\textit{string}:\qquad\quad &\texttt{HERE IS A SIMPLE EXAMPLE} \dots \\
&\qquad\ \ \ \, \, \Uparrow
\end{aligned}
$$

Definitions are established here and will not be repeated later:

The length of $pat$ is $patlen$. Specifically, for a 0-indexed string, we define $patlastpos = patlen - 1$ as the position of the last character of the $pat$ string;

The length of $string$ is $stringlen$, and $stringlastpos = stringlen - 1$.

Suppose we know the $patlen$-th character of $string$ (which is aligned with the last character of $pat$), let's call it $char$. Consider what information we can derive:

### Observation 1

If we know that the character $char$ does not appear in $pat$, we do not need to consider cases where $pat$ starts at the 1st, 2nd, ..., or $patlen$-th character of $string$. Instead, we can shift $pat$ forward by $patlen$ characters directly.

### Observation 2

More generally, **if the position of the rightmost occurrence of the character $char$ in $pat$ is at a distance of $delta_1$ from the end**,

then we can skip matching and shift $pat$ forward by $delta_1$ characters: if the shift distance is less than $delta_1$, even the character $char$ cannot be matched, so the pattern string $pat$ certainly cannot be matched.

Therefore, unless the character $char$ can match the last character of $pat$, $string$ must skip $delta_1$ characters (equivalent to shifting $pat$ forward by $delta_1$ characters). We can define a function $delta_1(char)$ to calculate this:

$$
\begin{array}{ll}
\textbf{int}\ delta1(\textbf{char}\ char) \\
\qquad \textbf{if}\ \text{char not in pat or char is the last char of pat} \\
\qquad\qquad\textbf{return}\ patlen \\
\qquad \textbf{else} \\
\qquad\qquad\textbf{return}\ patlastpos-i\quad\textbf{//}\ \text{i is the rightmost position of char in pat, i.e., pat[i]=char}
\end{array}
$$

Note that this table only needs to be calculated up to the position $patlastpos - 1$.

Now, assume $char$ matches the last character of $pat$. We then check if the character preceding $char$ matches the second-to-last character of $pat$:

If it does, we continue backtracking until the entire pattern string $pat$ is matched (at which point we have successfully found a match for $pat$ in $string$);

Alternatively, we might mismatch at the $(m+1)$-th character from the end after matching the last $m$ characters of $pat$. In this case, we want to shift $pat$ forward to the next potential matching position, and naturally, we want to shift as far as possible.

### Observation 3(a)

In **Observation 2**, we mentioned that after matching the last $m$ characters of $pat$, if a mismatch occurs at the $(m+1)$-th character from the end, in order to align the mismatched character in $string$ with the corresponding character in $pat$,

we need to shift $pat$ forward by $k$ characters, which means we should look at the next $k+m$ characters (i.e., the character in $string$ that aligns with the end of $pat$ after shifting by $k$).

Since $k = delta_1 - m$,

our focus should jump forward along $string$ by $delta_1 - m + m = delta_1$ characters.

However, we have the opportunity to skip even more characters; please read on.

### Observation 3(b)

If we know that the next $m$ characters of $string$ match the last $m$ characters of $pat$, let's call this substring $subpat$.

We also know that after the mismatched character $char$ in $string$, there is a substring matching $subpat$. If there exists a $subpat$ preceding the character corresponding to the mismatch in $pat$, we can shift $pat$ forward by a certain distance,

so that the $subpat$ appearing before the character corresponding to the mismatch in $pat$ (a plausible reoccurrence, hereinafter referred to as pr) aligns with the $subpat$ in $string$. If there are multiple $subpat$s in $pat$, we take the first one according to the right-to-left suffix matching order (rightmost plausible reoccurrence, hereinafter referred to as rpr).

Suppose $pat$ is shifted forward by $k$ characters at this point (i.e., the distance between the $subpat$ at the end of $pat$ and its rightmost plausible reoccurrence). Our focus should then slide forward along $string$ by $k+m$ characters. We call this distance $delta_2(j)$:

Assuming $rpr(j)$ is the position of the rightmost plausible reoccurrence of $subpat = pat[j+1 \dots patlastpos]$ when a mismatch occurs at $pat[j]$, where $rpr(j) \leq j$ (this is a simple definition; a more precise discussion will be provided in the algorithm design section below), then clearly $k = j + 1 - rpr(j)$ and $m = patlastpos - j$.

Therefore:

$$
\begin{array}{ll}
\textbf{int}\ delta2(\textbf{int}\ j) \quad\textbf{//}\ \text{j is the position of the mismatched char in pat} \\
\qquad\qquad\textbf{return}\ patlen-rpr(j) \\
\end{array}
$$

Thus, upon a mismatch, we can jump our focus on $string$ forward by $\max(delta_1, delta_2)$ characters.

## Algorithm

The arrow points to the mismatched character $char$:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \, \, \Uparrow
\end{aligned}
$$

$\texttt{F}$ does not appear in $pat$. According to **Observation 1**, $pat$ moves forward by $patlen$ characters, which is 7 characters:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\qquad\quad\ \ \, \texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \, \, \qquad\quad\ \ \ \Uparrow
\end{aligned}
$$

According to **Observation 2**, we need to move $pat$ forward by 4 characters to align the hyphen character:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\qquad\qquad\quad\ \ \, \texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \; \qquad\qquad\qquad \Uparrow
\end{aligned}
$$

Now *char*: $\texttt{T}$ matches. Move the pointer on $string$ one step to the left to continue matching:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\qquad\qquad\quad\ \ \, \texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \; \qquad\qquad\quad\ \, \Uparrow
\end{aligned}
$$

According to **Observation 3(a)**, $\texttt{L}$ mismatches. Since $\texttt{L}$ is not in $pat$, $pat$ moves forward by $k = delta_1 - m = 7 - 1 = 6$ characters, and the pointer on $string$ moves forward by $delta_1 = 7$ characters:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\qquad\qquad\qquad\qquad\ \ \,\, \texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \; \qquad\qquad\qquad\qquad\ \ \ \, \, \Uparrow
\end{aligned}
$$

At this point, $char$ matches the last character of $pat$, $\texttt{T}$, again. The pointer on $string$ matches to the left, matching $\texttt{A}$, and continues to the left, finding a mismatch at the character $\texttt{-}$:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\qquad\qquad\qquad\qquad\ \ \,\, \texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \; \qquad\qquad\qquad\quad\ \ \ \,\, \Uparrow
\end{aligned}
$$

Intuitively, according to **Observation 3(b)**, we move $pat$ forward by $k = 5$ characters to align the suffix $\texttt{AT}$. This shift allows the $string$ pointer to achieve the maximum sliding distance. At this point, $delta_2 = k + patlastpos - j = 5 + 6 - 4 = 7$, meaning the pointer on $string$ slides forward by 7 characters.

From a formal logic perspective, at this point, $delta_1 = 7 - 1 - 2 = 4$, $delta_2 = 7$, $\max(delta_1, delta_2) = 7$.
This formally supports the jump based on **Observation 3(b)**:

$$
\begin{aligned}
\textit{pat}:\qquad\qquad &\qquad\qquad\qquad\qquad\qquad\quad \;\, \texttt{AT-THAT} \\
\textit{string}:\ \ \ \dots\ &\texttt{WHICH-FINALLY-HALTS.--AT-THAT-POINT} \dots \\
&\qquad\ \ \ \; \qquad\qquad\qquad\qquad\qquad\quad \ \ \; \Uparrow
\end{aligned}
$$

Now we have found that every character in $pat$ equals the corresponding character in $string$. We have found a match for $pat$ in $string$. This only cost 14 references to $string$, where 7 were the necessary comparisons to complete a successful match ($patlen = 7$), and the other 7 allowed us to skip 22 characters.

## Algorithm Design

### Initial Matching Algorithm

#### Explanation

Now, let's look at a string matching algorithm that utilizes $delta_1$ and $delta_2$:

$$
\begin{array}{ll}
i \gets patlastpos. \\
j \gets patlastpos. \\
\textbf{loop}\\
\qquad \textbf{if}\ j < 0 \\
\qquad \qquad \textbf{return}\ i+1 \\
\\
\qquad \textbf{if}\ string[i]=pat[j] \\
\qquad \qquad j \gets j-1 \\
\qquad \qquad i \gets i-1 \\
\qquad \qquad \textbf{continue} \\
\\
\qquad i \gets i+max(delta_1(string[i]), delta_2(j)) \\
\\
\qquad \textbf{if}\ i > stringlastpos \\
\qquad \qquad \textbf{return}\ false \\
\qquad j \gets patlastpos \\
\end{array}
$$

If the above algorithm $\textbf{return}\ false$, it indicates that $pat$ is not in $string$; if it returns a number, it represents the first occurrence of $pat$ in $string$ starting from the left.

Now, let us describe the calculation of $delta_2$ in more detail, which relies on the $rpr(j)$ function.

According to the previous definition, $rpr(j)$ represents the rightmost valid recurrence of the substring $subpat=pat[j+1\dots patlastpos]$ before $pat[j]$ when a mismatch occurs at $pat[j]$.

In other words, we need to find the best $k$ such that $pat[k\dots k+patlastpos-j-1]=pat[j+1\dots patlastpos]$. Additionally, two special cases must be considered:

1.  When $k<0$, it is equivalent to appending a virtual prefix before $pat$, which actually conforms to the principle of $delta_2$ jumps.
2.  When $k>0$, if $pat[k-1]=pat[j]$, then this $pat[k\dots k+patlastpos-j-1]$ cannot be a valid recurrence of $subpat$.
    The reason is that $pat[j]$ itself is the mismatched character, so after sliding $pat$ down by $k$ characters, a mismatch would still occur at $pat[k-1]$ during the suffix matching process.

Also, note two constraints:

1.  $k \leq j$. Because when $k=j+1$, $pat[k\dots k+patlastpos-j-1]$ is $subpat$ itself, and $pat$ does not slide.
2.  Considering $delta_2(patlastpos)= 0$, we define $rpr(patlastpos) = patlen$.

#### Algorithm

Since understanding $rpr(j)$ is the core of implementing the Boyer-Moore algorithm, we will explain it in detail using the following two examples:

$$
\begin{aligned}
\textit{j}:\qquad\qquad\quad\ \ &\texttt{0 1 2 3 4 5 6 7 8} \\
\textit{pat}:\qquad\qquad\ \  &\texttt{A B C X X X A B C} \\
\textit{rpr(j)}:\qquad\quad\  \  &\texttt{5 4 3 2 1 0 2 1 9} \\
\textit{sgn}:\qquad\qquad\ \   &\texttt{- - - - - - - - +}
\end{aligned}
$$

For $rpr(0)$, $subpat$ is $\texttt{BCXXXABC}$. The rightmost valid recurrence before $pat[0]$ can only be $\texttt{[(BCXXX)ABC]XXXABC}$, so the rightmost valid recurrence position is -5, i.e., $rpr(j)=-5$;

For $rpr(1)$, $subpat$ is $\texttt{CXXXABC}$. The rightmost valid recurrence before $pat[1]$ is $\texttt{[(CXXX)ABC]XXXABC}$, so $rpr(j)=-4$;

For $rpr(2)$, $subpat$ is $\texttt{XXXABC}$. The rightmost valid recurrence before $pat[2]$ is $\texttt{[(XXX)ABC]XXXABC}$, so $rpr(j)=-3$;

For $rpr(3)$, $subpat$ is $\texttt{XXABC}$. The rightmost valid recurrence before $pat[3]$ is $\texttt{[(XX)ABC]XXXABC}$, so $rpr(j)=-2$;

For $rpr(4)$, $subpat$ is $\texttt{XABC}$. The rightmost valid recurrence before $pat[4]$ is $\texttt{[(X)ABC]XXXABC}$, so $rpr(j)=-1$;

For $rpr(5)$, $subpat$ is $\texttt{ABC}$. The rightmost valid recurrence before $pat[5]$ is $\texttt{[ABC]XXXABC}$, so $rpr(j)=0$;

For $rpr(6)$, $subpat$ is $\texttt{BC}$. Since $pat[0]=pat[6]$, i.e., $pat[0]$ equals the mismatched character $pat[6]$, $pat[0\dots 2]$ is not a valid recurrence of $subpat$. Thus, the rightmost valid recurrence is $\texttt{[(BC)]ABCXXXABC}$, so $rpr(j)=-2$;

For $rpr(7)$, $subpat$ is $\texttt{C}$. Similarly, since $pat[7]=pat[1]$, $pat[1\dots 2]$ is not a valid recurrence of $subpat$. The rightmost valid recurrence is $\texttt{[(C)]ABCXXXABC}$, so $rpr(j)=-1$;

For $rpr(8)$, according to the definition of $delta_2$, $rpr(patlastpos)=patlen$, so $rpr(8)=9$.

Now let's look at another example:

$$
\begin{aligned}
\textit{j}:\qquad\qquad\quad\ \ &\texttt{0 1 2 3 4 5 6 7 8} \\
\textit{pat}:\qquad\qquad\ \ &\texttt{A B Y X C D E Y X} \\
\textit{rpr(j)}:\qquad\quad\  \  &\texttt{8 7 6 5 4 3 2 1 9} \\
\textit{sgn}:\qquad\qquad\ \   &\texttt{- - - - - - + - +}
\end{aligned}
$$

For $rpr(0)$, $subpat$ is $\texttt{BYXCDEYX}$. The rightmost valid recurrence before $pat[0]$ can only be $\texttt{[(BYXCDEYX)]ABYXCDEYX}$, so the rightmost valid recurrence position is -8, i.e., $rpr(j)=-8$;

For $rpr(1)$, $subpat$ is $\texttt{YXCDEYX}$. The rightmost valid recurrence before $pat[1]$ can only be $\texttt{[(YXCDEYX)]ABYXCDEYX}$, $rpr(j)=-7$;

For $rpr(2)$, $subpat$ is $\texttt{XCDEYX}$. The rightmost valid recurrence before $pat[2]$ can only be $\texttt{[(XCDEYX)]ABYXCDEYX}$, $rpr(j)=-6$;

For $rpr(3)$, $subpat$ is $\texttt{CDEYX}$. The rightmost valid recurrence before $pat[3]$ can only be $\texttt{[(CDEYX)]ABYXCDEYX}$, $rpr(j)=-5$;

For $rpr(4)$, $subpat$ is $\texttt{DEYX}$. The rightmost valid recurrence before $pat[4]$ can only be $\texttt{[(DEYX)]ABYXCDEYX}$, $rpr(j)=-4$;

For $rpr(5)$, $subpat$ is $\texttt{EYX}$. The rightmost valid recurrence before $pat[5]$ can only be $\texttt{[(EYX)]ABYXCDEYX}$, $rpr(j)=-3$;

For $rpr(6)$, $subpat$ is $\texttt{YX}$. Because $pat[2\dots 3]=pat[7\dots 8]$ and $pat[6]\neq pat[1]$, the rightmost valid recurrence before $pat[6]$ is $\texttt{AB[YX]CDEYX}$, $rpr(j)=2$;

For $rpr(7)$, $subpat$ is $\texttt{X}$. Although $pat[3]=pat[8]$, because $pat[2] = pat[7]$, the rightmost valid recurrence before $pat[7]$ is $\texttt{[X]ABYXCDEYX}$, $rpr(j)=-1$;

For $rpr(8)$, according to the definition of $delta_2$, $rpr(patlastpos)=patlen$, so $rpr(8)=9$.

### An Improvement to the Matching Algorithm

In practice, it is estimated that 80% of the search time is spent on the jump described in **Observation 1**, i.e., the case where $string[i]$ and $pat[patlastpos]$ do not match, and the algorithm skips the entire $patlen$ for the next match.

Therefore, we can optimize this:

We define a $delta0$:

$$
\begin{array}{ll}
\textbf{int}\ delta0(\textbf{char}\ char) \\
\qquad \textbf{if}\ char=pat[patlastpos] \\
\qquad\qquad \textbf{return}\ large\ \ \text{// large is an integer with large > stringlastpos + patlen} \\
\qquad \textbf{return}\ delta1(char)
\end{array}
$$

Using $delta0$ instead of $delta_1$, we obtain the improved matching algorithm:

$$
\begin{array}{ll}
i \gets patlastpos \\
\textbf{loop} \\
\qquad\textbf{if} \ i > stringlastpos \\
\qquad\qquad\textbf{return}\ false\\
\\
\qquad\textbf{while}\ i < stringlen \\
\qquad\qquad i \gets i+delta0(string[i]) \ \ \text{// unless string[i] matches pat's last char, shift at most patlen }\\
\qquad\textbf{if}\ i \leqslant\ large \qquad\qquad\qquad\qquad \text{// no char in string matches the last char of pat}\ \\
\qquad\qquad\textbf{return}\ false\\
\\
\qquad i \gets i-large \\
\qquad j \gets patlastpos. \\
\qquad\textbf{while}\ j \geqslant\ 0 \ and \  string[i]=pat[j]\\
\qquad \qquad j \gets j-1 \\
\qquad \qquad i \gets i-1 \\
\\
\qquad \textbf{if}\ j < 0 \\
\qquad \qquad \textbf{return}\ i+1 \\
\qquad i \gets i+max(delta_1(string[i]), delta_2(j)) \\
\\
\end{array}
$$

Here, $large$ serves multiple purposes: first, it acts like the Horspool algorithm introduced later for fast bad-character jumps; second, it assists in detecting whether the string search is complete.

After this improvement, compared to the original algorithm, there is no need to calculate $delta_2$ additionally for every jump made according to **Observation 1**, significantly improving string search performance under typical character sets.

## $delta_2$ Construction Details

### Introduction

In the October 1977 issue of *Communications of the ACM*, Boyer and Moore's paper[^bm] only described the static $delta_2$ table.

The discussion on the specific implementation for constructing $delta_2$ appeared in the paper on the KMP algorithm, formally published by Knuth, Morris, and Pratt in the *SIAM Journal on Computing* in June 1977[^kmp].

### Naive Algorithm

Before introducing Knuth's $delta_2$ construction algorithm, based on the definition, we have a naive algorithm suitable for small-scale problems:

1.  For every position `i` in the interval `[0, patlen)`, determine the interval of its recurrence based on the length of `subpat`, which is `[-subpatlen, i]`;
2.  Compare characters from right to left for possible recurrence positions to find the rightmost recurrence of `subpat` that satisfies the requirements of $delta_2$;
3.  Finally, do not forget to set $delta_2(lastpos) = 0$.

???+ note "Implementation"
    ```Rust
    use std::cmp::PartialEq;
    
    pub fn build_delta_2_table_naive(p: &[impl PartialEq]) -> Vec<usize> {
        let patlen = p.len();
        let lastpos = patlen - 1;
        let mut delta_2 = vec![];
        
        for i in 0..patlen {
            let subpatlen = (lastpos - i) as isize;
            
            if subpatlen == 0 {
                delta_2.push(0);
                break;
            }
            
            for j in (-subpatlen..(i + 1) as isize).rev() {
                // subpat match
                if (j..j + subpatlen)
                .zip(i + 1..patlen)
                .all(|(rpr_index, subpat_index)| {
                    if rpr_index < 0 {
                        return true;
                    }
                    
                    if p[rpr_index as usize] == p[subpat_index] {
                        return true;
                    }
                    
                    false
                })
                && (j <= 0 || p[(j - 1) as usize] != p[i])
                {
                    delta_2.push((patlen as isize - j) as usize);
                    break;
                }
            }
        }
        
        delta_2
    }
    ```

Here is an explanation of the Rust language features used, which will not be repeated later:

-   `usize` and `isize` are unsigned and signed integers with the same number of bytes as memory pointers. On 32-bit machines, they are equivalent to `u32` and `i32`, and on 64-bit machines, they are equivalent to `u64` and `i64`.
-   When indexing arrays, vectors, or slices, `usize` type numbers are used (because we are performing random access in memory and indices cannot be negative). Therefore, if negative values need to be handled, `isize` is used, and when indexing, `usize` is required; thus, the `as` keyword is used to explicitly convert between the two types.
-   `impl PartialEq` is used only as a generic, allowing support for both `Unicode` encoded `char` and binary `u8`.

Clearly, the time complexity of this brute-force algorithm is $O(n^3)$.

### Efficient Algorithm

Below, we introduce an efficient algorithm with $O(n)$ time complexity, which requires $O(n)$ additional space complexity.

Although Knuth proposed this construction method in 1977, his original version of the construction algorithm had a flaw; in fact, for certain $pat$, it could not produce a $delta_2$ that satisfied the definition.

Rytter published an article in the *SIAM Journal on Computing* in 1980[^rytter] that proposed a correction. The following is the construction algorithm for $delta_2$:

First, considering that the definition of $delta_2$ is complex, we classify the recurrence positions of $subpat$ and process each category separately, which is the key idea for an efficient implementation.

According to the recurrence position from far to near, i.e., from large offset to small offset, we divide them into the following categories:

1.  The recurrence of the entire $subpat$ is completely to the left of $pat$, e.g., $\texttt{[(EYX)]ABYXCDEYX}$, where $delta_2(j) = patlen + patlastpos - j$;

2.  Part of the $subpat$ recurrence is to the left of $pat$, and part is at the head of $pat$, e.g., $\texttt{[(XX)ABC]XXXABC}$, where $patlen < delta_2(j) < patlen + patlastpos - j$;
    We also classify the marginal case where $subpat$ is completely at the head of $pat$ here (though it could also be classified below depending on the implementation), e.g., $\texttt{[ABC]XXXABC}$, where $patlen = delta_2(j)$;

3.  The recurrence of $subpat$ is completely within $pat$, e.g., $\texttt{AB[YX]CDEYX}$, where $delta_2(j) \leq patlastpos$.

Now let's discuss how to calculate these three cases efficiently:

#### Case 1

This is the simplest case, requiring only one traversal, and $delta_2$ can be initialized during this process.

#### Case 2

We observe when the situation occurs where part of the $subpat$ recurrence is to the left of $pat$ and part is at the head of $pat$. This should happen when some suffix of $subpat$ is equal to some prefix of $pat$.

For example, in the previous case:

$$
\begin{aligned}
\textit{j}:\qquad\qquad\quad\ \ &\texttt{0 1 2 3 4 5 6 7 8} \\
\textit{pat}:\qquad\qquad\ \  &\texttt{A B C X X X A B C} \\
\end{aligned}
$$

For the recurrence of $delta_2(3)$ in $\texttt{[(XX)ABC]XXXABC}$, among the suffixes of $subpat$ $\texttt{XXABC}$ and the prefixes of $pat$, there is an equal one: $\texttt{ABC}$.

In fact, the calculation for both the second and third cases requires the calculation and application of the prefix function.

As long as $j$ is chosen such that $subpat$ contains this equal suffix, we can obtain the recurrence of $subpat$ for the second case. For the example, we only need to ensure $j \leq 5$.

When $j = 5$, it is the marginal case where $subpat$ is completely at the head of $pat$.

We can calculate $delta_2(j)$ at this time:

Let the length of this pair of equal prefix and suffix be $\textit{prefixlen}$. We know $subpatlen = patlastpos - j$. The length of the part to the left of $pat$ is $subpatlen - \textit{prefixlen}$.

Since $rpr(j) = -(subpatlen - \textit{prefixlen})$, we get $delta_2(j) = patlen - rpr(j) = patlen + patlastpos - j - \textit{prefixlen}$.

There may be multiple pairs of equal prefixes and suffixes following it, for example:

$$
\begin{aligned}
\textit{j}:\qquad\qquad\quad\ \ &\texttt{0 1 2 3 4 5 6 7 8 9} \\
\textit{pat}:\qquad\qquad\ \  &\texttt{A B A A B A A B A A} \\
\end{aligned}
$$

At $j \leq 2$ there is $\texttt{ABAABAA}$, at $2 < j \leq 5$ there is $\texttt{ABAA}$, and at $5 < j \leq 8$ there is $\texttt{A}$.

The flaw in Knuth's algorithm is that it only considered the longest pair. In reality, we must consider all cases where $subpat$ suffixes equal $pat$ prefixes, which is equivalent to calculating all equal proper suffixes and proper prefixes of $pat$, and calculating different $delta_2(j)$ for different intervals of $j$ sorted by length.

Use the prefix function and the reverse application of the prefix function state transition equation: $j^{(n)} = \pi[j^{(n-1)}-1]$ to obtain the lengths of all equal proper prefixes and proper suffixes of $pat$. Start from $\pi[patlastpos]$ as the length of the longest pair, and then run the state transition equation in reverse to obtain the length of the next longest equal proper prefix and suffix.

This completes the calculation of $delta_2$ for the second case.

#### Case 3

The recurrence of $subpat$ is exactly within $pat$ (excluding the head of $pat$), which means searching for $subpat$ in $pat[0\dots patlastpos-1]$ in right-to-left order.

If we solve this using the BM algorithm, we get a recursive implementation of the third case for BM, with the termination condition $patlen \leq 2$.

Furthermore, according to the definition of $delta_2$, the character following the found recurrence of $subpat$ (i.e., the one to its left) must not be the same as the character following the $subpat$ that acts as the suffix of $pat$.

This inspires us to use a process similar to calculating the prefix function to calculate the third case, except it is a prefix function reversed left-to-right:

-   Two pointers point to the left endpoint of the substring and the "prefix" position of the longest common prefix-suffix of the substring, moving from right to left. When the two pointed characters are equal, continue moving; this is equivalent to the "prefix" growing.
-   When the two characters are not equal, the previously equal part satisfies the requirements of $delta_2$ for recurrence, and the pointer pointing to the "prefix" position is backtracked until a new character equality is formed or it goes out of bounds.

Like the prefix function, an auxiliary array is needed for backtracking, which can use the space of the prefix array generated during the calculation of the second case.

## Implementation

??? note "Implementation above"
    ```rust
    use std::cmp::PartialEq;
    use std::cmp::min;
    
    pub fn build_delta_2_table_improved_minghu6(p: &[impl PartialEq]) -> Vec<usize> {
        let patlen = p.len();
        let lastpos = patlen - 1;
        let mut delta_2 = Vec::with_capacity(patlen);
        
        // Case 1
        // delta_2[j] = patlen + lastpos - j
        for i in 0..patlen {
            delta_2.push(patlen + lastpos - i);
        }
        
        // Case 2
        // patlen <= delta_2[j] < patlen + lastpos - j
        let pi = compute_pi(p);  // Compute prefix function
        let mut i = lastpos;
        let mut last_i = lastpos; // For initialization only
        while pi[i] > 0 {
            let start;
            let end;
            
            if i == lastpos {
                start = 0;
            } else {
                start = patlen - pi[last_i];
            }
            
            end = patlen - pi[i];
            
            for j in start..end {
                delta_2[j] = patlen + lastpos - j - pi[i];
            }
            
            last_i = i;
            i = pi[i] - 1;
        }
        
        // Case 3
        // delta_2[j] <= lastpos
        let mut j = lastpos;
        let mut t = patlen;
        let mut f = pi;
        loop {
            f[j] = t;
            while t < patlen && p[j] != p[t] {
                // Use min to prevent subsequent backtracking from overwriting data
                delta_2[t] = min(delta_2[t], lastpos - j);
                t = f[t];
            }
            
            t -= 1;
            if j == 0 {
                break;
            }
            j -= 1;
        }
        
        // No practical meaning, for completeness only
        delta_2[lastpos] = 0;
        
        delta_2
    }
    ```

## Improving Worst-Case Performance for Multiple Matches with the Galil Rule

### Multiple Matching Problem in Suffix Matching Algorithms

Previous search algorithms only addressed finding the first occurrence of `pat` in `string`. However, there are many different algorithmic approaches for finding all occurrences of `pat` in `string`. The core focus of this problem is: how to utilize information from previously successful matches to reduce the worst-case time complexity to linear.

After an initial successful match, simply shifting the `string` pointer forward by `patlen` and restarting suffix matching can lead to a worst-case time complexity of $O(mn)$ (as per convention, $m$ is `patlen` and $n$ is `stringlen`).

For example, consider an extreme case: `pat`: `AAA`, `string`: `AAAAA...`.

Knuth proposed a method using a set of "finite" states to record characters of length `patlen`. This algorithm guarantees that each character in `string` is compared at most once, but the cost is that the number of these "finite" states can be quite large. For a `pat` where characters are distinct, it requires $\dfrac{1}{2}m^{2}+m$ states.

Below is the Galil algorithm[^galil-rule], which is simple in concept and requires no additional preprocessing overhead.

### Galil Rule

Assume a `pat` is a prefix of a string $UUUU\dots$ formed by repeating a substring $U$ $n$ times; then we call $U$ a period of `pat`.

For example, `pat`: `ABCABCAB` is a prefix of the repetition of `ABC` (`ABCABCABC`), so the length of `ABC` (which is 3) is the period length of this `pat`. That is, `pat` satisfies `pat[i] = pat[i+3]`.

A `pat` has at least one period equal to its own length. We define the shortest period as $k$, where $k\leq patlen$.

During the search process, if our `pat` successfully completes a match, then according to the properties of periods, we only need to shift `string` forward by $k$ characters and compare these $k$ characters to directly determine if another match of `pat` exists.

To calculate the length of this shortest period, assume we know a pair of equal prefix-suffix of `pat` with length `prefixlen`. Then `pat[i] = pat[i+(patlen-prefixlen)]`, which gives us a period of length `patlen-prefixlen`.

When we know the longest pair of equal prefix-suffix of `pat`, we obtain the shortest period of `pat`.

The length of the longest equal prefix-suffix, `pi[patlastpos]`, is already calculated during the computation of `delta_2`. Therefore, no additional preprocessing time or space is needed to improve the worst-case time complexity of the suffix matching algorithm to linear.

??? note "Final implementation of BM search algorithm with the above optimization"
    ```rust
    #[cfg(target_pointer_width = "64")]
    const LARGE: usize = 10_000_000_000_000_000_000;
    
    #[cfg(not(target_pointer_width = "64"))]
    const LARGE: usize = 2_000_000_000;
    
    pub struct BMPattern<'a> {
        pat_bytes: &'a [u8],
        delta_1: [usize; 256],
        delta_2: Vec<usize>,
        k: usize  // Shortest period length of pat
    }
    
    impl<'a> BMPattern<'a> {
        // ...
        
        pub fn find_all(&self, string: &str) -> Vec<usize> {
            let mut result = vec![];
            let string_bytes = string.as_bytes();
            let stringlen = string_bytes.len();
            let patlen = self.pat_bytes.len();
            let pat_last_pos = patlen - 1;
            let mut string_index = pat_last_pos;
            let mut pat_index;
            let l0 =  patlen - self.k;
            let mut l = 0;
            
            while string_index < stringlen {
                let old_string_index = string_index;
                
                while string_index < stringlen {
                    string_index += self.delta0(string_bytes[string_index]);
                }
                if string_index < LARGE {
                    break;
                }
                
                string_index -= LARGE;
                
                // If string_index moves, it means at least one mismatch occurred since the last successful match.
                // Reset the Galil rule secondary match offset.
                if old_string_index < string_index {
                    l = 0;
                }
                
                pat_index = pat_last_pos;
                
                while pat_index > l && string_bytes[string_index] == self.pat_bytes[pat_index] {
                    string_index -= 1;
                    pat_index -= 1;
                }
                
                if pat_index == l && string_bytes[string_index] == self.pat_bytes[pat_index] {
                    result.push(string_index - l);
                    
                    string_index += pat_last_pos - l + self.k;
                    l = l0;
                } else {
                    l = 0;
                    string_index += max(
                        self.delta_1[string_bytes[string_index] as usize],
                        self.delta_2[pat_index],
                    );
                }
            }
            
            result
        }
    }
    ```

### Impact of Worst-Case Scenarios on Practical Performance

From a practical perspective, the theoretical worst-case is not easy to trigger. Even with random text tests using a small character set of only 4, the impact of this worst-case is hard to observe.

Therefore, without careful design, using the Galil rule might slightly drag down average performance. However, for some extremely specific `pat` and `string` combinations, such as the example `pat`: `AAA`, `string`: `AAAAA...`, the application of the Galil rule can indeed improve performance by several times.

## Improved Algorithms

### Simplified Boyer–Moore Algorithm

The most complex part of the BM algorithm is the construction of the `delta_2` table (the good suffix table). In practice, it has been found that matching performance on general character sets relies primarily on the `delta_1` table (the bad character table). Thus, a simplified version of the BM algorithm using only the `delta_1` table has emerged, which usually performs very similarly to the original.

### Boyer–Moore–Horspool Algorithm

The Horspool algorithm is also based on the bad character rule, applying `delta_1` to the character aligned with the end of `pat`. The effect is similar to an improvement on the original matching algorithm, and it usually performs better than the original version.

???+ note "Implementation"
    ```rust
    pub struct HorspoolPattern<'a> {
        pat_bytes: &'a [u8],
        bm_bc: [usize; 256],
    }
    
    impl<'a> HorspoolPattern<'a> {
        // ...
        pub fn find_all(&self, string: &str) -> Vec<usize> {
            let mut result = vec![];
            let string_bytes = string.as_bytes();
            let stringlen = string_bytes.len();
            let pat_last_pos = self.pat_bytes.len() - 1;
            let mut string_index = pat_last_pos;
            
            while string_index < stringlen {
                if &string_bytes[string_index-pat_last_pos..string_index+1] == self.pat_bytes {
                    result.push(string_index-pat_last_pos);
                }
                
                string_index += self.bm_bc[string_bytes[string_index] as usize];
            }
            
            result
        }
    }
    ```

### Boyer–Moore–Sunday Algorithm

The Sunday algorithm also utilizes the bad character rule, but it goes a step further than Horspool by focusing on the character immediately following the one aligned with the end of `pat`.

Implementing it only requires a slight modification to the `delta_1` table, effectively building it on a `pat` of length `patlen+1`.

The Sunday algorithm is often used as a practical algorithm that is the simplest to implement and has one of the best average performances in general cases. Its performance is usually slightly better than Horspool and BM.

???+ note "Implementation"
    ```rust
    pub struct SundayPattern<'a> {
        pat_bytes: &'a [u8],
        sunday_bc: [usize; 256],
    }
    
    impl<'a> SundayPattern<'a> {
        // ...
        fn build_sunday_bc(p: &'a [u8]) -> [usize; 256] {
            let mut sunday_bc_table = [p.len() + 1; 256];
            
            for i in 0..p.len() {
                sunday_bc_table[p[i] as usize] = p.len() - i;
            }
            
            sunday_bc_table
        }
        
        pub fn find_all(&self, string: &str) -> Vec<usize> {
            let mut result = vec![];
            let string_bytes = string.as_bytes();
            let pat_last_pos = self.pat_bytes.len() - 1;
            let stringlen = string_bytes.len();
            let mut string_index = pat_last_pos;
            
            while string_index < stringlen {
                if &string_bytes[string_index - pat_last_pos..string_index+1] == self.pat_bytes {
                    result.push(string_index - pat_last_pos);
                }
                
                if string_index + 1 == stringlen {
                    break;
                }
                
                string_index += self.sunday_bc[string_bytes[string_index + 1] as usize];
            }
            
            result
        }
    }
    ```

### BMHBNFS Algorithm

This algorithm combines Horspool and Sunday and is the algorithm used by CPython's `stringlib` module for `find`[^b5s], hereafter referred to as B5S.

The basic idea of B5S is:

1.  Following the suffix matching approach, first compare the character at `patlastpos`. If they match, compare the characters at positions `0...patlastpos-1`. If they also match, a match is found.

2.  If a mismatch occurs at any stage, enter the jump phase.

3.  In the jump phase, first observe the character immediately following the `patlastpos` position. If it is not in `pat`, shift right by `patlen+1` directly; this is the maximum utilization of the Sunday algorithm.

    If this character is in `pat`, use `delta_1` on the character at `patlastpos` for a Horspool jump.

Depending on whether time saving or space saving is the primary goal, the algorithm can have vastly different implementations.

#### Time-Saving Version

???+ note "Implementation"
    ```rust
    pub struct B5STimePattern<'a> {
        pat_bytes: &'a [u8],
        alphabet: [bool;256],
        bm_bc: [usize;256],
        k: usize
    }
    
    impl<'a> B5STimePattern<'a> {
        pub fn new(pat: &'a str) -> Self {
            assert_ne!(pat.len(), 0);
            
            let pat_bytes = pat.as_bytes();
            let (alphabet, bm_bc, k) = B5STimePattern::build(pat_bytes);
            
            B5STimePattern { pat_bytes, alphabet, bm_bc, k }
        }
        
        fn build(p: &'a [u8]) -> ([bool;256], [usize;256], usize)  {
            let mut alphabet = [false;256];
            let mut bm_bc = [p.len(); 256];
            let lastpos = p.len() - 1;
            
            for i in 0..lastpos {
                alphabet[p[i] as usize] = true;
                bm_bc[p[i] as usize] = lastpos - i;
            }
            
            alphabet[p[lastpos] as usize] = true;
            
            (alphabet, bm_bc, compute_k(p))
        }
        
        pub fn find_all(&self, string: &str) -> Vec<usize> {
            let mut result = vec![];
            let string_bytes = string.as_bytes();
            let pat_last_pos = self.pat_bytes.len() - 1;
            let patlen = self.pat_bytes.len();
            let stringlen = string_bytes.len();
            let mut string_index = pat_last_pos;
            let mut offset = pat_last_pos;
            let offset0 = self.k - 1;
            
            while string_index < stringlen {
                if string_bytes[string_index] == self.pat_bytes[pat_last_pos] {
                    if &string_bytes[string_index-offset..string_index] == &self.pat_bytes[pat_last_pos-offset..pat_last_pos] {
                        result.push(string_index-pat_last_pos);
                        
                        offset = offset0;
                        
                        // Galil rule
                        string_index += self.k;
                        continue;
                    }
                }
                
                if string_index + 1 == stringlen {
                    break;
                }
                
                offset = pat_last_pos;
                
                if !self.alphabet[string_bytes[string_index+1] as usize] {
                    string_index += patlen + 1;  // sunday
                } else {
                    string_index += self.bm_bc[string_bytes[string_index] as usize];  // horspool
                }
            }
            
            result
        }
    }
    ```

The performance of this version of B5S is very ideal and is usually the fastest among the suffix matching algorithms introduced so far.

#### Space-Saving Version

Also implemented in CPython's `stringlib`, this version uses two integers to approximately replace the character table and the role of `delta_1`, greatly saving space:

1.  Replace the character table (alphabet) with a simple Bloom filter.

    ???+ note "Implementation"
        ```rust
        pub struct BytesBloomFilter {
            mask: u64,
        }
        
        impl BytesBloomFilter {
            pub fn new() -> Self {
                Self {
                    mask: 0,
                }
            }
            
            fn insert(&mut self, byte: &u8) {
                (self.mask) |= 1u64 << (byte & 63);
            }
            
            fn contains(&self, byte: &u8) -> bool {
                (self.mask & (1u64 << (byte & 63))) != 0
            }
        }
        ```

    A Bloom filter is a `Set` data structure that saves storage space by sacrificing accuracy (and potentially some runtime). Its characteristic is that it may misidentify items not in the set as present (False Positives, or FP), but it will never judge items present in the set as absent (False Negatives, or FN). Therefore, using it might result in not achieving the maximum character jump due to FP, but it will never skip a character that should have matched due to FN.

    Theoretical analysis shows that the above "Bloom filter" implementation has an FP probability of about 0.5 when `pat` length is 50 bytes, and about 0.15 when `pat` length is 10 bytes.

    Although this is not a standard Bloom filter—firstly, it does not actually use a true hash function; it is essentially a character mapping that maps bytes 0-255 to the number formed by their lower six bits.

    However, because searching for characters in memory is required, this simplification is crucial. Even using the fastest known non-cryptographic hash algorithm, [xxHash](https://cyan4973.github.io/xxHash/), the time required for calculation is still an order of magnitude higher.

    Additionally, when `pat` is under 30 bytes, more than one hash function is needed to achieve optimal FP probability. But this is not very meaningful, as an array containing two `u128` numbers can already construct the full character set of the character table.

2.  Use `delta_1(pat[patlastpos])` instead of the entire `delta_1`.

    Observing `delta_1`, it is most frequently used when the first character does not match during suffix matching. Thus, let `skip = delta1(pat[patlastpos])`.

    When a mismatch occurs in the first stage, shift down by `skip` characters directly; however, when a mismatch occurs in the second stage, because of the lack of information from the entire `delta_1`, one can only shift down by one character.

    ???+ note "Implementation"
        ```rust
        pub struct B5SSpacePattern<'a> {
            pat_bytes: &'a [u8],
            alphabet: BytesBloomFilter,
            skip: usize,
        }
        
        impl<'a> B5SSpacePattern<'a> {
            pub fn new(pat: &'a str) -> Self {
                assert_ne!(pat.len(), 0);
                
                let pat_bytes = pat.as_bytes();
                let (alphabet, skip) = B5SSpacePattern::build(pat_bytes);
                
                B5SSpacePattern { pat_bytes, alphabet, skip}
            }
            
            fn build(p: &'a [u8]) -> (BytesBloomFilter, usize)  {
                let mut alphabet = BytesBloomFilter::new();
                let lastpos = p.len() - 1;
                let mut skip = p.len();
                
                for i in 0..p.len()-1 {
                    alphabet.insert(&p[i]);
                    
                    if p[i] == p[lastpos] {
                        skip = lastpos - i;
                    }
                }
                
                alphabet.insert(&p[lastpos]);
                
                (alphabet, skip)
            }
            
            pub fn find_all(&self, string: &'a str) -> Vec<usize> {
                let mut result = vec![];
                let string_bytes = string.as_bytes();
                let pat_last_pos = self.pat_bytes.len() - 1;
                let patlen = self.pat_bytes.len();
                let stringlen = string_bytes.len();
                let mut string_index = pat_last_pos;
                
                while string_index < stringlen {
                    if string_bytes[string_index] == self.pat_bytes[pat_last_pos] {
                        if &string_bytes[string_index-pat_last_pos..string_index] == &self.pat_bytes[..patlen-1] {
                            result.push(string_index-pat_last_pos);
                        }
                        
                        if string_index + 1 == stringlen {
                            break;
                        }
                        
                        if !self.alphabet.contains(&string_bytes[string_index+1]) {
                            string_index += patlen + 1;  // sunday
                        } else {
                            string_index += self.skip;  // horspool
                        }
                    } else {
                        if string_index + 1 == stringlen {
                            break;
                        }
                        
                        if !self.alphabet.contains(&string_bytes[string_index+1]) {
                            string_index += patlen + 1;  // sunday
                        } else {
                            string_index += 1;
                        }
                    }
                
                }
                
                result
            }
        }
        ```

    This version of the algorithm is not as fast as the previous suffix matching algorithms, but the gap is small. Its performance is still better than KMP, thanks to its excellent space complexity of at most two `u64` integers.

## Theoretical Analysis

The following shows the performance of various algorithms under a general character set. The vertical axis represents execution cost (where "cost" refers to the overhead when a mismatch occurs after matching $m$ characters, and "skip" refers to the probability of sliding $k$ characters upon a mismatch); lower values indicate better performance. The horizontal axis represents the length of the pattern string `pat`:

![String Search Algorithm Performance Comparison](./images/BM/plot256.svg)

Performance in a smaller character set (DNA {A, C, T, G} base pair sequences):

![String Search Algorithm Performance on Small Alphabets](./images/BM/plot4.svg)

In summary, when the character set is large (e.g., daily text searches), the superior performance of the Boyer-Moore family of algorithms relies primarily on the $delta_1$ table to implement character jumps.

On the other hand, in smaller character sets, the effectiveness of $delta_1$ decreases, while the role of $delta_2$ becomes more prominent.

If there is sufficient memory available, the full Boyer-Moore algorithm with $O(m)$ space complexity is more versatile and offers the best overall performance.

## References and Notes

[^bm]: [1977 Boyer–Moore Algorithm Paper](https://dl.acm.org/doi/10.1145/359842.359859)

[^kmp]: [1977 KMP Algorithm Paper](https://epubs.siam.org/doi/abs/10.1137/0206024)

[^rytter]: [1980 Rytter's Correction to Knuth's Paper](https://epubs.siam.org/doi/10.1137/0209037)

[^galil-rule]: [1979 Paper Introducing the Galil Algorithm](https://doi.org/10.1145%2F359146.359148)

[^b5s]: [Introduction to the B5S Algorithm](http://effbot.org/zone/stringlib.htm#BMHBNFS)
