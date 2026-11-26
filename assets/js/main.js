// Site behaviour: theme toggle, mobile menu, active section in the nav,
// "show more" folding, project filters, abstract/BibTeX toggles, copy buttons, spoilers.
(function () {
  "use strict";
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.getAttribute("data-theme") || (media.matches ? "dark" : "light");
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage may be blocked */ }
    });
  });

  /* ---------- Mobile menu ---------- */
  const menu = document.getElementById("site-menu");
  const menuBtn = document.querySelector("[data-menu-toggle]");
  if (menu && menuBtn) {
    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    menuBtn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Active section in the nav (homepage) ---------- */
  if (menu && document.body.classList.contains("is-home") && "IntersectionObserver" in window) {
    const links = new Map();
    menu.querySelectorAll("a[data-section]").forEach((a) => links.set(a.dataset.section, a));
    const visible = new Map();
    const pick = () => {
      let best = null;
      visible.forEach((top, id) => { if (best === null || top < visible.get(best)) best = id; });
      links.forEach((a, id) => a.classList.toggle("active", id === best));
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) visible.set(en.target.id, en.boundingClientRect.top);
        else visible.delete(en.target.id);
      });
      pick();
    }, { rootMargin: "-20% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => { if (links.has(s.id)) io.observe(s); });
  }

  /* ---------- Folding long text ---------- */
  // Elements marked [data-fold] are clipped with a "Show more" button when they are much taller than the limit.
  let foldCount = 0;
  function initFold(el) {
    if (el.dataset.foldReady || el.offsetParent === null) return;
    el.dataset.foldReady = "1";
    el.classList.add("is-folded");
    if (el.scrollHeight <= el.clientHeight + 40) { el.classList.remove("is-folded"); return; }
    if (!el.id) el.id = "fold-" + (++foldCount);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fold-btn";
    btn.setAttribute("aria-controls", el.id);
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Show more ↓";
    btn.addEventListener("click", () => {
      const folded = el.classList.toggle("is-folded");
      btn.setAttribute("aria-expanded", String(!folded));
      btn.textContent = folded ? "Show more ↓" : "Show less ↑";
    });
    el.insertAdjacentElement("afterend", btn);
  }
  const initFolds = () => document.querySelectorAll("[data-fold]").forEach(initFold);
  initFolds();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(initFolds);

  /* ---------- Projects: filters and "show all" ---------- */
  const grid = document.querySelector("[data-projects]");
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".card"));
    const filterBtns = document.querySelectorAll("[data-filter]");
    const showAll = document.querySelector("[data-show-all]");
    const applyFilter = (tag) => {
      const all = tag === "*";
      grid.classList.toggle("is-filtered", !all);
      cards.forEach((c) => { c.hidden = !all && !(" " + c.dataset.tags + " ").includes(" " + tag + " "); });
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === tag)));
      if (showAll) showAll.hidden = !all;
      initFolds();
    };
    filterBtns.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
    const total = showAll ? showAll.textContent : "";
    const setShowAll = (open) => {
      grid.classList.toggle("show-all", open);
      if (!showAll) return;
      showAll.setAttribute("aria-expanded", String(open));
      showAll.textContent = open ? "Show fewer projects" : total;
    };
    if (showAll) {
      showAll.addEventListener("click", () => {
        const open = !grid.classList.contains("show-all");
        setShowAll(open);
        if (!open) grid.closest("section").scrollIntoView({ block: "start" });
        initFolds();
      });
    }
    // A link to #project-… (e.g. from a paper) may point at a card that is filtered out or behind "show all".
    const revealTarget = () => {
      let card = null;
      try { card = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
      if (!card || !grid.contains(card) || card.offsetParent !== null) return;
      if (card.hidden) applyFilter("*");
      if (card.classList.contains("is-extra")) setShowAll(true);
      initFolds();
      card.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", revealTarget);
    revealTarget();
  }

  /* ---------- Lists that show only their first few entries ---------- */
  document.querySelectorAll("[data-list-more]").forEach((btn) => {
    const list = document.getElementById(btn.getAttribute("aria-controls"));
    if (!list) return;
    const more = btn.textContent;
    btn.addEventListener("click", () => {
      const open = list.classList.toggle("show-all");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? btn.dataset.less : more;
      const sec = list.closest("section");
      if (!open && sec && sec.getBoundingClientRect().top < 0) sec.scrollIntoView({ block: "start" });
      initFolds();
    });
  });

  /* ---------- Toggles (abstract, BibTeX) ---------- */
  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.toggle);
      if (!target) return;
      target.hidden = !target.hidden;
      btn.setAttribute("aria-expanded", String(!target.hidden));
    });
  });

  /* ---------- Copy buttons ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = document.getElementById(btn.dataset.copy);
      const text = src ? src.querySelector("code, pre").textContent : "";
      const label = btn.querySelector("span");
      const done = (msg) => { if (label) { label.textContent = msg; setTimeout(() => { label.textContent = "Copy"; }, 1500); } };
      const fallback = () => {
        const range = document.createRange();
        range.selectNodeContents(src.querySelector("code, pre"));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        done("Selected");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done("Copied"), fallback);
      else fallback();
    });
  });

  /* ---------- Spoilers ---------- */
  const reveal = (el) => { el.classList.add("revealed"); el.setAttribute("aria-expanded", "true"); el.removeAttribute("role"); el.removeAttribute("tabindex"); el.removeAttribute("title"); };
  document.querySelectorAll(".spoiler").forEach((el) => {
    el.addEventListener("click", (e) => { if (!el.classList.contains("revealed")) { e.preventDefault(); reveal(el); } });
    el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !el.classList.contains("revealed")) { e.preventDefault(); reveal(el); } });
  });
})();
