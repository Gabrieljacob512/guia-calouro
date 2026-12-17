(() => {
  function norm(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  var groups = document.querySelectorAll("[data-filter-group]");
  groups.forEach(function (group) {
    var groupName = group.getAttribute("data-filter-group");
    var items = document.querySelectorAll('[data-filter-target="' + groupName + '"] [data-filter-item]');
    var status = document.querySelector('[data-filter-status="' + groupName + '"]');
    var searchInput = document.querySelector('[data-filter-search="' + groupName + '"]');
    var activeFilters = {};

    function applyFilters() {
      var query = searchInput ? norm(searchInput.value.trim()) : "";
      var visibleCount = 0;

      items.forEach(function (item) {
        var matchAll = true;
        Object.keys(activeFilters).forEach(function (dim) {
          var expected = activeFilters[dim];
          if (expected && expected !== "all") {
            var actual = (item.getAttribute("data-" + dim) || "").split(/\s+/);
            if (actual.indexOf(expected) === -1) matchAll = false;
          }
        });

        if (matchAll && query) {
          if (norm(item.textContent).indexOf(query) === -1) matchAll = false;
        }

        item.hidden = !matchAll;
        if (matchAll) visibleCount += 1;
      });

      if (status) {
        status.textContent = "Mostrando " + visibleCount + " de " + items.length + " itens.";
      }
    }

    var buttons = group.querySelectorAll("[data-filter-dim][data-filter-val]");
    buttons.forEach(function (btn) {
      var dim = btn.getAttribute("data-filter-dim");
      if (btn.getAttribute("aria-pressed") === "true") {
        activeFilters[dim] = btn.getAttribute("data-filter-val");
      }

      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-filter-val");
        activeFilters[dim] = val;
        group.querySelectorAll('[data-filter-dim="' + dim + '"]').forEach(function (peer) {
          peer.setAttribute("aria-pressed", String(peer === btn));
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    applyFilters();
  });
})();
