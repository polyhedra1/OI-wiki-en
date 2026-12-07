author: GoodCoder666, Ir1d, H-J-Granger, NachtgeistW, StudyingFather, Enter-tainer, abc1763613206, Anti-Li, shenyouran, Chrogeek, SukkaW, Henry-ZHR, Early0v0, andylizf, tootal, Marcythm, CoelacanthusHex, indevn, qinyihao, peasoft

![WSL Header](./images/wsl-header.png)

This chapter mainly introduces the method of running a Linux environment under Windows using the Windows Subsystem for Linux.

## Introduction[^ref1]

Currently, the contest practice environments in most schools are built on Windows operating systems. However, NOI series competitions have already adopted NOI Linux, a modified version of the Ubuntu operating system.

The environment requirements for NOI competitions (effective since September 1, 2021) are as follows:[^ref2]

| Category | Software or Module | Version | Notes and Remarks |
| :--- | :--- | :--- | :--- |
| System | Linux Kernel | `5.4.0-42-generic` | 64-bit x86 (AMD64) |
| Language Environment | GCC (`gcc` and `g++`) | `9.3.0` | C and C++ compilers |
| | FPC | `3.0.4` | Pascal compiler (Note: Starting from 2022, NOI series competitions no longer support the Pascal language) |
| | Python 2 | `2.7` | Non-competition language |
| | Python 3 | `3.8` | Non-competition language |
| Debugging Tools | GDB | `9.1` | |
| | DDD | `3.3.12` | GUI frontend for GDB |
| Integrated Development Environments (IDEs) | Code::Blocks | `20.03` | C/C++ IDE |
| | Lazarus | `2.0.6` | Pascal IDE |
| | Geany | `1.36` | C/C++/Pascal (Lightweight) IDE |
| Text Editing Tools | Visual Studio Code | `1.54.3` | |
| | GNU Emacs | `26.3` | |
| | gedit | `3.36.2` | |
| | Vim | `8.1` | |
| | Joe | `4.6` | |
| | nano | `4.8` | |
| | Sublime Text | `3.2.2` | |
| Other Software | Firefox | `79.0` | Browser |
| | Midnight Commander (`mc`) | `4.8.24` | File Manager |
| | xterm (uxterm) | `3.5.3` | Terminal |
| | Arbiter-local | `1.02` | Standalone version of the program judging tool |

There will be a series of discrepancies between the exam environment and a regular environment:

-   Operations on the command line differ from operations on the graphical interface.
-   Differences between Linux and Windows, such as case sensitivity.
-   Behaviors of different compilers (MSVC vs. GCC) and different compiler versions (GCC on Windows vs. Linux, 32-bit vs. 64-bit Linux GCC, GCC 7 vs. GCC 8, etc.), such as differences in variable initialization and out-of-bounds array indexing handling.
-   Differences in timeout checks and memory limit checks among different judging systems (Luogu vs. Arbiter).

This may lead to a series of awkward situations:

-   Wanting to press <kbd>Ctrl</kbd>+<kbd>C</kbd> to copy, but accidentally exiting the program instead.
-   A code template that always ACs on your usual machine gets a WA on Linux.

To prevent such awkward situations in the exam room, we must familiarize ourselves with Linux system operations in advance.

Although the official NOI website has released the NOI Linux ISO image, configuring a virtual machine is rather troublesome. Moreover, because NOI Linux comes with a graphical interface by default, smooth operation on low-spec systems cannot be guaranteed.

Windows 10 introduced the Windows Subsystem for Linux (WSL) during the Anniversary Update, and upgraded to WSL 2 in the May 2020 Update. As of June 1, 2020, WSL supports installing mainstream Linux distributions such as Ubuntu, openSUSE Leap, Kali, and Debian. However, WSL does not support Arbiter, which is used for NOI judging.

???+ note "[What is the Windows Subsystem for Linux (WSL)](https://en.wikipedia.org/wiki/Windows_Subsystem_for_Linux)"
    The Windows Subsystem for Linux (WSL) is a compatibility layer for running Linux binary executables (in ELF format) natively on Windows 10, Windows 11, and Windows Server 2019.
    
    WSL lets developers run a GNU/Linux environment — including most command-line tools, utilities, and applications — directly on Windows without the overhead of a virtual machine.
    
    WSL is only available in 64-bit Windows 10 Version 1607 and later, Windows 11, and Windows Server 2019/2022.

## Enabling WSL[^ref3]

### Automatic Installation

???+ warning "Warning"
    This section applies to Windows 10 Version 2004 and later (Build 19041 and later) or Windows 11.
    
    If you are using a version prior to 2004 or your computer does not support virtualization, please read the manual installation section below.
    
    If you are using Windows 10 version 1607 or earlier, your system does not support WSL.

1.  Open Windows PowerShell as an administrator (right-click the "Start" button, select Windows PowerShell (Admin) or Windows Terminal (Admin)).

2.  Type `wsl --install` and wait for all components to install automatically. You may need to restart your computer during this process to enable the necessary Windows features.

3.  Once the installation is complete, you can find your installed distribution in the "Start" menu or the Windows Terminal tabs.

4.  Next, proceed to the "Configure the Distribution" section below to complete the setup.

???+ tip "Tip"
    If the progress bar for `wsl --install` is very slow or fails multiple times, please download the offline installation package with the `.msi` extension from the [GitHub releases page](https://github.com/microsoft/wsl/releases).

### Manual Installation[^ref4]

???+ warning "Warning"
    The steps for manually installing WSL are described below. If you have already completed the automatic installation, please skip this section.

#### Enable the Windows Subsystem for Linux

Before installing any Linux distributions for WSL, you must choose one of the following two methods to ensure that the "Windows Subsystem for Linux" optional feature is enabled:

Using the command line:

1.  Open PowerShell as an administrator and run:

    ```powershell
    Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Windows-Subsystem-Linux
    # Skip this step if you only want to use WSL 1
    Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform
    ```

2.  Restart your computer when prompted.

Using the graphical interface:

![Windows Features](./images/wsl-windows-features.png)

1.  Open "Control Panel".

2.  Navigate to "Programs and Features" and click "Turn Windows features on or off".

3.  Select "Windows Subsystem for Linux" and "Virtual Machine Platform".

4.  Click OK.

5.  Restart.

#### Install the Kernel Update Package

If you want to use WSL 1, skip this step.

Download the [WSL2 Linux kernel update package for x64 machines](https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_x64.msi) and install it.

#### Set the Default WSL Version

In most cases, WSL 2 is recommended.
For the differences between WSL 1 and WSL 2, please see [Comparing WSL 2 and WSL 1](https://docs.microsoft.com/en-us/windows/wsl/compare-versions).

??? note "Regarding systemd"
    WSL 1 does not support systemd at all (meaning some features requiring systemd will not work or will require alternative solutions). WSL 2 has built-in support for systemd. If you need to use systemd and your current distribution is not configured to enable it, please refer to [Configure advanced settings in WSL](https://learn.microsoft.com/en-us/windows/wsl/wsl-config#systemd-support).

```powershell
# Set the default WSL version to WSL 2
wsl --set-default-version 2
```

#### Install a WSL Distribution

![Search Page](./images/wsl-search-page.png)

Go to the Microsoft Store, search for "Ubuntu", select "Ubuntu", and click "Install". You can also open the [Ubuntu store page](https://www.microsoft.com/p/ubuntu/9nblggh4msv6).

???+ warning "Warning"
    Ubuntu in the Microsoft Store updates alongside Ubuntu itself, so the contents may change over time. If you want a stable Ubuntu Long Term Support (LTS) version, you can install the LTS version of Ubuntu from the Microsoft Store.

Since download speeds from the Microsoft Store can be unstable in some regions, it is recommended to visit the [Ubuntu official website](https://ubuntu.com/download/wsl) to get the latest released LTS version, or go to [Ubuntu Releases](https://releases.ubuntu.com/) to obtain previous versions. Download the file with the `.wsl` extension and double-click it. For other versions, you can also find the corresponding URL in [WSL/Distribution.json](https://github.com/microsoft/WSL/blob/master/distributions/DistributionInfo.json).

## Configure the Distribution[^ref5]

This chapter uses Ubuntu installed automatically on Windows as an example.

### Run Ubuntu

Open the "Start" menu to find and launch Ubuntu, or use the `wsl` command from the Windows command line.

You can create an application shortcut for Ubuntu or pin it to the taskbar for easy access next time.

### Initialization

The first time you run Ubuntu, you need to complete the initialization.

```console
    Installing, this may take a few minutes...
```

Wait a minute or two, and the system will prompt you to create a new user account.

```console
    Please create a default UNIX user account. The username does not need to match your Windows username.
    For more information visit: https://aka.ms/wslusers
    Enter new UNIX username: chtholly
```

After entering the username, you will be prompted to enter a password. In Linux, it is normal for characters not to be displayed on the screen when typing a password.

```console
    Enter new UNIX password:
```

Once the account name and password are set up, WSL is successfully installed.

```console
    Installation successful!
    To run a command as administrator (user "root"), use "sudo <command>".
    See "man sudo_root" for details.
    
    chtholly@SENIORIOUS:~$
```

## Basic Configuration

A freshly installed system does not come with any C/C++ compilers, so you need to configure the environment manually.

```console
$ gcc
The program 'gcc' is currently not installed. You can install it by typing:
sudo apt install gcc
$ g++
The program 'g++' is currently not installed. You can install it by typing:
sudo apt install g++
```

### Switch to Domestic Software Repositories

Ubuntu's default software repositories are hosted overseas; you can switch them to domestic mirrors to speed up downloads. Please refer to the [MirrorZ Ubuntu Help Page](https://help.mirrorz.org/ubuntu/), select the configuration matching your system version (you can use `lsb_release -a` to check your Ubuntu version), and follow the commands provided on the page.

???+ warning "Use software repositories matching your system version"
    Unless you know what you are doing, do not use repositories that do not match your system version!

After switching repositories, run the following command to update software:

```console
$ sudo su # After this command, the prompt changes from $ to #; watch the prompt before running commands below
[sudo] password for xxx:
# apt update
# apt upgrade -y
```

### Install the Chinese Environment

```console
# apt install language-pack-zh-hans -y
# apt install fontconfig -y
# apt install fonts-noto-cjk fonts-wqy-microhei fonts-wqy-zenhei -y # CJK fonts
# dpkg-reconfigure locales
```

This will enter a setup menu; ignore it and press Enter directly.

In the next menu, select `zh_CN.UTF-8` and press Enter.

<!-- scripts.linter.preprocess.fix_details off -->

```text
    Default locale for the system environment:

                 None
                 C.UTF-8
                 en_US.UTF-8
                [zh_CN.UTF-8]

            <Ok>            <Cancel>
```

<!-- scripts.linter.preprocess.fix_details on -->

Afterwards, close WSL and restart it, and the system language will change to Chinese.

Next, run the following commands in order to replace the `man` help pages with Chinese versions.[^ref6]

```console
# apt install manpages-zh
# sed -i 's|/usr/share/man|/usr/share/man/zh_CN|g' /etc/manpath.config
```

You can test it using `man help`.

### Install the Compilation Environment[^ref7]

```console
# apt install -y build-essential vim ddd gdb fpc emacs gedit anjuta lazarus
```

For GUIDE installation, please refer to [Installing GUIDE under Debian or Ubuntu](./editor/guide.md#installing-guide-under-debian-or-ubuntu).

Here we install the basic environment required officially by NOI. If needed, you can install other software packages using `sudo apt install <package_name>`.
If you want to install other versions, you can refer to Debian's official [Reference Manual](https://www.debian.org/doc/manuals/debian-reference/).

The following is an example program:

```console
$ vim cpuid.cpp
...
$ g++ -Wall cpuid.cpp -o cpuid
$ ./cpuid
AMD Ryzen 5 1400 Quad-Core Processor
```

???+ note "Note"
    Executable files in the Linux environment do not require an extension. See the commands above for how to run them.

## Advanced Operations

### Run GUI Applications Using WSLg

If you are using Windows 10 version 19044 and later or Windows 11, you can use the integrated desktop experience provided by WSL 2. This feature allows you to directly install and launch Linux desktop applications without any additional configuration.

See [Run Linux GUI apps on Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/tutorials/gui-apps).

### Install a Graphical Environment and Use Remote Desktop Connection

If the version you are using does not yet support WSLg, you can try using the following guide to enable graphical interface functionality.

The following takes Xfce as an example.

If you only want to install Xfce, you can run the following command:

```console
$ sudo apt install xfce4 tightvncserver -y
```

If you want more software in addition to Xfce, you can run the following command:

```console
$ sudo apt install xubuntu-desktop -y
```

Graphical environment files are relatively large, and downloading and unpacking will take some time.

Configure xrdp:

```console
$ sudo apt install xrdp -y
$ echo "xfce4-session" >~/.xsession
$ sudo service xrdp restart
```

To prevent conflicts with the computer's original remote desktop, you need to change the default port.

![Result of Not Changing Ports](./images/wsl-result-of-not-changing-ports.png)

Run the command `sudo sed -i 's/port=[0-9]\{1,5\}/port=otherport/' /etc/xrdp/xrdp.ini`, where `otherport` is another port (such as `3390`).

    [globals]
    ...
    port=3390

Run `sudo service xrdp restart`, then go to the Start menu and use `localhost:otherport` to access it.

![](./images/wsl-login-using-non-root.png)

![](./images/wsl-first-login.png)

### Connecting Using Xming

Enter the Ubuntu environment and install xterm:

```console
# apt install xterm -y
```

Exit Ubuntu.

Download the latest Xming Server from the [Xming X Server Download Page](https://sourceforge.net/projects/xming/), and then install it:

![](./images/wsl-xming-setup-wizard.png)

If you forgot to check "Launch Xming" after the installation, you need to open Xming from the Start menu:

![Don't Forget!](./images/wsl-xming.png)

Then return to Ubuntu and type the following command:

```console
$ DISPLAY=:0 xterm
```

![](./images/wsl-open-xterm.png)

If you used xfce4, you can use the following command in the pop-up window to activate xfce4:

```console
$ xfce4-session
```

![](./images/wsl-open-xfce4-session.png)

The execution result is as shown in the figure. (You can exit this interface in Xming by using <kbd>Ctrl</kbd>+<kbd>C</kbd>.)

![](./images/wsl-xfce.png)

### Inter-access Between WSL and Windows Files

Hard drives under Windows will be automatically mounted to the `/mnt` folder in the Linux environment.
For example, the path to the C drive under WSL is `/mnt/c`.

```console
PS C:\Users\chtholly> bash
/mnt/c/Users/chtholly$ echo "Hello world!" > hello
/mnt/c/Users/chtholly$ exit
PS C:\Users\chtholly> cat hello
Hello world!
PS C:\Users\chtholly> echo "Welcome!" > welcome
PS C:\Users\chtholly> bash
/mnt/c/Users/chtholly$ cat welcome
Welcome!
```

Alternatively, you can also access the WSL directory from the file manager. After installing WSL, you can find the "Linux" item in the sidebar of File Explorer, where you can access files in all installed distributions.

Similarly, you can also directly enter `\\wsl$` in the File Explorer address bar or the Run dialog (Win+R) to go to the WSL directory.

You can also directly use paths such as `\\wsl$\Ubuntu\home\` to access its subfolders.

### Editing with Visual Studio Code

If you are accustomed to editing code in the Windows environment using [Visual Studio Code](./editor/vscode.md), you can install the `Remote - WSL` extension in VS Code to more conveniently edit files in the WSL system.

Through `Remote - WSL`, you can directly operate on the WSL subsystem within the VS Code interface under Windows, making it more convenient to edit files in the subsystem directory and use the terminal for debugging.

By typing `code .` directly in WSL, you can directly invoke Visual Studio Code in that directory to edit the files within it.

At the same time, you can use commands like `code filename` to edit a specified file.

The Getting Started page of the `Remote - WSL` extension contains a detailed introduction to editing operations.

You can also refer to the WSL content in the official Visual Studio Code documentation ([Remote development in WSL](https://code.visualstudio.com/docs/remote/wsl-tutorial)), which introduces the entire process from installing WSL to using it with extensions in greater detail.

## Upgrading WSL1 to WSL2

???+ warning "Warning"
    Please make sure you have completed the previous WSL1 installation steps.

Executing the command `wsl -l -v` will show that the WSL version number is 1, and you need to perform an upgrade to reach version 2.

1.  Enable the "Virtual Machine Platform" feature

    Run PowerShell as an administrator:

    ```shell
    dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
    ```

    Then **restart your computer**.

2.  Download the Linux kernel update package

    -   Kernel update package for [x64](https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_x64.msi).
    -   Kernel update package for [ARM64/AArch64](https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_arm64.msi).

3.  Set the distribution version

    Run the command: `wsl --set-version <distribution name> <version number>`

    For example: The command to set Ubuntu 18.04 to WSL 2 is `wsl --set-version Ubuntu-18.04 2`.

    This step takes a relatively long time. After execution is complete, use the command `wsl -l -v` to check whether the upgrade was successful.

## FAQ

See: [Frequently Asked Questions](https://docs.microsoft.com/en-us/windows/wsl/faq), [WSL 2 Frequently Asked Questions](https://docs.microsoft.com/en-us/windows/wsl/wsl2-faq)

-   How to do xxx in the subsystem?

    You can use the built-in command line or a graphical interface.
    For example, for vim, typing `man vim` in the command line will give a detailed usage method.
    You can also use `vim --help`.

    Regarding the command line, you can read [Command Line](./cmd.md).

-   What about system resource usage?

    This system shares the Host with Windows 10, so theoretically its resource usage is smaller than that of a virtual machine.

## External Links

-   [About Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/about)
-   [Ubuntu Software Repository - MirrorZ Help](https://help.mirrorz.org/ubuntu/)
-   [Dev on Windows with WSL](https://dowww.spencerwoo.com)
-   [Awesome-WSL on GitHub](https://github.com/sirredbeard/Awesome-WSL)
-   [Troubleshooting Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/troubleshooting)
-   [Upgrading WSL1 to WSL2](https://www.cnblogs.com/stulzq/p/13926936.html)

## References and Notes

[^ref1]: [Luogu Daily #6](https://www.luogu.com.cn/blog/asfr/Run-Ubuntu-On-Windows10)

[^ref2]: [NOI Linux 2.0 Released, Officially Coming into Use on September 1st!](https://noi.cn/gynoi/jsgz/2021-07-16/732450.shtml)

[^ref3]: [Install WSL, Microsoft Docs](https://docs.microsoft.com/en-us/windows/wsl/install)

[^ref4]: [Manual Installation Steps for Older Versions of WSL](https://docs.microsoft.com/en-us/windows/wsl/install-manual)

[^ref5]: [WSL-Ubuntu Wiki, Ubuntu Wiki](https://wiki.ubuntu.com/WSL)

[^ref6]: [How to Set Chinese Version for Ubuntu's man Command Help, Frank Kan Lushan, 2017-06-09](https://blog.csdn.net/qq_14989227/article/details/72954523)

[^ref7]: [Run Bash on Ubuntu on Windows, Mike Harsh, 2016-05-30, Windows Blog](https://blogs.windows.com/buildingapps/2016/03/30/run-bash-on-ubuntu-on-windows/#cie8WdR3uSjgR5Ru.97)
