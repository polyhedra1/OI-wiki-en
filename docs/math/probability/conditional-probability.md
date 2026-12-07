## Overview

When an event has already occurred, the probabilities of some random events change due to the increase in known information. For example, when drawing cards in a mobile game, we might initially think that drawing a six-star card and not drawing one in a single pull are equally likely. However, after doing 50 consecutive pulls without a single six-star, stubbornly clinging to the belief that "drawing a six-star and not drawing one are equally likely" is no longer sensible.

In short, it is necessary to study the probability of events occurring under certain known conditions.

## Conditional Probability

### Definition

If it is known that event $A$ has occurred, the probability of event $B$ occurring under this condition is called the **conditional probability**, denoted as $P(B|A)$.

In a probability space $(\Omega, \mathcal{F}, P)$, if an event $A \in \mathcal{F}$ satisfies $P(A) > 0$, the conditional probability $P(\cdot|A)$ is defined as

$$
P(B|A) = \frac{P(AB)}{P(A)} \quad \forall B \in \mathcal{F}
$$

It can be verified that $P(\cdot|A)$ defined by the above formula is a probability function on $(\Omega, \mathcal{F})$.

The following two identities can be directly derived from the definition of conditional probability:

-   **Multiplication Rule of Probability**: In a probability space $(\Omega, \mathcal{F}, P)$, if $P(A) > 0$, then for any event $B$, we have

$$
P(AB) = P(A)P(B|A)
$$

-   **Law of Total Probability**: In a probability space $(\Omega, \mathcal{F}, P)$, if a set of events $A_1, \cdots, A_n$ are pairwise disjoint and their union is $\Omega$, then for any event $B$, we have

$$
P(B) = \sum_{i=1}^{n} P(A_i)P(B|A_i)
$$

### Bayes' Theorem

Generally speaking, suppose the possible causes leading to the occurrence of event $B$ are $A_1, A_2, \cdots, A_n$. When $P(A_i)$ and $P(B|A_i)$ are known, we can calculate the probability of event $B$ using the Law of Total Probability. In many cases, however, we need to infer the probabilities of the various cause events in reverse based on the result that "event $B$ has occurred." Thus we have

$$
P(A_i|B) = \frac{P(A_iB)}{P(B)} = \frac{P(A_i)P(B|A_i)}{\sum_{j=1}^{n} P(A_j)P(B|A_j)}
$$

The above formula is Bayes' Theorem.

## Independence of Events

When studying conditional probability, situations where $P(B|A) = P(B)$ may arise. Intuitively speaking, whether event $B$ occurs or not does not tell us any information about event $A$, meaning event $B$ is "independent" of event $A$. Thus we arrive at the following definition:

### Definition

If events $A$ and $B$ in the same probability space satisfy

$$
P(AB) = P(A)P(B)
$$

then $A$ and $B$ are called **independent**. For multiple events $A_1, A_2, \cdots, A_n$, we call them independent if and only if for any subset of events $\{ A_{i_k} : 1 \leq i_1 < i_2 < \cdots < i_r \leq n \}$, we have

$$
P( A_{i_1}A_{i_2} \cdots A_{i_r} ) = \prod_{k=1}^{r} P(A_{i_k})
$$

### Independence of Multiple Events

For multiple events, pairwise independence generally does not imply that the events are mutually independent. Consider the following counterexample:

Suppose there is a regular tetrahedral die, where three of its faces are painted red, green, and blue respectively, while the fourth face contains all three colors. Now we roll this die once. Let events $A$, $B$, and $C$ represent the events that the face in contact with the table contains red, green, and blue, respectively.

It is not hard to calculate that $P(A) = P(B) = P(C) = \frac{1}{2}$, while $P(AB) = P(BC) = P(CA) = P(ABC) = \frac{1}{4}$.

Clearly, $A, B, C$ are pairwise independent, but since $P(ABC) \neq P(A)P(B)P(C)$, $A, B, C$ are not mutually independent.
