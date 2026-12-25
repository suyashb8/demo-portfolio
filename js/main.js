/* =====================================================================
   js/main.js — Renders the site from js/data.js
   ---------------------------------------------------------------------
   You normally DON'T need to edit this file. Change content in data.js.
   Edit here only if you want to change behaviour (animations, form, etc.)
   ===================================================================== */
(function () {
  "use strict";

  const D = SITE_DATA;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Helpers ---------- */
  // Escape text so data.js content can never break the HTML.
  const esc = (v) => String(v == null ? "" : v)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // True if a value still contains a placeholder → we hide it instead of showing a broken link.
  const isPlaceholder = (v) => !v || /\[REPLACE\]|YOUR_FORM_ID|X{4,}/i.test(String(v));
  const money = (n) => D.settings.currency + Number(n).toLocaleString("en-IN");
  const serviceById = (id) => D.services.find((s) => s.id === id);

  const ICONS = {
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.5-1.9-.3-1 .4-2.1 1.5-2.1H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.1"/><circle cx="10.5" cy="7.5" r="1.1"/><circle cx="15.5" cy="8" r="1.1"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="3"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>'
  };
  const icon = (name) => ICONS[name] || ICONS.code;

  const setText = (sel, text) => { const n = $(sel); if (n) n.textContent = text; };
  const show = (sel, on = true) => { const n = $(sel); if (n) n.hidden = !on; };

  /* ---------- Contact link builders ---------- */
  const waReady = !isPlaceholder(D.contact.whatsappNumber);
  const emailReady = !isPlaceholder(D.contact.email);
  const waLink = (msg) => "https://wa.me/" + D.contact.whatsappNumber + "?text=" + encodeURIComponent(msg || D.contact.whatsappMessage);

  /* ---------- Placeholder report (open DevTools console with F12) ---------- */
  function reportPlaceholders() {
    const found = [];
    (function walk(obj, path) {
      if (typeof obj === "string") {
        if (/\[REPLACE\]|YOUR_FORM_ID|X{4,}/i.test(obj)) found.push(path);
      } else if (Array.isArray(obj)) {
        obj.forEach((v, i) => walk(v, path + "[" + i + "]"));
      } else if (obj && typeof obj === "object") {
        Object.keys(obj).forEach((k) => walk(obj[k], path ? path + "." + k : k));
      }
    })(D, "");
    if (found.length) {
      console.groupCollapsed("%c" + found.length + " placeholder(s) still to replace in js/data.js", "color:#f59e0b;font-weight:bold");
      found.forEach((p) => console.log("• " + p));
      console.groupEnd();
    } else {
      console.log("%cAll placeholders replaced. Nice work!", "color:#22c55e;font-weight:bold");
    }
  }

  /* =====================================================================
     THEME TOGGLE (remembers choice)
     ===================================================================== */
  function initTheme() {
    const root = document.documentElement;
    const btn = $("#themeToggle");
    const meta = $('meta[name="theme-color"]');
    const apply = (t) => {
      root.setAttribute("data-theme", t);
      if (meta) meta.setAttribute("content", t === "dark" ? "#0b0d17" : "#f7f8fc");
    };
    apply(root.getAttribute("data-theme") || "dark");
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* =====================================================================
     NAVBAR
     ===================================================================== */
  function initNav() {
    const nav = $("#navbar");
    const links = $("#navLinks");
    const btn = $("#menuBtn");

    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const setMenu = (open) => {
      links.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    btn.addEventListener("click", () => setMenu(!links.classList.contains("open")));
    $$("a", links).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

    // Highlight the link of the section currently in view
    if ("IntersectionObserver" in window) {
      const map = {};
      $$('a[href^="#"]', links).forEach((a) => { map[a.getAttribute("href").slice(1)] = a; });
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && map[en.target.id]) {
            $$("a", links).forEach((a) => a.classList.remove("active"));
            map[en.target.id].classList.add("active");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  /* =====================================================================
     HERO + AVAILABILITY + RESPONSE TIME
     ===================================================================== */
  function renderHero() {
    const hero = D.hero;
    // {word} → highlighted gradient word
    $("#heroHeadline").innerHTML = esc(hero.headline).replace(/\{([^}]+)\}/g, '<span class="hl">$1</span>');
    setText("#heroSubline", hero.subline);
    setText("#heroPrimary", hero.primaryButton);
    setText("#heroSecondary", hero.secondaryButton);
    $("#heroChips").innerHTML = hero.trustChips.map((c) => "<li>" + esc(c) + "</li>").join("");

    const a = hero.availability;
    const badge = $("#availBadge");
    badge.classList.toggle("off", !a.available);
    setText("#availText", a.available ? a.textOn : a.textOff);

    // Live "online / offline" line using IST working hours
    const hourNow = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: D.contact.timezone }).format(new Date())) % 24;
    const online = hourNow >= D.contact.workingHours.start && hourNow < D.contact.workingHours.end;
    const line = '<span class="status ' + (online ? "" : "off") + '"></span> ' +
      (online ? "Online now · replies " + esc(D.contact.replyPromise)
              : "Offline right now · replies " + esc(D.contact.offlineReply)) +
      " · " + esc(D.contact.timezoneLabel);
    $("#responseLine").innerHTML = line;
    $("#responseLine2").innerHTML = line;
  }

  /* "Currently building" card */
  function renderCurrentlyBuilding() {
    const c = D.currentlyBuilding;
    const card = $(".hero-card");
    if (!c.enabled) { card.hidden = true; return; }
    const pct = Math.max(0, Math.min(100, Number(c.progress) || 0));
    $("#currentCard").innerHTML =
      '<div class="cb-top"><span class="cb-label">Currently building</span><span class="cb-date">Updated ' + esc(c.updated) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p>' + esc(c.description) + '</p>' +
      '<div class="progress"><div class="progress-top"><span>Progress</span><span>' + pct + '%</span></div>' +
      '<div class="bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i data-w="' + pct + '"></i></div></div>' +
      '<div class="tags">' + c.tech.map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>";
    setTimeout(() => { const bar = $(".bar > i"); if (bar) bar.style.width = bar.dataset.w + "%"; }, 400);
  }

  /* =====================================================================
     OFFER BANNER, STATS
     ===================================================================== */
  function renderOffer() {
    const o = D.offer;
    const left = Math.max(0, o.spotsTotal - o.spotsTaken);
    if (!o.enabled || left === 0) return;
    show("#offerSection");
    setText("#offerTitle", o.title);
    setText("#offerText", o.text);
    setText("#offerCta", o.cta);
    let dots = "";
    for (let i = 0; i < o.spotsTotal; i++) dots += '<i class="' + (i < left ? "free" : "") + '"></i>';
    $("#offerSpots").innerHTML = '<span class="spot-dots" aria-hidden="true">' + dots + "</span><span>" + left + " of " + o.spotsTotal + " spots left</span>";
  }

  function renderStats() {
    const concepts = D.projects.filter((p) => p.isConcept).length;
    const logs = D.buildLog.enabled ? D.buildLog.entries.length : 0;
    const items = D.stats.map((s) => {
      let v = s.value;
      if (v === "auto:concepts") v = concepts;
      if (v === "auto:buildlog") v = logs;
      return { label: s.label, value: Number(v) || 0, suffix: s.suffix || "" };
    }).filter((s) => s.value > 0);  // zero values are hidden
    if (!items.length) return;
    show("#statsSection");
    $("#statsGrid").innerHTML = items.map((s) =>
      '<li class="stat"><b data-count="' + s.value + '" data-suffix="' + esc(s.suffix) + '">0</b><span>' + esc(s.label) + "</span></li>").join("");
  }

  // Count-up animation for the stats (skipped if reduced motion)
  function animateCounters() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $$("[data-count]").forEach((n) => {
      const end = Number(n.dataset.count), suf = n.dataset.suffix || "";
      if (reduce || !("IntersectionObserver" in window)) { n.textContent = end + suf; return; }
      const io = new IntersectionObserver((en) => {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / 900);
          n.textContent = Math.round(end * p) + (p === 1 ? suf : "");
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { threshold: 0.6 });
      io.observe(n);
    });
  }

  /* =====================================================================
     SERVICES
     ===================================================================== */
  function renderServices() {
    $("#servicesGrid").innerHTML = D.services.map((s) =>
      '<article class="card service reveal">' +
        '<div class="ico">' + icon(s.icon) + "</div>" +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.description) + "</p>" +
        '<ul class="checklist">' + s.youGet.map((g) => "<li>" + esc(g) + "</li>").join("") + "</ul>" +
        '<div class="price-from"><small>Starting at</small><b>' + money(s.startingAt) + "</b></div>" +
      "</article>").join("");
  }

  /* =====================================================================
     PROJECTS: filter + modal
     ===================================================================== */
  let activeCat = "all";
  let lastFocus = null;

  function coverHTML(p, big) {
    const style = "--c1:" + esc((p.colors || [])[0] || "#4f46e5") + ";--c2:" + esc((p.colors || [])[1] || "#22d3ee");
    const inner = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' preview" loading="lazy">'
      : '<span class="cover-ico">' + icon(p.icon) + "</span>";
    const flag = p.isConcept ? '<span class="concept-flag">Concept project</span>' : "";
    return '<div class="cover ' + (big ? "modal-cover" : "") + '" style="' + style + '">' + inner + flag + "</div>";
  }

  function renderFilters() {
    const used = new Set(D.projects.map((p) => p.category));
    const cats = D.categories.filter((c) => c.id === "all" || used.has(c.id));
    const wrap = $("#filters");
    wrap.innerHTML = cats.map((c) =>
      '<button type="button" class="filter-btn" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === activeCat) + '">' + esc(c.label) + "</button>").join("");
    $$(".filter-btn", wrap).forEach((b) => b.addEventListener("click", () => {
      activeCat = b.dataset.cat;
      $$(".filter-btn", wrap).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderProjects();
    }));
    if (cats.length <= 2) wrap.hidden = true;   // no point filtering with one category
  }

  function renderProjects() {
    const list = D.projects.filter((p) => activeCat === "all" || p.category === activeCat);
    const grid = $("#projectsGrid");
    if (!list.length) { grid.innerHTML = '<p class="empty">No projects in this category yet. Check back soon!</p>'; return; }
    const catLabel = (id) => (D.categories.find((c) => c.id === id) || {}).label || id;
    grid.innerHTML = list.map((p, i) =>
      '<button type="button" class="card project reveal in" style="transition-delay:' + i * 60 + 'ms" data-id="' + esc(p.id) + '" aria-haspopup="dialog">' +
        coverHTML(p, false) +
        '<div class="project-body"><span class="cat">' + esc(catLabel(p.category)) + "</span>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + '</p><span class="view-more">View case study →</span></div>' +
      "</button>").join("");
    $$(".project", grid).forEach((b) => b.addEventListener("click", () => openModal(b.dataset.id, b)));

    const anyConcept = D.projects.some((p) => p.isConcept);
    setText("#workSub", anyConcept
      ? "Projects marked “Concept project” are practice case studies I made to show my skills. Real client work will replace them."
      : "A selection of recent client work.");
  }

  function openModal(id, trigger) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    lastFocus = trigger || document.activeElement;
    const catName = (D.categories.find((c) => c.id === p.category) || {}).label || p.category;
    const hasLink = p.link && !isPlaceholder(p.link);
    $("#modalBody").innerHTML =
      coverHTML(p, true) +
      '<div class="modal-content">' +
        '<h2 id="modalTitle">' + esc(p.title) + "</h2>" +
        '<p class="modal-meta">' + esc(catName) + " · " + esc(p.client) + (p.isConcept ? " · Concept project" : "") + "</p>" +
        "<h4>The problem</h4><p>" + esc(p.problem) + "</p>" +
        "<h4>My solution</h4><p>" + esc(p.solution) + "</p>" +
        "<h4>Tools used</h4>" +
        '<div class="tags">' + (p.tools || []).map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>" +
        "<h4>Result</h4><p>" + esc(p.result) + "</p>" +
        '<div class="modal-actions">' +
          (hasLink ? '<a class="btn btn-ghost" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.linkLabel || "View project") + " ↗</a>" : "") +
          '<a class="btn btn-primary" href="#contact" data-close data-prefill="I liked your project “' + esc(p.title) + '” and would like something similar.">Get something similar</a>' +
        "</div>" +
      "</div>";
    const modal = $("#projectModal");
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    $(".modal-panel", modal).focus();
  }

  function closeModal() {
    const modal = $("#projectModal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function initModal() {
    const modal = $("#projectModal");
    modal.addEventListener("click", (e) => {
      const closer = e.target.closest("[data-close]");
      if (closer) {
        const pre = closer.getAttribute("data-prefill");
        if (pre) prefillForm({ message: pre });
        closeModal();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") {           // simple focus trap
        const f = $$("a[href], button:not([disabled])", modal).filter((n) => n.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* =====================================================================
     BUILD LOG, PROCESS, SKILLS
     ===================================================================== */
  function renderBuildLog() {
    const b = D.buildLog;
    if (!b.enabled || !b.entries.length) return;
    show("#buildlog");
    $("#logTimeline").innerHTML = b.entries.map((e) =>
      '<li class="log"><div class="log-meta"><b>' + esc(e.week) + "</b><span>" + esc(e.date) + "</span></div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.notes) + "</p></li>").join("");
  }

  function renderProcess() {
    $("#processSteps").innerHTML = D.process.map((s, i) =>
      '<li class="step reveal" style="transition-delay:' + i * 80 + 'ms"><h3>' + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>").join("");
  }

  function renderSkills() {
    const groups = {};
    D.skills.forEach((s) => { (groups[s.group] = groups[s.group] || []).push(s); });
    const labels = { 1: "Learning", 2: "Comfortable", 3: "Strong" };
    $("#skillsWrap").innerHTML = Object.keys(groups).map((g) =>
      '<div class="skill-group"><h3>' + esc(g) + "</h3>" +
      groups[g].map((s) => {
        let pips = "";
        for (let i = 1; i <= 3; i++) pips += '<i class="pip ' + (i <= s.level ? "on" : "") + '"></i>';
        return '<div class="skill-row"><span>' + esc(s.name) + '</span><span class="pips" role="img" aria-label="' + labels[s.level] + '">' + pips + "</span></div>";
      }).join("") + "</div>").join("");
  }

  /* =====================================================================
     ABOUT, PROMISES, TESTIMONIALS
     ===================================================================== */
  function renderAbout() {
    const a = D.about;
    setText("#aboutHeading", a.heading);
    $("#aboutText").innerHTML = a.paragraphs.map((p) => "<p>" + esc(p) + "</p>").join("");
    $("#aboutFacts").innerHTML = a.facts.map((f) => "<li>" + esc(f) + "</li>").join("");
    $("#aboutPhoto").innerHTML = a.photo
      ? '<img src="' + esc(a.photo) + '" alt="' + esc(a.photoAlt) + '" loading="lazy">'
      : '<span aria-hidden="true">' + esc(D.settings.brandShort) + "</span>";
    if (!a.photo) $("#aboutPhoto").setAttribute("role", "img"), $("#aboutPhoto").setAttribute("aria-label", "Brand monogram " + D.settings.brandShort);
  }

  function renderPromises() {
    const p = D.promises;
    if (!p.enabled || !p.items.length) return;
    show("#promises");
    setText("#promisesHeading", p.heading);
    setText("#promisesSub", p.subheading);
    $("#promiseGrid").innerHTML = p.items.map((i, n) =>
      '<li class="promise reveal" style="transition-delay:' + n * 70 + 'ms"><h3>' + esc(i.title) + "</h3><p>" + esc(i.text) + "</p></li>").join("");
  }

  function renderTestimonials() {
    if (!D.testimonials.length) return;   // empty list → section stays hidden (never looks fake)
    show("#testimonials");
    $("#testimonialGrid").innerHTML = D.testimonials.map((t) =>
      '<figure class="card quote reveal"><blockquote>“' + esc(t.quote) + "”</blockquote>" +
      "<figcaption><cite>" + esc(t.name) + (t.role ? "<small>" + esc(t.role) + "</small>" : "") + "</cite></figcaption></figure>").join("");
  }

  /* =====================================================================
     PRICING + QUOTE CALCULATOR
     ===================================================================== */
  let activeTab = D.pricing.tabs[0].serviceId;

  function renderPricing() {
    setText("#pricingNote", D.pricing.note);
    const tabs = $("#pricingTabs");
    tabs.innerHTML = D.pricing.tabs.map((t) => {
      const s = serviceById(t.serviceId);
      return '<button type="button" role="tab" class="filter-btn" data-tab="' + esc(t.serviceId) + '" aria-selected="' + (t.serviceId === activeTab) + '">' + esc(s ? s.title : t.serviceId) + "</button>";
    }).join("");
    $$(".filter-btn", tabs).forEach((b) => b.addEventListener("click", () => {
      activeTab = b.dataset.tab;
      $$(".filter-btn", tabs).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      renderPlans();
    }));
    renderPlans();

    const q = D.pricing.customQuote;
    $("#customQuote").innerHTML = '<div><h3>' + esc(q.title) + "</h3><p>" + esc(q.text) + '</p></div><a href="#contact" class="btn btn-ghost" data-prefill="I need a custom quote for: ">' + esc(q.cta) + "</a>";
  }

  function renderPlans() {
    const tab = D.pricing.tabs.find((t) => t.serviceId === activeTab);
    const svc = serviceById(activeTab);
    $("#pricingGrid").innerHTML = tab.plans.map((p) =>
      '<article class="card plan ' + (p.popular ? "popular" : "") + '">' +
        (p.popular ? '<span class="pop-tag">Most popular</span>' : "") +
        "<h3>" + esc(p.name) + '</h3><p class="price">' + money(p.price) + ' <small>starting</small></p>' +
        '<ul class="checklist">' + p.features.map((f) => "<li>" + esc(f) + "</li>").join("") + "</ul>" +
        '<a href="#contact" class="btn ' + (p.popular ? "btn-primary" : "btn-ghost") + '" data-service="' + esc(activeTab) + '" data-prefill="I\'m interested in the ' + esc(p.name) + " package for " + esc(svc ? svc.title : "") + " (" + esc(money(p.price)) + ').">Choose ' + esc(p.name) + "</a>" +
      "</article>").join("");
  }

  function initCalculator() {
    const c = D.calculator;
    setText("#calcHeading", c.heading);
    setText("#calcSub", c.subheading);
    setText("#calcRushLabel", "Rush delivery (+" + c.rushPercent + "%)");

    const sel = $("#calcService"), qty = $("#calcQty"), out = $("#calcQtyOut");
    const extrasBox = $("#calcExtras"), rush = $("#calcRush"), price = $("#calcPrice");
    sel.innerHTML = c.services.map((s) => '<option value="' + esc(s.serviceId) + '">' + esc((serviceById(s.serviceId) || {}).title || s.serviceId) + "</option>").join("");

    const current = () => c.services.find((s) => s.serviceId === sel.value);

    function buildControls() {
      const s = current();
      qty.min = s.min; qty.max = s.max; qty.value = s.default; out.textContent = s.default;
      $("#calcQtyLabel").textContent = "How many " + s.unit + "?";
      extrasBox.innerHTML = "<legend>Extras</legend>" + s.extras.map((x, i) =>
        '<label class="check"><input type="checkbox" data-i="' + i + '"> <span>' + esc(x.label) + " (+" + esc(money(x.price)) + (x.perUnit ? " each" : "") + ")</span></label>").join("");
      $$("input", extrasBox).forEach((cb) => cb.addEventListener("change", compute));
      rush.checked = false;
      compute();
    }

    function compute() {
      const s = current();
      const n = Number(qty.value);
      out.textContent = n;
      let total = s.first + Math.max(0, n - 1) * s.each;
      $$("input:checked", extrasBox).forEach((cb) => {
        const x = s.extras[Number(cb.dataset.i)];
        total += x.perUnit ? x.price * n : x.price;
      });
      if (rush.checked) total *= 1 + c.rushPercent / 100;
      const round = (v) => Math.round(v / 50) * 50;
      const lo = round(total * (1 - c.rangePercent / 100)), hi = round(total * (1 + c.rangePercent / 100));
      price.textContent = lo === hi ? money(lo) : money(lo) + " – " + money(hi);
      price.dataset.summary = n + " " + s.unit + (rush.checked ? ", rush" : "");
    }

    sel.addEventListener("change", buildControls);
    qty.addEventListener("input", compute);
    rush.addEventListener("change", compute);
    buildControls();

    $("#calcSend").addEventListener("click", () => {
      const s = current();
      const extras = $$("input:checked", extrasBox).map((cb) => s.extras[Number(cb.dataset.i)].label);
      const msg = "Hi Suyash, I used your estimator.\nService: " + ((serviceById(s.serviceId) || {}).title || s.serviceId) +
        "\nQuantity: " + price.dataset.summary +
        (extras.length ? "\nExtras: " + extras.join(", ") : "") +
        "\nEstimate: " + price.textContent + "\nPlease confirm the exact quote.";
      prefillForm({ service: s.serviceId, message: msg });
    });
  }

  /* =====================================================================
     FAQ
     ===================================================================== */
  function renderFaq() {
    $("#faqList").innerHTML = D.faq.map((f, i) =>
      '<div class="faq-item"><button type="button" class="faq-q" id="fq' + i + '" aria-expanded="false" aria-controls="fa' + i + '">' + esc(f.q) + "</button>" +
      '<div class="faq-a" id="fa' + i + '" role="region" aria-labelledby="fq' + i + '"><div><p>' + esc(f.a) + "</p></div></div></div>").join("");
    $$(".faq-q").forEach((b) => b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
    }));
  }

  /* =====================================================================
     CONTACT: CTA, form, footer
     ===================================================================== */
  function prefillForm(opts) {
    if (opts.service) $("#cService").value = opts.service;
    if (opts.message != null) {
      const ta = $("#cMessage");
      ta.value = opts.message;
    }
  }

  function renderContact() {
    setText("#ctaHeading", D.finalCta.heading);
    setText("#ctaText", D.finalCta.text);

    // WhatsApp buttons (hidden until a real number is set)
    const wa = $("#ctaWhatsapp"), fl = $("#waFloat");
    if (waReady) { wa.href = waLink(); fl.href = waLink(); }
    else { wa.hidden = true; fl.hidden = true; }

    // Email button (hidden until a real email is set)
    const em = $("#ctaEmail");
    if (emailReady) em.href = "mailto:" + D.contact.email + "?subject=" + encodeURIComponent("Project enquiry from your portfolio");
    else em.hidden = true;

    // Service dropdown
    const opts = D.services.map((s) => '<option value="' + esc(s.id) + '">' + esc(s.title) + "</option>");
    if (D.miniAudit.enabled) opts.push('<option value="audit">' + esc(D.miniAudit.title) + "</option>");
    opts.push('<option value="other">Something else / not sure yet</option>');
    $("#cService").innerHTML = opts.join("");

    // Free audit card
    if (D.miniAudit.enabled) {
      show("#auditCard");
      setText("#auditTitle", D.miniAudit.title);
      setText("#auditText", D.miniAudit.text);
      setText("#auditBtn", D.miniAudit.cta);
      $("#auditBtn").addEventListener("click", () => {
        prefillForm({ service: "audit", message: "Hi Suyash, please do a free mini-audit for: [paste your Instagram / website / logo link here]" });
        $("#cMessage").focus();
        $("#contactForm").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  function initForm() {
    const form = $("#contactForm"), status = $("#formStatus"), btn = $("#submitBtn");

    const say = (msg, type) => { status.textContent = msg; status.className = "form-status " + (type || ""); };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      say("");
      // Simple validation
      let ok = true;
      $$("[required]", form).forEach((f) => {
        const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) { say("Please fill in your name, a valid email and a short message.", "err"); return; }
      if ($(".hp", form).value) return;   // honeypot caught a bot

      const data = new FormData(form);
      // Make the dropdown readable in the email you receive
      const sel = $("#cService");
      data.set("service", sel.options[sel.selectedIndex].text);

      // If Formspree isn't set up yet, fall back to opening the visitor's email app
      if (isPlaceholder(D.settings.formspreeId)) {
        if (emailReady) {
          const body = "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\nService: " + data.get("service") + "\nBudget: " + (data.get("budget") || "-") + "\n\n" + data.get("message");
          window.location.href = "mailto:" + D.contact.email + "?subject=" + encodeURIComponent("Project enquiry: " + data.get("service")) + "&body=" + encodeURIComponent(body);
          say("Opening your email app… (Form is in fallback mode until you add a Formspree ID.)", "ok");
        } else {
          say("The form isn't connected yet. Add your Formspree ID in js/data.js (see README).", "err");
        }
        return;
      }

      btn.disabled = true; btn.textContent = "Sending…";
      try {
        const res = await fetch("https://formspree.io/f/" + encodeURIComponent(D.settings.formspreeId), {
          method: "POST", body: data, headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        say("Thank you! Your message is in. I'll reply " + D.contact.replyPromise + ".", "ok");
      } catch (err) {
        say("Something went wrong. Please try WhatsApp or email instead.", "err");
      } finally {
        btn.disabled = false; btn.textContent = "Send message";
      }
    });

    form.addEventListener("input", (e) => e.target.classList && e.target.classList.remove("invalid"));
  }

  function renderFooter() {
    setText("#footName", D.settings.brandName);
    setText("#brandName", D.settings.brandName);
    setText("#copyName", D.settings.brandName);
    setText("#brandMark", D.settings.brandShort);
    setText("#footMark", D.settings.brandShort);
    setText("#footerNote", D.settings.footerNote);
    setText("#year", new Date().getFullYear());

    const links = D.social.filter((s) => !isPlaceholder(s.url));
    $("#socialList").innerHTML = links.map((s) => '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>").join("");
    if (!links.length) $("#socialList").hidden = true;
  }

  /* Any element with data-prefill (e.g. package buttons) fills the form on click */
  function initPrefillClicks() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-prefill]:not([data-close])");
      if (!t) return;
      prefillForm({ message: t.getAttribute("data-prefill"), service: t.getAttribute("data-service") || undefined });
    });
  }

  /* =====================================================================
     SCROLL REVEAL (respects prefers-reduced-motion via CSS)
     ===================================================================== */
  function initReveal() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((n) => n.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((n) => io.observe(n));
  }

  /* =====================================================================
     START
     ===================================================================== */
  function init() {
    document.title = D.settings.brandName + " | Freelance Designer, Video Editor & Web Developer";
    initTheme();
    initNav();
    renderHero();
    renderCurrentlyBuilding();
    renderOffer();
    renderStats();
    renderServices();
    renderFilters();
    renderProjects();
    initModal();
    renderBuildLog();
    renderProcess();
    renderSkills();
    renderAbout();
    renderPromises();
    renderTestimonials();
    renderPricing();
    initCalculator();
    renderFaq();
    renderContact();
    initForm();
    initPrefillClicks();
    renderFooter();
    animateCounters();
    initReveal();
    reportPlaceholders();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
