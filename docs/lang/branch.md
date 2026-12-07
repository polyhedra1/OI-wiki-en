Programs execute in code order by default. When certain statements need to be executed selectively, branching is used. Choosing the appropriate branch statements can improve program efficiency.

## The `if` Statement

### Basic `if` Statement

The following is the structure of a basic `if` statement.

```cpp
if (Condition) {
  Body;
}
```

The `if` statement evaluates a condition. If the result is true (non-zero), the statement is executed; otherwise, it is not executed.

If the body contains only a single statement, the curly braces can be omitted.

### The `if...else` Statement

```cpp
if (Condition) {
  Body1;
} else {
  Body2;
}
```

The `if...else` statement is similar to the `if` statement, except that `else` does not require a condition. When the `if` condition is satisfied, the statement inside `if` is executed; when the `if` condition is not satisfied, the statement inside `else` is executed. Similarly, when the body contains only a single statement, the curly braces can be omitted.

### The `else if` Statement

```cpp
if (Condition1) {
  Body1;
} else if (Condition2) {
  Body2;
} else if (Condition3) {
  Body3;
} else {
  Body4;
}
```

The `else if` statement is a combination of `if` and `else`, used to evaluate multiple conditions and select different statement branches. The final `else` statement does not need a condition. For example, if Condition 1 is true, Body 1 is executed; if Condition 3 is true while Conditions 1 and 2 are both false, Body 3 is executed; Body 4 is executed only if all conditions are false.

In fact, this is equivalent to the `else` clause of the first `if` containing only a single `if` statement, which is then written continuously after omitting the curly braces. If the conditions are parallel, writing them this way makes the code logic clearer.

Logically, this is roughly equivalent to the following description:

> When solving a quadratic equation in one variable, the relationship between the roots of the equation and the discriminant is:
>
> -   If ($\Delta<0$)
>     The equation has no solutions;
> -   Otherwise, if ($\Delta=0$)
>     The equation has two identical real solutions;
> -   Otherwise
>     The equation has two distinct real solutions;

## The `switch` Statement

```cpp
switch (Selection statement) {
  case Label1:
    Body1;
  case Label2:
    Body2;
  default:
    Body3;
}
```

When a `switch` statement executes, it first evaluates the value of the controlling expression, then selects the corresponding label based on that value and starts execution from that label. Here, the controlling expression must be of an integer type, and the labels must all be integer-type constants. For example:

```cpp
int i = 1;  // Here the data type of i is integer, which meets the requirement of integer type expressions

switch (i) {
  case 1:
    cout << "OI WIKI" << endl;
}
```

```cpp
char i = 'A';

// Here the data type of i is char, but char
// also belongs to the integer type, meeting the requirement of integer type expressions
switch (i) {
  case 'A':
    cout << "OI WIKI" << endl;
}
```

A `switch` statement also requires `break` statements to interrupt execution as needed; otherwise, after matching the corresponding `case`, it will continue to run the statements in all subsequent `case` blocks as well as the `default` block. A specific example can be seen below.

```cpp
char i = 'B';

switch (i) {
  case 'A':
    cout << "OI" << endl;
    break;

  case 'B':
    cout << "WIKI" << endl;

  default:
    cout << "Hello World" << endl;
}
```

The above code outputs `WIKI` and `Hello World`. If you do not want to run the statements in the subsequent branches, you need to use `break`, as shown in the example below.

```cpp
char i = 'B';

switch (i) {
  case 'A':
    cout << "OI" << endl;
    break;

  case 'B':
    cout << "WIKI" << endl;
    break;

  default:
    cout << "Hello World" << endl;
}
```

The above code outputs WIKI because the `break` interrupts execution, and the program does not continue executing the subsequent statements. The last statement does not need a `break` because there are no statements below it.

The entry labels cannot be duplicate, but their order is arbitrary. The appearance order of each `case` (including `default`) is also arbitrary. For example:

```cpp
char i = 'B';

switch (i) {
  case 'B':
    cout << "WIKI" << endl;
    break;

  default:
    cout << "Hello World" << endl;
    break;

  case 'A':
    cout << "OI" << endl;
}
```

Curly braces can also be optionally added to `switch` `case` clauses. However, if you need to define variables within a `switch` statement, curly braces must be added. For example:

```cpp
char i = 'B';

switch (i) {
  case 'A': {
    int i = 1, j = 2;
    cout << "OI" << endl;
    ans = i + j;
    break;
  }

  case 'B': {
    int qwq = 3;
    cout << "WIKI" << endl;
    ans = qwq * qwq;
    break;
  }

  default: {
    cout << "Hello World" << endl;
  }
}
```

??? note "How to Understand `switch`"
    In the text above, terms such as "`case` branch" and "`case` clause" are frequently used. In fact, in terms of underlying implementation, a `switch` is equivalent to a set of jump statements. Consequently, clever hacks like Duff's Device exist, which interested readers may study on their own.
