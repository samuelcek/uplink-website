(function () {
  var d = document.documentElement, k = "ul-lang", l = "sk", MAIL = "uplinkslovakia@gmail.com";
  d.classList.add("js");
  try { var v = localStorage.getItem(k); if (v === "en" || v === "sk") l = v; } catch (e) {}
  d.setAttribute("data-l", l);

  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function setMeta(sel, val) { var m = document.querySelector(sel); if (m && val) m.setAttribute("content", val); }

  /* ---------- jazyk ---------- */
  function apply(x) {
    var sfx = x === "en" ? "en" : "sk";
    d.setAttribute("data-l", x);
    d.lang = x;
    var title = d.dataset["t" + sfx], desc = d.dataset["d" + sfx];
    if (title) { document.title = title; setMeta('meta[property="og:title"]', title); }
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:locale"]', x === "en" ? "en_GB" : "sk_SK");
    $$("[data-set]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.set === x)); });
    $$("img[data-alt-en]").forEach(function (i) {
      if (i.dataset.altSk === undefined) i.dataset.altSk = i.alt;
      i.alt = x === "en" ? i.dataset.altEn : i.dataset.altSk;
    });
    $$("[data-label-en]").forEach(function (n) {
      if (n.dataset.labelSk === undefined) n.dataset.labelSk = n.getAttribute("aria-label");
      n.setAttribute("aria-label", x === "en" ? n.dataset.labelEn : n.dataset.labelSk);
    });
    $$("a[data-subject-sk]").forEach(function (a) {
      a.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(x === "en" ? a.dataset.subjectEn : a.dataset.subjectSk);
    });
  }

  /* pri prepnutí jazyka zostane čitateľ v tej istej sekcii */
  function switchLang(x) {
    var head = document.querySelector("header"), top = head ? head.offsetHeight : 0;
    var anchor = $$("main section").filter(function (s) { return !s.hidden && s.getBoundingClientRect().bottom > top + 40; })[0];
    var before = anchor && window.scrollY > 0 ? anchor.getBoundingClientRect().top : null;
    l = x; apply(x);
    if (before !== null) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: "instant" });
    try { localStorage.setItem(k, x); } catch (e) {}
  }

  /* ---------- údaje ---------- */
  function nowBratislava() {
    return new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Bratislava", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).format(new Date()).replace(" ", "T");
  }
  function isOpen(o, now) {
    return !!(o.applyUrl && o.deadline && now <= o.deadline && (!o.opens || now >= o.opens));
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (a) { n.setAttribute(a, attrs[a]); });
    [].concat(kids || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function has(o) { return o && (typeof o === "string" ? o : o.sk && o.en); }
  function bi(o, tag, cls) {
    var f = document.createDocumentFragment();
    ["sk", "en"].forEach(function (g) {
      var a = {}; a["data-" + g] = ""; if (cls) a["class"] = cls;
      f.appendChild(el(tag || "span", a, typeof o === "string" ? o : o[g]));
    });
    return f;
  }
  function rows(list) {
    var dl = el("dl", { "class": "summary" });
    list.forEach(function (r) {
      if (has(r[1])) dl.appendChild(el("div", {}, [el("dt", {}, bi(r[0])), el("dd", {}, bi(r[1]))]));
    });
    return dl;
  }
  function deadlineText(s) {
    var p = s.split("T"), a = p[0].split("-"), time = p[1] || "23:59";
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return {
      sk: +a[2] + ". " + +a[1] + ". " + a[0] + " o " + time + " (slovenského času)",
      en: +a[2] + " " + months[a[1] - 1] + " " + a[0] + " at " + time + " (Slovak time)"
    };
  }
  function num(n) { return n ? String(n) : ""; }
  var APPLY = { sk: "Prihlásiť sa", en: "Apply" };

  function renderOpportunities(data) {
    var now = nowBratislava(), open = data.opportunities.filter(function (o) { return isOpen(o, now); });
    $$("[data-when]").forEach(function (n) { n.hidden = (n.dataset.when === "open") !== open.length > 0; });
    var list = document.getElementById("opp-list");
    if (list) {
      list.textContent = "";
      open.forEach(function (o) {
        list.appendChild(el("article", { "class": "card", id: o.id }, [
          has(o.type) ? el("p", { "class": "tags" }, el("span", { "class": "tag euro" }, bi(o.type))) : null,
          el("h2", {}, bi(o.title)),
          rows([
            [{ sk: "Termín", en: "Dates" }, o.dates], [{ sk: "Miesto", en: "Place" }, o.place],
            [{ sk: "Organizátor", en: "Organiser" }, o.organiser ? { sk: o.organiser, en: o.organiser } : null],
            [{ sk: "Úloha UpLinku", en: "UpLink’s role" }, o.role],
            [{ sk: "Miesta cez UpLink", en: "Places through UpLink" }, num(o.uplinkPlaces) && { sk: num(o.uplinkPlaces), en: num(o.uplinkPlaces) }],
            [{ sk: "Celkom účastníkov", en: "Total participants" }, num(o.totalPeople) && { sk: num(o.totalPeople), en: num(o.totalPeople) }],
            [{ sk: "Uzávierka", en: "Deadline" }, deadlineText(o.deadline)]
          ]),
          el("p", { "class": "actions" }, [
            el("a", { "class": "btn sun", href: o.applyUrl, rel: "noopener", target: "_blank" }, bi(APPLY)),
            o.detailUrl ? el("a", { "class": "more", href: o.detailUrl }, bi({ sk: "Podrobnosti", en: "Details" })) : null
          ])
        ]));
      });
    }
    var home = document.getElementById("home-open");
    if (home) {
      home.textContent = ""; home.hidden = !open.length;
      open.forEach(function (o) {
        home.appendChild(el("div", { "class": "wrap open-row" }, [
          el("p", {}, [el("b", {}, bi(o.title)), " · ", bi({ sk: "prihlasovanie do " + deadlineText(o.deadline).sk, en: "apply by " + deadlineText(o.deadline).en })]),
          el("a", { "class": "btn sun", href: o.detailUrl || "/opportunities/" }, bi({ sk: "Zobraziť a prihlásiť sa", en: "View and apply" }))
        ]));
      });
    }
    $$("[data-apply]").forEach(function (n) {
      n.hidden = !open.some(function (o) { return o.id === n.dataset.apply; });
    });
    return open.map(function (o) { return o.id; }).join();
  }

  function renderProjects(data) {
    var list = document.getElementById("project-list");
    if (!list) return;
    data.projects.filter(function (p) { return p.published; }).forEach(function (p) {
      var media = null;
      if (p.image) {
        media = el("div", { "class": "feature-media" }, el("img", {
          src: p.image.src, width: p.image.w, height: p.image.h, loading: "lazy",
          alt: p.image.alt.sk, "data-alt-en": p.image.alt.en
        }));
      }
      var scope = p.scope === "local" ? { sk: "Miestna aktivita", en: "Local activity" } : { sk: "Medzinárodná aktivita", en: "International activity" };
      var parts = [p.type, p.dates, p.place].filter(has);
      var meta = { sk: parts.map(function (x) { return x.sk; }).join(" · "), en: parts.map(function (x) { return x.en; }).join(" · ") };
      var text = el("div", { "class": "feature-text" }, [
        el("p", { "class": "tags" }, [el("span", { "class": "tag done" }, bi({ sk: "Uskutočnilo sa", en: "Completed" })), " ", el("span", { "class": "tag plan" }, bi(scope))]),
        el("h2", {}, p.title),
        el("p", { "class": "meta" }, bi(meta)),
        has(p.summary) ? el("p", {}, bi(p.summary)) : null,
        el("p", { "class": "actions" }, [
          p.reportUrl ? el("a", { "class": "btn", href: p.reportUrl }, bi({ sk: "Prečítať celú reportáž", en: "Read the full story" })) : null,
          p.outputUrl ? el("a", { "class": "more", href: p.outputUrl }, bi({ sk: "Výstup", en: "Output" })) : null
        ])
      ]);
      if (p.euFunding) {
        var eu = el("div", { "class": "eu" });
        eu.innerHTML = '<img data-sk src="/images/eu-cofunded-sk.jpg" alt="Spolufinancované Európskou úniou" width="214" height="48"><img data-en src="/images/eu-cofunded-en.jpg" alt="Co-funded by the European Union" width="229" height="48">';
        text.appendChild(eu);
      }
      list.appendChild(el("article", { "class": "feature flip", id: p.id }, [media, text]));
    });
  }

  function renderActivities(data) {
    var box = document.getElementById("activity-list");
    var done = data.activities.filter(function (a) { return a.published; });
    if (!box || !done.length) return;
    done.forEach(function (a) {
      box.appendChild(el("article", { "class": "card" }, [
        rows([
          [{ sk: "Dátum", en: "Date" }, a.date], [{ sk: "Miesto", en: "Place" }, a.place],
          [{ sk: "Úloha UpLinku", en: "UpLink’s role" }, a.role], [{ sk: "Podnet od mladých", en: "Prompted by" }, a.impulse],
          [{ sk: "Výstup", en: "Output" }, a.output], [{ sk: "Zmena po pripomienke", en: "Changed after feedback" }, a.change],
          [{ sk: "Ako je to dnes", en: "Where it stands" }, a.status]
        ]),
        a.reportUrl ? el("p", { "class": "actions" }, el("a", { "class": "more", href: a.reportUrl }, bi({ sk: "Prečítať report", en: "Read the report" }))) : null
      ]));
    });
    document.getElementById("vyskusali").hidden = false;
  }

  /* ---------- menu, kopírovanie, animácie ---------- */
  function menu() {
    var head = document.querySelector("header"), btn = document.querySelector(".menu-btn");
    if (!btn) return;
    function set(open) { head.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); }
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && head.classList.contains("open")) { set(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("header") || e.target.closest("#menu a")) set(false);
    });
  }
  function reveal() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target; t.classList.add("in"); io.unobserve(t);
        setTimeout(function () { t.classList.remove("rv", "in"); }, 900);
      });
    }, { threshold: .08 });
    $$(".feature,.person,.phases>li,.mosaic img").forEach(function (t) {
      if (t.getBoundingClientRect().top < innerHeight * .9) return;
      t.classList.add("rv"); io.observe(t);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var data = window.UL_DATA, state = "";
    if (data) {
      state = renderOpportunities(data);
      renderProjects(data);
      renderActivities(data);
      /* uzávierka platí aj na otvorenej stránke, bez nového zostavenia */
      setInterval(function () {
        var now = nowBratislava();
        var next = data.opportunities.filter(function (o) { return isOpen(o, now); }).map(function (o) { return o.id; }).join();
        if (next !== state) state = renderOpportunities(data);
      }, 30000);
    }
    apply(l);
    menu();
    reveal();
    if (location.hash) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant" });
    }
  });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set]");
    if (b) { switchLang(b.dataset.set); return; }
    var c = e.target.closest("[data-copy]");
    if (c && navigator.clipboard) {
      navigator.clipboard.writeText(c.dataset.copy).then(function () {
        var s = c.parentNode.querySelector(".copied"); s.hidden = false;
        setTimeout(function () { s.hidden = true; }, 2500);
      }, function () {});
    }
  });
})();
