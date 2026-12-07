## About Java

Java is a widely used computer programming language featuring **cross-platform** compatibility, **object-oriented** programming, and **generic programming**. It is extensively used in enterprise-level Web application development and mobile application development.

## Environment Setup

See [JDK](../tools/compiler.md#jdk).

## Basic Syntax

### Main Function

Similar to C/C++, Java requires a function (in object-oriented terms, this is called a method) to serve as the entry point for program execution.

The format of the Java main function is fixed, as follows:

```java
class Test {
    public static void main(String[] args) {
        // Program code
    }
}
```

Packaged Java programs (usually named `*.jar`) can contain multiple such functions, but only one is executed at runtime, as specified by the `Manifest` file of the `Jar`. This knowledge is generally not needed for OI competitions.

### Comments

Like C/C++, Java uses `//` and `/* */` for single-line and multi-line comments, respectively.

### Basic Data Types

| Type Name | Meaning |
| :-----: | :--------: |
| boolean | Boolean type |
| byte | Byte type |
| char | Character type |
| double | Double-precision floating point |
| float | Single-precision floating point |
| int | Integer type |
| long | Long integer type |
| short | Short integer type |
| null | Null |

### Declaring Variables

```java
int a = 12; // Set a as integer and assign 12 to it
String str = "Hello, OI-wiki"; // Declare string variable str
char ch = 'W';
double PI = 3.1415926;
```

### The `final` Keyword

`final` indicates a final, unchangeable result. A variable modified by `final` can only be assigned once and cannot be changed after assignment.

```java
final double PI = 3.1415926;
```

### Arrays

```java
// Integer array with ten elements
// Syntax: data_type[] variable_name = new data_type[array_size]
int[] ary = new int[10];
```

### Strings

- Strings are a built-in class in Java.

```java
// The simplest way to construct a string variable is as follows
String a = "Hello";

// Can also construct a string variable using a character array
char[] stringArray = { 'H', 'e', 'l', 'l', 'o' };
String s = new String(stringArray);
```

### Packages and Importing Packages

Classes in Java are placed inside packages. Classes with the same name are not allowed within the same package. The first line of a class usually declares the package it belongs to. For example:

```java
package org.oi-wiki.tutorial;
```

The naming convention for packages is generally: `top-level domain of the project owner.second-level domain of the project owner.project name`.

Use the `import` keyword to import classes outside the current package. For example, to use `Scanner` as shown below:

```java
import java.util.Scanner;
```

To import all classes in a package, simply replace the class name before the semicolon at the end of the statement with `*`.

### Input

The `Scanner` class can be used to handle command-line input.

```java
package org.oiwiki.tutorial;

import java.util.Scanner;

class Test {
    public static void main(String[] args) {
        Scanner scan = new Scanner(System.in); // System.in is the input stream
        int a = scan.nextInt();
        double b = scan.nextDouble();
        String c = scan.nextLine();
    }
}
```

### Output

Variables can be formatted for output.

| Symbol | Meaning |
| :--: | :--------: |
| `%f` | Floating-point type |
| `%s` | String type |
| `%d` | Integer type |
| `%c` | Character type |

```java
class Test {
    public static void main(String[] args) {
        int a = 12;
        char b = 'A';
        double s = 3.14;
        String str = "Hello world";
        System.out.printf("%f\n", s);
        System.out.printf("%d\n", a);
        System.out.printf("%c\n", b);
        System.out.printf("%s\n", str);
    }
}
```

### Control Statements

Java's flow control statements are basically the same as in C++.

#### Selection

- if

```java
class Test {
    public static void main(String[] args) {
        if ( /* Condition */ ){
            // Execute code here if condition is true
        }
    }
}
```

- if...else

```java
class Test {
    public static void main(String[] args) {
        if ( /* Condition */ ) {
            // Execute code here if condition is true
        } else {
            // Execute code here if condition is false
        }
    }
}
```

- if...else if...else

```java
class Test {
    public static void main(String[] args) {
        if ( /* Condition */ ) {
            // Execute code here if condition is true
        } else if ( /* Condition 2 */ ) {
            // Execute code here if condition 2 is true
        } else {
          // Execute code here if none of the above conditions are met
        }
    }
}
```

- switch...case

```java
class Test {
    public static void main(String[] args) {
        switch ( /* Expression */ ){
          case /* Value 1 */:
              // Execute this code if expression matches value 1
              break; // Without a break statement, execution continues sequentially until a break
          case /* Value 2 */:
              // Execute this code if expression matches value 2
              break;
          default:
              // Execute this code if expression does not match any listed values
        }
    }
}
```

#### Loops

- for

There are two ways to use the `for` keyword. The first is the standard `for` loop, in the following form:

```java
class Test {
    public static void main(String[] args) {
        for ( /* Initialization */; /* Loop condition */; /* Steps executed after each loop */ ) {
            // Execute loop body if condition is true
        }
    }
}
```

The second is similar to the `foreach` method in C++, used to iterate over data in arrays or collections. It effectively hides the loop variable used in the previous method, in the following form:

```java
class Test {
    public static void main(String[] args) {
        for ( /* Element type X */ /* Element name Y */ : /* Collection Z */ ) {
            // In each iteration, Y represents an element from collection Z
        }
    }
}
```

- while

```java
class Test {
    public static void main(String[] args) {
        while ( /* Condition */ ) {
            // Execute loop body if condition is true
        }
    }
}
```

- do...while

```java
class Test {
    public static void main(String[] args) {
        do {
          // Code to be executed
        } while ( /* Loop condition */ );
    }
}
```

## Important Notes

### Class Name Must Match Filename

When creating a Java source program, the class name must match the filename for it to compile; otherwise, the compiler will report that the class cannot be found. Usually, this filename is specified by the specific OJ.

Example:

`Add.java`

```java
class Add {
    public static void main(String[] args) {
        // ...
    }
}
```

The file must use `Add` as the class name to compile successfully.
