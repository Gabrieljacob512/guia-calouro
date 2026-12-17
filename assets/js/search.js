(() => {
  var input = document.getElementById("home-search-input");
  var list = document.getElementById("home-search-results");
  var status = document.getElementById("home-search-status");
  if (!input || !list || !status) return;

  function norm(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function renderResults(queryRaw) {
    var index = Array.isArray(window.GUIA_SEARCH_INDEX) ? window.GUIA_SEARCH_INDEX : [];
    var q = norm(queryRaw.trim());
    list.innerHTML = "";

    if (q.length < 2) {
      list.hidden = true;
      status.textContent = q.length ? "Digite pelo menos 2 letras para buscar." : "";
      return;
    }

    var terms = q.split(/\s+/).filter(Boolean);
    var hits = index.filter(function (entry) {
      var haystack = norm(entry.title + " " + entry.category + " " + entry.keywords + " " + entry.summary);
      return terms.every(function (t) { return haystack.indexOf(t) !== -1; });
    }).slice(0, 8);

    if (!hits.length) {
      list.hidden = true;
      status.textContent = 'Nenhum resultado para "' + queryRaw.trim() + '". Tente termos como Sagres, Mais Futuro, PPGMSB, NUPE ou NAI.';
      return;
    }

    hits.forEach(function (entry) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = entry.url;
      link.textContent = entry.title;
      var meta = document.createElement("div");
      meta.className = "card__meta";
      meta.textContent = entry.category + " — " + entry.summary;
      li.appendChild(link);
      li.appendChild(meta);
      list.appendChild(li);
    });

    list.hidden = false;
    status.textContent = hits.length + " resultado(s) encontrado(s).";
  }

  input.addEventListener("input", function () {
    renderResults(input.value);
  });
})();
