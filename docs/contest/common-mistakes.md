author: Estrella-Explore, H-J-Granger, orzAtalod, ksyx, Ir1d, Chrogeek, Enter-tainer, yiyangit, shuzhouliu, broken-paint, CarvingAn

This page mainly lists common errors encountered in competitive programming.

## Errors Due to Environment Differences

-   Using `%I64d` as a format specifier for `scanf` or `printf` may cause input/output errors on Linux.

## Errors Causing CE (Compilation Error)

These errors are mostly lexical, syntactic, or semantic. They are relatively simple to identify and easy to fix.

Examples:

-   Spelling errors, such as writing `int mian()` instead of `int main()`.

-   Forgetting the semicolon after a `struct` or `class` definition.

-   Array sizes being too large, using illegal functions (e.g., multi-threading) on an OJ, or declaring a function without defining it, which leads to linker errors.

-   Function parameter type mismatch.

    -   Example: Passing one `int` and one `long long` argument to the `max` function from the `<algorithm>` header.

        ```cpp
        // query is a custom function returning long long
        printf("%lld\n", max(0, query(1, 1, n, l, r));

        // Error: no instance of overloaded function "std::max" matches the argument list
        ```

-   Skipping the initialization of local variables when using `goto` and `switch-case`.

## Errors That Do Not Cause CE but Trigger Warnings

Programs with these errors may compile successfully, but they are highly likely to produce incorrect results. These errors can be identified by the compiler when using the `-W{warningtype}` flag.

-   Confusing the assignment operator `=` with the comparison operator `==`.

    -   Example:

        ```cpp
        std::srand(std::time(nullptr));
        int n = std::rand();
        if (n = 1)
          printf("Yes");
        else
          printf("No");

        // Regardless of the random value of n, the output is always Yes
        // Warning: incorrect operator: constant assignment in Boolean context. Consider using '==' instead.
        ```

    -   If you intentionally want to use `=` where `==` is expected (e.g., `while (foo = bar)`) and want to suppress the warning, you can use **double parentheses**: `while ((foo = bar))`.

-   Errors caused by operator precedence.

    -   Example:

        ```cpp
        // Error
        // std::cout << (1 << 1 + 1);
        // Correct
        std::cout << ((1 << 1) + 1);

        // Warning: '<<': check operator precedence for possible errors; use parentheses to clarify
        ```

-   Incorrect use of the `static` modifier.

-   Forgetting the address-of operator `&` when reading with `scanf`.

-   Parameter type mismatch with format specifiers in `scanf` or `printf`.

-   Using bitwise operations and comparison operators `==` together without parentheses.
    -   Example: `(x >> j) & 3 == 2`

-   `int` literal overflow.

    -   Example: `long long x = 0x7f7f7f7f7f7f7f7f`, `1<<62`.

-   Uninitialized local variables.

    ???+ note "What happens with uninitialized variables?"
        Original source: <https://loj.ac/d/3679> by @hly1204
        
        For example, if we declare `int a;` in C++ without initialization, we might sometimes assume `a` holds a "random" value (though it is not truly random). We might even mistakenly assume it holds a fixed value, but that is not the case.
        
        In a simple test code:
        
        <https://wandbox.org/permlink/T2uiVe4n9Hg4EyWT>
        
        The code is:
        
        ```cpp
        #include <iostream>
        
        int main() {
          int a;
          std::cout << std::boolalpha << (a < 0 || a == 0 || a > 0);
          return 0;
        }
        ```
        
        On some compilers and environments, after enabling optimizations, the output is `false`.
        
        If you are interested, you can read <https://www.ralfj.de/blog/2019/07/14/uninit.html>. Although the experiment was conducted in Rust, the underlying principle is the same.

-   Local variables shadowing global variables, causing the global variable to be accidentally overwritten. (Use `-Wshadow` to check for such errors.)

-   Output errors caused by operator overloading.
    -   Example:

        ```cpp
        // Intention: the first << is an overloaded operator for output; the second << is a bitwise shift operator, shifting 1
        // left by 1 bit. However, due to missing parentheses, the compiler treats the second <<
        // as an output operator, leading to unexpected results. Incorrect: std::cout << 1 << 1; Correct:
        std::cout << (1 << 1);
        ```

## Errors That Cause Neither CE nor Warnings

These errors cannot be detected by the compiler and must be identified manually.

### Errors Leading to WA (Wrong Answer)

-   Failing to clear arrays before reading the next set of data after processing the previous one.

-   Input optimization failing to handle negative numbers.

-   Insufficient bit-width of data types, leading to overflow.
    -   As the idiom goes: "Three years of OI, one moment of emptiness; forget `long long`, meet your ancestors." Contestants lose points because they fail to use `long long` where necessary, leading to incorrect answers.

-   When storing a graph, node indices start from 0, but the input edges use 1-based indexing; forgetting to subtract 1 during input.

-   Typing the greater-than/less-than operator incorrectly or reversing them.

-   Mixing `scanf/printf` and `std::cin/std::cout` after calling `ios::sync_with_stdio(false);`, leading to garbled input/output.

    -   Example:

        ```cpp
        // This example illustrates the consequences of mixing IO methods after disabling stdio synchronization
        // Stepping through the code is recommended to observe the effect
        #include <cstdio>
        #include <iostream>

        int main() {
          // After disabling sync, cin/cout use independent buffers instead of syncing with scanf/printf
          // buffers, thereby reducing IO time
          std::ios::sync_with_stdio(false);
          // With cout, using '\n' buffers the content instead of flushing it immediately
          std::cout << "a\n";
          // printf's '\n' flushes the printf buffer, causing output misalignment
          printf("b\n");
          std::cout << "c\n";
          // The cout buffer is only flushed when the program terminates
          return 0;
        }
        ```

-   Errors caused by macro expansion without parentheses.

    -   Example: The value returned by this macro is not $4^2 = 16$, but $2+2\times 2+2 = 8$.

        ```cpp
        #define square(x) x* x
        printf("%d", square(2 + 2));
        ```

-   Calculation errors in hashing due to not using `unsigned`.
    -   Right-shifting a negative number fills the most significant bit with 1. See: [Bitwise Operators](../lang/op.md#bitwise-operators).

-   Failing to delete or comment out debug output statements.

-   Accidentally adding a `;`.

    -   Example:

        ```cpp
        /* clang-format off */
        while (1);
            printf("OI Wiki!\n");
        ```

-   Incorrect sentinel value settings. For example, the `0` node in a Balanced BST.

-   Using `:` in a constructor to initialize variables when the declaration order does not match the initialization dependency.

    -   The initialization order of member variables depends on their declaration order in the class, not the order in the initialization list. See: "Initialization order" in [Constructors and Member Initializer Lists](https://zh.cppreference.com/w/cpp/language/constructor).
    -   Example:

        ```cpp
        #include <iostream>

        class Foo {
         public:
          int a, b;

          // a is initialized before b, its value is indeterminate
          Foo(int x) : b(x), a(b + 1) {}
        };

        int main() {
          Foo bar(1, 2);
          std::cout << bar.a << ' ' << bar.b;
        }

        // Possible output: -858993459 1
        ```

-   Failing to merge the ancestors of two elements when merging sets in DSU.

    -   Example:

        ```cpp
        f[a] = b;              // Error
        f[find(a)] = find(b);  // Correct
        ```

-   Using `a` (append mode) with `freopen`.
    -   The CCF testing environment does not clear output files; using `a` may cause the output of the previous contestant to be read by the judge, leading to WA.

#### Different Line Endings

???+ warning "Warning"
    In official competitions, the environment for contestants is usually kept consistent with the final testing environment.
    
    This section applies only to mock contests and similar situations. We recommend that problem setters ensure data conforms to [Data Format](problemsetting.md#data-format).

Different operating systems use different symbols to mark line endings. Common ones include:

-   LF (`\n`): `Unix` or `Unix`-compatible systems.

-   CR+LF (`\r\n`): `Windows`.

-   CR (`\r`): `Mac OS` version 9 and earlier.

C/C++ uses the escape sequence `\n` for line breaks, which might lead us to assume that the line ending in the input is always `\n`. Reading only one character to represent the line ending may result in failing to read the input file completely.

Solutions:

-   Call `getchar()` repeatedly until the desired character is read.

-   Use `cin` for input, **though this may increase code constants**.

-   Use `scanf("%s", str)` to read a string, then take `str[0]` as the character.

-   Use `scanf(" %c", &c)` to skip all whitespace characters.

### Errors Leading to Undefined Behavior

Undefined behavior leads to unpredictable results, such as WA or RE. Compilers usually assume your program does not contain undefined behavior, which is why code might behave differently with or without the `-O2` optimization flag.

-   Division by zero (calculating the modular inverse of 0).

    ???+ warning "Example"
        ```cpp
        cout << x / 0 << endl;
        ```

-   Array (index) out of bounds.

    Examples:

    -   Incorrect loop initialization leading to accessing index -1.

    -   Failing to allocate 2x space for an undirected graph's edge list.

    -   Failing to allocate 4x space for a Segment Tree.

    -   Misreading the data range and missing a zero.

    -   Incorrectly estimating the space complexity of an algorithm.

    -   Performing `pushup` or `pushdown` on leaf nodes in a Segment Tree.

        Correct practice: Avoid out-of-bounds access; check your code to ensure index `x` is within the defined range.

-   Functions other than `main` that have a return type but reach the end without a `return` statement.

    Even if one branch returns a value, if others do not, the result is undefined.

    You can add `-Wall` to compiler options to check if the compiler issues warnings about missing return statements.

-   Attempting to modify string literals.

    ???+ warning "Example"
        ```cpp
        char *p = "OI-wiki";
        p[0] = 'o';
        p[1] = 'i';
        ```

    Attempting to modify string literals leads to **undefined behavior**. Use other **appropriate** data types, such as `std::string` or `char[]`.

-   Multiple deallocations or illegal dereferencing of memory.

    Examples:

    -   Dereferencing a pointer without initialization.

    -   Accessing memory that has already been freed.

        When using `erase`, `delete`, or `free`, ensure you do not perform these operations on the same address/object multiple times.

-   Attempting to free a portion of memory allocated by `new []`.

    Example:

    ```cpp
    object *pool = new object[POOL_SIZE];

    object *pointer = pool + 10;

    // Error!
    delete pointer;
    ```

    This is common when using a memory pool to allocate a large block of memory and then attempting to use `delete` or `free()` on a single object retrieved from the pool.

-   Dereferencing null pointers/wild pointers.

    For null pointers: Check before dereferencing using `p == nullptr` or `!p`.

    For wild pointers: Set pointers to `nullptr` after freeing them to avoid issues.

-   Signed integer overflow.

    For example, consider the expression `x+1 > x`.

    The normal output should be `true`, but when `x` is `INT_MAX`, it outputs `false`. This is known as `signed integer overflow`.

    Use larger data types (e.g., `long long` or `__int128`) or check for overflow. If you can guarantee no negative numbers, you can also use unsigned integers.

    Signed integer overflow can affect compiler optimization. For example, the code:

    ```cpp
    int foo(int x) {
      if (x > x + 1) return 1;
      return 0;
    }
    ```

    Might be optimized by the compiler to:

    ```cpp
    int foo(int x) { return 0; }
    ```

    Because the compiler assumes signed integer overflow never occurs, `x > x + 1` is assumed to never be true.

-   Using uninitialized variables.

    ???+ warning "Example"
        ```cpp
        int foo(int a) {
          int t; /* Not initialized */
          if (/* Usage */ t > 3) return a;
          return 0;
        }
        ```

### Causes of RE

-   Failure to remove file I/O operations (on some OJs).

-   Incorrect comparison function in `std::sort`. `std::sort` requires the comparison function to be a strict weak ordering: `a < a` must be `false`; if `a < b` is `true`, then `b < a` must be `false`; if `a < b` is `true` and `b < c` is `true`, then `a < c` must be `true`. Pay special attention to the second condition.
    If the above requirements are not met, sorting is very likely to cause an RE.
    For example, when implementing the parity-based sorting for Mo's Algorithm, the following code is incorrect:

    ```cpp
    bool operator<(const int a, const int b) {
      if (block[a.l] == block[b.l])
        return (block[a.l] & 1) ^ (a.r < b.r);
      else
        return block[a.l] < block[b.l];
    }
    ```

    In the code above, `(block[a.l]&1)^(a.r<b.r)` does not satisfy the second condition of the requirements mentioned above.
    It is correct when changed to:

    ```cpp
    bool operator<(const int a, const int b) {
      if (block[a.l] == block[b.l])
        // Error: does not satisfy strict weak ordering requirements
        // return (block[a.l] & 1) ^ (a.r < b.r);
        // Correct
        return (block[a.l] & 1) ? (a.r < b.r) : (a.r > b.r);
      else
        return block[a.l] < block[b.l];
    }
    ```

-   Insufficient stack space on Windows, leading to a stack overflow. Windows sends a `SIGSEGV` signal to the program, causing it to terminate and return 3221225725 (i.e., 0xC00000FD, defined in NTSTATUS as `STATUS_STACK_OVERFLOW`).
    If using the gcc compiler, you can add the command `-Wl,--stack=SIZE` during compilation to specify the stack size limit, where `SIZE` is the stack size in bytes.

    Insufficient stack space on Linux leads to a stack overflow. Linux will corrupt `head_info` in the stack/heap, which in almost all cases causes the program to exit immediately, displaying messages like `segmentation fault (core dumped)`.
    You can use `ulimit -s SIZE` in the terminal to modify the current terminal's stack size limit, where `SIZE` is the stack size in kilobytes (KB).
    **Please note that if you set the stack size limit too high, infinite recursion may cause the recursion stack to grow too large, leading to a system crash.**

### Causes of TLE

-   Failure to check boundaries in divide and conquer, leading to infinite recursion.

-   Infinite loops.

    -   Variable name collision in loops.

    -   Incorrect loop direction.

-   Failure to mark visited states during BFS.

-   Using macros to implement `min`/`max`.

    This type of error significantly increases the program's execution time and can even directly affect the time complexity of the code. It is particularly common among beginners writing Segment Trees.

    A common incorrect implementation is as follows:

    ```cpp
    #define Min(x, y) ((x) < (y) ? (x) : (y))
    #define Max(x, y) ((x) > (y) ? (x) : (y))
    ```

    While this is correct in terms of logic, if you take the `max` of function return values directly, such as `a = Max(func1(), func2())`, and these functions have long execution times, it will significantly degrade performance. This is because after macro expansion, it becomes `a = func1() > func2() ? func1() : func2()`, which calls the functions three times—one more time than a standard `max` function. Note that if `func1()` returns a different value each time, this `max` implementation will also lead to incorrect results. For example, if `func1()` is `return ++a;` where `a` is a global variable.

    Example: The following code will be throttled to $\Theta(n)$ per query, leading to TLE.

    ```cpp
    #define max(x, y) ((x) > (y) ? (x) : (y))

    int query(int t, int l, int r, int ql, int qr) {
      if (ql <= l && qr >= r) {
        ++ti[t];  // Record node access count for debugging
        return vi[t];
      }

      int mid = (l + r) >> 1;
      if (mid >= qr) return query(lt(t), l, mid, ql, qr);
      if (mid < ql) return query(rt(t), mid + 1, r, ql, qr);
      return max(query(lt(t), l, mid, ql, qr), query(rt(t), mid + 1, r, ql, qr));
    }
    ```

-   Using the `+` operator to append characters to a `std::string`.

    This error creates a temporary `string` variable, modifies it, and then assigns it back to the original variable. This cannot be optimized by the compiler, and with large amounts of data, it can cause the time complexity to degrade.

    Common incorrect implementation:

    ```cpp
    std::string a;
    char b = 'c';
    a = a + b;
    ```

    When this code executes, the program first creates a temporary `string` variable, then stores the value of `a` into the temporary variable, appends the value of `b` to the end, and finally stores it back into `a`.

    As seen from the [assembly output](https://godbolt.org/z/Eo9vn7or5), `a = a + b` calls functions from `std::__cxx11::basic_string` three times: `operator+`, `operator=`, and the variable creation.

    The correct implementation is:

    ```cpp
    std::string a;
    char b = 'c';
    a += b;
    ```

    [This implementation](https://godbolt.org/z/eGh33Grf3) appends the character `b` directly to the string `a`, calling `operator+=` only once. For a more detailed performance comparison, refer to this [Benchmark](https://quick-bench.com/q/JNDGl7HgOszNG-bo7AgVc42owv4).

-   Failure to remove file I/O operations (on some OJs).

-   Repeatedly executing functions with non-$O(1)$ complexity inside `for`/`while` loops. Strictly speaking, this may change the time complexity.

-   Incorrect midpoint formula or termination condition during binary search.

### Causes of MLE

-   Arrays that are too large.

    ??? note "Detailed explanation of memory usage metrics on Linux"
        > TL;DR: If you declare a very large global static array during CCF-series exams, you need to be very careful. Because the array declared by the program is fully counted towards memory usage (unlike most online judging platforms that only count the portion actually used), this can in some cases lead to the entire problem resulting in MLE.
        
        -   About RSS and VSZ[^ref1][^ref2]
        
            1.  VSZ (Virtual Memory Size)[^ref3]
        
                VSZ represents the **virtual memory size** of a process, which is the total size of the virtual address space that the process can access, usually displayed in KB.
        
                Virtual memory is a logical concept and is usually much larger than the actual memory used.
        
                On Linux, you can use the `top` command to view the composition of a process's memory usage, where the `VIRT` column represents the virtual memory it occupies.
        
                Virtual memory generally includes the address space allocated by the process but not actually used. In short, the virtual memory is approximately equal to the amount requested.
        
                It is important to note that common online judging platforms usually only count physical memory usage. However, **the CCF judging environment counts virtual memory**, which means if you declare a large global static array, it will occupy a large amount of space even if you only use a small part of it.
            2.  RSS (Resident Set Size)[^ref4]
        
                RSS represents the **physical memory size** actually occupied by the process, i.e., the size of the page frames residing in RAM, usually displayed in KB.
        
                Similarly, you can use `top` to view the physical memory of a process in the `RES` column.
        
                RSS generally only includes the parts actually loaded into physical memory, meaning it reflects exactly how much is actually used.
        -   Analysis of memory usage behavior
        
            Suppose you declare the following array:
        
            ```cpp
            const int SIZE = 1e8;
            int arr[SIZE];  // Memory usage: 4 bytes * 100 million = 400 MB
            ```
        
            This is a static array allocated in the global data segment. This array is not explicitly initialized and is usually allocated in the BSS segment (if explicitly initialized, e.g., all zeros or other values, it is allocated in the DATA segment).
        
            -   When the array is completely unused (assuming the compiler does not optimize it away)
        
                -   Physical memory: If the array is not accessed, the demand paging mechanism ensures that memory pages are not yet loaded into physical memory. Physical memory will not increase or will only increase slightly (some metadata pages might be loaded).
                -   Virtual memory: The size of the array will be counted in virtual memory (increasing by `400MB`), because the entire virtual address space for the array has been allocated.
            -   When the array is partially used
        
                Suppose only a small portion of the array elements are used, for example:
        
                ```cpp
                arr[0] = 1;
                arr[999999] = 2;
                ```
        
                -   Virtual memory: Virtual memory will not change; it remains `400MB`.
                -   Physical memory: Each time an element of the array is accessed, the corresponding virtual page is loaded into physical memory. Assuming the system page size is `4KB`, each page contains $4 \text{KB} ÷ 4 \text{B} = 1024$ `int` elements. Accessing the array twice might load 2 pages, increasing physical memory by approximately $2 \times 4 \text{KB} = 8 \text{KB}$.
            -   When the array is mostly used
        
                Suppose you assign values to the first $50,000,000$ elements of the array:
        
                ```cpp
                for (int i = 0; i < 50000000; ++i) {
                  arr[i] = i;
                }
                ```
        
                -   Virtual memory (VSZ): VSZ remains `400MB` and does not change.
                -   Physical memory (RSS): Since this is a sequential access (the $50,000,000$ elements accessed are adjacent in memory), the number of pages that need to be loaded is $\left\lceil \dfrac{50,000,000}{1024} \right\rceil = 48,829$ pages.
        
                    Assuming each page size is `4KB`, the total is $48,829 \times 4 \text{KB} \approx 190 \text{MB}$, and physical memory increases to approximately `190MB`.
        
                    Note: If the indices are accessed randomly when assigning values to the array, the physical memory usage will differ significantly from the prediction (because memory page loading is address-based, leading to the loading of many more memory pages during random assignment).
        
                Summary: As the proportion of accessed parts increases, physical memory tends toward virtual memory (assuming no page reclamation occurs).
-   Inserting too many elements into STL containers.

    -   Often caused by an infinite loop within a loop that inserts elements into an STL container.

    -   It is also possible that the program is being throttled.

### Causes of Excessive Constants

-   The modulus is not defined as a constant.

    -   Example:

        ```cpp
        // int mod = 998244353;      // Error
        const int mod = 998244353;  // Correct, allows the compiler to treat it as a constant
        ```

-   Unnecessary recursion is used (tail recursion is excluded).

-   Introducing a large number of extra operations when converting recursion to iteration.

### Errors That Only Affect Local Execution

-   Errors that may occur during file operations:

    -   Reassigning `fp = fopen()` without closing the file pointer `fclose(fp)` during stress testing. This causes the process to accumulate a large number of dangling file pointers.

    -   Missing `.in`/`.out` extensions in filenames within `freopen()`.

-   Forgetting to `delete` or `free` memory after using heap space.

## References and Notes

[^ref1]: [What is RSS and VSZ in Linux memory management - Stack Overflow](https://stackoverflow.com/questions/7880784/what-is-rss-and-vsz-in-linux-memory-management)

[^ref2]: [Need explanation on Resident Set Size/Virtual Size - Stack Overflow](https://unix.stackexchange.com/questions/35129/need-explanation-on-resident-set-size-virtual-size)

[^ref3]: [Virtual Memory](https://en.wikipedia.org/wiki/Virtual_memory)

[^ref4]: [Resident Set Size](https://en.wikipedia.org/wiki/Resident_set_size)
