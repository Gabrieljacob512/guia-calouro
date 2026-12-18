(() => {
  var ORDER = {
    "index.html": 0,
    "campus-ii.html": 1,
    "vida-academica.html": 2,
    "aulas-online.html": 3,
    "nupe.html": 4,
    "nais-inclusao.html": 5,
    "beneficios.html": 6,
    "assistencia-estudantil.html": 7,
    "pos-graduacao.html": 8,
    "portais-e-contatos.html": 9
  };

  function fileFromUrl(href) {
    try {
      var clean = String(href || "").split("#")[0].split("?")[0];
      var parts = clean.split("/").filter(Boolean);
      var last = parts.length ? parts[parts.length - 1] : "index.html";
      return last.indexOf(".html") !== -1 ? last : "index.html";
    } catch (e) {
      return "index.html";
    }
  }

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currentFile = fileFromUrl(window.location.pathname || "index.html");
  var navigating = false;

  window.addEventListener("pageshow", function () {
    delete root.dataset.pageLeave;
    navigating = false;
  });

  document.addEventListener("click", function (ev) {
    if (navigating || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
      return;
    }

    var link = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!link) return;

    var rawHref = link.getAttribute("href");
    if (!rawHref || rawHref.charAt(0) === "#" || link.hasAttribute("download")) return;
    if (link.target && link.target !== "_self") return;
    if (/^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

    // Ignorar links externos em protocolo http(s)
    if (/^https?:/i.test(rawHref)) {
      try {
        var parsed = new URL(rawHref, window.location.href);
        if (parsed.origin !== window.location.origin) return;
      } catch (e) {
        return;
      }
    }

    var targetFile = fileFromUrl(rawHref);
    if (!Object.prototype.hasOwnProperty.call(ORDER, targetFile)) return;
    if (targetFile === currentFile && rawHref.indexOf("#") !== -1) return;

    var curIdx = Object.prototype.hasOwnProperty.call(ORDER, currentFile) ? ORDER[currentFile] : 0;
    var nextIdx = ORDER[targetFile];
    var dir = nextIdx >= curIdx ? "forward" : "backward";

    try {
      sessionStorage.setItem("guia-nav-dir", dir);
    } catch (e) {}

    if (reduceMotion) return;

    ev.preventDefault();
    navigating = true;
    root.dataset.pageLeave = dir;

    window.setTimeout(function () {
      window.location.href = rawHref;
    }, 200);
  });
})();
