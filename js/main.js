/* ==========================================================================
   Roman „KyblikPlnejCeleru“ — portfolio, interakce
   ========================================================================== */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GITHUB_USER = "KyblikPlnejCeleru";
  const $ = (selector, ctx = document) => ctx.querySelector(selector);
  const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

  /* ---------- Rok v patičce ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header: stín / linka po scrollu ---------- */
  const header = $(".site-header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobilní navigace ---------- */
  const navToggle = $(".nav-toggle");
  const nav = $("#site-nav");

  const setNavOpen = (open) => {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu");
    nav.classList.toggle("is-open", open);
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNavOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
        setNavOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setNavOpen(false);
    });
  }

  /* ---------- Aktivní odkaz v navigaci podle sekce ---------- */
  const navLinks = $$(".nav-link");
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? $(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Reveal animace při scrollu ---------- */
  const revealEls = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Filtr projektů ---------- */
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");
  const projectsCount = $("#projects-count");

  const applyFilter = (filter) => {
    let visible = 0;
    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(/\s+/);
      const show = filter === "all" || categories.includes(filter);
      card.hidden = !show;
      if (show) {
        visible += 1;
        if (!reduceMotion) {
          card.classList.remove("is-visible");
          // restart reveal transitionu jemně
          requestAnimationFrame(() => card.classList.add("is-visible"));
        } else {
          card.classList.add("is-visible");
        }
      }
    });

    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (projectsCount) {
      projectsCount.textContent = `Zobrazeno ${visible} z ${projectCards.length} projektů`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
  });
  if (projectCards.length) applyFilter("all");

  /* ---------- Terminal v hero sekci ---------- */
  const typedEl = $("#terminal-typed");
  const TERMINAL_TEXT = 'echo "we\'re so back"';

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = TERMINAL_TEXT;
    } else {
      let index = 0;
      const typeNext = () => {
        typedEl.textContent = TERMINAL_TEXT.slice(0, index);
        index += 1;
        if (index <= TERMINAL_TEXT.length) {
          window.setTimeout(typeNext, 45 + Math.random() * 55);
        }
      };
      window.setTimeout(typeNext, 900);
    }
  }

  /* ---------- GitHub API: živé statistiky ---------- */
  const LANG_COLORS = {
    Java: "#ffb347",
    JavaScript: "#f4e7c5",
    CSS: "#5ce1e6",
    HTML: "#ff8a5c",
    "C#": "#c59bff",
    Shell: "#39ff14",
    ShaderLab: "#ff7aa2",
    Other: "#8dff6a",
  };

  const formatNumber = (value) => new Intl.NumberFormat("cs-CZ").format(value);

  const renderLanguages = (repos) => {
    const container = $("#lang-bars");
    if (!container) return;

    const counts = new Map();
    repos
      .filter((repo) => !repo.fork && repo.language)
      .forEach((repo) => {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      });

    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
    if (!total) return;

    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, 4);
    const restCount = sorted.slice(4).reduce((sum, [, n]) => sum + n, 0);
    if (restCount > 0) top.push(["Ostatní", restCount]);

    container.innerHTML = top
      .map(([name, count]) => {
        const pct = Math.max(1, Math.round((count / total) * 100));
        const color = LANG_COLORS[name] || LANG_COLORS.Other;
        return `
          <div class="lang-bar-row">
            <span class="lang-name">${name}</span>
            <div class="lang-track"><span class="lang-fill" style="--w: ${pct}%; --c: ${color}"></span></div>
            <span class="lang-pct">${pct} %</span>
          </div>`;
      })
      .join("");
  };

  const renderRecent = (repos) => {
    const list = $("#recent-repos");
    if (!list) return;

    const recent = repos
      .filter(
        (repo) =>
          !repo.fork &&
          repo.name.toLowerCase() !== `${GITHUB_USER.toLowerCase()}.github.io` &&
          repo.name.toLowerCase() !== GITHUB_USER.toLowerCase()
      )
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 4);

    if (!recent.length) return;

    list.innerHTML = recent
      .map(
        (repo) => `
          <li>
            <a href="${repo.html_url}" target="_blank" rel="noopener">
              <span class="recent-name">${repo.name}</span>
              <span class="recent-meta">${repo.language || "ostatní"}</span>
            </a>
          </li>`
      )
      .join("");
  };

  const loadGitHub = async () => {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API nedostupné");

      const user = await userRes.json();
      const repos = await reposRes.json();
      if (!Array.isArray(repos)) throw new Error("Neočekávaná odpověď");

      const ownRepos = repos.filter((repo) => !repo.fork);
      const stars = ownRepos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
      const since = user.created_at ? new Date(user.created_at).getFullYear() : null;

      $$("[data-stat]").forEach((el) => {
        const key = el.dataset.stat;
        if (typeof user[key] === "number") el.textContent = formatNumber(user[key]);
      });

      $$("[data-gh]").forEach((el) => {
        const key = el.dataset.gh;
        if (key === "stars") el.textContent = formatNumber(stars);
        else if (key === "since" && since) el.textContent = String(since);
        else if (typeof user[key] === "number") el.textContent = formatNumber(user[key]);
      });

      renderLanguages(repos);
      renderRecent(repos);
    } catch (error) {
      // Statická data v HTML zůstávají jako fallback.
      if (window.console && console.info) console.info("GitHub statistiky se nepodařilo načíst:", error.message);
    }
  };

  loadGitHub();
})();
