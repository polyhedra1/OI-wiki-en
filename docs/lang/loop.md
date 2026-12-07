Sometimes, we need to perform a task many times. To avoid writing excessive repetitive code, we use loops.

Sometimes, the number of iterations is not a constant, so we cannot simply repeat the code; we must use a loop.

## The `for` Statement

The structure of a `for` statement is as follows:

```cpp
for (Initialization; Condition check; Update) {
  Loop body;
}
```

Execution order:

![](images/for-loop.svg)

e.g., Reading $n$ numbers:

```cpp
for (int i = 1; i <= n; ++i) {
  cin >> a[i];
}
```

Any of the three parts of a `for` statement can be omitted. If the condition is omitted, it is treated as always being true.

## The `while` Statement

The structure of a `while` statement is as follows:

```cpp
while (Condition check) {
  Loop body;
}
```

Execution order:

![](images/while-loop.svg)

e.g., Verifying the $3x+1$ conjecture:

```cpp
while (x > 1) {
  if (x % 2 == 1) {
    x = 3 * x + 1;
  } else {
    x = x / 2;
  }
}
```

## The `do...while` Statement

The structure of a `do...while` statement is as follows:

```cpp
do {
  Loop body;
} while (Condition check);
```

Execution order:

![](images/do-while-loop.svg)

The difference between this and the `while` statement is that the `do...while` statement executes the loop body first and then checks the condition.

e.g., Enumerating permutations:

```cpp
do {
  // do something...
} while (next_permutation(a + 1, a + n + 1));
```

## Relationships Between the Three Statements

```cpp
// for statement

for (statement1; statement2; statement3) {
  statement4;
}

// while statement

statement1;
while (statement2) {
  statement4;
  statement3;
}
```

These are equivalent when there is no `continue` statement (see below) in `statement4`, but the latter method is rarely used.

```cpp
// while statement

statement1;
while (statement2) {
  statement1;
}

// do...while statement

do {
  statement1;
} while (statement2);
```

These two methods are also equivalent when there is no `continue` statement in `statement1`.

```cpp
while (1) {
  // do something...
}

for (;;) {
  // do something...
}
```

Both of these methods loop forever. (You can use `break` (see below) to exit.)

It can be seen that the three statements can replace each other, but generally, the choice of statement follows these principles:

1.  When there is a fixed increment step during the loop (most commonly for enumeration), use the `for` statement.
2.  When only the termination condition of the loop is determined, use the `while` statement.
3.  When using a `while` statement, if you need to execute the loop body before checking the condition, use the `do...while` statement. This is rarely used; a common scenario is for user input.

## `break` and `continue` Statements

The `break` statement is used to exit a loop.

The `continue` statement is used to skip the remainder of the loop body. Below is an example of using the `continue` statement in a `do...while` loop:

```cpp
do {
  // do something...
  continue;  // Equivalent to goto END;
// do something...
END:;
} while (statement);

```

Both `break` and `continue` statements can be used in the bodies of all three loop statements.

Generally, `break` and `continue` statements are used to make the code logic clearer, for example:

```cpp
// Logic is unclear, complex brace nesting

for (int i = 1; i <= n; ++i) {
  if (i != x) {
    for (int j = 1; j <= n; ++j) {
      if (j != x) {
        // do something...
      }
    }
  }
}

// Logic is clearer, simple brace nesting

for (int i = 1; i <= n; ++i) {
  if (i == x) continue;
  for (int j = 1; j <= n; ++j) {
    if (j == x) continue;
    // do something...
  }
}
```

```cpp
// for statement condition is complex, fails to reflect the essence of 'enumeration'

for (int i = l; i <= r && i % 10 != 0; ++i) {
  // do something...
}

// for statement used for enumeration, break used for 'until when'

for (int i = l; i <= r; ++i) {
  if (i % 10 == 0) break;
  // do something...
}
```

```cpp
// Repeated statements, unnatural order

statement1;
while (statement3) {
  statement2;
  statement1;
}

// No repeated statements, natural order

while (1) {
  statement1;
  if (!statement3) break;
  statement2;
}
```
