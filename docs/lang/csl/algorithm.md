STL provides about 100 template functions implementing algorithms, most of which are included in `<header>algorithm</header>`, with some others in `<numeric>` and `<functional>`. For a complete list of functions, please refer to the [reference manual](https://en.cppreference.com/w/cpp/algorithm), and for sorting-related content, refer to the [corresponding page on sorting](../../basic/stl-sort.md).

-   `find`: Sequential search. `find(v.begin(), v.end(), value)`, where `value` is the value to be searched for.

-   `reverse`: Reverses arrays or strings. `reverse(v.begin(), v.end())` or `reverse(a + begin, a + end)`.

-   `unique`: Removes adjacent duplicate elements in a container. `unique(ForwardIterator first, ForwardIterator last)`, which returns an iterator pointing to the end of the container **after deduplication**, while the original container size remains unchanged. Combining it with `sort` can achieve full container deduplication.

-   `random_shuffle`: Randomly shuffles an array. `random_shuffle(v.begin(), v.end())` or `random_shuffle(v + begin, v + end)`.

    ???+ warning "The `random_shuffle` function has been removed in the latest C++ standard"
        `random_shuffle` has been deprecated since C++14 and removed since C++17.
        
        In C++11 and later standards, you can use the `shuffle` function to replace the old `random_shuffle`. The usage is `shuffle(v.begin(), v.end(), rng)` (the last parameter is a random number generator, typically the Mersenne Twister pseudo-random number generator [`mt19937`](https://en.cppreference.com/w/cpp/numeric/random/mersenne_twister_engine) seeded with a true random number generator [`random_device`](https://en.cppreference.com/w/cpp/numeric/random/random_device)).
        
        ```cpp
        // #include <random>
        std::mt19937 rng(std::random_device{}());
        std::shuffle(v.begin(), v.end(), rng);
        ```

-   `sort`: Sorting. `sort(v.begin(), v.end(), cmp)` or `sort(a + begin, a + end, cmp)`, where `end` is the position right after the last element of the sorted array, and `cmp` is a custom comparison function.

-   `stable_sort`: Stable sorting, usage is the same as `sort()`.

-   `nth_element`: Classifies elements within a specified range, i.e., finds the $n$-th largest element in a sequence and rearranges it such that all elements to its left are smaller than it, and all elements to its right are larger than it. `nth_element(v.begin(), v.begin() + n, v.end(), cmp)` or `nth_element(a + begin, a + begin + n, a + end, cmp)`.

-   `binary_search`: Binary search. `binary_search(v.begin(), v.end(), value)`, where `value` is the value to be searched for.

-   `merge`: **Merges** two (sorted) sequences **in order** into the **insert iterator** of a third sequence. `merge(v1.begin(), v1.end(), v2.begin(), v2.end() ,back_inserter(v3))`.

-   `inplace_merge`: **Merges two consecutive sorted ranges** `[first, middle)` and `[middle, last)` (sorted by the less-than operator) **in-place into a single sorted sequence**. `inplace_merge(v.begin(), v.begin() + middle, v.end())`.

-   `lower_bound`: Binary searches in a sorted sequence, returning an iterator pointing to the first element **greater than or equal to** $x$. If no such element exists, it returns the end iterator. `lower_bound(v.begin(),v.end(),x)`.

-   `upper_bound`: Binary searches in a sorted sequence, returning an iterator pointing to the first element **strictly greater than** $x$. If no such element exists, it returns the end iterator. `upper_bound(v.begin(),v.end(),x)`.

    ???+ warning "Time complexity of `lower_bound` and `upper_bound`"
        In a regular array, the time complexity of both functions is $O(\log n)$. However, in associative containers such as `set`, directly calling `lower_bound(s.begin(),s.end(),val)` has a time complexity of $O(n)$.
        
        Associative containers like `set` have member functions like `lower_bound` encapsulated within them (such as `s.lower_bound(val)`), and calling them this way has a time complexity of $O(\log n)$.

-   `next_permutation`: Changes the current permutation to the **next permutation in lexicographical order**. If the current permutation is already the **last permutation** (elements are strictly in descending order), the function returns `false` and changes the permutation to the **first permutation** (elements are strictly in ascending order); otherwise, the function returns `true`. `next_permutation(v.begin(), v.end())` or `next_permutation(v + begin, v + end)`.

-   `prev_permutation`: Changes the current permutation to the **previous permutation in lexicographical order**. Usage is the same as `next_permutation`.

-   `partial_sum`: Computes prefix sums. Let the source container be $x$ and the target container be $y$, then $y[i]=x[0]+x[1]+\dots+x[i]$. `partial_sum(src.begin(), src.end(), back_inserter(dst))`.

### Usage Examples

-   Use `next_permutation` to generate all permutations of $1$ to $9$. Example problem: [Luogu P1706 Permutation Problem](https://www.luogu.com.cn/problem/P1706)

    ???+ note "Implementation"
        ```cpp
        int N = 9, a[] = {1, 2, 3, 4, 5, 6, 7, 8, 9};
        do {
          for (int i = 0; i < N; i++) cout << a[i] << " ";
          cout << endl;
        } while (next_permutation(a, a + N));
        ```
-   Use `lower_bound` and `upper_bound` to find the boundaries of elements less than $x$, equal to $x$, and greater than $x$ in a sorted array $a$.

    ???+ note "Implementation"
        ```cpp
        int N = 10, a[] = {1, 1, 2, 4, 5, 5, 7, 7, 9, 9}, x = 5;
        int i = lower_bound(a, a + N, x) - a, j = upper_bound(a, a + N, x) - a;
        // a[0] ~ a[i - 1] are elements less than x, a[i] ~ a[j - 1] are elements equal to x,
        // a[j] ~ a[N - 1] are elements greater than x
        cout << i << " " << j << endl;
        ```
-   Use `partial_sum` to compute the prefix sums of elements in $src$ and store them in $dst$.

    ???+ note "Implementation"
        ```cpp
        vector<int> src = {1, 2, 3, 4, 5}, dst;
        // Compute the prefix sum of elements in src, dst[i] = src[0] + ... + src[i]
        // The back_inserter function acts on the dst container, providing an iterator
        partial_sum(src.begin(), src.end(), back_inserter(dst));
        for (unsigned int i = 0; i < dst.size(); i++) cout << dst[i] << " ";
        ```
-   Use `lower_bound` to find the element in a sorted array $a$ closest to $x$. Example problem: [UVa10487 Closest Sums](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=16&page=show_problem&problem=1428)

    ???+ note "Implementation"
        ```cpp
        int N = 10, a[] = {1, 1, 2, 4, 5, 5, 8, 8, 9, 9}, x = 6;
        // lower_bound returns the address of the first element in a greater than or equal to x, and the calculated i is its index
        int i = lower_bound(a, a + N, x) - a;
        // In the following two cases, a[i] (the first element in a greater than or equal to x) is the answer:
        // 1. The smallest element in a is greater than or equal to x;
        // 2. There is an element in a greater than or equal to x, and the first such element (a[i])
        // is closer to x than the first element less than x (a[i - 1]);
        // Otherwise, a[i - 1] (the first element in a less than x) is the answer
        if (i == 0 || (i < N && a[i] - x < x - a[i - 1]))
          cout << a[i];
        else
          cout << a[i - 1];
        ```
-   Use `sort` and `unique` to find the **$k$-th smallest distinct value** in array $a$ (Note: duplicate values only count once, so this is not solving for the $k$-th smallest element with multiplicity). Example problem: [Luogu P1138 $k$-th Smallest Integer](https://www.luogu.com.cn/problem/P1138)

    ???+ note "Implementation"
        ```cpp
        int N = 10, a[] = {1, 3, 3, 7, 2, 5, 1, 2, 4, 6}, k = 3;
        sort(a, a + N);
        // unique returns the address after the last element of the deduplicated array, and the calculated cnt is the length of the deduplicated array
        int cnt = unique(a, a + N) - a;
        cout << a[k - 1];
        ```
