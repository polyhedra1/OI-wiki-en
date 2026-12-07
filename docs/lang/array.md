An array is a container that stores objects of the same type, where the objects have no names and must be accessed by their positions. The length of an array is fixed and cannot be changed arbitrarily.

## Defining an Array

The declaration of an array takes the form `a[d]`, where `a` is the name of the array and `d` is the number of elements in the array. The value of `d` must be known at compile time, which means that `d` should be an integer constant expression.

```cpp
unsigned int d1 = 42;
const int d2 = 42;
int arr1[d1];  // Error: d1 is not a constant expression
int arr2[d2];  // Correct: arr2 is an array of length 42
```

You cannot directly assign one array to another:

```cpp
int arr1[3];
int arr2[3] = arr1;  // Error
arr2 = arr1;         // Error
```

You should try your best to define larger arrays as global variables. Because a program creates local variables in the stack area, an array that is too large (exceeding the stack size) will cause a stack overflow, leading to a Runtime Error (RE). If you declare the array in the global scope, the array will be created in the static data area.

## Accessing Array Elements

You can access array elements using the subscript operator `[]`. Array indices (i.e., the values inside the square brackets) start at 0. Taking an array of 10 elements as an example, its valid indices are 0 through 9, rather than 1 through 10. However, in OI (Olympiad in Informatics), for convenience, we usually declare arrays slightly larger, omit the first element, and access elements starting from index 1.

Example 1: Read an integer $n$ from standard input, followed by $n$ numbers, and store them in an array, where $n \leq 1000$.

```cpp
#include <iostream>
using namespace std;

int arr[1001];  // The index range of array arr is [0, 1001)

int main() {
  int n;
  cin >> n;
  for (int i = 1; i <= n; ++i) {
    cin >> arr[i];
  }
}
```

Example 2: (Continuing from Example 1) Sum the elements in the array `arr` and output the sum. It is guaranteed that the sum of all elements in the array is less than or equal to $2^{31} - 1$.

```cpp
#include <iostream>
using namespace std;

int arr[1001];

int main() {
  int n;
  cin >> n;
  for (int i = 1; i <= n; ++i) {
    cin >> arr[i];
  }

  int sum = 0;
  for (int i = 1; i <= n; ++i) {
    sum += arr[i];
  }

  printf("%d\n", sum);
  return 0;
}
```

### Out-of-Bounds Subscript Access

An array index $\mathit{idx}$ must satisfy $0 \leq \mathit{idx} < \mathit{size}$. If the index is out of bounds, the behavior is undefined, leading to unpredictable consequences such as a Segmentation Fault or modifying unintended variables.

## Multidimensional Arrays

The essence of a multidimensional array is an "array of arrays", meaning that the elements of the outer array are themselves arrays. Defining a two-dimensional array requires two dimensions: the length of the outer array and the length of the inner arrays. Accessing a two-dimensional array requires two indices:

```cpp
int arr[3][4];  // An array of length 3, whose elements are "arrays of length 4 with int elements"
                // of arrays
arr[2][1] = 1;  // Accessing a two-dimensional array
```

We often process two-dimensional arrays using nested for loops.

Example: Read two numbers $n$ and $m$ from standard input, representing the height and width of a black-and-white image respectively, where $n, m \leq 1000$. The next $n$ lines of data each contain $m$ space-separated numbers representing the brightness value at that position. Now we read this image and store it in a two-dimensional array.

```cpp
const int MAXN = 1001;
int pic[MAXN][MAXN];
int n, m;

cin >> n >> m;
for (int i = 1; i <= n; ++i)
  for (int j = 1; j <= m; ++j) cin >> pic[i][j];
```

Similarly, you can define three-dimensional, four-dimensional, and even higher-dimensional arrays.
