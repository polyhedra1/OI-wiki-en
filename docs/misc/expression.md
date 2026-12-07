author: Ir1d, Anguei, hsfzLZH1, siger-young, HeRaNO, c8ef

The problem to be solved in expression evaluation is typically to take a string representing an expression as input and output its value. Of course, there are also variants, such as whether the expression contains parentheses, exponentiation operations, how many variables it contains, determining whether multiple expressions are equivalent, and so on.

Expressions generally need to be parsed (grammar parsing) before being evaluated, or they can be parsed and evaluated simultaneously. Grammar parsing is used to check whether the input string is a valid expression, typically using a parser.

An expression contains two types of characters: operands and operators. For an expression of length $n$, with appropriate parsing methods, parsing and evaluation can be completed within $O(n)$ time complexity.

## Expression Trees and Reverse Polish Notation

One recursive method for parsing expressions is to treat the expression as regular grammar rules, parse it into an expression tree as shown in the figure, and then evaluate the tree from the bottom up.

![](./images/bet.svg)

Performing [Tree Traversals](../graph/tree-basic.md#tree-traversals) on the expression tree yields different types of expressions. Arithmetic expressions are divided into three types: prefix expressions, infix expressions, and postfix expressions. Infix expressions are the most commonly used expressions in daily life; postfix expressions are expressions that are easy for computers to understand.

-   Pre-order traversal corresponds to prefix expressions (Polish Notation)
-   In-order traversal corresponds to infix expressions
-   Post-order traversal corresponds to postfix expressions (Reverse Polish Notation)

Reverse Polish Notation (postfix expression) is a form of writing mathematical expressions in which operators follow their operands. For example, the following expression:

$$
a+b*c*d+(e-f)*(g*h+i)
$$

can be written in Reverse Polish Notation as:

$$
abc*d*+ef-gh*i+*+
$$

Therefore, Reverse Polish Notation corresponds one-to-one with expression trees. Reverse Polish Notation does not require parentheses to indicate order, and its evaluation order is uniquely determined.

Reverse Polish Notation is convenient for evaluation in linear time. For example: in the Reverse Polish Notation $3~2~*~1~-$, we first compute $3 \times 2 = 6$ (using the first operator), and then compute $6 - 1 = 5$. To evaluate a Reverse Polish Notation expression, one simply needs to **maintain a number stack, and every time an operator is encountered, pop the top two elements from the stack, perform the operation, and push the result back onto the stack**. Finally, the only element remaining in the stack is the result of the Reverse Polish Notation expression. The time complexity of this algorithm is $O(n)$.

Using a recursive approach to test whether an expression parses successfully relies on whether the design of the grammar rules is reasonable—that is, whether the specified expression tree can be successfully obtained. For example:

$$
a+b*c
$$

Depending on the precedence of addition and multiplication, this infix expression may be converted into two different expression trees. It can be seen that the design of grammar rules is highly dependent on operator precedence. Designing corresponding recursive grammar rules based on operator precedence is actually quite difficult.

The method introduced below treats operators and their precedence as a single entity, adopting a non-recursive approach to directly parse and evaluate expressions based on operator precedence.

## Expressions with Parentheses and Left-Associative Binary Operators

Consider a simplified problem. Assume all operators are binary: all operators have two arguments. Furthermore, all operators are left-associative: if operator precedence is equal, they are executed from left to right. Parentheses are allowed.

Such infix expressions can be converted into postfix expressions before evaluation. Use two [stacks](../ds/stack.md) to store operators and operands respectively. Whenever a number is encountered, it is placed directly into the operand stack. Each operator block corresponds to a pair of parentheses. When a new operator is encountered, operators in the top block of the stack with precedence greater than or equal to it are popped sequentially, and the corresponding subexpressions are evaluated, after which the new operator is pushed onto the stack. In this way, the operators within each block are sorted in descending order of precedence from the top of the stack to the bottom.

In the following sections, "output" refers to outputting to the postfix expression, which means placing the number on the operand stack, or popping an operator and two operands, performing the operation, and then pushing the result back onto the operand stack. Scanning the infix expression from left to right:

1.  If a number is encountered, output the number directly.
2.  If a left parenthesis is encountered, place it on the operator stack.
3.  If a right parenthesis is encountered, continuously output elements from the top of the stack until a left parenthesis is encountered, and pop the left parenthesis. In other words, execute all operators within the pair of parentheses.
4.  If any other operator is encountered, continuously output all operators whose precedence is greater than or equal to the current operator. Finally, push the new operator onto the operator stack.
5.  After processing the entire string, some operators may still remain in the stack, so output the remaining symbols in the stack sequentially to complete the expression conversion.

Here is an implementation of this method for four operators $+$, $-$, $*$, $/$:

??? note "Reference Code"
    ```cpp
    
    bool delim(char c) { return c == ' '; }
    
    bool is_op(char c) { return c == '+' || c == '-' || c == '*' || c == '/'; }
    
    int priority(char op) {
      if (op == '+' || op == '-') return 1;
      if (op == '*' || op == '/') return 2;
      return -1;
    }
    
    void process_op(stack<int>& st, char op) {  // Can also be used to evaluate postfix expressions
      int r = st.top();                         // Pop top element, pay attention to the order
      st.pop();
      int l = st.top();
      st.pop();
      switch (op) {
        case '+':
          st.push(l + r);
          break;
        case '-':
          st.push(l - r);
          break;
        case '*':
          st.push(l * r);
          break;
        case '/':
          st.push(l / r);
          break;
      }
    }
    
    int evaluate(string& s) {  // Can also be adapted to convert infix to postfix expressions
      stack<int> st;
      stack<char> op;
      for (int i = 0; i < (int)s.size(); i++) {
        if (delim(s[i])) continue;
    
        if (s[i] == '(') {
          op.push('(');  // 2. If a left parenthesis is encountered, push it onto the operator stack
        } else if (s[i] == ')') {  // 3. If a right parenthesis is encountered, execute all operators within the pair of parentheses
          while (op.top() != '(') {
            process_op(st, op.top());
            op.pop();  // Continuously output top stack elements until a left parenthesis is encountered
          }
          op.pop();                // Pop the left parenthesis
        } else if (is_op(s[i])) {  // 4. If other operators are encountered
          char cur_op = s[i];
          while (!op.empty() && priority(op.top()) >= priority(cur_op)) {
            process_op(st, op.top());
            op.pop();  // Continuously output all operators with precedence greater than or equal to the current operator
          }
          op.push(cur_op);  // Push the new operator onto the operator stack
        } else {            // 1. If a number is encountered, output it directly
          int number = 0;
          while (i < (int)s.size() && isalnum(s[i]))
            number = number * 10 + s[i++] - '0';
          --i;
          st.push(number);
        }
      }
    
      while (!op.empty()) {
        process_op(st, op.top());
        op.pop();
      }
      return st.top();
    }
    
    ```

The time complexity of this algorithm, which implicitly uses Reverse Polish Notation to calculate the value of an expression, is $O(n)$. By slightly modifying the above implementation, Reverse Polish Notation can also be obtained in explicit form.

### Unary Operators and Right-Associative Operators

Now suppose the expression also contains unary operators, i.e., operators with only one argument. Unary plus and unary minus are common examples of unary operators.

One difference in this case is that it is necessary to determine whether the current operator is a unary operator or a binary operator.

Notice that a unary operator is generally preceded by another operator or an opening parenthesis, unless it is at the very beginning of the expression. A binary operator is always preceded by an operand or a closing parenthesis. Therefore, a flag can be used to track whether the next operator is a unary operator.

Additionally, unary and binary operators need to be executed differently, giving unary operators a higher precedence than all binary operators. It should be noted that some unary operators, such as unary plus and unary minus, are actually right-associative.

Right-associative means that whenever precedences are equal, operators must be evaluated from right to left.

As mentioned above, unary operators are typically right-associative. Another example of a right-associative operator is the exponentiation operator. Usually, $a \wedge b \wedge c$ is treated as $a^{b^c}$ rather than $(a^b)^c$.

To correctly handle such operators, the corresponding modification is to postpone the popping operation of operators if their precedences are equal.

The code that needs to be modified is as follows. Change:

```cpp

while (!op.empty() && priority(op.top()) >= priority(cur_op)) 
```

to

```cpp

while (!op.empty() &&
       ((left_assoc(cur_op) && priority(op.top()) >= priority(cur_op)) ||
        (!left_assoc(cur_op) && priority(op.top()) > priority(cur_op))))

```

where `left_assoc` is a function that determines whether an operator is left-associative.

Here is the implementation for binary operators $+$, $-$, $*$, $/$, and unary operators $+$ and $-$:

??? note "Reference Code"
    ```cpp
    
    bool delim(char c) { return c == ' '; }
    
    bool is_op(char c) { return c == '+' || c == '-' || c == '*' || c == '/'; }
    
    bool is_unary(char c) { return c == '+' || c == '-'; }
    
    int priority(char op) {
      if (op < 0)  // unary operator
        return 3;
      if (op == '+' || op == '-') return 1;
      if (op == '*' || op == '/') return 2;
      return -1;
    }
    
    void process_op(stack<int>& st, char op) {
      if (op < 0) {
        int l = st.top();
        st.pop();
        switch (-op) {
          case '+':
            st.push(l);
            break;
          case '-':
            st.push(-l);
            break;
        }
      } else {  // Pop top element, pay attention to the order
        int r = st.top();
        st.pop();
        int l = st.top();
        st.pop();
        switch (op) {
          case '+':
            st.push(l + r);
            break;
          case '-':
            st.push(l - r);
            break;
          case '*':
            st.push(l * r);
            break;
          case '/':
            st.push(l / r);
            break;
        }
      }
    }
    
    int evaluate(string& s) {
      stack<int> st;
      stack<char> op;
      bool may_be_unary = true;
      for (int i = 0; i < (int)s.size(); i++) {
        if (delim(s[i])) continue;
    
        if (s[i] == '(') {
          op.push('(');  // 2. If a left parenthesis is encountered, push it onto the operator stack
          may_be_unary = true;
        } else if (s[i] == ')') {  // 3. If a right parenthesis is encountered, execute all operators within the pair of parentheses
          while (op.top() != '(') {
            process_op(st, op.top());
            op.pop();  // Continuously output top stack elements until a left parenthesis is encountered
          }
          op.pop();  // Pop the left parenthesis
          may_be_unary = false;
        } else if (is_op(s[i])) {  // 4. If other operators are encountered
          char cur_op = s[i];
          if (may_be_unary && is_unary(cur_op)) cur_op = -cur_op;
          while (!op.empty() &&
                 ((cur_op >= 0 && priority(op.top()) >= priority(cur_op)) ||
                  (cur_op < 0 && priority(op.top()) > priority(cur_op)))) {
            process_op(st, op.top());
            op.pop();  // Continuously output all operators with precedence greater than or equal to the current operator
          }
          op.push(cur_op);  // Push the new operator onto the operator stack
          may_be_unary = true;
        } else {  // 1. If a number is encountered, output it directly
          int number = 0;
          while (i < (int)s.size() && isalnum(s[i]))
            number = number * 10 + s[i++] - '0';
          --i;
          st.push(number);
          may_be_unary = false;
        }
      }
    
      while (!op.empty()) {
        process_op(st, op.top());
        op.pop();
      }
      return st.top();
    }
    
    ```

## References

**This page is primarily translated from the blog post [Разбор выражений. Обратная польская нотация](https://e-maxx.ru/algo/expressions_parsing) and its English translation [Expression parsing](https://cp-algorithms.com/string/expression_parsing.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**

## Further Reading

1.  [Operator-precedence parser](https://en.wikipedia.org/wiki/Operator-precedence_parser)
2.  [Shunting yard algorithm](https://en.wikipedia.org/wiki/Shunting_yard_algorithm)

## Practice Problems

1.  [NOIP 2013 Popularization Group - Expression Evaluation](https://www.luogu.com.cn/problem/P1981)
2.  [Postfix Expression](https://www.luogu.com.cn/problem/P1449)
3.  [Transform the Expression](https://www.spoj.com/problems/ONP/)
