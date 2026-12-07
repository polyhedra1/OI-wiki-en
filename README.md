# OI Wiki — English Edition

A complete, standalone English static edition of **[OI Wiki](https://github.com/OI-wiki/OI-wiki)** — an open-source competitive programming knowledge base covering algorithms, data structures, mathematics, and contest preparation.

**Live Site:** https://polyhedra1.github.io/OI-wiki-en/

## Highlights

- **462 translated articles** across all 12 competitive programming sections (plus 3 upstream stubs preserved in navigation)
- **Standalone PDF for every article** — all 462 compiled LaTeX PDFs are stored alongside their `.md` files in `docs/` for offline reading
- **Localized English vector diagrams** — Typst, TikZ, and hand-redrawn SVG algorithm illustrations with English labels
- **Full-text search** across 5,800+ indexed sections
- **MathJax 3** rendering for inline and display equations with instant navigation support
- **Material for MkDocs** UI with top section tabs, code copy buttons, tabbed C++/Python/Java implementations, and light/dark mode

## Topics Covered

- **Introduction & Contests** — OI/ICPC formats, learning roadmap, fast I/O, interactive problems, problem setting
- **Tools & Languages** — Editors, compilers, Testlib, Polygon, LaTeX, Git, C++ (basics, STL, modern C++, `pb_ds`), Python, Java
- **Basic Algorithms & Search** — Complexity, sorting, binary search, greedy, divide and conquer, DFS/BFS, A\*/IDA\*, Dancing Links
- **Dynamic Programming** — Knapsack, interval, tree, bitmask, digit, broken-profile (plug) DP, Convex Hull Trick, Slope Trick, WQS binary search
- **Strings** — KMP, Z-function, Aho–Corasick, Suffix Array, Suffix Automaton, Manacher, Palindromic Tree, Lyndon factorization
- **Mathematics** — Number theory, sieves, polynomials & FFT/NTT/FWT, combinatorics, linear algebra, abstract algebra, probability, game theory, numerical methods
- **Data Structures** — DSU, heaps, sqrt decomposition, Fenwick & Segment Trees, Treap/Splay/AVL/RB-Tree, persistent structures, LCT, ETT, Top Tree
- **Graph Theory** — Trees (LCA, HLD, centroid decomposition, virtual trees), shortest paths, MST, SCC/BCC, network flow, matchings, dominator trees
- **Computational Geometry & Misc** — Convex hull, sweep line, half-plane intersection, rotating calipers, CDQ divide and conquer, Mo's algorithm, randomized algorithms

## Offline PDFs

Every article has a standalone, print-ready English PDF (462 PDFs total) stored in its matching directory under `docs/` — for example, `docs/ds/treap.pdf` sits right next to `docs/ds/treap.md` and is also directly accessible at:

https://polyhedra1.github.io/OI-wiki-en/ds/treap.pdf

## Project Structure

```text
.
├── docs/                        # Translated Markdown articles, standalone PDFs, English SVG diagrams, and static assets
│   └── _static/                 # Custom CSS and MathJax 3 configuration
├── mkdocs.yml                   # MkDocs Material site configuration and English navigation tree
├── requirements.txt             # Python dependencies (mkdocs-material)
└── .github/workflows/pages.yml  # Automated GitHub Pages build and deployment workflow
```

## Local Preview

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```

Open `http://127.0.0.1:8000/` in your browser. To run a static production build into `site/`:

```bash
mkdocs build
```

## Deployment

Pushes to `main` automatically trigger `.github/workflows/pages.yml`, which builds the static site with `mkdocs build` and publishes it to GitHub Pages.

## License & Attribution

Original content &copy; 2016–2026 [OI Wiki Team](https://github.com/OI-wiki/OI-wiki), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) and [SATA](https://github.com/zTrix/sata-license). This English edition is distributed under the same CC BY-SA 4.0 license.
