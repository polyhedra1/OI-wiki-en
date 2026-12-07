author: HeRaNO, Xeonacid, saffahyjp

The full name of the `pb_ds` library is Policy-Based Data Structures.

The `pb_ds` library encapsulates many data structures, such as hash tables, balanced binary search trees, Tries, and heaps (priority queues).

Similar to `vector`, `set`, and `map`, its components conform to standard STL interface specifications. Some components (such as priority queues) include all the functionality of their corresponding STL counterparts, while offering additional features.

`pb_ds` can only be used with compilers that use `libstdc++` as their standard library.

*   You can use `begin()` and `end()` to obtain an `iterator` for traversal.
*   It supports `increase_key`, `decrease_key`, and the deletion of individual elements.

Since the main content of the `pb_ds` library resides in the `__gnu_pbds` namespace (which begins with an underscore), its compliance in NOI-related activities had long been uncertain. On September 1, 2021, according to the [Supplementary Instructions on Programming Language Usage Restrictions in NOI-Related Activities](https://www.noi.cn/xw/2021-09-01/735729.shtml), the use of library functions or macros starting with an underscore is permitted (excluding those explicitly prohibited). This provides a formal basis for the compliance of using the `pb_ds` library in NOI-related activities.

**References: [Applications of C++'s pb_ds Library in OI](https://github.com/OI-Wiki/libs/blob/master/lang/pb-ds/C%2B%2B的pb_ds库在OI中的应用.pdf)**
