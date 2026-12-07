author: Ir1d, HeRaNO, NachtgeistW, i-Yirannn, bear-good, ranwen, CoelacanthusHex, billchenchina, Tiger3018, Xeonacid

## Lemon

???+ warning "Warning"
    On macOS, Lemon may produce inaccurate memory usage test results because macOS lacks some of the monitoring tools available on Linux, and Lemon-Linux is not optimized for macOS.

**Lemon** is an open-source evaluation tool written by zhipeng-jia, with its source code hosted on [zhipeng-jia/project-lemon](https://github.com/zhipeng-jia/project-lemon).

### Directly Runnable Versions

-   Ir1d provides a version compiled for Linux, with its source code hosted on [FreestyleOJ/Project_lemon](https://github.com/FreestyleOJ/Project_lemon/tree/Built).
-   (Discontinued) Menci provides an updated version, with its source code hosted on [Menci/Lemon](https://github.com/Menci/Lemon/).
-   (Discontinued) Dust1404 maintained a version supporting subfolders and single-problem testing, with its source code hosted on [Dust1404/Project_LemonPlus](https://github.com/Dust1404/Project_LemonPlus).
-   iotang and Coelacanthus maintain a version supporting subfolders and single-problem testing, with its source code hosted on [Project-LemonLime/Project_LemonLime](https://github.com/Project-LemonLime/Project_LemonLime).

### Compiling from Source

Ubuntu:

```bash
sudo apt update
sudo apt install qt5-default build-essential git -y
git clone --depth=1 https://github.com/Menci/Lemon.git
cd lemon
# You can modify the number after -j to adjust the make job threads
./make -j2
sudo install -Dm755 -t /usr/bin/ Lemon
```

To compile LemonLime, please refer to the LemonLime [Compilation Guide](https://github.com/Project-LemonLime/Project_LemonLime/blob/master/BUILD.md).

### Data Format

First, open Lemon and select "New Problem", then open the folder of the newly created problem.

The problems and test data should follow the format shown below:

```text
├── data
│   ├── gendata.py
│   ├── product
│   │   ├── product100.in
│   │   ├── product100.out
│   │   ├── product10.in
│   │   ├── product10.out
│   │   ├── product11.in
...
```

Once all problems have been added, return to Lemon and select "Auto Add Problems". The problems and test cases will then be displayed in Lemon.
