/* ============================================================
   Dynamic Case Study renderer
   Consumes window.PORTFOLIO_PROJECTS from js/projects-data.js
   ============================================================ */
(function () {
  "use strict";

  const DEFAULT_DESC =
    "Detailed engineering case study by Fathir Hidayah Ramadhan — architecture, responsibilities, challenges, and interface screenshots.";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProjects() {
    const raw = window.PORTFOLIO_PROJECTS;
    if (Array.isArray(raw)) return raw;
    if (raw && typeof raw === "object") return Object.values(raw);
    return [];
  }

  function setMeta(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function toAbsoluteUrl(url) {
    if (!url) return "";
    try {
      return new URL(url, window.location.href).href;
    } catch (_) {
      return url;
    }
  }

  function updatePageMeta(title, description, image) {
    document.title = title;
    const desc = description || DEFAULT_DESC;
    const img = toAbsoluteUrl(image || "assets/og-image.jpg");
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta('meta[property="og:image"]', "content", img);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", desc);
    setMeta('meta[name="twitter:image"]', "content", img);
  }

  function renderFallback(projects) {
    updatePageMeta(
      "Case Study Not Found | Fathir Hidayah Ramadhan",
      "The requested project case study could not be found. Browse all engineering projects by Fathir Hidayah Ramadhan."
    );

    const eyebrow = document.getElementById("cs-eyebrow");
    const title = document.getElementById("cs-title");
    const lede = document.getElementById("cs-lede");
    const cover = document.getElementById("cs-cover");
    const facts = document.getElementById("cs-facts");
    const sections = document.getElementById("cs-sections");
    const actions = document.getElementById("cs-actions");
    const nextWrap = document.getElementById("cs-next");
    const hero = document.getElementById("cs-hero");

    if (hero) hero.classList.add("is-visible");
    if (eyebrow) eyebrow.textContent = "404 · Not Found";
    if (title) title.textContent = "Case study not found";
    if (lede) {
      lede.textContent =
        "That project slug does not exist or may have been renamed. Head back to the project list to explore all case studies.";
    }
    if (cover) cover.hidden = true;
    if (facts) facts.hidden = true;
    if (actions) actions.hidden = true;
    if (nextWrap) nextWrap.hidden = true;

    if (!sections) return;

    const firstProject = projects[0];
    const primaryHref = firstProject
      ? "case-study.html?slug=" + encodeURIComponent(firstProject.slug)
      : "index.html#work";
    const primaryLabel = firstProject
      ? "View " + (firstProject.shortTitle || firstProject.title)
      : "Browse Projects";

    sections.innerHTML =
      '<section class="cs-section cs-reveal is-visible">' +
      '<p class="cs-section-kicker"><span class="num">!</span><span>/ Navigation</span></p>' +
      "<h2>Return to Portfolio</h2>" +
      "<p>All project case studies are linked directly from the Projects section on the home page.</p>" +
      '<div class="cs-fallback-actions">' +
      '<a class="cs-action-btn" href="index.html#work"><span>All Work</span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>' +
      "</a>" +
      (firstProject
        ? '<a class="cs-action-btn" href="' +
          esc(primaryHref) +
          '"><span>' +
          esc(primaryLabel) +
          "</span>" +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
          "</a>"
        : "") +
      "</div>" +
      "</section>";
  }

  function buildSections(p, showProjectMedia) {
    const parts = [];
    let num = 0;

    function nextNum() {
      num += 1;
      return num < 10 ? "0" + num : String(num);
    }

    if (p.context) {
      parts.push(
        '<section class="cs-section cs-reveal">' +
          '<p class="cs-section-kicker"><span class="num">' +
          nextNum() +
          '</span><span>/ Background &amp; Context</span></p>' +
          "<h2>Background &amp; Context</h2>" +
          "<p>" +
          esc(p.context) +
          "</p>" +
          "</section>"
      );
    }

    if (Array.isArray(p.responsibilities) && p.responsibilities.length > 0) {
      const items = p.responsibilities.map((item) => "<li>" + esc(item) + "</li>").join("");
      parts.push(
        '<section class="cs-section cs-reveal">' +
          '<p class="cs-section-kicker"><span class="num">' +
          nextNum() +
          '</span><span>/ Key Responsibilities</span></p>' +
          "<h2>Key Responsibilities</h2>" +
          '<ul class="cs-bullets">' +
          items +
          "</ul>" +
          "</section>"
      );
    }

    const hasArch =
      Boolean(p.architecture) ||
      (Array.isArray(p.archFlow) && p.archFlow.length > 0) ||
      (Array.isArray(p.stack) && p.stack.length > 0);

    if (hasArch) {
      let archHtml =
        '<section class="cs-section cs-reveal">' +
        '<p class="cs-section-kicker"><span class="num">' +
        nextNum() +
        '</span><span>/ Tech Stack &amp; Architecture</span></p>' +
        "<h2>System Architecture</h2>";

      if (p.architecture) {
        archHtml += "<p>" + esc(p.architecture) + "</p>";
      }

      if (Array.isArray(p.archFlow) && p.archFlow.length > 0) {
        const flowNodes = p.archFlow
          .map((node) => '<span class="node">' + esc(node) + "</span>")
          .join('<span class="arrow">→</span>');
        archHtml += '<div class="cs-arch-flow">' + flowNodes + "</div>";
      }

      if (Array.isArray(p.stack) && p.stack.length > 0) {
        const stackItems = p.stack.map((item) => "<li>" + esc(item) + "</li>").join("");
        archHtml += '<ul class="cs-stack">' + stackItems + "</ul>";
      }

      archHtml += "</section>";
      parts.push(archHtml);
    }

    if (Array.isArray(p.challenges) && p.challenges.length > 0) {
      const challengeParagraphs = p.challenges
        .map((item) => "<p>" + esc(item) + "</p>")
        .join("");
      parts.push(
        '<section class="cs-section cs-reveal">' +
          '<p class="cs-section-kicker"><span class="num">' +
          nextNum() +
          '</span><span>/ Challenges &amp; Engineering Solutions</span></p>' +
          "<h2>Challenges &amp; Engineering Solutions</h2>" +
          challengeParagraphs +
          "</section>"
      );
    }

    if (showProjectMedia && Array.isArray(p.gallery) && p.gallery.length > 0) {
      const layout = p.galleryLayout === "2" || p.gallery.length === 1 ? "2" : "3";
      let mediaClass = "";
      if (p.galleryMedia === "phone") mediaClass = " cs-gallery--phone";
      else if (p.galleryMedia === "desktop") mediaClass = " cs-gallery--desktop";

      const figures = p.gallery
        .map((item) => {
          const src = item && item.src ? item.src : "";
          const caption = item && item.caption ? item.caption : p.title;
          return (
            "<figure>" +
            '<img src="' +
            esc(src) +
            '" alt="' +
            esc(caption) +
            '" loading="lazy" decoding="async">' +
            "<figcaption>" +
            esc(caption) +
            "</figcaption>" +
            "</figure>"
          );
        })
        .join("");

      parts.push(
        '<section class="cs-section cs-reveal">' +
          '<p class="cs-section-kicker"><span class="num">' +
          nextNum() +
          '</span><span>/ Screenshots &amp; Gallery</span></p>' +
          "<h2>Interface &amp; Screenshots</h2>" +
          '<div class="cs-gallery cs-gallery--' +
          layout +
          mediaClass +
          '">' +
          figures +
          "</div>" +
          "</section>"
      );
    }

    return parts.join("");
  }

  function allowsProjectMedia(p) {
    return !(p.category || "").split(/\s+/).includes("tools");
  }

  function renderProject(p, projects, index) {
    const role = p.role || "";
    const stackShort =
      (p.facts && p.facts.stack) ||
      (Array.isArray(p.tags) ? p.tags.join(" · ") : "");
    const externalUrl = p.linkUrl || p.repoUrl || "";
    const linkLabel = p.linkLabel || (p.facts && p.facts.link) || "View Repository";
    const description = p.desc || p.lede || DEFAULT_DESC;

    updatePageMeta(p.title + " | Fathir Hidayah Ramadhan", description, p.cover);

    const eyebrow = document.getElementById("cs-eyebrow");
    const title = document.getElementById("cs-title");
    const lede = document.getElementById("cs-lede");
    const showProjectMedia = allowsProjectMedia(p);
    const cover = document.getElementById("cs-cover");
    const coverImg = document.getElementById("cs-cover-img");
    const factRole = document.getElementById("cs-fact-role");
    const factStack = document.getElementById("cs-fact-stack");
    const factLink = document.getElementById("cs-fact-link");
    const sections = document.getElementById("cs-sections");
    const actions = document.getElementById("cs-actions");
    const nextWrap = document.getElementById("cs-next");

    if (eyebrow) {
      eyebrow.textContent = role;
    }
    if (title) title.textContent = p.title;
    if (lede) lede.textContent = p.lede || p.desc || "";
    if (cover && coverImg && showProjectMedia && p.cover) {
      coverImg.src = p.cover;
      coverImg.alt = p.title + " cover";
      cover.hidden = false;
    }

    if (factRole) factRole.textContent = role || "—";
    if (factStack) factStack.textContent = stackShort || "—";
    if (factLink) {
      if (externalUrl) {
        factLink.classList.remove("is-muted");
        factLink.innerHTML =
          '<a href="' +
          esc(externalUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(linkLabel) +
          " ↗</a>";
      } else {
        factLink.classList.add("is-muted");
        factLink.textContent =
          (p.facts && p.facts.link) || p.linkLabel || "Private / Local Build";
      }
    }

    if (sections) {
      sections.innerHTML = buildSections(p, showProjectMedia);
    }

    if (actions) {
      if (externalUrl) {
        actions.hidden = false;
        actions.innerHTML =
          '<a class="cs-action-btn" href="' +
          esc(externalUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          "<span>" +
          esc(linkLabel) +
          "</span>" +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>' +
          "</a>";
      } else {
        actions.hidden = true;
        actions.innerHTML = "";
      }
    }

    const next = projects[(index + 1) % projects.length];
    if (nextWrap && next) {
      const thumbnail = allowsProjectMedia(next) && next.cover
        ? '<div class="cs-next-thumb"><img src="' + esc(next.cover) + '" alt="" loading="lazy" decoding="async"></div>'
        : "";
      nextWrap.innerHTML =
        '<a class="cs-next-card cs-reveal" href="case-study.html?slug=' +
        encodeURIComponent(next.slug) +
        '">' +
        '<div class="cs-next-inner">' +
        "<div>" +
        '<span class="cs-next-label">' +
        "<span>Next project</span>" +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
        "</span>" +
        '<div class="cs-next-title">' +
        esc(next.shortTitle || next.title) +
        "</div>" +
        '<div class="cs-next-role">' +
        esc(next.role) +
        "</div>" +
        "</div>" +
        thumbnail +
        "</div>" +
        "</a>";
    }
  }

  function bindKeyboardNav(projects, index) {
    document.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "Escape") {
        window.location.href = "index.html#work";
        return;
      }

      if (projects.length > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + delta + projects.length) % projects.length;
        const nextProject = projects[nextIndex];
        if (nextProject) {
          window.location.href = "case-study.html?slug=" + encodeURIComponent(nextProject.slug);
        }
      }
    });
  }

  function init() {
    const projects = getProjects();
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const index = slug ? projects.findIndex((item) => item && item.slug === slug) : -1;

    if (index === -1) {
      renderFallback(projects);
      return;
    }

    renderProject(projects[index], projects, index);
    bindKeyboardNav(projects, index);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
