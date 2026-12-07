An interactor is used in interactive problems to interact with the contestant's program. For an introduction to interactive problems, see [Problem Types - Interactive Problems](../../contest/problems.md#interactive-problems).

???+ note "Note"
    Testlib only supports Codeforces-style interactive problems, i.e., two programs interacting with each other. It does not support NOI-style problems where contestants write functions that interact with other functions.

Please read [General](./general.md) before reading further.

Testlib provides a special stream `std::fstream tout` for the interactor, which is a log stream. You can write to it in the interactor and read from it using `ouf` in the checker.

In the interactor, we read the problem test data from `inf`, write to the standard input of the contestant's program (and the standard solution) in real-time (`stdout`), read the contestant's output from `ouf` in real-time, and read the standard output from `ans` in real-time.

If the interactor returns an `ok` status, the checker (if any) will take over and check the validity of the answer.

## Usage

Windows:

```bat
interactor.exe <Input_File> <Output_File> [<Answer_File> [<Result_File> [-appes]]],
```

Linux:

```bash
./interactor.out <Input_File> <Output_File> [<Answer_File> [<Result_File> [-appes]]],
```

## A Simple Example

???+ note "Problem"
    The interactor randomly selects an integer in the range $[1,10^9]$, and you need to write a program to guess it by asking at most $50$ queries, each being an integer in the range $[1,10^9]$.
    
    The interactor will return:
    
    `1`: The queried value is equal to the answer; your program should stop querying.
    
    `0`: The queried value is smaller than the answer.
    
    `2`: The queried value is greater than the answer.

Note that in this problem we do not need `ans`, because we do not need to compare the standard output with it; whereas in other problems, this might be necessary.

```cpp
int main(int argc, char** argv) {
  registerInteraction(argc, argv);
  int n = inf.readInt();  // Select numbers
  cout.flush();           // Flush buffer
  int left = 50;
  bool found = false;
  while (left > 0 && !found) {
    left--;
    int a = ouf.readInt(1, 1000000000);  // Query
    if (a < n)
      cout << 0 << endl;
    else if (a > n)
      cout << 2 << endl;
    else
      cout << 1 << endl, found = true;
    cout.flush();
  }
  if (!found) quitf(_wa, "couldn't guess the number with 50 questions");
  ouf.readEof();
  quitf(_ok, "guessed the number with %d questions!", 50 - left);
}
```

**This article is mainly translated from [Interactors with testlib.h - Codeforces](https://codeforces.com/blog/entry/18455). The GitHub repository for `testlib.h` is [MikeMirzayanov/testlib](https://github.com/MikeMirzayanov/testlib).**
