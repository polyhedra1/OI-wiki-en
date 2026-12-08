(function () {
  var STORAGE_KEY = "oiwiki-toc-collapsed";

  var COLLAPSE_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5.59 7.41 10.18 12l-4.59 4.59L7 18l6-6-6-6-1.41 1.41M16 6h2v12h-2V6Z"/>' +
    "</svg>";

  var EXPAND_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59Z"/>' +
    "</svg>" +
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M3 4h2v2H3V4m4 0h14v2H7V4m-4 7h2v2H3v-2m4 0h14v2H7v-2m-4 7h2v2H3v-2m4 0h14v2H7v-2Z"/>' +
    "</svg>";

  function isCollapsed() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch (e) {
      return false;
    }
  }

  function saveCollapsed(collapsed) {
    try {
      localStorage.setItem(STORAGE_KEY, collapsed ? "true" : "false");
    } catch (e) {
      // Ignore storage errors (e.g. private browsing)
    }
  }

  function setCollapsed(collapsed) {
    document.documentElement.classList.toggle("toc-collapsed", collapsed);
    saveCollapsed(collapsed);

    var collapseBtn = document.querySelector(".toc-toggle-btn--collapse");
    var expandBtn = document.querySelector(".toc-toggle-btn--expand");
    if (collapseBtn) {
      collapseBtn.setAttribute("aria-expanded", String(!collapsed));
    }
    if (expandBtn) {
      expandBtn.setAttribute("aria-expanded", String(!collapsed));
    }
  }

  function pageHasToc() {
    var sidebar = document.querySelector(".md-sidebar--secondary");
    if (!sidebar || sidebar.hasAttribute("hidden")) {
      return false;
    }
    var items = sidebar.querySelectorAll(".md-nav--secondary .md-nav__item");
    return items.length > 0;
  }

  function ensureExpandButton() {
    var btn = document.querySelector(".toc-toggle-btn--expand");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-toggle-btn toc-toggle-btn--expand";
      btn.title = "Show table of contents";
      btn.setAttribute("aria-label", "Show table of contents");
      btn.innerHTML = EXPAND_ICON;
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        setCollapsed(false);
      });
      document.body.appendChild(btn);
    }
    btn.setAttribute("aria-expanded", String(!document.documentElement.classList.contains("toc-collapsed")));
  }

  function ensureCollapseButton() {
    var title = document.querySelector(
      ".md-sidebar--secondary .md-nav--secondary > .md-nav__title"
    );
    if (!title) {
      return;
    }
    if (title.querySelector(".toc-toggle-btn--collapse")) {
      return;
    }

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toc-toggle-btn toc-toggle-btn--collapse";
    btn.title = "Hide table of contents";
    btn.setAttribute("aria-label", "Hide table of contents");
    btn.setAttribute("aria-expanded", String(!document.documentElement.classList.contains("toc-collapsed")));
    btn.innerHTML = COLLAPSE_ICON;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      setCollapsed(true);
    });
    title.appendChild(btn);
  }

  function initTocToggle() {
    var hasToc = pageHasToc();
    document.documentElement.classList.toggle("has-toc", hasToc);
    document.documentElement.classList.toggle("no-toc", !hasToc);

    if (!hasToc) {
      return;
    }

    document.documentElement.classList.toggle("toc-collapsed", isCollapsed());
    ensureCollapseButton();
    ensureExpandButton();
  }

  // Apply persisted state immediately to avoid layout shift
  if (isCollapsed()) {
    document.documentElement.classList.add("toc-collapsed");
  }

  // Hook into Material for MkDocs instant navigation if available
  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(function () {
      initTocToggle();
    });
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTocToggle);
  } else {
    initTocToggle();
  }
})();
