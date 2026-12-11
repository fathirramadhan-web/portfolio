/* ============================================================
   Shared interactions for portfolio home & case studies
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;

  /* ---------- Theme toggle (persists in localStorage) ---------- */
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");

  function applyThemeLabel() {
    const isDark = root.classList.contains("dark");
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  function setTheme(dark) {
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (_) {}
    applyThemeLabel();
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(!root.classList.contains("dark"));
    });
  });
  applyThemeLabel();

  /* ---------- Scroll reveal ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal, .cs-reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Project category filter + show more ---------- */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectItems = Array.from(document.querySelectorAll("[data-category]"));
  const showMoreBtn = document.querySelector("[data-show-more]");
  const SHOW_LIMIT = 5;
  let activeFilter = "all";
  let expanded = false;

  function updateProjects() {
    let visibleCount = 0;
    projectItems.forEach((item) => {
      const cats = (item.dataset.category || "").split(/\s+/);
      const matches = activeFilter === "all" || cats.includes(activeFilter);
      const withinLimit = expanded || activeFilter !== "all" || visibleCount < SHOW_LIMIT;
      const show = matches && withinLimit;
      item.hidden = !show;
      if (matches) visibleCount += 1;
    });

    if (showMoreBtn) {
      const matchingTotal = projectItems.filter((item) => {
        const cats = (item.dataset.category || "").split(/\s+/);
        return activeFilter === "all" || cats.includes(activeFilter);
      }).length;
      const shouldShowBtn = activeFilter === "all" && !expanded && matchingTotal > SHOW_LIMIT;
      showMoreBtn.hidden = !shouldShowBtn;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false")
      );
      updateProjects();
    });
  });

  if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
      expanded = true;
      updateProjects();
      if (projectItems[SHOW_LIMIT]) {
        projectItems[SHOW_LIMIT].scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  if (projectItems.length) updateProjects();

  /* ---------- Experience accordions ---------- */
  document.querySelectorAll(".exp-toggle").forEach((toggle) => {
    const panel = toggle.nextElementSibling;
    const icon = toggle.querySelector(".exp-chevron");
    if (!panel) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.dataset.open = open ? "true" : "false";
      panel.hidden = false;
      if (icon) icon.style.transform = open ? "rotate(180deg)" : "";
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });
  });

  /* ---------- Email copy helper ---------- */
  const toast = document.querySelector("[data-toast]");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2200);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const email = btn.dataset.copyEmail;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch (_) {
        window.location.href = "mailto:" + email;
      }
    });
  });

  /* ---------- Highlight link hover sheen ---------- */
  document.querySelectorAll(".hl-link[data-highlight]").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.setAttribute("data-highlight", "on");
    });
    link.addEventListener("mouseleave", () => {
      if (!link.dataset.pinned) link.setAttribute("data-highlight", "off");
    });
    link.addEventListener("focus", () => link.setAttribute("data-highlight", "on"));
    link.addEventListener("blur", () => {
      if (!link.dataset.pinned) link.setAttribute("data-highlight", "off");
    });
  });

  /* ---------- Active nav highlight on homepage ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".cs-nav a[href^='#']");
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              const match = a.getAttribute("href") === "#" + entry.target.id;
              if (match) a.setAttribute("aria-current", "page");
              else a.removeAttribute("aria-current");
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => navIO.observe(sec));
  }
})();
