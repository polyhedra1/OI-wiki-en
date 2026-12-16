window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
    macros: {
      LaTeX: "\\text{L}\\kern-.32em\\raise.22em{\\scriptstyle\\text{A}}\\kern-.15em\\text{T}\\kern-.16em\\lower.22em{\\text{E}}\\kern-.12em\\text{X}"
    }
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  },
  chtml: {
    matchFontHeight: false
  }
};

document$.subscribe(() => {
  if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
    MathJax.startup.promise = MathJax.startup.promise.then(() => {
      if (MathJax.startup.output) {
        MathJax.startup.output.clearCache();
      }
      MathJax.typesetClear();
      MathJax.texReset();
      return MathJax.typesetPromise();
    });
  }
});
