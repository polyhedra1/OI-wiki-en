## Overview

Starting from the C++11 standard, four unordered associative containers implemented based on [Hashing](../../ds/hash.md) were officially included in the C++ Standard Template Library (STL): `unordered_set`, `unordered_multiset`, `unordered_map`, and `unordered_multimap`.

??? note "Usage for Compilers Not Supporting C++11"
    Before C++11, unordered associative containers were part of the C++ TR1 extension. Therefore, if your compiler does not support C++11, you need to add the `tr1/` prefix to the header file name and use the `std::tr1` namespace. For example, `#include <unordered_map>` needs to be changed to `#include <tr1/unordered_map>`, and `std::unordered_map` needs to be changed to `std::tr1::unordered_map` (or `tr1::unordered_map` if using `using namespace std;`).

They share many similarities in functionality and member functions with their corresponding associative containers. The biggest difference lies in their underlying implementations: ordinary associative containers are generally implemented using Red-Black Trees, with elements stored in a specific sorted order; whereas these unordered associative containers store elements using hash tables, and internal elements are not stored in any specific sorted order. Consequently, the access order of elements in an unordered associative containers is not guaranteed.

The hash-based storage mechanism enables unordered associative containers to perform most operations (including search, insertion, and deletion) in **average constant time complexity**, which is more efficient than the logarithmic time complexity relative to the container size seen in standard associative containers.

??? warning "Warning"
    In the worst case, the time complexity of operations such as insertion, deletion, and searching on unordered associative containers can be **linear with respect to the container size**! This typically occurs when a large number of hash collisions happen within the container.
    
    Additionally, due to the relatively large constant factor involved in operations on unordered associative containers, their efficiency is sometimes not significantly better than that of standard associative containers.
    
    Therefore, unordered associative containers should be used with caution, and abuse should be avoided (e.g., being too lazy to coordinate compress and directly treating `unordered_map<int, int>` as an ordinary array of infinite size).

Since unordered associative containers and their corresponding associative containers share many common uses and operations, the various operations of unordered associative containers will not be exhaustively detailed here. Readers can refer to [Associative Containers](./associative-container.md) for those details.

## Generating Hash Collisions

As mentioned above, in the worst case, the time complexity of certain operations on unordered associative containers becomes linear with respect to the container size.

When the hash function is deterministic, malicious data can be constructed to cause a large number of hash collisions within the container, driving the complexity up to its upper bound.

In standard library implementations, the hash value of each element is obtained by taking the value modulo a prime number. More specifically, these are the prime numbers in [this list](https://github.com/gcc-mirror/gcc/blob/releases/gcc-8.1.0/libstdc%2B%2B-v3/src/shared/hashtable-aux.cc) (for g++ 6 and earlier compilers, this prime number is typically $126271$; for g++ 7 and later compilers, this prime number is typically $107897$).

Therefore, inserting multiples of these moduli into the container can trigger a massive number of hash collisions.

## Custom Hash Functions

Using a custom hash function can effectively prevent severe hash collisions caused by maliciously constructed data.

To use a custom hash function, you need to define a struct and overload the `()` operator within it, like this:

```cpp
struct my_hash {
  size_t operator()(int x) const { return x; }
};
```

Of course, to ensure that the hash function cannot be easily compromised (for example, hacking submissions using unordered associative containers on Codeforces), you can try incorporating some randomization functions (such as time) into the hash function to increase the difficulty of exploitation.

For instance, [this blog post](https://codeforces.com/blog/entry/62393) provides the following hash function:

```cpp
struct my_hash {
  static uint64_t splitmix64(uint64_t x) {
    x += 0x9e3779b97f4a7c15;
    x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9;
    x = (x ^ (x >> 27)) * 0x94d049bb133111eb;
    return x ^ (x >> 31);
  }

  size_t operator()(uint64_t x) const {
    static const uint64_t FIXED_RANDOM =
        chrono::steady_clock::now().time_since_epoch().count();
    return splitmix64(x + FIXED_RANDOM);
  }

  // Hash function for std::pair<int, int> as key type
  size_t operator()(pair<uint64_t, uint64_t> x) const {
    static const uint64_t FIXED_RANDOM =
        chrono::steady_clock::now().time_since_epoch().count();
    return splitmix64(x.first + FIXED_RANDOM) ^
           (splitmix64(x.second + FIXED_RANDOM) >> 1);
  }
};
```

After writing the custom hash function, you can pass it into the container by defining it as `unordered_map<int, int, my_hash> my_map;` or `unordered_map<pair<int, int>, int, my_hash> my_pair_map;`.
