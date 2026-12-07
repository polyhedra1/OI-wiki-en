author: Marcythm, YZircon, Chaigidel, Tiger3018, voidge, H-J-Granger, ouuan, Enter-tainer, lcfsih, Xeonacid, Ir1d

This article introduces how to optimize stream-based I/O and C-style I/O.

???+ note "Note"
    The actual speed of stream-based I/O and C-style I/O varies depending on the environment (such as the compiler, operating system, and hardware specifications). For further analysis, please rely on experimental results. However, be sure to control variables during experiments to avoid incorrect conclusions caused by multiple confounding factors.

## Stream-based I/O

For stream-based I/O (such as `std::cin` and `std::cout`), the most common optimization method is to disable synchronization with C streams and untie the input and output streams.

### Disabling Synchronization

Use the [`std::ios::sync_with_stdio(false)`](https://en.cppreference.com/w/cpp/io/ios_base/sync_with_stdio) function to disable synchronization with C streams. To maintain compatibility with C—specifically, to ensure that programs do not behave unexpectedly when using both `printf` and `std::cout`—C++ synchronizes these two types of streams. Synchronized C++ streams are guaranteed to be thread-safe.

This is a conservative measure taken by C++ for compatibility. If synchronization is enabled, the C++ stream immediately applies every I/O operation to the corresponding C buffer. If the code does not involve C-style I/O, this operation is redundant. Therefore, you can disable synchronization with C streams before performing I/O operations. However, after doing so, be aware that you cannot use `std::cin` and `scanf` together, nor can you use `std::cout` and `printf` together. You can, however, use `std::cin` and `printf` together, or `scanf` and `std::cout` together.

### Untying Streams

Use the [`tie()`](https://en.cppreference.com/w/cpp/io/basic_ios/tie) function to untie the input stream from the output stream.

By default, `std::cin` is tied to `&std::cout`, which means `std::cout.flush()` is called every time a formatted input operation occurs, increasing I/O overhead. You can untie them using `std::cin.tie(nullptr)` to further improve execution efficiency.

???+ warning "Note"
    Do not omit the argument by writing `std::cin.tie()`; this does not untie the streams but instead returns the output stream currently tied to `std::cin`. Additionally, there is no need to call `std::cout.tie(nullptr)` because, by default, no other output stream is tied to `std::cout`.

### Implementation

```cpp
std::ios::sync_with_stdio(false);
std::cin.tie(nullptr);
```

???+ note "Note"
    After performing the two operations above, you must manually `flush` the output to ensure that the content displayed by `std::cout` appears before `std::cin` is called. This is because `std::cout` will no longer automatically flush its buffer when `std::cin` is called. For example:
    
    ```cpp
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::cout << "Please input your name: "
              << std::flush;  // Or: std::endl;
                              // Because std::endl flushes the output buffer every time, while \n
                              // does not.
    // If std::flush is removed, the prompt will not be displayed before entering the name
    std::cin >> name;
    ```

## C-style I/O

`scanf` and `printf` still have room for efficiency improvements, which are based on the conversion between integers and strings.

???+ note "Note"
    The I/O optimizations introduced on this page are specific to integer data. Optimizing floating-point I/O is highly complex; for input optimization, refer to the [Bellerophon algorithm](https://dl.acm.org/doi/10.1145/93542.93557), and for output optimization, refer to the [Ryū algorithm](https://dl.acm.org/doi/10.1145/3192366.3192369).

### Implementation Design

???+ note "Note"
    The current optimization methods focus on accelerating I/O while using naive methods for data conversion, without fully utilizing hardware features. Most modern x86 architecture CPUs support the AVX2 instruction set, which can be used to accelerate the conversion between integers and strings via SIMD. Standard library functions do not utilize SIMD optimization; for instance, the libstdc++ [implementation](https://github.com/gcc-mirror/gcc/blob/releases/gcc-14.3.0/libstdc%2B%2B-v3/include/bits/charconv.h#L81) converts two digits at a time using a lookup table. Therefore, optimizing the data conversion process itself may also yield performance gains. However, in the context of competitive programming, the optimization methods mentioned in this article are sufficient for most scenarios.

#### Input Optimization

Every integer consists of a sign and a digit part, with the sign always preceding the digits. Therefore, the sign is read first. For the sign, the `+` for positive integers is usually omitted and does not affect the value represented by the subsequent digits, whereas the `-` cannot be omitted and must be checked. If the input does not contain negative integers, this check can be omitted. The digit part contains only digits from 0 to 9; thus, when a character that should not exist in an integer (usually a space) is read, it indicates that the integer has been fully read.

Since digits are read from left to right, we can utilize Horner's method to convert the integer on the fly as we read.

While reading the digit part, we need to determine if the character is a decimal digit. This can be checked simply with the condition `ch >= '0' && ch <= '9'`, or by using the [`isdigit()`](https://en.cppreference.com/w/cpp/string/byte/isdigit) function.

#### Output Optimization

Output requires converting an integer to a string. A naive algorithm is generally used: calculate each digit of the integer from lowest to highest, convert them to characters, and then output them in reverse order.

### Implementation Details

#### Integer Overflow

When implementing, be mindful of integer overflow. For example, in output optimization, taking the absolute value of the minimum possible integer value can exceed the maximum value that the integer type can represent, potentially leading to incorrect output. A similar overflow might occur when reading the minimum integer value, though this might not cause an error in the read value itself because the overflowed value might equal the actual input value.

Signed integer overflow is undefined behavior. In implementation, you can leverage the property of C language integer division (truncation towards zero) to avoid this issue. However, if you do not need to input or output negative numbers, or if the minimum value of the integer type is never encountered, this problem will not arise.

#### Improving Implementation Generality

If a program uses multiple types of integer variables, you may need to implement multiple input/output functions with the same logic but different types. In this case, you can use C++ [`template`](https://en.cppreference.com/w/cpp/language/templates.html) to implement optimized input/output functions uniformly for different integer types. For example, using C++11:

```cpp
template <typename T>
typename std::enable_if<std::is_integral<T>::value &&
                        std::is_signed<T>::value>::type
read(T &x);
```

Or using C++20:

```cpp
template <std::signed_integral T>
void read(T &x);
```

To improve readability, the implementations below assume that only `int` type integers need to be read, which is sufficient for most problems.

### Implementation

Mainstream implementations differ only in the I/O functions used, while the logic for integer conversion remains the same. The following sections describe implementations based on the I/O functions used.

#### Implementation using `getchar` and `putchar`

The core code is as follows:

```cpp
void read(int &x) {
  bool neg = false;
  x = 0;
  char ch = 0;
  while (ch < '0' || ch > '9') {
    if (ch == '-') neg = true;
    ch = getchar();
  }
  if (neg) {
    while (ch >= '0' && ch <= '9') {
      x = x * 10 + ('0' - ch);
      ch = getchar();
    }
  } else {
    while (ch >= '0' && ch <= '9') {
      x = x * 10 + (ch - '0');
      ch = getchar();
    }
  }
}

void write(int x) {
  bool neg = false;
  if (x < 0) {
    neg = true;
    putchar('-');
  }
  static int sta[40];
  int top = 0;
  do {
    sta[top++] = x % 10;
    x /= 10;
  } while (x);
  if (neg)
    while (top) putchar('0' - sta[--top]);
  else
    while (top) putchar('0' + sta[--top]);
}
```

#### Implementation using `fread` and `fwrite`

Faster I/O can be achieved using `fread` and `fwrite`. Their function signatures are as follows:

```cpp
std::size_t fread(void* buffer, std::size_t size, std::size_t count,
                  std::FILE* stream);
std::size_t fwrite(const void* buffer, std::size_t size, std::size_t count,
                   std::FILE* stream);
```

For example, `fread(Buf, 1, SIZE, stdin)` reads `SIZE` data blocks of 1 byte each from standard input into `Buf`. The return value indicates how many bytes were successfully read.

Since `fread` and `fwrite` read and write in blocks, they are faster than `getchar()` and `putchar()`. If the buffer is large enough, the entire file can be read at once. If the buffer is not large enough, multiple reads are required to ensure all input is captured. To implement this, simply redefine `getchar`.

```cpp
char buf[1 << 20], *p1, *p2;
#define gc()                                                               \
  (p1 == p2 && (p2 = (p1 = buf) + fread(buf, 1, 1 << 20, stdin), p1 == p2) \
       ? EOF                                                               \
       : *p1++)
```

Output is similar to input: place the output content into a buffer and then output the entire buffer at once using `fwrite`.

The core code is as follows:

```cpp
// #define DEBUG 1  // Debug switch
struct IO {
#define MAXSIZE (1 << 20)
#define isdigit(x) (x >= '0' && x <= '9')
  char buf[MAXSIZE], *p1, *p2;
  char pbuf[MAXSIZE], *pp;
#if DEBUG
#else
  IO() : p1(buf), p2(buf), pp(pbuf) {}

  ~IO() { fwrite(pbuf, 1, pp - pbuf, stdout); }
#endif
  char gc() {
#if DEBUG  // Debug, display characters
    return getchar();
#endif
    if (p1 == p2) p2 = (p1 = buf) + fread(buf, 1, MAXSIZE, stdin);
    return p1 == p2 ? ' ' : *p1++;
  }

  void read(int &x) {
    bool neg = false;
    x = 0;
    char ch = gc();
    for (; !isdigit(ch); ch = gc())
      if (ch == '-') neg = true;
    if (neg)
      for (; isdigit(ch); ch = gc()) x = x * 10 + ('0' - ch);
    else
      for (; isdigit(ch); ch = gc()) x = x * 10 + (ch - '0');
  }

  void read(char *s) {
    char ch = gc();
    for (; isspace(ch); ch = gc());
    for (; !isspace(ch); ch = gc()) *s++ = ch;
    *s = 0;
  }

  void read(char &c) { for (c = gc(); isspace(c); c = gc()); }

  void push(const char &c) {
#if DEBUG  // Debug, display characters
    putchar(c);
#else
    if (pp - pbuf == MAXSIZE) fwrite(pbuf, 1, MAXSIZE, stdout), pp = pbuf;
    *pp++ = c;
#endif
  }

  void write(int x) {
    bool neg = false;
    if (x < 0) {
      neg = true;
      push('-');
    }
    static int sta[40];
    int top = 0;
    do {
      sta[top++] = x % 10;
      x /= 10;
    } while (x);
    if (neg)
      while (top) push('0' - sta[--top]);
    else
      while (top) push('0' + sta[--top]);
  }

  void write(int x, char lastChar) { write(x), push(lastChar); }
} io;
```

When using this method, note the following:

-   Use `fread()` and `fwrite()` when the debug switch is off, and `fwrite()` will be executed automatically upon exit via a destructor. Use `getchar()` and `putchar()` when the debug switch is on to facilitate debugging.
-   If file I/O is required, add `freopen()` before any read/write operations.

#### Implementation using `mmap`

`mmap` is a Linux system call that maps a file directly into memory, creating a memory region that can be accessed via pointers, which can offer superior speed in some scenarios. Its function signature is:

```c
void *mmap(void addr[.length], size_t length, int prot, int flags, int fd,
           off_t offset);
```

???+ warning "Note"
    `mmap` cannot be used in Windows environments (such as the judging systems of Codeforces and HDU), and it is not recommended for use in official competitions. In practice, `fread` is already fast enough. Furthermore, if `mmap` is used to repeatedly read small chunks of a file, the overhead of creating memory mappings and kernel page fault handling will be far greater than the overhead of using `fread`.

First, obtain the file descriptor `fd`, then use `fstat` to get the file size, and subsequently use `mmap` to obtain a pointer `*pc` to the memory-mapped file. You can then use `*pc++` to replace `getchar()` for file reading.

If you need to read from standard input, you can set `fd` to `0`. **However, using `mmap` on standard input is extremely dangerous and cannot be used for terminal input; you may choose to redirect a file to standard input instead.**

???+ note "Example Problem: [Luogu P10815 [Template] Fast I/O](https://www.luogu.com.cn/problem/P10815)"
    Read $n$ integers in the range $[-n, n]$, calculate their sum, and output it. Here $n \leq 10^8$. It is guaranteed that for any prefix of the sequence, the sum of that prefix fits within a 32-bit signed integer.

The reference code is as follows:

```cpp
#include <fcntl.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <unistd.h>

#include <cstdio>

char *pc;

void rd(int &x) {
  bool neg = false;
  x = 0;
  char ch = 0;
  while (ch < '0' || ch > '9') {
    if (ch == '-') neg = true;
    ch = *pc++;
  }
  if (neg) {
    while (ch >= '0' && ch <= '9') {
      x = x * 10 + ('0' - ch);
      ch = *pc++;
    }
  } else {
    while (ch >= '0' && ch <= '9') {
      x = x * 10 + (ch - '0');
      ch = *pc++;
    }
  }
}

int main() {
  int fd = 0;  // Read from stdin
  // int fd = open("xxx.in", O_RDONLY); // Read from file
  struct stat state;
  fstat(fd, &state);  // Get file size
  pc = (char *)mmap(NULL, state.st_size, PROT_READ, MAP_PRIVATE, fd, 0);
  int n, x, sum = 0;
  rd(n);
  while (n--) {
    rd(x);
    sum += x;
  }
  printf("%d\n", sum);
}
```

## References

[cin.tie and sync_with_stdio acceleration for input and output - HankCS](https://www.hankcs.com/program/cpp/cin-tie-with-sync_with_stdio-acceleration-input-and-output.html)

[C++ Speedup - Heavy Watal](https://heavywatal.github.io/cxx/speed.html)

['Re: mmap/mlock performance versus read' - MARC](https://marc.info/?l=linux-kernel&m=95496636207616&w=2)
