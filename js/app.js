/* Language switcher, page rendering and live rule search. Content lives in translations.js */
(() => {
  "use strict";

  const LANGS = ["mr", "hi", "en"];
  const STORAGE_KEY = "society_lang";
  const DEFAULT_LANG = "mr";
  const $ = (id) => document.getElementById(id);

  const readLang = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return LANGS.includes(saved) ? saved : DEFAULT_LANG;
    } catch { return DEFAULT_LANG; }
  };

  let lang = readLang();
  const t = (entry) => entry?.[lang] || entry?.en || "";

  /* Safe DOM builder: text is never parsed as HTML */
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    node.append(...children.filter((c) => c !== null && c !== undefined));
    return node;
  };
  const icon = (name) => el("i", { class: `bi ${name}`, "aria-hidden": "true" });
  const fill = (id, nodes) => $(id)?.replaceChildren(...nodes);

  const linkButton = (href, classes, iconName, label, extra = {}) =>
    el("a", { href, class: `btn ${classes}`, ...extra }, icon(iconName), " ", label);

  const formatDate = (iso) => {
    const locale = { mr: "mr-IN", hi: "hi-IN", en: "en-IN" }[lang];
    return new Date(`${iso}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
  };

  /* ---------- Home ---------- */
  function renderNotices() {
    if (!$("notice-list")) return;
    fill("notice-list", NOTICES.length
      ? NOTICES.map((n) => el("article", { class: "notice" },
          el("h3", { class: "h5 mb-1" }, t(n.title)),
          el("time", { class: "notice-date", datetime: n.date }, formatDate(n.date)),
          el("p", { class: "mb-0" }, t(n.text))))
      : [el("p", { class: "mb-0" }, t(UI.noNotices))]);
  }

  /* ---------- Committee & staff ---------- */
  function renderCommittee() {
    if (!$("committee-grid")) return;
    fill("committee-grid", COMMITTEE.map((m) => {
      const name = t(m.name);
      return el("div", { class: "col-6 col-md-4 col-lg-3" },
        el("article", { class: "card h-100 text-center member-card" },
          el("div", { class: "card-body d-flex flex-column align-items-center px-2" },
            el("img", { src: m.photo, alt: "", class: "member-photo", width: "96", height: "96" }),
            el("h3", { class: "h6 fw-bold mt-2" }, name),
            el("span", { class: `badge role-${m.role}` }, t(UI[m.role])),
            el("p", { class: "my-2" }, `${t(UI.flat)} ${m.flat}`),
            el("div", { class: "d-grid gap-2 w-100 mt-auto" },
              linkButton(`tel:+91${m.phone}`, "btn-primary", "bi-telephone-fill", t(UI.call),
                { "aria-label": `${t(UI.call)}: ${name}` }),
              linkButton(`https://wa.me/91${m.phone}`, "btn-success", "bi-whatsapp", t(UI.whatsapp),
                { target: "_blank", rel: "noopener noreferrer", "aria-label": `${t(UI.whatsapp)}: ${name}` })))));
    }));

    fill("staff-list", STAFF.map((s) =>
      el("li", { class: "list-group-item contact-row" },
        el("div", {},
          el("strong", { class: "d-block" }, t(s.role)),
          el("span", {}, t(s.name))),
        linkButton(`tel:+91${s.phone}`, "btn-primary", "bi-telephone-fill", t(UI.call),
          { "aria-label": `${t(UI.call)}: ${t(s.role)}` }))));
  }

  /* ---------- Contacts & forms ---------- */
  function renderContacts() {
    if (!$("emergency-list")) return;
    fill("emergency-list", EMERGENCY.map((e) =>
      el("li", { class: "list-group-item contact-row" },
        el("strong", {}, icon(`${e.icon} text-danger me-2`), t(e.name)),
        el("div", { class: "d-flex flex-wrap gap-2" },
          ...e.numbers.map((num) => linkButton(`tel:${num}`, "btn-danger", "bi-telephone-fill",
            num.startsWith("+") ? t(UI.call) : num, { "aria-label": `${t(UI.call)}: ${t(e.name)} ${num}` }))))));

    fill("form-list", FORMS.map((f) =>
      el("li", { class: "list-group-item contact-row" },
        el("div", {},
          el("strong", { class: "d-block" }, t(f.title)),
          el("span", {}, t(f.note))),
        linkButton(f.file, "btn-outline-primary", "bi-download", t(UI.download),
          { download: "", "aria-label": `${t(UI.download)}: ${t(f.title)}` }))));
  }

  /* ---------- Rules & live search ---------- */
  const normalise = (text) => text.normalize("NFC").toLocaleLowerCase().trim();

  /* Wraps the matched part in <mark> */
  function highlight(text, query) {
    const source = text.normalize("NFC");
    const lower = source.toLocaleLowerCase();
    const parts = [];
    let from = 0;
    let at = query ? lower.indexOf(query) : -1;
    while (at !== -1) {
      parts.push(source.slice(from, at), el("mark", {}, source.slice(at, at + query.length)));
      from = at + query.length;
      at = lower.indexOf(query, from);
    }
    parts.push(source.slice(from));
    return parts;
  }

  function renderRules() {
    const box = $("rules-accordion");
    if (!box) return;
    const query = normalise($("rule-search").value);
    /* Remember which sections the reader opened by hand */
    const open = new Set([...box.querySelectorAll(".accordion-collapse.show")].map((n) => n.id));
    let total = 0;

    const sections = RULES.flatMap((category, index) => {
      const title = t(category.title);
      const titleMatches = query && normalise(title).includes(query);
      const items = category.items.filter((r) => !query || titleMatches || normalise(t(r)).includes(query));
      if (!items.length) return [];
      total += items.length;

      const id = `rule-${category.id}`;
      const expanded = query ? true : (box.dataset.searching ? index === 0 : box.childElementCount ? open.has(id) : index === 0);

      return [el("div", { class: "accordion-item" },
        el("h2", { class: "accordion-header" },
          el("button", {
            class: `accordion-button${expanded ? "" : " collapsed"}`, type: "button",
            "data-bs-toggle": "collapse", "data-bs-target": `#${id}`,
            "aria-expanded": String(expanded), "aria-controls": id
          }, icon(`${category.icon} me-2`), el("span", {}, ...highlight(title, query)))),
        el("div", { id, class: `accordion-collapse collapse${expanded ? " show" : ""}` },
          el("div", { class: "accordion-body" },
            el("ul", { class: "mb-0" }, ...items.map((r) => el("li", {}, ...highlight(t(r), query)))))))];
    });

    box.replaceChildren(...sections);
    box.dataset.searching = query ? "1" : "";
    $("search-status").textContent = !query ? "" : total ? `${t(UI.found)}: ${total}` : t(UI.noResults);
  }

  /* ---------- Language ---------- */
  function applyLanguage() {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(UI[n.dataset.i18n]); });
    document.querySelectorAll("[data-society]").forEach((n) => {
      const value = SOCIETY[n.dataset.society];
      n.textContent = typeof value === "string" ? value : t(value);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => { n.placeholder = t(UI[n.dataset.i18nPlaceholder]); });
    document.querySelectorAll("[data-i18n-alt]").forEach((n) => { n.alt = t(UI[n.dataset.i18nAlt]); });
    document.querySelectorAll("[data-i18n-aria]").forEach((n) => n.setAttribute("aria-label", t(UI[n.dataset.i18nAria])));
    document.querySelectorAll("[data-lang]").forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    document.title = `${t(UI[document.body.dataset.title])} | ${t(SOCIETY.shortName)}`;

    renderNotices();
    renderCommittee();
    renderContacts();
    renderRules();
  }

  function setLanguage(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode: keep for this page only */ }
    applyLanguage();
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
  $("rule-search")?.addEventListener("input", renderRules);
  $("clear-search")?.addEventListener("click", () => {
    $("rule-search").value = "";
    renderRules();
    $("rule-search").focus();
  });
  /* Keep other open tabs and back/forward navigation in step */
  window.addEventListener("storage", (e) => { if (e.key === STORAGE_KEY) { lang = readLang(); applyLanguage(); } });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { lang = readLang(); applyLanguage(); } });
  const year = $("year");
  if (year) year.textContent = new Date().getFullYear();

  applyLanguage();
})();
