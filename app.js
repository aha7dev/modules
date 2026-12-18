(function () {
  var app = document.getElementById("app");
  var NS = "http://www.w3.org/2000/svg";

  function el(tag, cls, text, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    return e;
  }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function list(tag, items) { var l = el(tag); items.forEach(function (t) { l.appendChild(el("li", "", t)); }); return l; }
  function fmtDate(s) {
    var p = (s || "").split("-");
    if (p.length !== 3) return s || "";
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function icon(m) {
    if (m.icon) return el("img", "icon", "", { src: m.icon, alt: "" });
    return el("div", "tile", m.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 1).toUpperCase());
  }
  function logo() {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "logo"); s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(NS, "path");
    p.setAttribute("d", "M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3-5a9 9 0 0 0 6-8a3 3 0 0 0-3-3a9 9 0 0 0-8 6a6 6 0 0 0-5 3M7 14a6 6 0 0 0-3 6a6 6 0 0 0 6-3M14 9a1 1 0 1 0 2 0a1 1 0 1 0-2 0");
    s.appendChild(p); return s;
  }
  function metaLine(v) { return [fmtDate(v.date), v.size].filter(Boolean).join("  |  "); }
  function hashLine(v) {
    if (!v.sha256) return null;
    var h = el("p", "hash", "SHA-256 "); h.appendChild(el("span", "", v.sha256)); return h;
  }

  /* header and footer */
  var head = document.getElementById("head");
  var brand = el("a", "brand", "", { href: "#" });
  add(brand, logo(), el("span", "", SITE.name));
  var pills = el("nav", "pills");
  SITE.links.forEach(function (l) { pills.appendChild(el("a", "pill", l.text, { href: l.url })); });
  add(head, brand, pills);
  var foot = document.getElementById("foot");
  add(foot, el("p", "", SITE.footer), el("p", "", "\u00A9 " + new Date().getFullYear() + " " + SITE.name));

  /* home */
  function home() {
    document.title = SITE.name + " - Android modules";
    var w = el("div");
    add(w, el("h1", "", "Android modules"), el("p", "sub", SITE.tagline));
    var search = el("input", "search", "", { type: "search", placeholder: "Search modules", "aria-label": "Search modules" });
    var box = el("div", "list");
    function draw() {
      var q = search.value.trim().toLowerCase();
      box.textContent = "";
      var shown = MODULES.filter(function (m) { return !q || (m.name + " " + m.summary).toLowerCase().indexOf(q) > -1; });
      if (!shown.length) { box.appendChild(el("p", "empty", "No modules found.")); return; }
      shown.forEach(function (m) {
        var r = el("a", "row", "", { href: "#" + m.id });
        var t = el("div", "txt");
        add(t, el("div", "name", m.name), el("div", "desc", m.summary));
        add(r, icon(m), t);
        box.appendChild(r);
      });
    }
    search.addEventListener("input", draw);
    draw();
    return add(w, search, box);
  }

  /* module page */
  function detail(m) {
    document.title = m.name + " - " + SITE.name;
    var vs = m.versions || [], latest = vs[0];
    var w = el("div");
    add(w, el("a", "back", "All modules", { href: "#" }));
    add(w, add(el("div", "head big"), icon(m), el("h1", "", m.name)));
    var chips = el("div", "chips");
    [m.requires, latest && ("Latest: v" + latest.version)].forEach(function (c) { if (c) chips.appendChild(el("span", "chip", c)); });
    add(w, chips);
    (m.description || []).forEach(function (p) { w.appendChild(el("p", "", p)); });
    if (latest) add(w, el("a", "btn", "Download", { href: "#", "data-jump": "dl" }));

    if (m.features) add(w, el("h2", "", "What it does"), list("ul", m.features));

    if (m.screenshots) {
      w.appendChild(el("h2", "", "Screenshots"));
      var row = el("div", "shots");
      m.screenshots.forEach(function (s) {
        var c = el("div", "shot"), dl = el("dl");
        (s.items || []).forEach(function (it) { add(dl, el("dt", "", it[0]), el("dd", "", it[1])); });
        add(c, el("img", "", "", { src: s.src, alt: s.title, loading: "lazy" }), el("h3", "", s.title), dl);
        row.appendChild(c);
      });
      w.appendChild(row);
    }
    if (m.notes) { var n = el("div", "note"); n.appendChild(list("ul", m.notes)); w.appendChild(n); }
    add(w, el("h2", "", "How to install"), list("ol", m.install || DEFAULT_INSTALL));

    if (latest) {
      var box = el("section", "dl", "", { id: "dl" });
      add(box, el("h2", "", "Download"));
      var top = el("div", "dltop");
      var info = el("div");
      add(info, el("div", "vbig", "Version " + latest.version), el("div", "vmeta", metaLine(latest)));
      add(top, info, el("a", "btn", "Download zip", { href: latest.file, download: "" }));
      box.appendChild(top);
      if (latest.changes && latest.changes.length) add(box, el("h3", "", "What's new"), list("ul", latest.changes));
      add(box, hashLine(latest));
      w.appendChild(box);

      w.appendChild(el("h2", "", "All versions"));
      var vl = el("div", "list");
      vs.forEach(function (v, i) {
        var r = el("div", "vrow");
        var t = el("div", "vtop");
        var left = el("div");
        var name = el("div", "vname", "Version " + v.version);
        if (i === 0) name.appendChild(el("span", "badge", "Latest"));
        add(left, name, el("div", "vmeta", metaLine(v)));
        add(t, left, el("a", "dlink", "Download", { href: v.file, download: "" }));
        r.appendChild(t);
        if ((v.changes && v.changes.length) || v.sha256) {
          var d = el("details");
          d.appendChild(el("summary", "", "Details"));
          if (v.changes && v.changes.length) d.appendChild(list("ul", v.changes));
          add(d, hashLine(v));
          r.appendChild(d);
        }
        vl.appendChild(r);
      });
      w.appendChild(vl);
    }
    return w;
  }

  function route() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    var m = MODULES.filter(function (x) { return x.id === id; })[0];
    app.textContent = "";
    app.appendChild(m ? detail(m) : home());
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-jump]");
    if (a) { e.preventDefault(); document.getElementById(a.getAttribute("data-jump")).scrollIntoView({ behavior: "smooth" }); }
  });
  window.addEventListener("hashchange", route);
  route();
})();
