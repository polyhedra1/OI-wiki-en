## C++ Standards

First, let's introduce C++ versions. Since C++ itself is merely a language, and different compilers implement C++ in slightly different ways, standardization is necessary to constrain compiler implementations, ensuring that C++ code behaves consistently across different compilers. Since its inception in 1985, the International Organization for Standardization (ISO) has released 7 official C++ standards: C++98, C++03, C++11 (also known as C++0x), C++14 (also known as C++1y), C++17 (also known as C++1z), C++20 (also known as C++2a), and C++23 (also known as C++2b). Drafts of the C++ standards can be found on the [open-std](http://www.open-std.org/jtc1/sc22/wg21/docs/papers/) website, and the progress of the latest standard can be viewed at [Current Status : Standard C++](https://isocpp.org/std/status). In addition, there are some supplementary standards, such as C++ TR1.

Every version of the C++ standard defines not only the syntax and language features of C++ but also a set of implementation specifications for a built-in C++ library, known as the C++ Standard Library. The C++ Standard Library contains implementations of a large number of commonly used utilities, such as input and output, basic data structures, memory management, and multithreading support. Mastering the C++ Standard Library is a necessary step toward writing more modern C++ code. Detailed documentation for the C++ Standard Library can be found on the [cppreference](https://en.cppreference.com/) website, which introduces the usage, efficiency, and caveats of types and functions in the standard library. Please make good use of it.

Different Online Judge (OJ) platforms support various C++ versions; for example, [the latest ICPC competition rules](https://docs.icpc.global/worldfinals-programming-environment/) support the C++20 standard. According to the resolution of the NOI Scientific Committee, starting from September 1, 2021, [NOI Linux 2.0](https://www.noi.cn/gynoi/jsgz/2021-07-16/732450.shtml) has been used as the standard environment for NOI series competitions, CSP-J/S, and other activities. The `g++ 9.3.0` specified in NOI Linux 2.0 has a [default supported standard](https://gcc.gnu.org/projects/cxx-status.html#cxx14) of C++14 and also supports the C++17 standard, which can meet the needs of the vast majority of competitive programmers. Therefore, when learning C++ one should pay attention to the standards supported in competitions to avoid compilation errors during contests.

## Standard Template Library (STL)

STL stands for Standard Template Library. It is a part of the C++ Standard Library and contains a collection of templated generic data structures and algorithms. Due to its templated nature, it is compatible with user-defined data types, avoiding a massive amount of reinventing the wheel. Both NOI and ICPC competitions support the use of the STL, so making reasonable use of the STL can prevent writing redundant algorithms and leverage compiler optimizations on template libraries to improve efficiency. For detailed introductions to the STL, please refer to the corresponding pages: [STL Containers](./container.md) and [STL Algorithms](./algorithm.md).

??? note "What is Reinventing the Wheel"
    Reinventing the wheel ([Reinventing\_the\_wheel](https://en.wikipedia.org/wiki/Reinverting_the_wheel)) refers to creating an existing algorithm or writing ready-made, optimized code from scratch. Reinventing the wheel is typically time-consuming and labor-intensive, while often yielding worse results than existing solutions. However, for the purpose of learning or practice, reinventing the wheel is necessary.

## Boost Library

[Boost](https://www.boost.org/) is another long-established and prestigious open-source C++ utility library alongside the Standard Library. Its code is characterized by portability, high quality, high performance, and high reliability. The modules in Boost are massive in number, comprehensive in functionality, and possess robust cross-platform support, making it regarded as a quasi-standard library for C++. Many features in the C++ standard originate from Boost, such as smart pointers, metaprogramming, dates and times, etc. Although Boost cannot be used in OI, it contains numerous utilities that can be used to verify algorithms or for stress testing (duipai). For instance, Boost.Geometry provides an implementation of R-trees, Boost.Graph includes graph-related algorithms, and Boost.Intrusive offers a set of intrusive containers with usages similar to STL containers. Interested readers can search for tutorials online.

## References

1.  [C++ reference](https://en.cppreference.com/)
2.  [C++ Reference Manual (Chinese)](https://zh.cppreference.com/)
3.  [Wikipedia - C++](https://zh.wikipedia.org/wiki/C%2B%2B)
4.  [Boost Official Website](https://www.boost.org/)
5.  [The Boost C++ Libraries](https://theboostcpplibraries.com/)
