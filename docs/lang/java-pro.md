???+ warning "Note"
    The following content is based on Java JDK 8. There is a possibility of changes in higher versions.

## Faster Input and Output

`Scanner` and `System.out.print` work well initially, but their efficiency decreases when processing larger inputs. Therefore, it is necessary to improve IO speed.

### Using Kattio + StringTokenizer for Input

One of the most common methods is to use [Kattio.java](https://github.com/Kattis/kattio/blob/master/Kattio.java) from Kattis to improve IO efficiency.[^ref1] This method wraps `StringTokenizer` and `PrintWriter` into a single class for ease of use. You can use this template directly when solving problems (provided the contest/organizer allows it).

Below is the IO template that should be included in your code. Since the original Kattio from Kattis contains some rarely used features, the template below has been adjusted (the original Kattio uses the MIT license).

```java
class Kattio extends PrintWriter {
    private BufferedReader r;
    private StringTokenizer st;
    // Standard IO
    public Kattio() { this(System.in, System.out); }
    public Kattio(InputStream i, OutputStream o) {
        super(o);
        r = new BufferedReader(new InputStreamReader(i));
    }
    // File IO
    public Kattio(String input, String output) throws IOException {
        super(output);
        r = new BufferedReader(new FileReader(input));
    }
    // Return null if no other input
    public String next() {
        try {
            while (st == null || !st.hasMoreTokens())
                st = new StringTokenizer(r.readLine());
            return st.nextToken();
        } catch (Exception e) {}
        return null;
    }
    public int nextInt() { return Integer.parseInt(next()); }
    public double nextDouble() { return Double.parseDouble(next()); }
    public long nextLong() { return Long.parseLong(next()); }
}
```

The code below demonstrates the usage of Kattio:

```java
class Test {
    public static void main(String[] args) {
        Kattio io = new Kattio();
        // String input
        String str = io.next();
        // int input
        int num = io.nextInt();
        // Output
        io.println("Result");
        // Ensure IO streams are closed to flush output
        io.close();
    }
}
```

### Using StreamTokenizer for Input

In some cases, using `StringTokenizer` can lead to MLE (Memory Limit Exceeded). In such situations, we need to use `StreamTokenizer` for input.

```java
import java.io.*;
public class Main {
    // IO code
    public static StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 32768));
    public static PrintWriter out = new PrintWriter(new OutputStreamWriter(System.out));
    public static double nextDouble() throws IOException { in.nextToken(); return in.nval; }
    public static float nextFloat() throws IOException { in.nextToken(); return (float)in.nval; }
    public static int nextInt() throws IOException { in.nextToken(); return (int)in.nval; }
    public static String next() throws IOException { in.nextToken(); return in.sval; }
    public static long nextLong() throws Exception { in.nextToken(); return (long)in.nval;}
    
    // Usage example
    public static void main(String[] args) throws Exception {
        int n = nextInt();
        out.println(n);
        out.close();
    }
}
```

### Analysis and Comparison between Kattio + StringTokenizer and StreamTokenizer

1.  `StreamTokenizer` uses less memory compared to `StringTokenizer`. When a Java solution hits an MLE, you can try using `StreamTokenizer`. However, `StreamTokenizer` may lose precision, and issues can arise when reading certain data:
    -   The `StreamTokenizer` source code contains a `Type` field, which determines the type based on the input content. If the input is a string starting with a digit, such as `123oi`, it will force the type to be `double`. Consequently, attempting to read it as a `String` will throw an exception.
    -   `StreamTokenizer` loses precision when reading numbers larger than `1e14`.
2.  When using `PrintWriter`, you must call `close()` to close the output stream before the program terminates, or use `flush()` to clear the buffer whenever output is needed; otherwise, the content will not be written to the console or file.
3.  `Kattio` inherits from the `PrintWriter` class, so its objects have the functionality of `PrintWriter`. Thus, you can call `PrintWriter` methods directly while modifying the `StringTokenizer` member variable. In the second approach, `Main` uses both `StreamTokenizer` and `PrintWriter` as member variables, so the usage is slightly different.

In summary, in most cases, `StringTokenizer` is superior to `StreamTokenizer`. `StreamTokenizer` should only be attempted in extreme cases of MLE. Additionally, `StreamTokenizer` is incapable of handling data beyond the `int` range.

## BigInteger and Number Theory

`BigInteger` is a class provided by Java for high-precision calculations, making it convenient for solving high-precision problems.

### Initialization

There are two common ways to create a `BigInteger`:

```java
import java.io.PrintWriter;
import java.math.BigInteger;

class Main {
    static PrintWriter out = new PrintWriter(System.out);
    public static void main(String[] args) {
        BigInteger a = new BigInteger("12345678910");  // Create BigInteger from string in decimal
        out.println(a);  // a = 12345678910
        BigInteger b = new BigInteger("1E", 16);  // Create BigInteger from string in specified radix
        out.println(b);  // b = 30
        out.close();
    }
}

```

### Basic Operations

In the following table, `this` represents the current `BigInteger`:

| Function Name | Functionality |
| :---: | :---: |
| `abs()` | Returns the absolute value of `this` |
| `negate()` | Returns the negation of `this` |
| `add(BigInteger val)` | Returns the sum of `this` and `val` |
| `subtract(BigInteger val)` | Returns the difference between `this` and `val` |
| `multiply(BigInteger val)` | Returns the product of `this` and `val` |
| `divide(BigInteger val)` | Returns the quotient of `this` divided by `val` |
| `remainder(BigInteger val)` | Returns the remainder of `this` divided by `val` |
| `mod(BigInteger val)` | Returns `this` modulo `val` |
| `pow(int val)` | Returns `this` raised to the power of `val` |
| `and(BigInteger val)` | Returns the bitwise AND of `this` and `val` |
| `or(BigInteger val)` | Returns the bitwise OR of `this` and `val` |
| `not()` | Returns the bitwise NOT of `this` |
| `xor(BigInteger val)` | Returns the bitwise XOR of `this` and `val` |
| `shiftLeft(int n)` | Returns `this` shifted left by `n` bits |
| `shiftRight(int n)` | Returns `this` shifted right by `n` bits |
| `max(BigInteger val)` | Returns the greater of `this` and `val` |
| `min(BigInteger val)` | Returns the smaller of `this` and `val` |
| `bitCount()` | Returns the number of `1`s in the two's-complement representation of `this` (excluding sign bit) |
| `bitLength()` | Returns the number of bits in the minimal two's-complement representation of `this` (excluding sign bit) |
| `getLowestSetBit()` | Returns the index of the rightmost `1` bit in `this` |
| `compareTo(BigInteger val)` | Compares the values of `this` and `val` |
| `toString()` | Returns the decimal string representation of `this` |
| `toString(int radix)` | Returns the string representation of `this` in the given `radix` |

Example usage:

```java
import java.io.PrintWriter;
import java.math.BigInteger;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static BigInteger a, b;
    
    static void abs() {
        out.println("abs:");
        a = new BigInteger("-123");
        out.println(a.abs());  // Output 123
        a = new BigInteger("123");
        out.println(a.abs());  // Output 123
    }
    
    static void negate() {
        out.println("negate:");
        a = new BigInteger("-123");
        out.println(a.negate());  // Output 123
        a = new BigInteger("123");
        out.println(a.negate());  // Output -123
    }
    
    static void add() {
        out.println("add:");
        a = new BigInteger("123");
        b = new BigInteger("123");
        out.println(a.add(b));  // Output 246
    }
    
    static void subtract() {
        out.println("subtract:");
        a = new BigInteger("123");
        b = new BigInteger("123");
        out.println(a.subtract(b));  // Output 0
    }
    
    static void multiply() {
        out.println("multiply:");
        a = new BigInteger("12");
        b = new BigInteger("12");
        out.println(a.multiply(b));  // Output 144
    }
    
    static void divide() {
        out.println("divide:");
        a = new BigInteger("12");
        b = new BigInteger("11");
        out.println(a.divide(b));  // Output 1
    }
    
    static void remainder() {
        out.println("remainder:");
        a = new BigInteger("12");
        b = new BigInteger("10");
        out.println(a.remainder(b));  // Output 2
        a = new BigInteger("-12");
        b = new BigInteger("10");
        out.println(a.remainder(b));  // Output -2
    }
    
    static void mod() {
        out.println("mod:");
        a = new BigInteger("12");
        b = new BigInteger("10");
        out.println(a.mod(b));  // Output 2
        a = new BigInteger("-12");
        b = new BigInteger("10");
        out.println(a.mod(b));  // Output 8
    }
    
    static void pow() {
        out.println("pow:");
        a = new BigInteger("2");
        out.println(a.pow(10));  // Output 1024
    }
    
    static void and() {
        out.println("and:");
        a = new BigInteger("3");  // 11 
        b = new BigInteger("5");  // 101 
        out.println(a.and(b));  // Output 1
    }
    
    static void or() {
        out.println("or:");
        a = new BigInteger("2");  // 10 
        b = new BigInteger("5");  // 101 
        out.println(a.or(b));  // Output 7
    }
    
    static void not() {
        out.println("not:");
        a = new BigInteger("2147483647");  // 01111111 11111111 11111111 11111111 
        out.println(a.not());  // Output -2147483648, binary: 10000000 00000000 00000000 00000000
    }
    
    static void xor() {
        out.println("xor:");
        a = new BigInteger("6");  // 110 
        b = new BigInteger("5");  // 101 
        out.println(a.xor(b));  // 011 Output 3
    }
    
    static void shiftLeft() {
        out.println("shiftLeft:");
        a = new BigInteger("1");
        out.println(a.shiftLeft(10));  // Output 1024
    }
    
    static void shiftRight() {
        out.println("shiftRight:");
        a = new BigInteger("1024");
        out.println(a.shiftRight(8));  // Output 4
    }
    
    static void max() {
        out.println("max:");
        a = new BigInteger("6");
        b = new BigInteger("5");
        out.println(a.max(b));  // Output 6
    }
    
    static void min() {
        out.println("min:");
        a = new BigInteger("6");
        b = new BigInteger("5");
        out.println(a.min(b));  // Output 5
    }
    
    static void bitCount() {
        out.println("bitCount:");
        a = new BigInteger("6");  // 110 
        out.println(a.bitCount());  // Output 2
    }
    
    static void bitLength() {
        out.println("bitLength:");
        a = new BigInteger("6");  // 110 
        out.println(a.bitLength());  // Output 3
    }
    
    static void getLowestSetBit() {
        out.println("getLowestSetBit:");
        a = new BigInteger("8");  // 1000 
        out.println(a.getLowestSetBit());  // Output 3
    }
    
    static void compareTo() {
        out.println("compareTo:");
        a = new BigInteger("8");
        b = new BigInteger("9");
        out.println(a.compareTo(b));  // Output -1
        a = new BigInteger("8");
        b = new BigInteger("8");
        out.println(a.compareTo(b));  // Output 0
        a = new BigInteger("8");
        b = new BigInteger("7");
        out.println(a.compareTo(b));  // Output 1
    }
    
    static void toStringTest() {
        out.println("toString:");
        a = new BigInteger("15");
        out.println(a.toString());  // Output 15
        out.println(a.toString(16));  // Output f
    }
    
    public static void main(String[] args) {
        abs();
        negate();
        add();
        subtract();
        multiply();
        divide();
        remainder();
        mod();
        pow();
        and();
        or();
        not();
        xor();
        shiftLeft();
        shiftRight();
        max();
        min();
        bitCount();
        bitLength();
        getLowestSetBit();
        compareTo();
        toStringTest();
        out.close();
    }
}
```

### Mathematical Operations

In the following table, `this` represents the current `BigInteger`:

| Function Name | Functionality |
| :---: | :---: |
| `gcd(BigInteger val)` | Returns the greatest common divisor of the absolute values of `this` and `val` |
| `isProbablePrime(int val)` | Returns a boolean indicating whether `this` is prime |
| `nextProbablePrime()` | Returns the first prime greater than `this` |
| `modPow(BigInteger b, BigInteger p)` | Returns `this` raised to the power of `b` modulo `p` |
| `modInverse(BigInteger p)` | Returns the multiplicative inverse of `this` modulo `p` |

Example usage:

```java
import java.io.PrintWriter;
import java.math.BigInteger;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static BigInteger a, b, p;
    
    static void gcd() {  // Greatest Common Divisor
        a = new BigInteger("120032414321432144212100");
        b = new BigInteger("240231431243123412432140");
        out.println(String.format("gcd(%s,%s)=%s", a.toString(), b.toString(), a.gcd(b).toString()));  // gcd(120032414321432144212100,240231431243123412432140)=20 
    }
    
    static void isPrime() {  // Miller-Rabin primality test; higher parameter increases accuracy and complexity. Accuracy: (1-1/(val*2))
        a = new BigInteger("1200324143214321442127");
        out.println("a:" + a.toString());
        out.println(a.isProbablePrime(10) ? "a is prime" : "a is not prime");  // a is not prime 
    }
    
    static void nextPrime() {  // Find next prime
        a = new BigInteger("1200324143214321442127");
        out.println("a:" + a.toString());
        out.println(String.format("a nextPrime is %s", a.nextProbablePrime().toString()));  // a nextPrime is 1200324143214321442199 
    }
    
    static void modPow() {  // Fast modular exponentiation with mathematical optimization
        a = new BigInteger("2");
        b = new BigInteger("10");
        p = new BigInteger("1000");
        out.println(String.format("a:%s b:%s p:%s", a, b, p));
        out.println(String.format("a^b mod p:%s", a.modPow(b, p).toString()));//  24 
    }
    
    static void modInverse() {  // Modular multiplicative inverse
        a = new BigInteger("10");
        b = new BigInteger("3");
        out.println(a.modInverse(b));  // a ^ (p-2) mod p = 1 
    }
    
    public static void main(String[] args) {
        gcd();
        isPrime();
        nextPrime();
        modPow();
        modInverse();
        out.close();
    }
}
```

For knowledge regarding Miller-Rabin, please refer to [Miller–Rabin Primality Test](../math/number-theory/prime.md#millerrabin-primality-test).

## Primitive Data Types and Wrapper Classes

### Overview

Primitive types do not have object-oriented features. To allow them to participate in object-oriented development, Java provides wrapper classes for the eight primitive types: `Byte`, `Double`, `Float`, `Integer`, `Long`, `Short`, `Character`, and `Boolean`. The correspondence between them is as follows:

| Primitive Data Type | Wrapper Data Type |
| :----------: | :----------: |
|    `byte`    |    `Byte`    |
|    `short`   |    `Short`   |
|   `boolean`  |   `Boolean`  |
|    `char`    |  `Character` |
|     `int`    |   `Integer`  |
|    `long`    |    `Long`    |
|    `float`   |    `Float`   |
|   `double`   |   `Double`   |

### Differences

Taking `int` and `Integer` as an example:

1.  `Integer` is the wrapper class for `int`, while `int` is a primitive data type in Java.
2.  `Integer` must be instantiated before use, whereas `int` does not need to be.
3.  `Integer` actually corresponds to a reference; when you `new` an `Integer`, an object is created, while `int` stores the data directly.
4.  The default value of `Integer` is `null`, and it can accept both `null` and `int` type data. The default value of `int` is 0, and it cannot accept `null`.
5.  Using `==` to compare two `Integer` variables may lead to incorrect results; you should use `equals()`, whereas `int` can use `==` directly.

### Boxing and Unboxing

Taking `int` and `Integer` as an example:

`Integer` is essentially an object, while `int` is a primitive type; the two types cannot be assigned to each other directly. When conversion is needed, the primitive type should be converted to the wrapper type, which is called boxing, and the reverse is called unboxing.

```java
// Primitive types
int value1 = 1;
// Boxing to wrapper types
Integer integer = Integer.valueOf(value1);
// Unboxing to primitive types
int value2 = integer.intValue();
```

Java 5 introduced the automatic boxing and unboxing mechanism:

```java
Integer integer = 1;
int value = integer;
```

???+ warning "Note"
    Although the JDK has added the automatic boxing and unboxing mechanism, please choose the appropriate type when declaring variables. This is because the wrapper type `Integer` can accept `null`, while the primitive type `int` cannot. Therefore, unboxing a wrapper type with a value of `null` will throw an exception. The following code demonstrates this behavior.
    
    ```java
    Integer integer = Integer.valueOf(null);
    integer.intValue();  // Throws java.lang.NumberFormatException
    
    Integer integer = null;
    integer.intValue();  // Throws java.lang.NullPointerException
    ```

## Inheritance

Creating new designs based on existing ones is what inheritance in object-oriented programming is about. In inheritance, a new class is not created from scratch but is defined based on an existing class. Through inheritance, the new class automatically acquires all members of the base class, including member variables and methods, as well as members with various access modifiers, whether `public` or `private`. Defining a new class through inheritance is far simpler and faster than writing it from scratch. Inheritance is one of the important means of supporting code reuse.

In Java, the keyword for inheritance is `extends`, and Java only supports single inheritance, though it can implement multiple interfaces.

In Java, all classes are subclasses of the `Object` class.

When a subclass inherits from a parent class, all members of the parent class, including variables and methods, become members of the subclass, except for constructors. Constructors are unique to the parent class because their names are the names of the class itself; therefore, the parent class's constructors do not exist in the subclass. Apart from this, the subclass inherits all members of the parent class.

Each member has different access attributes. Although the subclass inherits all members of the parent class, different access attributes make the subclass behave differently when using these members: some parent class members become the subclass's external interface, while others are deeply hidden, such that even the subclass itself cannot access them directly.

The following table lists the access attributes of parent class members in a subclass:

| Parent Member Access Attribute | Meaning in Parent Class | Meaning in Subclass |
| :---------------: | :--------------------------------: | :--------------------------------------------------------------------------------: |
|      `public`     | Accessible to all classes | Accessible to all classes |
|    `protected`    | Accessible to other classes in the same package, itself, and subclasses | Accessible to other classes in the same package, itself, and subclasses |
| Default (`default`) | Accessible only to other classes in the same package | If the subclass is in the same package as the parent, it is accessible to other classes in the package; otherwise, it acts like `private` and cannot be accessed |
|     `private`     | Accessible only to itself | Cannot be accessed |

## Polymorphism

In Java, when an object is assigned to a variable, the type of the object must match the type of the variable. However, due to the concept of inheritance, it can be redefined as: **a variable can hold its declared type or any subtype of that type.**

If a type implements an interface, it can also be called a subtype of that interface.

Variables in Java that hold object types are polymorphic variables. The term "polymorphism" (literally meaning many forms) refers to the fact that a variable can hold objects of different types (i.e., its declared type or any subtype).

Polymorphic variables:

1.  Java object variables are polymorphic; they can hold objects of more than one type.
2.  They can hold objects of the declared type or objects of subclasses of the declared type.
3.  When a subclass object is assigned to a parent class variable, upcasting occurs.

## Generics

Generics refer to not specifying the concrete type of attributes or method parameters in a class definition, but defining the type when using (or creating an object of) the class. Generics are essentially parameterized types, meaning the data type being operated on is specified as a parameter.

Generics provide a compile-time type safety detection mechanism, which can detect illegal types at compile time.

## Interfaces

### Overview

An interface in Java is an abstract type, a collection of abstract methods, usually declared with `interface`. Classes can inherit the abstract methods of an interface by implementing it.

An interface is not a class; writing an interface is very similar to writing a class, but they are different concepts. A class describes the attributes and methods of an object. An interface contains the methods that a class must implement.

Unless the class implementing the interface is an abstract class, it must define all the methods in the interface.

Interfaces cannot be instantiated, but classes can implement them. A class that implements an interface must implement all the methods described within the interface; otherwise, it must be declared as an abstract class. Additionally, in Java, an interface type can be used to declare a variable, which can be a null pointer or bound to an object that implements this interface.

### Differences from Classes

1.  Interfaces cannot be used to instantiate objects.
2.  Interfaces do not have constructors.
3.  All methods in an interface must be abstract methods; since Java 8, interfaces can contain non-abstract methods modified by the `default` keyword.
4.  Interfaces cannot contain member variables, except for `static` and `final` variables.
5.  Classes do not inherit interfaces; they implement them.
6.  Interfaces support multiple inheritance, while classes do not.

### Declaration

```java
[visibility] interface InterfaceName [extends OtherInterfaces] {
        // Declare variables
        // Abstract method
}
```

### Implementation

```java
...implements InterfaceName[, OtherInterface1, OtherInterface2, ...] ...
```

## Lambda Expressions

### Overview

Lambda expressions, also known as closures, are the most important new feature in Java 8.

Lambda expressions allow functions to be passed as parameters to methods (functions passed into methods as parameters).

Lambda expressions can make code more concise and compact.

### Syntax

-   Optional type declaration: No need to declare parameter types; the compiler can identify parameter values uniformly.
-   Optional parameter parentheses: A single parameter does not need parentheses, but multiple parameters require them.
-   Optional curly braces: If the body contains only one statement, curly braces are not needed.
-   Optional return keyword: If the body is a single expression that returns a value, the compiler will automatically return the value; curly braces require specifying that the expression returns a value.

The declaration method for lambda expressions is as follows:

```java
// 1. No parameters, returns 5
() -> 5

// 2. Receives one numeric parameter, returns double its value
x -> 2 * x

// 3. Receives two numeric parameters, returns their difference
(x, y) -> x – y

// 4. Receives two int parameters, returns their sum
(int x, int y) -> x + y

// 5. Receives a String, prints to console, returns void
(String s) -> System.out.print(s)
```

Taking a custom comparator for sorting a string array by length as an example, lambda expressions can be applied in the following form:

```java
import java.util.Arrays;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    public static void main(String[] args) {
        String[] plants = {"Mercury", "venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"};
        Arrays.sort(plants, (String first, String second) -> (first.length() - second.length()));
        for (String word : plants) {
            out.print(word + " ");
        }
        out.close();
    }
}
```

You can also use multiple statements in a lambda expression, as shown in the example below:

```java
import java.io.PrintWriter;
import java.util.Arrays;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    public static void main(String[] args) {
        String[] plants = {"Mercury", "venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"};
        Arrays.sort(plants, (first, second) ->
        {
            // Parameter types inferred from context
            int result = first.length() - second.length();
            return result;
        });
        for (String word : plants) {
            out.print(word + " ");
        }
        out.close();
    }
}
```

Here, `->` is a derivation symbol, indicating that the parentheses in front receive parameters, and it derives the return value behind it (essentially passing the method).

### Functional Interfaces

1.  It is an interface that conforms to the Java interface definition.
2.  It is an interface that contains exactly one abstract method.
3.  Because there is only one unimplemented method, lambda expressions can be automatically applied to it.

The usage of functional interfaces is as follows:

???+ example "Output strings with a length that is a multiple of 2"
    ```java
    import java.io.PrintWriter;
    
    public class Main {
        static PrintWriter out = new PrintWriter(System.out);
        
        public static void main(String[] args) {
            String[] plants = {"Mercury", "venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"};
            Test test = s -> {  // Lambda expression as functional interface instance
                if (s.length() % 2 == 0) {
                    return true;
                }
                return false;
            };
            for (String word : plants) {
                if (test.check(word)) {
                    out.print(word + " ");
                }
            }
            out.close();
        }
    }
    
    interface Test {
        public boolean check(String s);
    }
    ```

???+ example "Implement basic arithmetic operations (addition, subtraction, multiplication, division)"
    ```java
    import java.io.PrintWriter;
    
    public class Main {
        static PrintWriter out = new PrintWriter(System.out);
        
        public static double calc(double a, double b, Calculator util) {
            return util.operation(a, b);
        }
        
        public static void main(String[] args) {
            Calculator util[] = new Calculator[4];  // Define functional interface array
            util[0] = (a, b) -> a + b;
            util[1] = (a, b) -> a - b;
            util[2] = (a, b) -> a * b;
            util[3] = (a, b) -> a / b;
            double a = 20, b = 15;
            for (Calculator c : util) {
                System.out.println(calc(a, b, c));
            }
            out.close();
        }
    }
    
    interface Calculator {
        public double operation(double a, double b);
    }
    ```

## Collection

`Collection` is an interface in Java that is implemented by multiple generic container interfaces. Here, `Collection` refers to data structures that store objects.

In Java, the element type of a `Collection` must be an object; it cannot be a primitive data type.

The following usage patterns are all based on the polymorphism property in Java and are presented as implementations of interfaces.

Commonly used interfaces include `List`, `Queue`, `Set`, and `Map`.

### Container Definition

When defining a generic container class, you need to specify the data type. If you do not specify the data type and treat it as an `Object` type to add data arbitrarily, it will compile in Java 8, but there will be many warning risks.

For example, the following definition method is safe, and the container only accepts the `Integer` type.

```java
List<Integer> list1 = new LinkedList<>();
```

However, the following definition method will trigger warnings.

```java
List list = new ArrayList<>();
list.add(1);
list.add(true);
list.add(1.01);
list.add(1L);
list.add("I am String");
```

Therefore, unless there are special requirements, the second approach is not recommended because the compiler cannot help check whether the stored data is safe. When retrieving values using `list.get(index)`, the data type cannot be explicitly determined (the retrieved data type is `Object`), requiring manual casting back to the original type; a slight oversight may lead to class cast exceptions.

If the type is specified, such as `List<Integer>`, the compiler will check the data type being inserted and only allow integer data. When declaring a collection variable, you can only use wrapper types like `List<Integer>` or a custom `Class`, not primitive types like `List<int>`.

### List

#### ArrayList

`ArrayList` is an array that can grow dynamically as needed, with an initial capacity of 10 by default. If it exceeds the current length, it will expand by a factor of $\dfrac{3}{2}$.

##### Initialization

```java
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    public static void main(String[] args) {
        List<Integer> list1 = new ArrayList<>();  // Create dynamic array 'list1' with default initial capacity (10)
        List<Integer> list2 = new ArrayList<>(30);  // Create dynamic array 'list2' with initial capacity 30
        List<Integer> list3 = new ArrayList<>(list2);  // Create dynamic array 'list3' initialized with elements and size of 'list2'
    }
}
```

#### LinkedList

`LinkedList` is a doubly linked list.

##### Initialization

```java
import java.io.PrintWriter;
import java.util.LinkedList;
import java.util.List;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    public static void main(String[] args) {
        List<Integer> list1 = new LinkedList<>();  // Create linked list 'list1'
        List<Integer> list2 = new LinkedList<>(list1);  // Create linked list 'list2' containing all elements from 'list1'
    }
}
```

#### Common Methods

In the following, `this` is used to represent the current `List<Integer>`:

| Function Name | Functionality |
| :---: | :---: |
| `size()` | Returns the length of `this` |
| `add(Integer val)` | Inserts the `val` element at the end of `this` |
| `add(int idx, Integer e)` | Inserts the `e` element at the `idx` position of `this` |
| `get(int idx)` | Returns the value at the `idx` position of `this`; throws an exception if out of bounds |
| `set(int idx, Integer e)` | Modifies the value at the `idx` position of `this` to `e` |

Usage examples and comparison:

```java
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static List<Integer> array = new ArrayList<>();
    static List<Integer> linked = new LinkedList<>();
    
    static void add() {
        array.add(1);  // Time complexity: O(1)
        linked.add(1);  // Time complexity: O(1)
    }
    
    static void get() {
        array.get(10);  // Time complexity: O(1)
        linked.get(10);  // Time complexity: O(11)
    }
    
    static void addIdx() {
        array.add(0, 2);  // Worst-case time complexity: O(n)
        linked.add(0, 2);  // Worst-case time complexity: O(n)
    }
    
    static void size() {
        array.size();  // Time complexity: O(1)
        linked.size();  // Time complexity: O(1)
    }
    
    static void set() {  // Returns the original value at the position
        array.set(0, 1);  // Time complexity: O(1)
        linked.set(0, 1);  // Worst-case time complexity: O(n)
    }

}
```

#### Traversal

```java
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.LinkedList;
import java.util.List;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static List<Integer> array = new ArrayList<>();
    static List<Integer> linked = new LinkedList<>();
    
    static void function1() {  // Naive traversal
        for (int i = 0; i < array.size(); i++) {
            out.println(array.get(i));  // Traverse dynamic array, complexity: O(n)
        }
        for (int i = 0; i < linked.size(); i++) {
            out.println(linked.get(i));  // Traverse linked list, complexity: O(n^2) (LinkedList.get(i) is O(i))
        }
    }
    
    static void function2() {  // Enhanced for-loop traversal
        for (int e : array) {
            out.println(e);
        }
        for (int e : linked) {
            out.println(e);  // Complexity: O(n)
        }
    }
    
    static void function3() {  // Iterator traversal
        Iterator<Integer> iterator1 = array.iterator();
        Iterator<Integer> iterator2 = linked.iterator();
        while (iterator1.hasNext()) {
            out.println(iterator1.next());
        }
        while (iterator2.hasNext()) {
            out.println(iterator2.next());
        }  // Complexity: O(n)
    }

}
```

???+ warning "Note"
    Do not delete elements while traversing a `List` using `for` or `foreach`, otherwise an exception will be thrown.
    
    The reason is simple: `list.size()` changes, but the number of iterations already performed in the loop does not change accordingly. Data that was expected to be at the next `index` becomes the data at the current `index` due to the deletion operation. When the next loop runs, it will operate on the data that was originally expected to be at the index after the next, ultimately leading to unexpected results.

### Queue

#### LinkedList

You can use `LinkedList` to implement a standard queue, where the underlying structure is a linked list simulating a queue.

##### Initialization

```java
Queue<Integer> q = new LinkedList<>();
```

`LinkedList` implements both the `List` interface and the `Deque` interface, and since the `Deque` interface inherits from the `Queue` interface, `LinkedList` can implement both `List` and `Queue`.

#### ArrayDeque

You can use `ArrayDeque` to implement a standard queue, where the underlying structure is an array simulating a queue.

##### Initialization

```java
Queue<Integer> q = new ArrayDeque<>();
```

`ArrayDeque` implements the `Deque` interface, and since the `Deque` interface inherits from the `Queue` interface, `ArrayDeque` can implement `Queue`.

#### Differences between LinkedList and ArrayDeque in implementing the Queue interface

1.  Data Structure: Both `ArrayDeque` and `LinkedList` implement the Java `Deque` (double-ended queue) interface. However, `ArrayDeque` does not implement the Java `List` interface, so it does not support operations by index.
2.  Thread Safety: Neither `ArrayDeque` nor `LinkedList` considers thread synchronization and does not guarantee thread safety.
3.  Underlying Implementation: `ArrayDeque` is based on a dynamic array, while `LinkedList` is based on a doubly linked list.
4.  Traversal Speed: `ArrayDeque` occupies a contiguous memory space, which allows for better CPU cache line hits due to the principle of locality, whereas `LinkedList` uses discrete memory spaces, which is not cache-friendly.
5.  Operation Speed: The stack and queue operations for both `ArrayDeque` and `LinkedList` have $O(1)$ time complexity. While `ArrayDeque`'s push and enqueue operations may trigger resizing, the amortized time complexity remains $O(1)$.
6.  Extra Memory Consumption: `ArrayDeque` has unused space outside the head and tail pointers of the array, while `LinkedList` adds predecessor and successor pointers to each node.

#### PriorityQueue

`PriorityQueue` is a priority queue, which is a min-heap by default.

##### Initialization

```java
Queue<Integer> q1 = new PriorityQueue<>();  // Min-heap
Queue<Integer> q2 = new PriorityQueue<>((x, y) -> {return y - x;});  // Max-heap
```

#### Common Methods

In the table below, the queue is defined as `Queue<Integer>`.

| Function Name | Functionality |
| :---: | :---: |
| `size()` | Returns the current length of the queue |
| `add(Integer val)` | Inserts `val` into the queue; throws an exception if the queue's capacity limit is violated |
| `offer(Integer val)` | Inserts `val` into the queue; returns `false` if the capacity limit is violated, without throwing an exception |
| `isEmpty()` | Checks if the queue is empty; returns `true` if empty |
| `peek()` | Returns the head element of the queue; returns `null` if the queue is empty |
| `poll()` | Returns and removes the head element of the queue; returns `null` if the queue is empty |

Usage examples and comparison:

```java
import java.io.PrintWriter;
import java.util.LinkedList;
import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static Queue<Integer> q1 = new LinkedList<>();
    static Queue<Integer> q2 = new PriorityQueue<>();
    
    static void add() {  // add vs offer: difference is exception handling
        q1.add(1);  // Time complexity: O(1)
        q2.add(1);  // Time complexity: O(logn)
    }
    
    static void isEmpty() {
        q1.isEmpty();  // Time complexity: O(1)
        q2.isEmpty();  // Time complexity: O(1)
    }
    
    static void size() {
        q1.size();  // Time complexity: O(1)
        q2.size();  // Return length of q2
    }
    
    static void peek() {
        q1.peek();  // Time complexity: O(1)
        q2.peek();  // Time complexity: O(1)
    }
    
    static void poll() {
        q1.poll();  // Time complexity: O(1)
        q2.poll();  // Time complexity: O(logn)
    }
}
```

#### Traversal

```java
import java.io.PrintWriter;
import java.util.LinkedList;
import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static Queue<Integer> q1 = new LinkedList<>();
    static Queue<Integer> q2 = new PriorityQueue<>();
    
    static void test() {
        while (!q1.isEmpty()) {  // Complexity: O(n)
            out.println(q1.poll());
        }
        while (!q2.isEmpty()) {  // Complexity: O(nlogn)
            out.println(q2.poll());
        }
    }

}
```

### Deque

`Deque` is a double-ended queue in Java, typically used for queue and stack operations.

#### Main Functions

In the table below, the queue is defined as `Deque<Integer>`.

| Function Name | Functionality |
| :---: | :---: |
| `addFirst(Integer val)` | Inserts `val` at the head; throws an exception if the capacity limit is violated |
| `offerFirst(Integer val)` | Inserts `val` at the head; returns `false` if the capacity limit is violated |
| `removeFirst()` | Returns and removes the head element; throws an exception if the queue is empty |
| `pollFirst()` | Returns and removes the head element; returns `null` if the queue is empty |
| `peekFirst()` | Returns the head element; returns `null` if the queue is empty |
| `push(Integer val)` | Inserts `val` at the head; equivalent to `addFirst` |
| `pop()` | Returns and removes the head element; equivalent to `removeFirst` |
| `remove()` | Removes the head element; equivalent to `removeFirst` |
| `poll()` | Removes the head element; equivalent to `pollFirst` |
| `addLast(Integer val)` | Inserts `val` at the tail; throws an exception if the capacity limit is violated |
| `offerLast(Integer val)` | Inserts `val` at the tail; returns `false` if the capacity limit is violated |
| `removeLast()` | Returns and removes the tail element; throws an exception if the queue is empty |
| `pollLast()` | Returns and removes the tail element; returns `null` if the queue is empty |
| `peekLast()` | Returns the tail element; returns `null` if the queue is empty |
| `add(Integer val)` | Inserts `val` at the tail; equivalent to `addLast` |
| `offer(Integer val)` | Inserts `val` at the tail; equivalent to `offerLast` |

#### Stack Operations

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    static Deque<Integer> stack = new ArrayDeque<>();
    static int[] a = {1, 2, 3, 4, 5};
    
    public static void main(String[] args) {
        for (int v : a) {
            stack.push(v);
        }
        while (!stack.isEmpty()) { // Output 5 4 3 2 1
            System.out.println(stack.pop()); 
        }
    }
}

```

#### Double-Ended Queue Operations

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    static Deque<Integer> deque = new ArrayDeque<>();
    
    static void insert() {
        deque.addFirst(1);
        deque.addFirst(2);
        deque.addLast(3);
        deque.addLast(4);
    }
    
    public static void main(String[] args) {
        insert();
        while (!deque.isEmpty()) { // Output 2 1 3 4
            System.out.println(deque.poll());
        }
        insert();
        while (!deque.isEmpty()) { // Output 4 3 1 2
            System.out.println(deque.pollLast());
        }
    }
}
```

### Set

`Set` is a data structure that maintains a collection of unique elements.

#### HashSet

A `Set` with elements stored in random order.

##### Initialization

```java
Set<Integer> s1 = new HashSet<>();
```

#### LinkedHashSet

A `Set` that maintains the insertion order of elements.

##### Initialization

```java
Set<Integer> s2 = new LinkedHashSet<>();
```

#### TreeSet

A `Set` that maintains elements in sorted order (ascending by default).

##### Initialization

```java
Set<Integer> s3 = new TreeSet<>();
Set<Integer> s4 = new TreeSet<>((x, y) -> {return y - x;});  // Descending order
```

##### More on TreeSet

These methods are newly created and implemented by `TreeSet`. We cannot call these methods using the `Set` interface, so we initialize it as follows:

```java
TreeSet<Integer> s3 = new TreeSet<>();
TreeSet<Integer> s4 = new TreeSet<>((x, y) -> {return y - x;});  // Descending order
```

In the table below, `this` is used to represent the current `TreeSet<Integer>`.

| Function Name | Functionality |
| :---: | :---: |
| `first()` | Returns the first (smallest) element in `this`; throws `NoSuchElementException` if empty |
| `last()` | Returns the last (largest) element in `this`; throws `NoSuchElementException` if empty |
| `floor(Integer val)` | Returns the greatest element in `this` less than or equal to `val`, or `null` if none |
| `ceiling(Integer val)` | Returns the least element in `this` greater than or equal to `val`, or `null` if none |
| `higher(Integer val)` | Returns the least element in `this` strictly greater than `val`, or `null` if none |
| `lower(Integer val)` | Returns the greatest element in `this` strictly less than `val`, or `null` if none |
| `pollFirst()` | Returns and removes the first element in `this`, or `null` if empty |
| `pollLast()` | Returns and removes the last element in `this`, or `null` if empty |

Code example:

```java
import java.util.TreeSet;

public class Main {
    static int[] a = {4,7,1,2,3,6};
    
    public static void main(String[] args) {
        TreeSet<Integer> set = new TreeSet<>();
        for(int v:a) {
            set.add(v);
        }
        Integer a2 = set.first();
        System.out.println(a2); // Return 1
        Integer a3 = set.last();
        System.out.println(a3); // Return 7
        Integer a4 = set.floor(5);
        System.out.println(a4); // Return 4
        Integer a5 = set.ceiling(6);
        System.out.println(a5); // Return 6
        Integer a6 = set.higher(7);
        System.out.println(a6); // Return null
        Integer a7 = set.lower(2);
        System.out.println(a7); // Return 1
        Integer a8 = set.pollFirst();
        System.out.println(a8); // Return 1
        Integer a9 = set.pollLast();
        System.out.println(a9); // Return 7
    }
}
```

#### Common Set Methods

| Function Name | Functionality |
| :---: | :---: |
| `size()` | Returns the size of the current set |
| `add(Integer val)` | Inserts `val` into the set |
| `contains(Integer val)` | Checks if the set contains the element `val` |
| `addAll(Collection e)` | Adds all elements from container `e` into the current set |
| `retainAll(Collection e)` | Removes elements from the current set that are not in `e` (intersection) |
| `removeAll(Collection e)` | Removes elements from the current set that are in `e` (difference) |

```java
import java.io.PrintWriter;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static Set<Integer> s1 = new HashSet<>();
    static Set<Integer> s2 = new LinkedHashSet<>();
    
    static void add() {
        s1.add(1);
    }
    
    static void contains() {  // Check if set contains 2; return true if found, else false
        s1.contains(2);
    }
    
    static void test1() {  // Union of s1 and s2
        Set<Integer> res = new HashSet<>();
        res.addAll(s1);
        res.addAll(s2);
    }
    
    static void test2() {  // Intersection of s1 and s2
        Set<Integer> res = new HashSet<>();
        res.addAll(s1);
        res.retainAll(s2);
    }
    
    static void test3() {  // Difference: s1 - s2
        Set<Integer> res = new HashSet<>();
        res.addAll(s1);
        res.removeAll(s2);
    }
}
```

#### Traversal

```java
import java.io.PrintWriter;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    static Set<Integer> s1 = new HashSet<>();
    static Set<Integer> s2 = new LinkedHashSet<>();
    
    static void test() {
        for (int key : s1) {
            out.println(key);
        }
        out.close();
    }
}
```

### Map

`Map` is a data structure that maintains key-value pairs `<Key, Value>`, where each `Key` is unique.

#### HashMap

A `Map` with elements stored in random order.

##### Initialization

```java
Map<Integer, Integer> map1 = new HashMap<>();
```

#### LinkedHashMap

A `Map` that maintains the insertion order of keys.

##### Initialization

```java
Map<Integer, Integer> map2 = new LinkedHashMap<>();
```

#### TreeMap

A `Map` that maintains keys in sorted order (ascending by default).

##### Initialization

```java
Map<Integer, Integer> map3 = new TreeMap<>();
Map<Integer, Integer> map4 = new TreeMap<>((x, y) -> {return y - x;});  // Descending order
```

#### Common Methods

In the following, `this` represents the current `Map<Integer, Integer>`:

| Function Name | Functionality |
| :---: | :---: |
| `put(Integer key, Integer value)` | Inserts `<key, value>` into `this` |
| `size()` | Returns the size of `this` |
| `containsKey(Integer key)` | Checks if a key exists in `this` |
| `get(Integer key)` | Returns the value associated with `key` in `this` |
| `keySet()` | Returns a set view of all keys in `this` |

Usage example:

```java
import java.io.PrintWriter;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    static Map<Integer, Integer> map1 = new HashMap<>();
    static Map<Integer, Integer> map2 = new LinkedHashMap<>();
    static Map<Integer, Integer> map3 = new TreeMap<>();
    static Map<Integer, Integer> map4 = new TreeMap<>((x,y)->{return y-x;});
    
    static void put(){  // Return element with key 1 and value 1
        map1.put(1, 1);
    }
    static void get(){  // Return value for key 1
        map1.get(1);
    }
    static void containsKey(){  // Check if key 1 exists
        map1.containsKey(1);
    }
    static void KeySet(){
        map1.keySet();
    }
}
```

#### Traversal

```java
import java.io.PrintWriter;
import java.util.HashMap;
import java.util.Map;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    static Map<Integer, Integer> map1 = new HashMap<>();
    
    static void print() {
        for (int key : map1.keySet()) {
            out.println(key + " " + map1.get(key));
        }
    }
}
```

Of course, the types of keys and values can be changed. For example, a `Map` can also be defined as:

```java
Map<String, Set<Integer>> map = new HashMap<>();
```

## Arrays

`Arrays` is a utility class in `java.util` for manipulating arrays. All methods are static and can be called directly using the class name.

### Arrays.sort()

`Arrays.sort()` is used for sorting arrays. The main overloaded methods are as follows:

```java
import java.util.Arrays;
import java.util.Comparator;

public class Main {
    static int[] a = new int[10];
    static Integer[] b = new Integer[10];
    static int firstIdx, lastIdx;
    
    public static void main(String[] args) {
        Arrays.sort(a);  // 1 
        Arrays.sort(a, firstIdx, lastIdx);  // 2 
        Arrays.sort(b, new Comparator<Integer>() {  // 3 
            @Override
            public int compare(Integer o1, Integer o2) {
                return o2 - o1;
            }
        });
        Arrays.sort(b, firstIdx, lastIdx, new Comparator<Integer>() {  // 4 
            @Override
            public int compare(Integer o1, Integer o2) {
                return o2 - o1;
            }
        });
        // Since Java 8, 3rd and 4th overloads can be written as
        Arrays.sort(b, (x, y) -> {  // 5 
            return y - x;
        });
        Arrays.sort(b, (x, y) -> {  // 6 
            return y - x;
        });
    }
}
```

The meanings of the overloaded methods corresponding to the numbers:

1. Sorts array `a` in ascending order.
2. Sorts a specified range of array `a` in ascending order, with the range being left-inclusive and right-exclusive `[firstIdx, lastIdx)`.
3. Sorts array `a` using a custom comparator. `second - first` results in descending order, while `first - second` results in ascending order. When using a custom comparator, the array element type must be an object type.
4. Sorts a specified range of array `a` using a custom comparator, with the range being `[firstIdx, lastIdx)`. When using a custom comparator, the array element type must be an object type.
5. Same as 3, but uses a Lambda expression to reduce code length.
6. Same as 4, but uses a Lambda expression to reduce code length.

???+ note "Underlying implementation of `Arrays.sort()`"
    1. When the element type of the array passed to `Arrays.sort` is a primitive type (`byte`, `short`, `char`, `int`, `long`, `double`, `float`), it defaults to `DualPivotQuicksort`, which has a worst-case time complexity of $O(n^2)$.
    2. When the element type is a non-primitive type (object), it defaults to `legacyMergeSort` or `TimSort` (merge sort), with a time complexity of $O(n\log n)$.

You can verify this with the following code:

???+ example "[Codeforces 1646B - Quality vs Quantity](https://codeforces.com/problemset/problem/1646/B)"
    Given $n$ integers, you need to divide them into two groups. Determine if it is possible for one group to have a smaller size than the other while having a strictly greater sum.

??? note "Example Solution"
    ```java
    import java.io.BufferedReader;
    import java.io.IOException;
    import java.io.InputStreamReader;
    import java.io.PrintWriter;
    import java.util.Arrays;
    import java.util.StringTokenizer;
    
    public class Main {
        static class FastReader {
            StringTokenizer st;
            BufferedReader br;
            
            public FastReader() {
                br = new BufferedReader(new InputStreamReader(System.in));
            }
            
            String next() {
                while (st == null || !st.hasMoreElements()) {
                    try {
                        st = new StringTokenizer(br.readLine());
                    } catch (IOException e) {
                        e.printStackTrace();
                    }
                }
                return st.nextToken();
            }
            
            int nextInt() {
                return Integer.parseInt(next());
            }
            
            long nextLong() {
                return Long.parseLong(next());
            }
            
            double nextDouble() {
                return Double.parseDouble(next());
            }
            
            String nextLine() {
                String str = "";
                try {
                    str = br.readLine();
                } catch (IOException e) {
                    e.printStackTrace();
                }
                return str;
            }
        }
        
        static PrintWriter out = new PrintWriter(System.out);
        static FastReader in = new FastReader();
        
        static void solve() {
            int n = in.nextInt();
            // Changing array type from Integer to int causes TLE
            Integer[] a = new Integer[n + 10];
            for (int i = 1; i <= n; i++) {
                a[i] = in.nextInt();
            }
            Arrays.sort(a, 1, n + 1);
            long left = a[1];
            long right = 0;
            int x = n;
            for (int i = 2; i < x; i++, x--) {
                left = left + a[i];
                right = right + a[x];
                if (right > left) {
                    out.println("YES");
                    return;
                }
            }
            out.println("NO");
        }
        
        public static void main(String[] args) {
            int t = in.nextInt();
            while (t-- > 0) {
                solve();
            }
            out.close();
        }
    }
    ```

### Arrays.binarySearch()

`Arrays.binarySearch()` is used for binary searching within a contiguous range of an array. The array must be sorted beforehand. The time complexity is $O(\log n)$. The main overloaded methods are as follows:

```java
import java.util.Arrays;

public class Main {
    static int[] a = new int[10];
    static Integer[] b = new Integer[10];
    static int firstIdx, lastIdx;
    static int key;
    
    public static void main(String[] args) {
        Arrays.binarySearch(a, key);  // 1 
        Arrays.binarySearch(a, firstIdx, lastIdx, key);  // 2 
    }
}
```

The source code is as follows:

```java
private static int binarySearch0(int[] a, int fromIndex, int toIndex, int key) {
    int low = fromIndex;
    int high = toIndex - 1;
    
    while (low <= high) {
        int mid = (low + high) >>> 1;
        int midVal = a[mid];
        
        if (midVal < key)
            low = mid + 1;
        else if (midVal > key)
            high = mid - 1;
        else
            return mid; // key found
    }
    return -(low + 1);  // key not found.
}
```

The meanings of the overloaded methods corresponding to the numbers are:

1.  Binary search for `key` in array `a`. If it exists, return its index; otherwise, return a negative number.
2.  Binary search for `key` in array `a` within the range `[firstIdx, lastIdx)` (inclusive of the start, exclusive of the end). If it exists, return its index; otherwise, return a negative number.

### Arrays.fill()

The `Arrays.fill()` method assigns a specified value to a contiguous range of elements in an array. It accepts the array, `fromIndex`, `toIndex`, and the value to be filled as parameters. After execution, all elements in the range `[fromIndex, toIndex)` of the array will be equal to the specified value.

## Collections

`Collections` is a utility class in `java.util` for operating on collections. All methods are static and can be called directly using the class name.

### Collections.sort()

The underlying principle of `Collections.sort()` is to convert all elements into an array, call `Arrays.sort()`, and then reassign the sorted elements back to the original collection. Since the element types in Java `Collection` are always object types, it is always handled by merge sort.

This method cannot sort a specific range within a collection.

Underlying source code:

```java
default void sort(Comparator<? super E> c) {
    Object[] a = this.toArray();
    Arrays.sort(a, (Comparator) c);
    ListIterator<E> i = this.listIterator();
    for (Object e : a) {
        i.next();
        i.set((E) e);
    }
}
```

### Collections.binarySearch()

`Collections.binarySearch()` performs a binary search on a collection. Its functionality is the same as `Arrays.binarySearch()`.

```java
Collections.binarySearch(list, key);
```

This method cannot search within a specified range.

### Collections.swap()

`Collections.swap()` swaps the elements at two specified positions in a collection.

```java
 Collections.swap(list, i, j);
```

## Others

### Numerical Comparison Issues

In Java, for primitive numerical types, `-0.0 == 0.0`. However, for object types (like `Double`), `-0.0 != 0.0`. If you attempt to use a `Set` to count the number of distinct slopes, this issue can cause problems. The provided solution is to add `0.0` to the value before inserting any slope into the `Set`.

```java
import java.io.PrintWriter;

public class Main {
    static PrintWriter out = new PrintWriter(System.out);
    
    static void A() {
        Double a = 0.0;
        Double b = -0.0;
        out.println(a.equals(b));  // false 
    }
    
    static void B() {
        Double a = 0.0;
        Double b = -0.0 + 0.0;
        out.println(a.equals(b));  // true 
    }
    
    static void C() {
        double a = 0.0;
        double b = -0.0;
        out.println(a == b);  // true 
    }
    
    
    public static void main(String[] args) {
        A();
        B();
        C();
        out.close();
    }
}
```

## References

[^ref1]: [Input & Output - USACO Guide](https://usaco.guide/general/input-output?lang=java#method-3---io-template)
