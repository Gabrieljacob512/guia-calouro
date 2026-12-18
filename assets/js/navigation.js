(() => {
  var toggleBtn = document.getElementById("menu-toggle-btn");
  var menuList = document.getElementById("menu-principal-lista");

  if (toggleBtn && menuList) {
    function setMenu(open) {
      toggleBtn.setAttribute("aria-expanded", String(open));
      menuList.classList.toggle("is-open", open);
    }

    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenu(!expanded);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggleBtn.focus();
      }
    });
  }

  var groupBtns = document.querySelectorAll(".primary-nav__label");
  groupBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.parentElement;
      var open = !li.classList.contains("is-open");
      groupBtns.forEach(function (b) {
        b.parentElement.classList.remove("is-open");
        b.setAttribute("aria-expanded", "false");
      });
      li.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".primary-nav__group")) {
      groupBtns.forEach(function (b) {
        b.parentElement.classList.remove("is-open");
        b.setAttribute("aria-expanded", "false");
      });
    }
  });

  var stepBoxes = document.querySelectorAll("[data-step-key]");
  var resetBtn = document.getElementById("reset-steps-btn");
  var progressLive = document.getElementById("steps-progress-live");

  if (stepBoxes.length) {
    function readSaved() {
      try {
        return JSON.parse(localStorage.getItem("guia-primeiros-passos") || "{}");
      } catch (e) {
        return {};
      }
    }

    function writeSaved(obj) {
      try {
        localStorage.setItem("guia-primeiros-passos", JSON.stringify(obj));
      } catch (e) {}
    }

    function updateProgress() {
      var done = 0;
      stepBoxes.forEach(function (box) {
        if (box.checked) done += 1;
      });
      if (progressLive) {
        progressLive.textContent = done + " de " + stepBoxes.length + " passos marcados neste aparelho.";
      }
    }

    var state = readSaved();
    stepBoxes.forEach(function (box) {
      var key = box.getAttribute("data-step-key");
      box.checked = Boolean(state[key]);
      box.addEventListener("change", function () {
        state[key] = box.checked;
        writeSaved(state);
        updateProgress();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        stepBoxes.forEach(function (box) { box.checked = false; });
        state = {};
        writeSaved(state);
        updateProgress();
      });
    }

    var printBtn = document.getElementById("print-steps-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    updateProgress();
  }
})();
