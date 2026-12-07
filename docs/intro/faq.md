This page mainly answers frequently asked questions.

## I Have a Question Related to This Wiki

Q: Why did you want to create this Wiki?

A: Have you ever felt lost and helpless when facing the massive body of knowledge while studying **OI**? What **OI Wiki** aims to do is perhaps something like "allowing more students with limited contest resources to easily access training resources." Of course, this description isn't entirely comprehensive; the motivation for making the Wiki might also be quite pure—simply wanting to make a tiny, humble contribution to the development of **OI**. XD

***

Q: I'm very interested, how can I participate?

A: **OI Wiki** is currently hosted on GitHub, and you can directly visit the [repo](https://github.com/OI-wiki/OI-wiki) to check out the latest progress. Ways to participate include opening [Issues](https://github.com/OI-wiki/OI-wiki/issues) and [Pull Requests](https://github.com/OI-wiki/OI-wiki/pulls) on GitHub, sharing your thoughts in our communication groups, or submitting contributions directly to the administrators. Currently, the framework we use is [MkDocs](https://mkdocs.readthedocs.io), developed in Python, which supports the Markdown format (and also supports embedding mathematical formulas).

***

Q: But I'm kind of weak... I don't know what I can do.

A: Everything stems from passion. You can help others review and edit submissions, help us promote **OI Wiki**, and help build a great learning and communication atmosphere for the community!

***

Q: Who is mainly doing this right now? It feels like a huge undertaking, can it really be done well?

A: At first, it was mainly done by some retired senior competitors. Later on, we met many like-minded friends: current competitors, retired players, and friends who have never participated in **OI**. Currently, this project is mainly maintained by the **OI Wiki** project team (a group photo is shown below).

<a href="https://github.com/OI-wiki/OI-wiki/graphs/contributors"><img src="https://opencollective.com/oi-wiki/contributors.svg?width=890&button=false"/></a>

Of course, it is difficult to make this project perfect relying solely on our own strength, and we sincerely invite you to join us in improving **OI Wiki**.

***

Q: How do you ensure that the content we add won't suddenly disappear?

A: We host the content on [GitHub](https://github.com/OI-wiki/OI-wiki), so even if our server crashes, the content will not be lost. In addition, we also regularly back up everyone's hard work, so even if GitHub goes out of business one day (?), our content will not be lost.

***

Q: It seems like **OI Wiki** has empty pages!

A: Yes. Limited by the capability and time of the project members, we cannot complete these empty pages temporarily. Therefore, we are calling for submissions and recruitment here, hoping to meet friends with the same vision to improve **OI Wiki** together.

***[Note: The original markdown had some duplicated sections or similar structure, translated faithfully]***

***

Q: Why not just write on the [Chinese Wikipedia](https://zh.wikipedia.org/zh-cn/%E9%A6%96%E9%_81%01)?

A: Because we hope to genuinely help more competitors or people interested in these topics. Furthermore, due to well-known reasons, the content on Chinese Wikipedia is not accessible without barriers.

## I Want to Participate!

Q: How can I communicate with the project team?

A: You can contact us through the [Communication Channels in About This Project](./about.md#communication-channels).

***

Q: How can I contribute code or content?

Please refer to the [How to Participate](./htc.md) page.

***

Q: Where is the table of contents?

A: The table of contents is in the [mkdocs.yml](https://github.com/OI-wiki/OI-wiki/blob/master/mkdocs.yml#L17) file located at the root directory of the project.

***

Q: How do I modify the content of a topic?

A: There is an edit button <i class="md-icon">edit</i> at the top right of the corresponding page. Click it and confirm that you have read [How to Contribute](./htc.md), and it will redirect you to the location of the corresponding file on GitHub.

Alternatively, you can read the table of contents [(mkdocs.yml)](https://github.com/OI-wiki/OI-wiki/blob/master/mkdocs.yml) yourself to find the file location.

***

Q: How do I add a topic?

A: There are two choices:

-   You can open an Issue indicating the content you wish to add.
-   You can open a Pull Request, add the new topic to the table of contents [(mkdocs.yml)](https://github.com/OI-wiki/OI-wiki/blob/master/mkdocs.yml), and create an empty `.md` file at the corresponding location under the [docs](https://github.com/OI-wiki/OI-wiki/tree/master/docs) folder. For formatting details of the documentation, please refer to the [Formatting Manual](./format.md#document-contribution-requirements).

***

Q: I encountered difficulties when trying to access GitHub.

A: It is recommended to add the following lines to your hosts file [^ref1]:

```text
# GitHub Start
140.82.114.25                 alive.github.com
140.82.113.5                  api.github.com
185.199.110.153               assets-cdn.github.com
185.199.111.133               avatars.githubusercontent.com
185.199.111.133               avatars0.githubusercontent.com
185.199.111.133               avatars1.githubusercontent.com
185.199.111.133               avatars2.githubusercontent.com
185.199.111.133               avatars3.githubusercontent.com
185.199.111.133               avatars4.githubusercontent.com
185.199.111.133               avatars5.githubusercontent.com
185.199.111.133               camo.githubusercontent.com
140.82.112.22                 central.github.com
185.199.111.133               cloud.githubusercontent.com
140.82.114.9                  codeload.github.com
140.82.113.22                 collector.github.com
185.199.111.133               desktop.githubusercontent.com
185.199.111.133               favicons.githubusercontent.com
140.82.112.3                  gist.github.com
52.216.163.147                github-cloud.s3.amazonaws.com
52.217.124.1                  github-com.s3.amazonaws.com
52.216.144.83                 github-production-release-asset-2e65be.s3.amazonaws.com
52.217.121.249                github-production-repository-file-5c1aeb.s3.amazonaws.com
52.217.206.57                 github-production-user-asset-6210df.s3.amazonaws.com
192.0.66.2                    github.blog
140.82.114.4                  github.com
140.82.113.18                 github.community
185.199.110.154               github.githubassets.com
151.101.1.194                 github.global.ssl.fastly.net
185.199.110.153               github.io
185.199.111.133               github.map.fastly.net
185.199.110.153               githubstatus.com
140.82.112.25                 live.github.com
185.199.111.133               media.githubusercontent.com
185.199.111.133               objects.githubusercontent.com
13.107.42.16                  pipelines.actions.githubusercontent.com
185.199.111.133               raw.githubusercontent.com
185.199.111.133               user-images.githubusercontent.com
13.107.253.40                 vscode.dev
140.82.112.21                 education.github.com
# GitHub End
```

You can learn about the latest content and more information on [GitHub520](https://gitee.com/klmahuaw/GitHub520).

Linux and macOS users can try using [Lilydjwg](https://github.com/lilydjwg/)'s [gh-check script](https://gist.github.com/lilydjwg/93d33ed04547e1b9f7a86b64ef2ed058) to get the fastest IP. Using the `--hosts` parameter can directly update the hosts file. Use the `--help` parameter to get usage help. Python3 and aiohttp need to be installed before use (`pip install aiohttp -i https://pypi.tuna.tsinghua.edu.cn/simple/`). Lilydjwg's blog introduction: [Finding the Fastest GitHub IP](https://blog.lilydjwg.me/2019/8/16/gh-check.214730.html).

At the same time, you can use the [Gitclone](https://www.gitclone.com/) service to accelerate Cloning; you can read the instructions on its homepage.

If you just want to Clone the **OI Wiki** repository, then:

```bash
git clone https://gitclone.com/github.com/OI-wiki/OI-wiki
```

If you need to contribute to **OI Wiki**, then first fork the **OI Wiki** repository, and then (replace `username` with your username). Please note that the provided example will make you connect to GitHub using SSH [^only-ssh-connect]:

```bash
git clone https://gitclone.com/github.com/username/OI-wiki
git remote set-url origin git@github.com:username/OI-wiki.git
```

***

Q: pip is way too slow for me here!

A: You can choose to switch to a domestic mirror source [^ref2], or:

```bash
pip install -U -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple/
```

***

Q: I cloned this project in the client, but the speed is too slow.

A: If you have installed `git bash`, you can add a few limits to reduce the download size. [^ref3]

```bash
git clone https://github.com/OI-wiki/OI-wiki.git --depth=1 -b master
```

***

Q: I haven't installed Python 3.

A: You can visit the [Official Python Website](https://www.python.org/downloads/) to learn more.

***

Q: It seems to prompt that my pip version is too low.

A: After entering cmd/shell, execute the following command:

```bash
python -m pip install --upgrade pip
```

***

Q: I failed to install the dependencies.

A: Check: Network? Permissions? Check error messages?

***

Q: I have already cloned it, why can't I deploy it?

A: Check if the dependencies are installed properly?

***

Q: I cloned a repo from a long time ago, how do I update it to the new version?

A: Please refer to GitHub's official help page [Syncing a fork - GitHub Docs](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork).

***

Q: How to update if older dependencies were installed?

A: Please enter the following command:

```bash
pip install -U -r requirements.txt
```

***

Q: Why is my markdown formatting messed up?

A: You can check [cyent's notes](https://web.archive.org/web/20221103014610/https://cyent.github.io/markdown-with-mkdocs-material/), or the [MkDocs User Guide](https://github.com/ctf-wiki/ctf-wiki/wiki/Mkdocs-%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E).

We currently use [remark-lint](https://github.com/remarkjs/remark-lint) to automatically fix formatting, and there might still be some [configurations](https://github.com/OI-wiki/OI-wiki/blob/master/.remarkrc.js) that are not optimal, feedback is welcome.

***

Q: Does GitHub not display my mathematical formulas?

A: Yes, GitHub's preview does not display mathematical formulas. But please rest assured that MkDocs supports mathematical formulas and they can be used normally, as long as the syntax is supported by MathJax.

***

Q: Why are my mathematical formulas garbled?

A: If it is a block formula (using `$$`), a known issue is that you must leave empty lines on both sides of `$$`, and `$$` should be placed **alone** on a line (and do not add spaces in front)). The format is as follows:

```text
// Blank line
$$
a_i
$$
// Blank line
```

***

Q: Why is my formula not displayed correctly in the table of contents? It seems to be duplicated.

A: Yes, this is a bug in python-markdown, which might be fixed soon.

If you want to avoid duplicate formulas appearing in the table of contents, you can refer to [the SAM table of contents writing method under string classification](https://github.com/OI-wiki/OI-wiki/blame/master/docs/string/sam.md#L73).

```text
End position <script type="math/tex">endpos</script>
```

It will become in the table of contents

```text
End position endpos
```

Note: Please try to avoid introducing MathJax formulas in the table of contents for now.

***

Q: How to declare copyright information for a single page?

A: Just add a line at the beginning of the page. [^ref4]

For example:

```text
copyright: SATA
```

Note: The defaults are CC BY-SA 4.0 and SATA.

***

Q: Why is my name not in the author statistics?

A: If you wrote part of the content of a page but were not included in the author list, you can add your GitHub ID to the [author field](./htc.md#author-field) at the header of the file.

***

Thank you for reading to the very end. What we urgently need right now is your help.

**OI Wiki** Project Team

2018.8

## References and Notes

[^ref1]: [GitHub520](https://gitee.com/klmahuaw/GitHub520)

[^ref2]: [Changing pip source to domestic mirror - L Yu - CSDN Blog](https://blog.csdn.net/lambert310/article/details/52412059)

[^ref3]: [GIT--- Watch me get started step by step (Windows Git Bash)](https://blog.csdn.net/FreeApe/article/details/46845555)

[^ref4]: [Metadata - Material for MkDocs](https://squidfunk.github.io/mkdocs-material/extensions/metadata/#usage)

[^only-ssh-connect]: GitHub has deprecated the password-authenticated HTTPS protocol. Connections must use SSH or a Personal Access Token. See [Which remote URL should I use?](https://docs.github.com/en/github/using-git/which-remote-url-should-i-use), [Creating a personal access token](https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token), and [Connecting to GitHub with SSH](https://docs.github.com/en/github/authenticating-to-github/connecting-to-github-with-ssh).
