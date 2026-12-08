author: ouuan, Henry-ZHR, StudyingFather, ChungZH, xyf007, Cryflmind, oierlinch, xk2013awa

## Preparation Before Problem Setting

### Possess a Certain Level of Proficiency
On one hand, it is difficult for an individual to set a problem with a difficulty level higher than their own; a certain level of OI proficiency helps in conceiving higher-quality ideas and finding excellent solutions. On the other hand, OI proficiency to some extent represents one's experience in the field; contestants who have seen more problems will have their own insights into what constitutes a "good problem."

### Maintain a Serious and Responsible Attitude
Problems are set for others to solve; rather than showcasing oneself, the goal is to serve others. Algorithmic competitions are contests between participants, not a battle between the problem setter and the solver. Therefore, the goal of setting a problem should not be to stump the contestants (though appropriate anti-AK measures and good discriminative power are very important), but rather to ensure that contestants can gain something from the competition. It is crucial to spend sufficient time and energy learning how to set problems and to do so in a serious and responsible manner.

### Be Prepared to Invest Significant Time
If you want to set a problem seriously, you will inevitably spend a large amount of time. Failing to prepare for this mentally may lead to rushed competition preparation and poor quality, or regret later for not having spent that time on learning. However, problem setting can also bring many wonderful memories. If you are truly interested in it and are fully mentally prepared, the rewards gained from setting problems can compensate for the time spent.

### Read This Article Carefully
This article introduces the entire problem-setting process from two aspects: how to set a problem and how to set it well. For those who want to set problems, reading this article carefully will surely be very beneficial.

## Problem Content
Setting a problem starts with an idea—the essence of the problem—which is its soul and the first step in the process.

### Sources of Ideas
1. Inspired by existing problems (but do not copy or perform meaningless strengthening, e.g., moving a sequence problem onto a cactus graph).
2. Inspired by learned knowledge points (but do not piece together knowledge points without any connection).
3. Inspired by life/games (but be careful not to turn a game into a massive simulation problem).
4. For no apparent reason, you just thought of a problem.

### What Makes a Bad Idea?

#### Regarding Duplicate Problems
Duplicate problems can be roughly categorized into three types: identical, nearly identical, and identical in approach.

- Identical: The AC code for one problem can pass the other.
- Nearly identical: The AC code for one problem can be modified to pass the other by someone who does not know how to solve the original problem.
- Identical in approach: The core logic and approach are the same, but there are differences in code implementation or non-critical details.

These three types of duplicate problems form a nested relationship from bottom to top.

The following situations should not occur:
1. Setting a duplicate problem while knowing there is a "nearly identical" one.
2. Setting a "nearly identical" problem because you failed to use a search engine to check for existing ones.
3. Setting a duplicate problem when the "identical in approach" one is widely known (e.g., NOIP, NOI problems).
4. Having an "identical in approach" problem appear as a non-giveaway problem in a selective examination.

The following situations should preferably not occur:
1. Setting a duplicate problem while knowing there is at least an "identical in approach" one.
2. Setting an "identical in approach" problem because you failed to use a search engine to check for existing ones.
3. Setting a "nearly identical" problem under any circumstances.

Exceptions where requirements can be relaxed:
1. Internal mock contests.
2. Mock contests aimed at thematic training.
3. Lower-difficulty competitions, or problems positioned as giveaway problems.

#### Regarding "Toxic" Problems
"Toxic problem" is a very vague and subjective concept. Here, I am simply citing some discussions by predecessors and adding some of my own understanding. This is a very open topic, and everyone is welcome to express their views.

> A good problem should not be two problems stitched together; a good problem has its own idea—and it should highlight this idea without excessive packaging.
>
> A good problem should be novel. A truly good problem is one that can inspire people to come up with new good problems.
>
> ——[vfk, "The Origin of the UOJ Spirit"][1]

Example: ["XR-1" Conan Family](https://www.luogu.com.cn/problem/P5346). The two parts of the solution are completely disconnected; the first part is ["Template" Suffix Sorting on Trees](https://www.luogu.com.cn/problem/P5353), and the second part is a classic tree problem. Even if you input the node weights of the tree randomly, the second part can still be solved; there is no connection between the two parts.

> A category of OI problems is primarily mathematical, where both the problem description and the solution exhibit the characteristics of math problems, and the solution contains no algorithm-related knowledge points. Such OI problems are collectively referred to as pure math problems.
>
> ——[Wang Tianyi, "On the Harm of Obscure Problems"][2]

Classic example: [NOIP2017 Xiao Kai's Confusion](https://uoj.ac/problem/329)

The difference between math problems in OI and other math problems reflects an essential characteristic of OI: the focus of the former is often not on **what** the answer is, but on how to **speed up** the calculation of the answer. If a problem focuses on "how to calculate" rather than "how to calculate quickly," such math problems are generally unsuitable for OI.

> Some obscure problems involve content from university physics, causing contestants to become overwhelmed when facing physics knowledge points they have never encountered, creating a barrier in knowledge.
>
> ——[Wang Tianyi, "On the Harm of Obscure Problems"][2]

Classic example: ["Tsinghua Training 2015" Polygon Goes to Sea](https://uoj.ac/problem/159)

It is not just physics; OI problems should not involve too much knowledge from other disciplines. If they do, detailed explanations should be provided, and knowledge from other disciplines should not serve as a major obstacle to solving the problem.

> A good problem, regardless of its difficulty, should have its own cognitive difficulty, requiring contestants to think and discover certain properties.
>
> The code for a good problem can be long, but it must not be long due to forced nesting or added conditions; rather, it should be naturally long, making people feel that the code for this problem should be this long.
>
> ——[Wang Tianyi, "On the Harm of Obscure Problems"][2]

Classic examples: ["SDOI2010" Pig Kill](https://loj.ac/problem/2885), ["Training Team Mutual Test 2015" Future Program · Modified](https://uoj.ac/problem/98)

In general OI competitions, cognitive difficulty should account for the main part. Of course, engineering problems like those in Day 2+ of THUWC/THUSC have their own justification—after all, the purpose of the experience camp, besides testing contestants' algorithm design capabilities, also includes engineering code and documentation learning capabilities that align with university studies. However, in general OI competitions, the focus should still be on algorithm design and thinking ability.

## Problem Statement

### Using LaTeX for Formulas
There are many LaTeX tutorials online, such as:

- [LaTeX Introduction](../tools/latex.md#figures)
- [Comprehensive Guide to LaTeX Mathematical Formulas](https://www.luogu.com.cn/blog/IowaBattleship/latex-gong-shi-tai-quan)
- [LaTeX Commands and Symbols](https://blog.csdn.net/anxiaoxi45/article/details/39449445)

Please pay attention to the [formatting requirements for LaTeX formulas](../intro/format.md) when using them.

### Problem Background
The problem background should be as short as possible. When the background is long, it should be separated from the problem description.

It is absolutely necessary to avoid the background severely affecting the understanding of the problem's meaning.

When necessary, you can provide two versions: one with the background integrated into the description and one with a concise description.

### Problem Description
In short, the problem description needs to be **clear and easy to understand**.

Every definition in the problem statement that might not be understood should be explained; concepts should not appear out of thin air without definition. For example, in [CF1172D Nauuo and Portals](https://codeforces.com/problemset/problem/1172/D), you must explain what a "portal" is in the problem statement.

Every concept involved in the problem statement should be described using a single term. For example, do not switch between "cost" and "price" interchangeably.

Do not use words with meanings different from their original or common meanings without explanation. For example, do not use "path" to refer to an edge without explanation.

You need to ensure that your problem statement is not self-contradictory. For example, in [CF1173A Nauuo and Votes](https://codeforces.com/problemset/problem/1173/A), "?" is not treated as a "result" because the meaning of "?" is "there are more than one possible results."

You need to ensure that your problem statement cannot be misinterpreted and then justified, even if such an interpretation is counter-intuitive and no one would think that way. For example, in [CF1172D Nauuo and Portals](https://codeforces.com/problemset/problem/1172/D), the reason for laboriously defining "walk into" and distinguishing it from "teleport" is to prevent the interpretation that one can go to another portal through a portal, and since arriving at a portal teleports you, one might get stuck in an infinite loop.

Reading the problem description sequentially should allow one to understand every sentence and grasp the task and requirements of the problem. At the very least, any confusion should be resolved in the immediately following paragraph, rather than needing to wait several paragraphs, or needing to look at the input/output format to understand the problem, or even having to guess the meaning from the sample cases. For example, in ["GuOJ Round #1" Cirno's Ice Banquet](https://github.com/OI-wiki/problemset/blob/master/contest/online/GuOJ/OI%20Archive%20-%20GuOJ1171.pdf), the goal of the problem, "the maximum amount of water the Misty Lake can eventually receive," only appears in the output format. Combined with the misleading sentence "Reimu can certainly calculate the total cost of clearing all the streams very quickly," it is easier for people to misread the problem, which is undesirable. The goal should be stated in the problem description. (In this example, there is also the issue of the background severely affecting the understanding of the problem.) The same error appears in [CF1423(4)N Bubblesquare Tokens](https://codeforces.com/problemset/problem/1423/N), where the goal "friend pairs and number of tokens each of them gets on behalf of their friendship" only appears for the first time in the output format.

### Input and Output Format

The input and output format should be clear and **complete**. There are no rigid requirements, but I personally recommend following the style of Codeforces problems. For details, you can refer to the [Codeforces Problem Setter Guide][3].

To make it easier for contestants to solve the problem, it is best to explain the specific meaning of each variable in the input and output format, unless the meaning is too long to be explained in a single sentence (in which case you can say "see the problem description for the meaning").

Special note: If the output contains decimals, please try to use [SPJ](#special-judge) to limit the error margin, rather than requiring "keep x decimal places."

The requirement to "keep x decimal places" can imply an infinite precision requirement. For example: if you require three decimal places and the actual answer is $0.0015$, any error that causes the calculated answer to be less than $0.0015$ (even if it is $0.00149999\cdots$) will result in an incorrect answer.

If you cannot use an SPJ, please ensure that the precision requirement is finite. For example: "Please output the result rounded to three decimal places." Let the standard answer be $ans$. The data guarantees that for any $x$ satisfying $\frac{|x-ans|}{\max(1,ans)}<10^{-9}$, the rounded result of $x$ is the same as the rounded result of $ans$.

Here are some sentences you can refer to:

```latex
The first line of input contains three positive integers $n$, $m$, $k$ ($1\le n,m\le 2\cdot 10^5$, $1\le k\le 100$) — $n$ representing the length of the sequence, $m$ representing the number of operations, $k$ refer to the problem description for the meaning of.
```

```latex
The second line of input contains $n$ non-negative integers $a_1,a_2,\ldots,a_n$ ($1\le a_i\le 10^9$) — the sequence given in the problem.
```

```latex
The next $m$ lines, the $i$ line contains two positive integers $l_i$ and $r_i$ ($1\le l_i\le r_i\le n$), indicating the $i$ operation is performed on the interval $[l_i,r_i]$ on.
```

```latex
The next $n-1$ lines, each containing two positive integers $u$ and $v$ ($1\le u,v\le n$), indicating $u$ and $v$ are connected by an edge.

The data guarantees the edges form a tree.
```

```latex
The only line of input contains a non-empty string of lowercase English letters with length at most $10^6$.
```

```latex
The second line of input contains a real number with at most three decimal places $x$ ($-10^6\le x\le 10^6$), refer to the problem description for the meaning.
```

```latex
Output a real number; your answer is considered correct if the absolute or relative error is less than $10^{-6}$ from the standard answer.
```

```latex
The second line of output contains $n$ positive integers representing your constructed solution — where the $i$ number represents the index of the $i$ card played.

If there are multiple valid answers, output any one of them.
```

???+ note "Generating input data using a random number generator within the contestant's code"
    Some problems require contestants to generate data within their code using a provided data generator instead of reading from standard input or files, often because the input data is too large and reading it would take too long.
    
    This approach should be considered with caution because it has many drawbacks:
    
    - It may introduce randomness that is not required by the correct solution, or make constructing test cases difficult.
    - It may increase the difficulty of understanding the input format.
    - If the random number generator is poorly encapsulated, understanding how to use it might be difficult.
    - If the contestant does not use the language recommended by the setter, they might need to write their own data generator.
    
    This approach is generally used to prevent long I/O times. A possible alternative is to provide a high-performance [I/O optimization](./io.md) template to ensure that everyone's I/O time is consistent, so that even if I/O takes a long time, it does not create a performance gap between contestants. Another solution is to package the problem as a function-call-style (rather than I/O-style) interactive problem. Even if there is no interaction during the algorithm, interactive problems can unify I/O times. The IOI uses this approach for all problems. However, both of these solutions impose restrictions on the languages used by contestants and require the setter to manually support every allowed language.
    
    Returning to the root of the problem, one should also consider whether such large input data is necessary, whether smaller input data could achieve the same goal, and whether it is necessary to hack solutions that are slightly less efficient than the optimal complexity.

### Data Constraints

According to Codeforces requirements, data constraints should be written within the input format, but in China, data constraints are often written at the end of the problem.

The most common mistake in data constraints is incompleteness. Every number and every string in the input should have a clear definition. The input/output format examples above provide some correct ways to write data constraints.

Common omissions in data constraints:

1. The "integer" part of "integers."
2. The problem states "integers" but not "positive integers," and the constraints only provide an upper bound without a lower bound.
3. The character set for strings is not specified.
4. The number of decimal places for real numbers is not specified.
5. Some variables are not constrained.

You must ensure that the standard solution can pass **any set of data** that satisfies the constraints described in the problem.

???+ note "Regarding 'guaranteeing randomly generated data'"
    In some problems, it is "guaranteed that data is randomly generated." Often, such a restriction is not the optimal solution because "randomly generated" does not clearly define the constraints on the data, making it difficult to determine specific data ranges or provide hack cases.
    
    Generally, "guaranteeing randomly generated data" can be replaced by the specific data properties required by the solution. For example, randomly generating a tree can often be replaced by limiting the height of the tree.
    
    If you must guarantee that data is randomly generated, you should specify the exact operation for random generation. For example, whether generating a tree involves randomly selecting a parent node or randomly generating a Prüfer sequence.
    
    Note that non-deterministic algorithms are different from algorithms that rely on data randomness. The former can achieve the correct solution with high probability for any data, while the latter can achieve the correct solution for most data but cannot for certain specific data.

### Samples

Samples should have a certain level of intensity to detect simple errors. People who misread the problem should be able to discover their misunderstanding through the samples.

For problems with multiple operations, each operation should appear in the samples.

For problems with multiple possible outputs (such as [CF1173A Nauuo and Votes](https://codeforces.com/problemset/problem/1173/A)), each type of output should appear in the samples. Exception: problems where it is actually impossible to have no solution, but you are asked to judge whether a solution exists.

### Sample Explanations

The more complex and difficult to understand the problem description is, the more detailed the sample explanation should be.

The simpler the problem, the more detailed the sample explanation should be.

Detailed sample explanations can be accompanied by images.

Large samples do not necessarily need explanations.

To accommodate color-blind users, it is best not to make color a necessary component for understanding sample explanations. You can use color images to beautify the explanations, but if you must use color to convey essential information, it is best not to use red and yellow or red and green together.

## Time Limits, Memory Limits, and Partial Points

The purpose of time and memory limits is to filter out solutions with incorrect complexity. (Of course, it is also to prevent excessive judging time; for example, interactive problems that only limit the number of interactions but not the time complexity still have time limits.)

Therefore, in principle, the time limit should be chosen to be as large as possible without allowing incorrect solutions to pass.

Generally, the time limit should meet the following requirements:

1. At least twice the execution time of the standard solution in the worst case.
2. If the competition allows Java, it should be set so that Java can pass.
3. It should not allow incorrect solutions to pass (unless it is impossible to filter them out or you intentionally want to allow a certain type of incorrect solution).

To better filter out incorrect solutions while allowing for larger constants, one can generally increase both the data range and the time limit. However, note that sometimes the correct solution (due to cache or other mysterious issues) may have a significant increase in constants when the data range increases. In this case, increasing the data range may not necessarily increase the time gap between the correct solution and the incorrect one.

In competition formats with partial points, you can also set graded data or data with smaller ranges to prevent better incorrect solutions and high-constant correct solutions from passing, while still allowing them to earn higher partial points.

It should be noted that when the data range is less than $5\cdot 10^5$, you should consider whether it is possible to pass using [Instruction Sets](https://ouuan.github.io/post/n方过百万-暴力碾标算——指令集优化的基础使用).

In general, the memory limit should be set large enough, unless a solution with better space complexity is truly ingenious and worth filtering out solutions with high space complexity. In such cases, you can consider setting looser memory limits for partial points. It is worth noting that if you do not want to filter out solutions with high memory consumption, data structure problems generally require larger memory limits.

> A good problem should have its selective nature and sufficient discriminative power. There should be at least 4 levels of partial points, allowing beginners to earn points and experts to showcase their strength.
>
> ——vfk, "The Origin of the UOJ Spirit"

Partial points are generally divided into smaller data ranges and special properties.

Smaller data ranges should generally be set in multiple levels; even if you cannot think of a solution with a certain complexity, you can consider giving points for that complexity. Generally, to avoid "card-constant" (time limit issues), you can set a partial point level at half the maximum data range.

"Graded data" is best replaced by multiple levels of partial points.

The setting of partial points for special properties depends on the specific problem. Ideal partial points for special properties should guide contestants to think about the correct solution. Unlike partial points for smaller data ranges, if you do not have a solution targeting a specific property, it is best not to give points for that property. For example, the $k=1$ partial point level for ["CTS2019" Random Cube](https://loj.ac/problem/3119) was criticized by many during the problem review because it hindered thinking about the correct solution.

If the scoring method of the problem is different from the default (e.g., testing with bound subtasks in a standard OI competition), it must be stated in the problem description.

It is not recommended to use phrases like "XX% of the data satisfies XX," especially when there are multiple variables in the data range. For example, "$30\%$ of the data satisfies $n \le 1000$" and "$40\%$ of the data satisfies $m \le 100$" might describe the properties of $70\%$ of the data, or it might only describe the properties of $40\%$ of the data. Generally, subtasks or data range tables are better choices.

## Data Generation

Data generation is a necessary step in the problem-setting process and is essential for stress testing. Mastering some data generation techniques can make the process easier and the data more robust.

### Generating Random Data

#### Generating Random Numbers

Please refer to the [Random Functions](../misc/random.md) page.

A special reminder: when generating numbers with a range larger than the return value of the random function, please **do not** use expressions like `rand() * rand()`, as this generates very non-uniform random numbers.

In addition, it is recommended to use [testlib](../tools/testlib/generator.md) when setting problems, which ensures that the same seed generates the same random numbers on different platforms, and the seed is automatically generated based on command-line arguments.

#### Generating Random Permutations

You can use the `std::shuffle` function in the STL, in the form of `std::shuffle(a, a + n, rng)`, where `rng` is a random number generator, such as `std::mt19937 rng(std::chrono::steady_clock::now().time_since_epoch().count())`.

Please **do not** use `std::random_shuffle`, as it was deprecated in C++14 and removed in C++17.

#### Generating Random Intervals

Common incorrect method: randomly generate the left endpoint $l$ in $[1, n]$, then randomly generate the right endpoint $r$ in $[l, n]$. Intervals generated this way will be biased towards the right.

More correct method (recommended): randomly generate two numbers in $[1, n]$, take the smaller one as the left endpoint and the larger one as the right endpoint.

Truly uniform random method: generate a random number $x$ in $[0, n]$. If $x = 0$, generate a random number $y$ in $[1, n]$ and set the interval to $[y, y]$; otherwise, generate it using the "more correct method."

#### Generating Random Trees

A common method is to randomly select a parent from $[1, i-1]$ for each node $i$ from $2 \sim n$. Trees generated this way are not uniformly random, and the expected height is $O(\log n)$.

There is another random method: randomly select the parent of $i$ from $[i \cdot low, i \cdot high]$. If $low$ and $high$ are set appropriately, you can create trees with higher intensity.

The truly uniform random method is to use [Prüfer sequences](../graph/prufer.md), first generating a random Prüfer sequence and then generating a tree from the sequence. The expected height of trees generated this way is $O(\sqrt n)$.

In addition, you can randomize a permutation to renumber nodes or shuffle the order of edges.

### Constructing Test Data

#### Problems Involving Intervals

Common constructions: very small lengths (specifically, all single points), very large lengths (specifically, the entire sequence).

#### Problems Requiring Prime Factorization

To maximize the number of prime factors with multiplicity: powers of $2$.

To maximize the number of distinct prime factors: the product of the smallest consecutive primes.

To maximize the number of divisors: refer to the [A002182](http://oeis.org/A002182) sequence on OEIS.

#### Problems Requiring Greatest Common Divisor (GCD)

Let the two numbers be consecutive terms of the [Fibonacci sequence](../math/combinatorics/fibonacci.md); this forces the Euclidean algorithm to reach its worst-case time complexity.

#### Tree Problems

Common constructions:

- Path (Line)
- Star graph
- Complete binary tree
- Replace each node of a complete binary tree with a path of length $\sqrt n$
- A star graph with a path attached
- A path with some single nodes attached
- A tree of height $d$ ($d>1$) where the root has two children: the left subtree is a path of length $d-1$, and the right subtree is a tree of the same construction with height $d-1$.

If you are not in a contest environment, you can also use [Tree-Generator](https://github.com/ouuan/Tree-Generator) to generate various types of trees.

### Batch Data Generation

The author recommends using command-line arguments combined with `.bat`/`.sh` scripts.

For example:

`gen.cpp`:

```cpp
#include "testlib.h"

using namespace std;

int n, m, k;
vector<int> p;

int main(int argc, char* argv[]) {
  registerGen(argc, argv, 1);

  int i;

  n = atoi(argv[1]);
  m = atoi(argv[2]);
  k = rnd.next(1, n);

  for (i = 1; i <= n; ++i) p.push_back(i);

  shuffle(p.begin(), p.end());
  // Shuffle using rnd.next()

  printf("%d %d %d\n", n, m, k);
  for (i = 0; i < n; ++i) {
    printf("%d%c", p[i], " \n"[i == n - 1]);
    // Treat string as an array, with spaces in between and a newline at the end; a common trick for generating data
  }

  return 0;
}
```

`gen_scripts.bat`:

```bat
gen 10 10 > 1.in
gen 1 1 > 2.in
gen 100 200 > 3.in
gen 2000 1000 > 4.in
gen 100000 100000 > 5.in
```

The advantage of this approach is that different test cases can share a single generator, and it is convenient to modify parameters for specific test points.

### Requirements for Data Construction

Data should include both the minimum and maximum values for all parameters.

Data should include various edge cases.

When using subtasks, the data (including input and output) should ideally cover the entire range of values, rather than just the maximum constraints.

To prevent solutions that specifically target certain constructions from passing, you can combine different constructions into a single test point, or mix a small amount of random data with the constructed data.

Data should include a variety of constructions, even if you don't know which incorrect solution might fail on them. (Handle this appropriately depending on the scoring system of the contest.)

Of course, if you know of an incorrect solution (that a normal person could think of and write) that has correctness issues, you should try your best to hack it.

A special reminder: if there is a possibility of integer overflow, you must hack solutions that overflow. In contests with partial scoring, you should not allow someone who fails to use `long long` to receive the same or even lower scores than someone who writes a brute-force solution.

If there are pretests, they should be as strong as possible (while remaining minimal). In other words, you need to include all known failure points for the problem in the pretests (using as few test cases as possible).

If you hope for a small number of FSTs (Failed System Tests) rather than none, you should still ensure the strength of the pretests, because in an actual contest, unexpected errors often occur, leading to a much higher number of FSTs than anticipated.

### Data Format

Here are some general requirements for input data format, which can be used as a reference:

> 1. Use the newline format of the testing environment.
> 2. The end of the last line of the file must have a newline character; that is, the last character of the entire file must be `\n`.
> 3. There should be no whitespace characters at the beginning or end of any line.
> 4. Consecutive spaces should not exceed 1.

Data generated in a Windows environment typically uses `\r\n` as the newline format, while mainstream judging systems run in Linux environments, which use `\n`. If you read data with Windows-style newlines in a Linux environment, it may cause issues with string input, leading to different program behaviors across environments. If you compare output generated in Linux with standard output generated in Windows, differences in newline formats may cause comparison errors. To ensure consistent program behavior, all data must be converted to the newline format of the execution environment.

Generally, you can generate Linux-style newline data by:

1. Generating data directly in a Linux environment.
2. Converting input/output files using the [`dos2unix`](https://dos2unix.sourceforge.io/) tool, which is included in toolchains like Cygwin and MinGW.
3. Opening the output file in binary mode and using the `\n` newline format.
4. Writing your own tool by referring to the `dos2unix.cpp` code on [this page](https://help.luogu.com.cn/manual/luogu/problem/testcase-format#附录windows-环境下造数据注意事项).

## Special Judge

[SPJ Writing Tutorial](../tools/special-judge.md)

Problems requiring output of a solution or floating-point numbers are two common types that require an SPJ; other problems may require one depending on the situation. On Codeforces, all problems must use a checker based on `testlib`. For example, if a problem requires outputting several integers, use the `ncmp` checker provided by `testlib`, which allows contestants to output arbitrary whitespace (either spaces or newlines).

Checkers are generally written using `testlib`. Because a checker must handle various forms of invalid output, it requires extreme robustness; it is difficult to write a good checker without `testlib`.

When writing a checker, note the following two points:

1. You need to handle all kinds of invalid output; therefore, please check whether each variable read is within the legal range (`readInt(minvalue, maxvalue)`). For example, when reading a variable that will be used as an array index during the check, you must check its range; otherwise, it may cause an out-of-bounds error, which might result in an RE or sometimes be judged as AC.
2. In principle, a checker should not check for whitespace characters (i.e., you should not use `readSpace()`, `readEoln()`, or `readEof()`. It is worth noting that `testlib` automatically checks for extra output).

## Editorial

The goal of an editorial is to be understandable by anyone expected to participate in the contest. Therefore, the level of detail required for an official editorial is higher than that of a general one.

### About Partial Points

For problems with partial points, the editorial should consider including the approaches for those partial points.

### About Knowledge Points

Knowledge points used in solving the problem should be clearly stated. For knowledge points with difficulty comparable to the problem itself, it is best to provide learning materials (such as a link to a blog post).

### About Definitions

Do not introduce concepts out of thin air in the editorial.

For example: an editorial for a DP problem must clearly explain the definition of the state.

### About Details

If the specific implementation details are clever, it is best to write them out; otherwise, "see code for details" is acceptable. If you use "see code for details," it is best to add appropriate comments to the code.

### Reference Solution (Model Solution)

It is best to remove redundant parts from the reference solution. For example, some editorials retain a complete `define` template (often used in online contests like CF to speed up coding), and if a large portion of it is unused, this is poor practice.

If there are implementation details not explained in detail in the editorial, it is best to add appropriate comments.

## Contest

### Problem Difficulty in Contest Announcements Must Be Accurate

> Remember that authors tend to underestimate the difficulty of their problems.
>
> ——Reminder on the Codeforces PROPOSE A PROBLEM page

Problem setters are likely to misestimate the difficulty of their problems. Therefore, if you intend to state the difficulty in a contest announcement, consider it carefully and it is best to invite others to test and evaluate the problems in advance.

### Distribution of Problem Difficulty

In mock contests similar to domestic OI, it is usually sufficient for the overall difficulty of the three problems to match the contest level.

In online contests like CF/ATC, you should try to ensure an increasing order of difficulty (though this is often not truly achieved due to misestimation) and avoid large difficulty gaps. You can reduce difficulty gaps by splitting one problem into two (two subtasks), but splitting into subtasks should be considered carefully. Many people dislike subtasks in the CF format ([Are subtasks evil?](https://codeforces.com/blog/entry/71700)), for reasons including but not limited to:

- Due to the scoring system, solving the easy version before the hard version might result in fewer penalties and a higher total score.
- The scoring of subtasks is often not proportional to the difficulty of the problem.
- Often, the easy version of a problem is not a high-quality problem (not interesting).
- Often, the solution to the easy version does not help in thinking about the correct solution for the hard version.

### Distribution of Knowledge Points

A contest should cover a wide range of knowledge points (except for specialized training contests).

Classic counterexample: CTS2019, which covered dynamic programming, expectation, combinatorial counting, inclusion-exclusion principle, polynomials, and many other knowledge points.

> I have to choose six problems out of five, I am also helpless.
>
> ——Reason given by the CTS2019 problem setter, who did not receive enough problem submissions.

## Problem Setting Platforms

### Polygon

Polygon is a very powerful platform for collaborative problem setting. It is the preferred choice for collaborative problem setting on any website (using the package feature to export to sites that do not support Polygon), and it is also a great choice for individual problem setting (especially when working on different devices). For usage, see [Introduction to Polygon](../tools/polygon.md).

### Codeforces

Codeforces is one of the most famous algorithm competition websites in the world. It features high-quality problems and is very suitable for problem setters who have some experience and want to further improve their skills or create a high-quality contest. The downside is that the review process is slow (usually taking several months), but you can start preparing your problems while waiting for the review (though there is a risk that the problems might be rejected, making your preparation efforts wasted).

#### Eligibility for Setting Problems

- Blue rank and have participated in at least 25 rated contests;
- Purple rank and have participated in at least 15 rated contests;
- Orange rank and have participated in at least 5 rated contests;
- Red or Black-Red rank.

#### Submitting a Contest Proposal

Once you meet the eligibility requirements, you will see the [Propose a contest/problems](http://codeforces.com/proposals/new-contest) button in the sidebar.

After clicking it, you must first write a contest proposal (in the PROPOSE A CONTEST section), then write problem proposals and add them to the contest.

Once the problems are finalized, you can set the contest proposal to "open to review" (submit for review).

#### Preparing Problems on Polygon

Refer to the [Polygon Overview](../tools/polygon.md).

#### Contacting Administrators

Contacting administrators serves two purposes:

1. Speeding up the review process.
2. Receiving advice and assistance from administrators once you enter the preparation stage.

The formal way to contact them is to submit a proposal in the proposal system and discuss it in the comments section under the proposal once an administrator begins the review.

In practice, if a proposal has not been reviewed for a long time, you may consider contacting an administrator via private message (although CF states "Don't send private messages or emails to coordinators," 300iq mentioned in a [comment](http://codeforces.com/blog/entry/64077#comment-478933) that you can send him a private message).

### Comet OJ

[Comet OJ Link](https://www.cometoj.com/)

This platform is no longer active (as of November 2021, the last contest was in January 2020).

Problem setting application: <https://info.cometoj.com/contests/Questionnaire_IssuerInfo/>

### CodeChef

An Indian algorithm competition platform. It has three types of contest formats: the 10-day Long Challenge with challenges, the 2.5-hour ICPC-style Cook-Off, and the 3-hour IOI-style LunchTime.

Problem setting FAQ: <https://www.codechef.com/wiki/faq-problem-setters>

Problem setting guide: <https://www.codechef.com/problemsetting>

### AtCoder

A Japanese algorithm competition platform. Contact for setting problems: <contest@atcoder.jp>.

### UOJ & LOJ

Domestic OJs with fewer contests.

### Luogu

To participate as a problem setter, you must have a certain level of award certification. After creating a contest, you must submit an application via the [Ticket System](https://www.luogu.com.cn/ticket) to the person in charge.

Public contest standards: <https://help.luogu.com.cn/rules/academic/opencontest-standard>

## References

1. [vfk, "The Origin of the UOJ Spirit"][1]

2. [Wang Tianyi, "On the Harm of Obscure Problems"][2]

3. [CF Problem Setter's Guide][3] ([Image version accessible in China](https://github.com/OI-wiki/libs/blob/master/topic/rules.jpg))

4. [Self-Cultivation of a CF Problem Setter][4]

This article was ported from [ouuan's Problem Setting Standards](https://ouuan.github.io/post/ouuan-的出题规范/) by the author, with some modifications and additions.

[1]: https://vfleaking.blog.uoj.ac/blog/909 "vfk, 'The Origin of the UOJ Spirit'"

[2]: https://github.com/OI-wiki/libs/blob/master/topic/7-%E7%8E%8B%E5%A4%A9%E6%87%BF-%E8%AE%BA%E5%81%8F%E9%A2%98%E7%9A%84%E5%8D%B1%E5%AE%B3.ppt "Wang Tianyi, 'On the Harm of Obscure Problems'"

[3]: https://docs.google.com/document/d/e/2PACX-1vRhazTXxSdj7JEIC7dp-nOWcUFiY8bXi9lLju-k6vVMKf4IiBmweJoOAMI-ZEZxatXF08I9wMOQpMqC/pub "CF Problem Setter's Guide"

[4]: https://github.com/OI-wiki/libs/blob/master/topic/CF%E5%87%BA%E9%A2%98%E4%BA%BA%E7%9A%84%E8%87%AA%E6%88%91%E4%BF%AE%E5%85%BB.md "Self-Cultivation of a CF Problem Setter"
