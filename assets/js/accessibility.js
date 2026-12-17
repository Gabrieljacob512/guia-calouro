(() => {
  var root = document.documentElement;
  var live = document.getElementById("a11y-live");
  var fontButtons = document.querySelectorAll("[data-font-action]");
  var contrastBtn = document.getElementById("btn-high-contrast");

  function announce(msg) {
    if (live) live.textContent = msg;
  }

  function saveItem(key, val) {
    try {
      if (val) localStorage.setItem(key, val);
      else localStorage.removeItem(key);
    } catch (e) {}
  }

  function syncFontUI(scale) {
    var active = scale || "default";
    fontButtons.forEach(function (btn) {
      var val = btn.getAttribute("data-font-action");
      btn.setAttribute("aria-pressed", String(val === active));
    });
  }

  function setFontScale(scale) {
    if (scale === "sm" || scale === "lg") {
      root.dataset.fontScale = scale;
      saveItem("guia-font-scale", scale);
    } else {
      delete root.dataset.fontScale;
      saveItem("guia-font-scale", "");
    }
    syncFontUI(scale);
    var labels = { sm: "Letra reduzida ativada.", default: "Tamanho padrão de letra restaurado.", lg: "Letra ampliada ativada." };
    announce(labels[scale] || labels.default);
  }

  function syncContrastUI() {
    if (!contrastBtn) return;
    var isHigh = root.dataset.contrast === "high";
    contrastBtn.setAttribute("aria-pressed", String(isHigh));
  }

  function toggleContrast() {
    var isHigh = root.dataset.contrast === "high";
    if (isHigh) {
      delete root.dataset.contrast;
      saveItem("guia-contrast", "");
      announce("Tema claro padrão ativado.");
    } else {
      root.dataset.contrast = "high";
      saveItem("guia-contrast", "high");
      announce("Modo Alto Contraste ativado.");
    }
    syncContrastUI();
  }

  fontButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setFontScale(btn.getAttribute("data-font-action"));
    });
  });

  if (contrastBtn) {
    contrastBtn.addEventListener("click", toggleContrast);
  }

  syncFontUI(root.dataset.fontScale || "default");
  syncContrastUI();
})();
