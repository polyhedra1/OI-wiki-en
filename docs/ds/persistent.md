author: morris821028

## Overview

A persistent data structure always preserves every historical version and supports the immutable property of operations.

## Classification of Persistence

### Partially Persistent

All versions can be accessed, but only the latest version can be modified.

### Fully Persistent

All versions can be both accessed and modified.

If it supports merging two historical versions, it is also called Confluently Persistent.

## Practical Applications

### Computational Geometry

There are many offline algorithms in computational geometry, such as the sweep-line algorithm, which sweeps across once to answer all queries and has quite excellent time complexity analysis. However, under forced online scenarios, scanning every single time increases the time complexity of query operations from logarithmic to linear. To address this situation, persistence techniques provide an alternative mindset: we treat the time axis of the sweep line as a variable basis and persist the related data structures. As long as we can navigate through this time axis for queries in logarithmic time, we can dynamically solve the previous problems.

### String Processing

To achieve highly efficient merge operations and prevent the performance degradation associated with the generation of a large number of duplicate strings, various operations can be made well below linear time. For instance, C++ `rope` is a persistent data structure. Beyond just string operations, whenever the processed types involve a large amount of duplication, the concept of persistence comes in handy.

### Version Rollback

This essentially corresponds to the redo/undo features in most application software. If a database or operation changes to complex structures for high-efficiency operations (unlike hash or set, where reversal operations only require constant or logarithmic time), then in order to quickly roll back the changed results, a persistent data structure is used to reduce the cost of redo/undo.

Databases themselves can roll back in constant time by recording only the changed portions. For application-layer calculations, most implementations simply drop the cache and recalculate a new structure. Sometimes the rollback change size is $m$, and to recalculate the structure, $n+m$ is consumed. If the gap between $n$ and $m$ is huge, the user experience of consecutive rollbacks becomes very poor.

### Functional Programming

Functional programming requires special data structures to conform to language characteristics, among which the immutable property is even more important to facilitate parallel environments and debugging. For example, object-oriented programming in Java 8 and later introduced the `Stream` class, which supports writing in functional programming design and provides special features such as lazy evaluation and infinite value domains.

## References

-   <https://en.wikipedia.org/wiki/Persistent_data_structure>
-   MIT Course <https://ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-854j-advanced-algorithms-fall-2005/lecture-notes/persistent.pdf>
