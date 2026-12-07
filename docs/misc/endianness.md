This page briefly introduces the concept and classification of byte order.

## Overview

Byte order is the storage rule for program objects spanning multiple bytes, representing the arrangement method of an object's bytes.

## Classification

There are two types of byte order: little endian and big endian.

For convenience, let us take a variable located at `0x100`, of type `int`, with a hexadecimal value of `0x01234567` as an example. Here, `0x01` is the most significant byte (MSB), and `0x67` is the least significant byte (LSB).

### Little Endian

Little endian refers to the machine storing objects in memory from the **least** significant byte to the **most** significant byte.

The variable mentioned above is represented as follows:

| .... | 0x100 | 0x101 | 0x102 | 0x103 | .... |
| ---- | ----- | ----- | ----- | ----- | ---- |
| .... | 67    | 45    | 23    | 01    | .... |

### Big Endian

Big endian refers to the machine storing objects in memory from the **most** significant byte to the **least** significant byte.

The variable mentioned above is represented as follows:

| .... | 0x100 | 0x101 | 0x102 | 0x103 | .... |
| ---- | ----- | ----- | ----- | ----- | ---- |
| .... | 01    | 23    | 45    | 67    | .... |

### Differences Between the Two Orders

In fact, neither of these two byte orders is inherently superior or inferior to the other. The names "little endian" and "big endian" originate from Jonathan Swift's novel *Gulliver's Travels*. In the book, two factions in Lilliput wage endless wars because they cannot agree on whether to crack open their boiled eggs from the little end or the big end. Much like the debate over cracking eggs, the debate over which byte order to choose is non-technical.

Of course, inconsistencies in byte order will cause binary data to be reversed when transmitted between different types of machines. To prevent this, network applications have established a set of standards to ensure that the agreed-upon network standard is used during transmission, rather than the internal representation of different machines.

## Order Selection Conventions

-   Little Endian: x86, ARM processors running Android, iOS, and Windows
-   Big Endian: Sun, PPC Mac, Internet
