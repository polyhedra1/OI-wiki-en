author: sbofgayschool

`std::pair` is a class template defined in the standard library. It is used to associate two variables together into a "pair", and the data types of the two variables can be different.

??? note "Class Template"
    A class template itself is not a class, but rather a "template" that can generate **different classes** based on **different data types**.
    
    When used, the compiler generates the corresponding class based on the passed data types and then creates the corresponding instance.
    
    Templates are a relatively advanced language feature in C++ and almost never appear in competitive programming. If you are interested in this, you can further read *C++ Primer* to learn deeper C++ knowledge.

By flexibly using `pair`, you can easily handle scenarios **where associated data needs to be bundled and stored/processed**.

??? note "Struct"
    Compared to a custom `struct`, `pair` does not require additional structure definitions or operator overloading, making it much easier to use.
    
    However, the variable naming of a custom `struct` is often clearer (`pair` can only use `first` and `second` to access the two contained variables). At the same time, if you need to associate more than two variables, a custom `struct` is more appropriate.

## Usage

### Initialization

You can directly initialize a `pair` upon definition.

```cpp
pair<int, double> p0(1, 2.0);
```

You can also use the method of defining first and assigning values later to initialize a `pair`.

```cpp
pair<int, double> p1;
p1.first = 1;
p1.second = 2.0;
```

You can also use the `std::make_pair` function. This function accepts two variables and returns a `pair` composed of these two variables.

```cpp
pair<int, double> p2 = make_pair(1, 2.0);
```

A common practice is to use the macro definition `#define mp make_pair` to simplify the somewhat verbose `make_pair` into `mp`.

In C++11 and later versions, `make_pair` can be used with `auto` to avoid explicitly declaring data types.

```cpp
auto p3 = make_pair(1, 2.0);
```

Regarding the use of `auto` in competitive programming, refer to the description in the [Iterators](./iterator.md) section.

### Access

Through the member variables `first` and `second`, you can access the two variables contained in the `pair`.

```cpp
int i = p0.first;
double d = p0.second;
```

You can also modify them.

```cpp
p1.first++;
```

### Comparison

`pair` has pre-defined all comparison operators, including `<`, `>`, `<=`, `>=`, `==`, `!=`. Of course, this requires the data types of the two variables making up the `pair` to have defined the `==` and/or `<` operators.

Among them, the four operators `<`, `>`, `<=`, `>=` will first compare the first variable of the two `pair`s, and if the first variables are equal, they will then compare the second variable.

```cpp
if (p2 >= p3) {
  cout << "do something here" << endl;
}
```

Since `pair` defines the commonly used `<` and `==` in the STL, it can work well with other STL functions or data structures. For example, `pair` can be used as the data type for `priority_queue`.

```cpp
priority_queue<pair<int, double>> q;
```

### Assignment and Swapping

You can assign the value of a `pair` to another `pair` of the same type.

```cpp
p0 = p1;
```

You can also use the `swap` function to swap the values of two `pair`s.

```cpp
swap(p0, p1);
p2.swap(p3);
```

## Application Examples

### Coordinate Compression

`pair` can easily implement coordinate compression.

We can create an array of `pair`s, using the value of the raw data as the first variable of each `pair`, and the position of the raw data as the second variable. After sorting, we can assign the rank of the raw data value (its position after sorting) back to its original position.

```cpp
// a is the raw data
pair<int, int> a[MAXN];
// ai is the discretized data
int ai[MAXN];
for (int i = 0; i < n; i++) {
  // first is the original value, second is its original position
  scanf("%d", &a[i].first);
  a[i].second = i;
}
// sorting
sort(a, a + n);
for (int i = 0; i < n; i++) {
  // assign the rank of the value to its original position
  ai[a[i].second] = i;
}
```

### Dijkstra

As mentioned earlier, `pair` can be used as the data type for `priority_queue`.

Thus, in the heap-optimized Dijkstra's algorithm, `pair` and `priority_queue` can be used to maintain nodes, using the node's current distance from the starting point as the first variable and the node index as the second variable.

```cpp
priority_queue<pair<int, int>, std::vector<pair<int, int>>,
               std::greater<pair<int, int>>>
    q;
... while (!q.empty()) {
  // dis is the distance from the start node to the current node when pushed into the heap, i is the node ID
  int dis = q.top().first, i = q.top().second;
  q.pop();
  ...
}
```

### pair and map

`map` is a data structure in C++ that stores key-value pairs. In many cases, the key-value pairs stored in a `map` are exposed externally via `pair`.

```cpp
map<int, double> m;
m.insert(make_pair(1, 2.0));
```

For more content about `map`, please refer to the relevant sections in [Associative Containers](./associative-container.md) and [Unordered Associative Containers](./unordered-container.md).
