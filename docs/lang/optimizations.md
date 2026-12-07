author: inclyc

C++ is the standard programming language in the competitive programming world. Since you are using this language, you are destined to deal with compilers and language standards. As everyone knows, C++ is notoriously chaotic and evil. This article aims to provide practical compiler-related knowledge sufficient for competitive programming.

## Introduction to Compiler Optimization

### What is Optimization?

According to [The as-if Rule](https://en.cppreference.com/w/cpp/language/as_if), a compiler can improve execution speed or reduce the size of the executable file provided that the program's semantics are preserved.

<!-- ### Which competitions enable optimizations? -->

<!-- TODO: Competitions that enable O2 -->

## Common Compiler Optimizations

### Constant Folding

Constant folding, also known as constant propagation, is a technique where if an expression can be determined to be a constant, it can be propagated before its next definition.

```cpp
int x = 1;
int y = x;  // x = 1, => y = 1
x = 3;
int z = 2 * y;   // z => 2 * y = 2 * 1 = 2
int y2 = x * 2;  // x = 3, => y2 = 6
```

During compilation, the compiler can convert this code into:

```cpp
int x = 1;
int y = 1;
x = 3;
int z = 2;
int y2 = 6;
```

Example: <https://godbolt.org/z/oEfY35TTd>

### Dead Code Elimination

As the name suggests, this involves removing code that is never used.

```cpp
int test() {
  int a = 233;
  int b = a * 2;
  int c = 234;
  return c;
}
```

This will be converted to:

```cpp
int test() { return 234; }
```

Note that this code first undergoes constant folding, determining the return value to be 234, and since `a` and `b` are inactive variables, they are removed.

### Loop Rotate

This transforms a loop from a "for" form into a "do-while" form, with an additional conditional check added before it. This transformation is primarily a preparation for other transformations.

```cpp
for (int i = 0; i < n; ++i) {
  auto v = *p;
  use(v);
}
```

This is transformed into:

```cpp
if (0 < n) {
  do {
    auto v = *p;
    use(v);
    ++i;
  } while (i < n);
}
```

### Loop Invariant Code Motion

Based on alias analysis, code that is proven to be invariant within a loop (which may include memory access, load/store, and thus depends on alias analysis) is moved outside the loop body, reducing the amount of code inside the loop.

```cpp
for (int i = 0; i < n; ++i) {
  auto v = *p;
  use(v);
}
```

Intuitively, this code can be hoisted to:

```cpp
auto v = *p;
for (int i = 0; i < n; ++i) {
  use(v);
}
```

However, in reality, if `n <= 0`, the program would never enter this loop, but we would have executed an extra instruction (which might have side effects!). Therefore, the loop is usually first rotated into a do-while form to insert a "loop guard" before hoisting the loop invariant.

```cpp
if (0 < n) {  // loop guard
  auto v = *p;
  do {
    use(v);
    ++i;
  } while (i < n);
}
```

### Loop Unroll

Loops contain loop bodies and various branch statements, which require modern CPUs to perform branch prediction. Unrolling loops directly can trade code size for execution time.

```cpp
for (int i = 0; i < 3; i++) {
  a[i] = i;
}
```

This is transformed into:

```cpp
a[0] = 0;
a[1] = 1;
a[2] = 2;
```

### Loop Unswitching

Loop unswitching moves a conditional statement from inside a loop to outside of it, placing a loop in each of the two branches. This increases the potential for loop vectorization and parallelization (as simple loops are usually easier to vectorize).

```cpp
// clang-format off
void before(int x) {
  for(;/* i in some range */;) {
    /* A */;
    if (/* condition */ x % 2) {
      /* B */;
    }
    /* C */;
  }
}

void after(int x) {
  if (/* condition */ x % 2) {
    for(;/* i in some range */;) {
      /* A */;
      /* B */; // Execute B directly, skip loop check
      /* C */;
    }
  } else {
     for(;/* i in some range */;) {
      /* A */; 
               // Do not execute B
      /* C */;
    }
  }
}
```

### Code Layout Optimizations

When a program executes, its execution path can be divided into cold and hot paths. In most cases, CPU jumps are not as fast as direct sequential execution; compiler authors usually refer to the latter as "fallthrough." Correspondingly, frequently executed code is called hot code, and infrequently executed code is called cold code. In competitive programming code, if there is a special boundary condition check or exception handling within a loop, such logic is considered cold code.

A Basic Block is the fundamental structure of control flow; a procedure consists of several basic blocks that form a directed graph. When generating an executable file, the compiler needs to arrange the layout of these basic blocks, and how to arrange them is the focus of this optimization.

In principle, hot code should be placed together and separated from cold code to improve the locality of hot code and make better use of the instruction cache.

```cpp
// clang-format off
int hotpath; // <-- Hot!
if (/* Boundary condition */ false) {
    // <-- Cold!
}
int hotpath_again;  // <-- Hot!
```

#### Basic Block Placement

We use labels to express "pseudo-machine code." This C++ program has two translation methods:

???+ note "Layout 1"
    ```cpp
    // clang-format off
    hotblock1:
        Stmts; // <-- Hot!
        if (/* Boundary condition not met */ true)
            goto hotblock2; // Frequently occurs! ------+
    coldblock:                           /*   |   */
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      | Spans many instructions, expensive!
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
    hotblock2:                          /*    |   */
        Stmts; // <- Hot!           <----------+
    ```

Another layout is:

???+ note "Layout 2"
    ```cpp
    // clang-format off
    hotblock1:
        Stmts; // <-- Hot!
        if (/* Boundary condition */ false)
            goto coldblock; // Rarely occurs
    hotblock2:                         /*   |  Low cost!  */
        Stmts; // <- Hot!  <-----------------+
    coldblock:
        Stmt; // <- Cold
        Stmt; // <- Cold
        Stmt; // <- Cold
        Stmt; // <- Cold
        Stmt; // <- Cold
    ```

We can see that the latter layout places the two hot code blocks together, resulting in better execution efficiency.

To tell the compiler whether a branch is likely to be taken, you can use C++20 `[[likely]]` and `[[unlikely]]`: <https://en.cppreference.com/w/cpp/language/attributes/likely>

If the competition does not use a standard higher than C++20, you can use `__builtin_expect` (a GNU Extension).

```cpp
#define likely(x) __builtin_expect(!!(x), 1)
#define unlikely(x) __builtin_expect(!!(x), 0)

if (unlikely(/* Some boundary condition checks */ false)) {
  // Cold code
}
```

#### Hot-Cold Splitting

If a procedure contains both cold and hot paths, and the cold code is long, a better approach is to make the cold code a function call rather than blocking the hot path. This also suggests that we should not be "clever" by making every function `inline`. Cold code hinders execution speed far more than a function call does.

???+ note "Bad Code Layout"
    ```cpp
    // clang-format off
    void foo() {
          // clang-format off
    hotblock1:
        Stmts; // <-- Hot!
        if (/* Boundary condition not met */ true)
            goto hotblock2; // Frequently occurs! ------+
    coldblock:                           /*   |   */
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      | Spans many instructions, expensive!
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
        Stmt; // <- Cold                      |
    hotblock2:                          /*    |   */
        Stmts; // <- Hot!           <----------+
    }
    ```

???+ note "Good Code Layout"
    ```cpp
    // clang-format off
    void foo() {
    hotblock1:
      Stmts;  // <-- Hot!
      if (/* Boundary condition */ false)
        coldBlock();  // Separate cold code to make hot path cache-friendly
    hotblock2:
      Stmts;  // <- Hot!
    }
    
    void coldBlock() {
      Stmt;  // <- Cold
      Stmt;  // <- Cold
      Stmt;  // <- Cold
      Stmt;  // <- Cold
      Stmt;  // <- Cold
      Stmt;  // <- Cold
      Stmt;  // <- Cold
    }
    ```

Hot-cold splitting is essentially the reverse operation of function inlining. The existence of this optimization teaches us that function inlining does not necessarily make a program run faster. In fact, if the inlined code is cold code, it might even make the program run slower! Some compilers have forced inlining options, but they are not recommended. Compilers have an internal static analysis process that calculates the probability of each basic block and branch, as well as a cost model related to function calls, to decide whether to inline. Your own decision to inline may not be better than the compiler's.

In fact, without extra information, the compiler usually assumes that the probability of a branch being taken or not taken is equal, and uses this to propagate the hot/cold degree of each control flow path. Part of PGO (Profile Guided Optimization) involves obtaining the actual branch probabilities of the program in a real environment through several performance tests and experiments; this information can make code layout much better.

### Function Inlining

Function calls usually require registers and the stack to pass parameters, and both the caller and the callee need to save certain register states; this process is usually called the calling convention. A function call therefore consumes some time, and inlining a function means writing the function directly into the caller's procedure, avoiding the actual function call.

```cpp
int add(int x) { return x + 1; }

int foo() {
  int a = 1;
  a = add(a);
}
```

`add()` can be inlined into `foo()`:

```cpp
int foo() {
  int a = 1;
  a = a + 1;  // <-- Body of add(), arguments not passed
}
```

#### `always_inline`, `__force_inline`

<https://clang.llvm.org/docs/AttributeReference.html#always-inline-force-inline>

Some compilers provide a way to manually inline function calls by adding `__attribute__((always_inline))` before the function. Using this does not necessarily make it faster than a function call; in this case, the compiler trusts that the programmer has sufficient judgment.

### Tail Call Optimization

When a function call is located at the end of a function body, this type of call is called a Tail Call. This special form of call can be subject to specific optimizations. Most architectures have a Frame Pointer (a.k.a. FP) and a Stack Pointer (a.k.a. SP) that maintain the function's call frame. If the call is at the end of the function, we do not need to keep the call record of the outer function and can directly replace it with the inner function.

#### Using Jump Instructions Instead of Function Calls

In most architectures, a function call requires saving the current program counter `$pc` and several caller-saved registers to return to the context. Tail calls do not require this process and will be directly translated into jump instructions because a tail recursion will never return to the location where the function was running.

A simple example: <https://godbolt.org/z/e7b1safaW>

```cpp
int test(int a);

int tailCall(int x) { return test(x); }
```

```nasm
tailCall(int):                           ; @tailCall(int)
        jmp     test(int)@PLT                    ; TAILCALL
```

#### Automatic Tail Recursion Rewriting

If a function's tail call is itself, the function is tail-recursive. Broadly speaking, indirect recursion (formed by two or more functions together) that is entirely tail-recursive also falls into the category of tail recursion. The compiler can optimize tail recursion into a non-recursive form, reducing extra stack overhead and function call costs. Many competitive programming contestants are keen on writing non-recursive code, which can greatly optimize the constant factor without optimizations enabled. However, if optimizations are enabled, the quality of the binary generated by recursive code is no different from hand-written code.

```cpp
int fac(int n) {
  if (n < 2) return 1;
  return /* Usage */ n * fac(n - 1); /* Uses variable n, cannot perform tail-recursion optimization! */
}
```

Note that this function is not tail-recursive, but it can be rewritten as:

```cpp
int fac(int acc, int n) {
  if (n < 2) return acc;
  return fac(acc * n, n - 1);
}
```

The new code is tail-recursive.

If code has the opportunity to be rewritten as tail-recursive, modern compilers can recognize this form and complete the rewriting automatically.

#### Tail Recursion Elimination -Rpass=tailcallelim

Since the function is already tail-recursive, the recursive statement can be directly deleted. Through certain static analysis, the function can be directly converted into a non-recursive form. We will not delve into how compiler authors achieve this here, but from practical experience, most competitive programming code, if it has both recursive and non-recursive versions, can generally be automatically optimized into a non-recursive version. Here are some concrete examples for the reader:

???+ note "[GCD](https://godbolt.org/z/8Wb6WEnzv)"
    ```cpp
    int gcd(int a, int b) { return b ? gcd(b, a % b) : a; }
    ```

???+ note "[Fibonacci Sequence](https://godbolt.org/z/4enof6Wcb)"
    ```cpp
    // Expand the fib(n - 2) term
    // fib(n - 1) cannot be converted to non-recursive; optimized code remains exponential
    int fib(int n) {
      if (n < 2) return 1;
      return fib(n - 1) + fib(n - 2);
    }
    ```

???+ note "[Factorial](https://godbolt.org/z/n64e75xrf)"
    ```cpp
    // Expand into scalar loop, then perform auto-vectorization; generated code is SIMD
    unsigned fac(unsigned n) {
      if (n < 2) return 1;
      return n * fac(n - 1);
    }
    ```

The assembly code for these optimized functions is identical to the non-recursive versions; the compiler will directly eliminate the recursion. For competitive programming contestants, you can safely write recursive versions of various algorithms with O2 enabled, and there will be no difference from the non-recursive versions. If the function you write cannot be rewritten into a non-recursive form, then the compiler will be powerless as well.

### Strength Reduction

This is a common compiler optimization. The simplest example is changing `x * 2` to `x << 1`; the latter is quite common in competitive programming. Compilers will perform similar optimizations automatically; when optimization flags are enabled, `x * 2` and `x << 1` are completely equivalent. Strength reduction converts high-cost instructions into low-cost instructions.

#### Scalar Operator Transformation

##### Shifting Instead of Multiplication

```cpp
int a;
a = x * 2;   // bad!
a = x << 1;  // good!
```

Note that there are significant differences between signed and unsigned integers regarding shifting and type promotion. The sign bit is handled differently during shifts, involving two types: arithmetic shifts and logical shifts. This is particularly evident when writing code like binary search or segment trees that involves frequent division by two; signed integer division cannot be directly optimized into a single right-shift operation.

```cpp
int l, r;
/* codes */
int mid = (l + r) / 2; /* If compiler cannot assume l, r are non-negative, it generates poorer code */
                       // Cannot optimize to
                       // mid = (l + r) >> 1
                       // Counter-example:
                       // mid = -127
                       // mid / 2 = -63
                       // mid >> 1 = -64
```

```cpp
int mid = (l + r);
int sign = mid >> 31; /* Logical right shift, get sign bit */
mid += sign;
mid >>= 1; /* Arithmetic right shift */
```

Possible solutions:

-   Use `unsigned l, r;`, as indices should naturally be unsigned.
-   Use shifts directly in the source code.

##### Multiplication Instead of Division

```cpp
int x = a / 3;
```

This process can be transformed into `x = a * 0x55555556 >> 32`. For details, see [this Zhihu answer](https://zhuanlan.zhihu.com/p/151038723) or the [original paper](https://dl.acm.org/doi/10.1145/773473.178249).

#### Induction Variable Strength Reduction (IndVars)

Compilers automatically identify induction variables in loops and convert related high-cost processes into low-cost ones.

```cpp
int a = 0;
for (int i = 1; i < 10; i++) {
  a = 3 * i;  // bad!
  a = a + 3;  // good!
}
```

Using `a = 3 * i` directly is common in competitive programming, but the compiler can automatically analyze this and perform the equivalent transformation `a = a + 3`, replacing multiplication with lower-cost addition. The analysis of loop variable iteration is called SCEV (Scalar Evolution).

SCEV can also optimize certain loops:

```cpp
int test(int n) {
  int ans = 1;
  for (int i = 0; i < n; i++) {
    ans += i * (i + 1);
  }
  return ans;
}
```

This function will be optimized into an $O(1)$ summation formula; refer to <https://godbolt.org/z/ET8d89vvK>. This behavior currently only appears in LLVM-based compilers; the GCC compiler is more conservative.

```nasm
test(int):                               # @test(int)
        test    edi, edi
        jle     .LBB0_1
        lea     eax, [rdi - 1]
        lea     ecx, [rdi - 2]
        imul    rcx, rax
        lea     eax, [rdi - 3]
        imul    rax, rcx
        shr     rax
        imul    eax, eax, 1431655766
        and     ecx, -2
        lea     eax, [rax + 2*rcx]
        lea     eax, [rax + 2*rdi]
        dec     eax
        ret
.LBB0_1:
        mov     eax, 1
        ret
```

### Auto-Vectorization

Single Instruction, Multiple Data (SIMD) is an excellent way to provide single-core parallelism. Using these instructions, one can utilize the CPU's SIMD registers, which are wider than general-purpose registers—for example, holding 4 integers at once and calculating them simultaneously. Competitive programmers do not need to understand the details of auto-vectorization; generally speaking, the Clang compiler performs more aggressive auto-vectorization than GCC:

```cpp
// https://godbolt.org/z/h1hx5sWoE
void test(int *a, int *b, int n) {
  for (int i = 0; i < n; i++) {
    a[i] += b[i];
  }
}
```

#### `__restrict` type specifier (GNU, MSVC)

The regions corresponding to two arbitrary pointers may overlap, in which case the compiler must check whether vectorized code can be used. The figure below shows an example of pointer overlap:

![](./images/overlap.svg)

`__restrict` acts as a contract, allowing the compiler to assume that the memory regions pointed to by two pointers will never overlap.

```cpp
void test(int* __restrict a, int* __restrict b, int n) {
  for (int i = 0; i < n; i++) {
    a[i] += b[i];
  }
}
```

`__restrict` is not part of the C++ standard, but it is available in all major compilers. This keyword affects the quality of code generation for auto-vectorization and can be used when extreme optimization is required.

## Common Language Misuses Related to Compiler Optimization

### inline - Inlining

When O2 is enabled, function inlining is usually performed automatically by the compiler. The `inline` keyword in struct definitions is completely redundant; if the contest environment uses O2 optimization, there is no need to declare functions as inline. If O2 is not enabled, using `inline` will not force the compiler to actually inline the function.

In modern C++, the `inline` keyword is treated as a semantic behavior related to linking and exported symbols, rather than a directive for function inlining.

### register - False Register Suggestion

Modern compilers will simply ignore your `register` keyword. The register allocation you think is optimal is generally not as smart as the register allocation algorithm run directly by the compiler. This keyword was deprecated in C++11 and removed in C++17[^p0001r1].

<https://en.cppreference.com/w/cpp/keyword/register>

## Undefined Behavior (UB) and Compiler Optimization

Compilers can assume that a C++ program contains no [Undefined Behavior](https://en.cppreference.com/w/cpp/language/ub). Therefore, when compiling a program with UB, the compiler may produce unexpected results. At the same time, the compiler can perform more aggressive and free optimizations based on the assumption that UB does not exist.

Common UBs include:

1.  [Signed integer overflow](https://users.cs.utah.edu/~regehr/papers/overflow12.pdf);
2.  Using uninitialized variables;
3.  Out-of-bounds access;
4.  Null pointer dereference;
5.  Infinite loops without side effects.

Other UBs and examples can be learned through further reading.

### Signed Integer Overflow

```cpp
int f(int x) { return x * 2 / 2; }
```

The compiler can assume that the program does not contain signed overflow behavior, so this function might be optimized to:

```cpp
int f(int x) { return x; }
```

Examples: <https://godbolt.org/z/WKv3W5hvM>, <https://godbolt.org/z/qqE9nxP1j>.

This assumption can be disabled via the [`-fwrapv`](https://gcc.gnu.org/onlinedocs/gcc-13.2.0/gcc/Code-Gen-Options.html#index-fwrapv) option. Examples: <https://godbolt.org/z/5x3K5KGnr>, <https://godbolt.org/z/4r4a4EzMW>.

### Using Uninitialized Variables

```cpp
int f(int x) {
  int a;
  if (x)  // either x nonzero or UB
    a = 42;
  return a;
}
```

The compiler can assume that the program does not contain behavior using uninitialized variables, so `a` will always be initialized, and this function might be optimized to:

```cpp
int f(int) { return 42; }
```

Examples: <https://godbolt.org/z/8WYMYYjdG>, <https://godbolt.org/z/qvGd1nvv9>.

### Out-of-bounds Access

```cpp
int table[4] = {};

bool exists_in_table(int v) {
  // return true in one of the first 4 iterations or UB due to out-of-bounds
  // access
  for (int i = 0; i <= 4; i++)
    if (table[i] == v) return true;
  return false;
}
```

The compiler can assume that the program does not contain out-of-bounds access behavior, so the function must return before an out-of-bounds access occurs, and this function might be optimized to:

```cpp
bool exists_in_table(int) { return true; }
```

Example: <https://godbolt.org/z/xfePeYsE3>.

### Null Pointer Dereference

```cpp
int f(int* p) {
  int x = *p;
  if (!p)
    return x;  // Either UB above or this branch is never taken
  else
    return 0;
}
```

The compiler can assume that the program does not contain null pointer dereference behavior, so `!p` is always `false`, and this function might be optimized to:

```cpp
int f(int*) { return 0; }
```

Examples: <https://godbolt.org/z/GY1jvsrb5>, <https://godbolt.org/z/4ronPsnxf>.

### Infinite Loops Without Side Effects

???+ note "Verifying Fermat's Last Theorem"
    According to [Fermat's Last Theorem](https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem), the Diophantine equation $a^3=b^3+c^3$ has no positive integer solutions. The following program attempts to enumerate integers in $[1, 1000]$ to verify if the equation holds. If it returns `true`, it means a set of integer solutions was found in the range $[1, 1000]$, thus Fermat's Last Theorem would be false.
    
    ```cpp
    #include <iostream>
    
    bool fermat() {
      const int max_value = 1000;
    
      // Endless loop with no side effects is UB
      for (int a = 1, b = 1, c = 1; true;) {
        if (((a * a * a) == ((b * b * b) + (c * c * c))))
          return true;  // disproved :()
        a++;
        if (a > max_value) {
          a = 1;
          b++;
        }
        if (b > max_value) {
          b = 1;
          c++;
        }
        if (c > max_value) c = 1;
      }
    
      return false;  // not disproved
    }
    
    int main() {
      std::cout << "Fermat's Last Theorem ";
      fermat() ? std::cout << "has been disproved!\n"
               : std::cout << "has not been disproved.\n";
    }
    ```

The compiler can assume that the program does not contain infinite loops without side effects, thus concluding that the `for` loop in the `fermat()` function must terminate at some point and return `true`. The final program might output:

```text
Fermat's Last Theorem has been disproved!
```

Examples: <https://godbolt.org/z/d834MK7bz>, <https://godbolt.org/z/Eov9nsKqf>.

## Sanitizer

A sanity checker. It checks your program at runtime for undefined behavior, array out-of-bounds, null pointers, etc.
In local debugging mode, it is recommended to enable some sanitizers, which can significantly shorten your debugging time. These sanitizers are developed by Google and most can be used in GCC and Clang. Sanitizers are more mature in LLVM, so it is recommended that contestants use the Clang compiler locally to troubleshoot related errors.

### Address Sanitizer -fsanitize=address

<https://clang.llvm.org/docs/AddressSanitizer.html>

Both GCC and Clang support this sanitizer. It includes the following checks:

-   Out-of-bounds access
-   Use-after-free
-   Use-after-return
-   Double-free
-   Memory leaks
-   Use-after-scope

Applying this check will slow down your program by about 2x.

[^p0001r1]: [P0001R1: Remove Deprecated Use of the register Keyword](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2016/p0001r1.html)

### Undefined Behavior Sanitizer -fsanitize=undefined

<https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html>

Undefined Behavior Sanitizer (a.k.a. UBSan) is used to check for undefined behavior in code. Both GCC and Clang support this sanitizer. It automatically checks your program for undefined behavior. UBSan's checks include:

-   Shift overflows, such as left-shifting a 32-bit integer by 72 bits.
-   Signed integer overflows.
-   Floating-point to integer conversion overflows.

UBSan's check items are optional; refer to the provided webpage for the impact on program performance.

## Miscellaneous

### Compiler Explorer

Observe the behavior and assembly code of various compilers here: <https://godbolt.org>

## Further Reading

1.  [The LLVM Project Blog: What Every C Programmer Should Know About Undefined Behavior #1/3](https://blog.llvm.org/2011/05/what-every-c-programmer-should-know.html)
2.  [The LLVM Project Blog: What Every C Programmer Should Know About Undefined Behavior #2/3](https://blog.llvm.org/2011/05/what-every-c-programmer-should-know_14.html)
3.  [The LLVM Project Blog: What Every C Programmer Should Know About Undefined Behavior #3/3](https://blog.llvm.org/2011/05/what-every-c-programmer-should-know_21.html)

## References and Notes

[^p0001r1]: [Remove Deprecated Use of the register Keyword (open-std.org)](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2015/p0001r1.html)
