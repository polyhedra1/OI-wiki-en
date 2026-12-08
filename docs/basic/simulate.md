This page will briefly introduce simulation algorithms.

## Overview

Simulation simply means using a computer to simulate the operations required by the problem statement.

Simulation problems typically feature a large amount of code, many operations, and intricate logic. Due to the heavy coding volume, bugs can be difficult to trace, and making mistakes during an exam can waste a significant amount of time.

## Tips

When writing simulation code, following these suggestions may help improve your problem-solving speed:

-   Before writing any code, outline the implementation flow as thoroughly as possible on scratch paper.
-   In your code, modularize each component as much as possible by writing functions, structs, or classes.
-   For concepts that may be used repeatedly, convert them uniformly to simplify handling. For example, if a problem gives you "YY-MM-DD hh:mm", extract it into a function and convert it into seconds to reduce conceptual confusion.
-   Debug in chunks. The benefit of modularization is that you can easily debug a specific part independently.
-   Maintain a clear train of thought while coding. Avoid writing whatever comes to mind; instead, follow the steps you laid out on paper.

In fact, the steps above are also very helpful when solving other types of problems.

## Detailed Examples

???+ note "[Climbing Worm](https://open.kattis.com/problems/climbingworm)"
    A zero-length worm is at the bottom of a well that is $n$ inches deep. It crawls up $u$ inches each time, but must rest once before crawling up again. While resting, it slips down $d$ inches. Afterwards, it repeats the process of crawling up and resting. At least how many times must the worm crawl to get out of the well? If the worm reaches the top of the well right after crawling, we also consider the worm to have escaped the well.
    
    ??? note "Solution"
        The problem guarantees that the worm can escape the well, i.e., $u\ge n$ or $u>d$. Under this condition, we can directly simulate the process. Use a loop to repeat the worm's climbing process, and break out of the loop when the climbed distance exceeds or equals the depth of the well.
    
    ??? note "Reference Code"
        === "C++"
            ```cpp
            #include <iostream>
        
            int main() {
              int n = 0, u = 0, d = 0;
              std::cin >> u >> d >> n;
              int time = 0, dist = 0;
              while (true) {  // Enumerate using an infinite loop
                dist += u;
                time++;
                if (dist >= n) break;  // Exit the infinite loop when conditions are met
                dist -= d;
              }
              std::cout << time << '\n';  // Output the obtained result
              return 0;
            }
            ```
        
        === "Python"
            ```python
            u, d, n = map(int, input().split())
            time = dist = 0
            while True:  # Enumerate using an infinite loop
                dist += u
                time += 1
                if dist >= n:  # Exit the infinite loop when conditions are met
                    break
                dist -= d
            print(time)  # Output the obtained result
            ```
        
        === "Java"
            ```java
            import java.util.Scanner;
        
            public class Main {
                public static void main(String[] args) {
                    Scanner input = new Scanner(System.in);
                    int u = input.nextInt();
                    int d = input.nextInt();
                    int n = input.nextInt();
                    int time = 0, dist = 0;
                    while (true) {  // Enumerate using an infinite loop
                        dist += u;
                        time++;
                        if (dist >= n) {
                            break;  // Exit the infinite loop when conditions are met
                        }
                        dist -= d;
                    }
                    System.out.println(time);   // Output the obtained result
                    input.close();
                }
            }
            ```

## Practice Problems

-   [NOIP 2014 - Rock-Paper-Scissors Big Bang Edition - Universal Online Judge](https://uoj.ac/problem/15)
-   [OpenJudge 3750 - World of Warcraft](http://bailian.openjudge.cn/practice/3750/)
-   [SDOI 2010 - Pig Country Kill - LibreOJ](https://loj.ac/problem/2885)
