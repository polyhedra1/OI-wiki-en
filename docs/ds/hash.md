## Introduction

![](images/hashtable.svg)

A hash table, also known as a hash map, is a data structure that stores data in the form of "key-value" pairs. Storing data in the form of "key-value" pairs means that any key uniquely corresponds to a specific location in memory. By simply inputting the key to be searched, its corresponding value can be found quickly. A hash table can be understood as an advanced array where the indices can be very large integers, floating-point numbers, strings, or even structures.

## Hash Functions

To map keys to memory locations, we need to calculate an index for each key, which determines where the data should be stored. The function that calculates this index from the key is called a hash function. For example, if the key is a person's ID number, the hash function could be the last four digits of the number, or of course the first four digits. The commonly used "last four digits of a mobile phone number" in daily life is also a hash function. In practical applications, keys may be more complex entities, such as floating-point numbers, strings, or structures. In such cases, a suitable hash function must be designed according to the specific situation. A hash function should be easy to compute and try to distribute the calculated indices evenly.

Once we can calculate an index for a key, we know where the corresponding value should be placed. Assuming we use an array $a$ to store data and the hash function is $f$, the key-value pair `(key, value)` should be placed at `a[f(key)]`. Regardless of the key's type or range, `f(key)` will be an integer within an acceptable range, which can be used as an array index.

In competitive programming, the most common key type is integers. When the range of keys is small, the keys can be used directly as array indices. However, when the range of keys is large, such as integers within the range of $10^9$, a hash table is required. Generally, we take the key modulo a large prime number as the index, meaning we use $f(x) = x \bmod M$ as the hash function.

Another common scenario is when keys are strings. Since arrays do not support string indices, and converting strings into numbers for storage avoids multiple string comparisons, competitive programming typically avoids using strings directly as keys. Instead, we first compute the hash value of the string and then insert this hash value into the hash table as the key. For string hashing, we generally adopt the base-conversion approach, treating a string as a number in base $127$. Thus, for every string $s$ of length $n$, we have:

$x = s_0 \cdot 127^0 + s_1 \cdot 127^1 + s_2 \cdot 127^2 + \dots + s_{n-1} \cdot 127^{n-1}$

We can take the resulting $x$ modulo $2^{64}$ (i.e., the maximum value of `unsigned long long` plus one). In this way, the natural overflow of `unsigned long long` is equivalent to the modulo operation, making operations more convenient.

Although this method is simple, it is not flawless. Data can be constructed to cause collisions in this method (i.e., two different strings yielding the same result for $x$ modulo $2^{64}$).  
We can use the double hashing method: select two large prime numbers $a$ and $b$. We consider two strings to be equal if and only if their hash values modulo $a$ and modulo $b$ are both equal. This can significantly reduce the probability of hash collisions.

## Collisions

If, for any keys, the indices calculated by the hash function are all distinct, we only need to place `(key, value)` at the corresponding position based on the index. In reality, however, two different keys often result in the same index when passed through the hash function. When this happens, some method is needed to handle collisions. In competitive programming, the most commonly used method is separate chaining.

### Separate Chaining

Separate chaining is also known as open hashing.

Separate chaining maintains a linked list at each data storage location. If multiple keys hash to the same location, they are simply placed into the linked list at that position. During a query, we traverse the linked list at the corresponding position, comparing the keys of the elements one by one with the query key. If the range of indices is $1\ldots M$ and the size of the hash table is $N$, a single insertion/query requires an expected $O(\frac{N}{M})$ comparisons.

#### Implementation

=== "C++"
    ```cpp
    constexpr int SIZE = 1000000;
    constexpr int M = 999997;
    
    struct HashTable {
      struct Node {
        int next, value, key;
      } data[SIZE];
    
      int head[M], size;
    
      int f(int key) { return (key % M + M) % M; }
    
      int get(int key) {
        for (int p = head[f(key)]; p; p = data[p].next)
          if (data[p].key == key) return data[p].value;
        return -1;
      }
    
      int modify(int key, int value) {
        for (int p = head[f(key)]; p; p = data[p].next)
          if (data[p].key == key) return data[p].value = value;
        return -1;
      }
    
      int add(int key, int value) {
        if (get(key) != -1) return -1;
        data[++size] = Node{head[f(key)], value, key};
        head[f(key)] = size;
        return value;
      }
    };
    ```

=== "Python"
    ```python
    M = 999997
    SIZE = 1000000
    
    
    class Node:
        def __init__(self, next=None, value=None, key=None):
            self.next = next
            self.value = value
            self.key = key
    
    
    data = [Node() for _ in range(SIZE)]
    head = [0] * M
    size = 0
    
    
    def f(key):
        return key % M
    
    
    def get(key):
        p = head[f(key)]
        while p:
            if data[p].key == key:
                return data[p].value
            p = data[p].next
        return -1
    
    
    def modify(key, value):
        p = head[f(key)]
        while p:
            if data[p].key == key:
                data[p].value = value
                return data[p].value
            p = data[p].next
    
    
    def add(key, value):
        global size
        if get(key) != -1:
            return -1
        size = size + 1
        data[size] = Node(head[f(key)], value, key)
        head[f(key)] = size
        return value
    ```

Here is another encapsulated template that can be used like `std::map`, and it is relatively short:

```cpp
struct hash_map {  // Hash table template

  struct data {
    long long u;
    int v, nex;
  };  // Forward star structure

  data e[SZ << 1];  // SZ is const int representing the size
  int h[SZ], cnt;

  int hash(long long u) { return (u % SZ + SZ) % SZ; }

  // The reason for using (u % SZ + SZ) % SZ instead of u % SZ here is that
  // the % operation in C++ cannot convert negative numbers to positive numbers

  int& operator[](long long u) {
    int hu = hash(u);  // Get the head pointer
    for (int i = h[hu]; i; i = e[i].nex)
      if (e[i].u == u) return e[i].v;
    return e[++cnt] = data{u, -1, h[hu]}, h[hu] = cnt, e[cnt].v;
  }

  hash_map() {
    cnt = 0;
    memset(h, 0, sizeof(h));
  }
};
```

Here, the hash function is designed for the type of the key and returns a pointer to the head of a linked list for querying. In this template, we wrote a hash table with the key-value type `(long long, int)`, and it returns -1 when querying a non-existent key. The function `hash_map()` is used for initialization upon definition.

### Closed Addressing (Open Addressing)

Closed addressing methods store all records directly in the hash table. If a collision occurs, probing is continued according to some rule.

For example, linear probing: if a collision occurs at position `d`, we check `d + 1`, `d + 2`, and so on in sequence.

#### Implementation

```cpp
constexpr int N = 360007;  // N is the maximum number of elements that can be stored

class Hash {
 private:
  int keys[N];
  int values[N];

 public:
  Hash() { memset(values, 0, sizeof(values)); }

  int& operator[](int n) {
    // Returns a reference to the corresponding Hash[Key]
    // Modify to a non-zero value, 0 is considered empty
    int idx = (n % N + N) % N, cnt = 1;
    while (keys[idx] != n && values[idx] != 0) {
      idx = (idx + cnt * cnt) % N;
      cnt += 1;
    }
    keys[idx] = n;
    return values[idx];
  }
};
```

## Example Problems

[Luogu P4305 [JLOI2011] Duplicate-Free Numbers](https://www.luogu.com.cn/problem/P4305)
