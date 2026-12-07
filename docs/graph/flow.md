This page mainly introduces the basic knowledge related to network flow.

## Overview

A network is a special directed graph $G=(V, E)$. Its difference from a general directed graph lies in the presence of capacities, a source, and a sink.

-   Each edge $(u, v) \in E$ has a weight called capacity, denoted as $c(u, v)$. When $(u, v) \notin E$, we can assume $c(u, v) = 0$.

-   There are two special vertices in $V$: the source $s$ and the sink $t$ ($s \neq t$).

For a network $G = (V, E)$, a flow is a function from the edge set $E$ to the set of integers or real numbers, which satisfies the following properties:

1.  Capacity Constraint: For each edge, the flow passing through it must not exceed its capacity, i.e., $0 \leq f(u, v) \leq c(u, v)$;
2.  Flow Conservation: Except for the source and the sink, the net flow of any vertex $u$ is $0$. Here, we define the net flow of $u$ as $f(u) = \sum_{x \in V} f(u, x) - \sum_{x \in V} f(x, u)$.

For a network $G = (V, E)$ and a flow $f$ on it, we define the value of the flow $|f|$ as the net flow of $s$, $f(s)$. As a corollary of flow conservation, this is also equal to the negation of the net flow of $t$, $-f(t)$.

For a network $G = (V, E)$, if $\{S, T\}$ is a partition of $V$ (i.e., $S \cup T = V$ and $S \cap T = \varnothing$) such that $s \in S$ and $t \in T$, we call $\{S, T\}$ an $s$-$t$ cut of $G$. We define the capacity of the $s$-$t$ cut $\{S, T\}$ as $||S, T|| = \sum_{u \in S} \sum_{v \in T} c(u, v)$.

## Common Problems

Common network flow problems include, but are not limited to, the following types:

-   Maximum Flow Problem: For a network $G = (V, E)$, assign a flow to each edge to obtain a valid flow $f$ such that the value of $f$ is maximized. In this case, we call $f$ the maximum flow of $G$.
-   Minimum Cut Problem: For a network $G = (V, E)$, find a suitable $s$-$t$ cut $\{S, T\}$ such that the total capacity of $\{S, T\}$ is minimized. In this case, we call the total capacity of $\{S, T\}$ the minimum cut of $G$.
-   Minimum-Cost Maximum-Flow Problem: In a network $G = (V, E)$, each edge is given a weight $w(u, v)$ called the cost, which represents the cost incurred per unit of flow passing through $(u, v)$. Among all possible maximum flows of $G$, we call the one with the minimum total cost the minimum-cost maximum-flow.

We will introduce them in detail in subsequent chapters.

## Example Problem: Network Flow 24 Problems

The "Network Flow 24 Problems" is a widely circulated problem list on the Chinese internet ([LibreOJ](https://loj.ac/problems/tag/30) / [Luogu](https://www.luogu.com.cn/problem/list?tag=332)), which has existed since around 2010. This problem list introduces some classic techniques for modeling other problems as network flow problems. Due to the limitations of the era, these problems may not be the most representative network flow problems today, but they are still worth reading for readers interested in competitive programming.
