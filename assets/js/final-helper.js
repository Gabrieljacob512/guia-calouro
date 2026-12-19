(() => {
  var form = document.getElementById("final-calc-form");
  var mmInput = document.getElementById("final-mm-input");
  var u1Input = document.getElementById("final-u1-input");
  var u2Input = document.getElementById("final-u2-input");
  var u3Input = document.getElementById("final-u3-input");
  var mediaPanel = document.getElementById("final-mode-media");
  var unidadesPanel = document.getElementById("final-mode-unidades");
  var modeButtons = form ? form.querySelectorAll("[data-calc-mode]") : [];
  var output = document.getElementById("final-calc-output");
  if (!form || !mmInput || !u1Input || !u2Input || !u3Input || !mediaPanel || !unidadesPanel || !output) return;

  var activeMode = "media";

  function parseNota(raw) {
    var txt = String(raw || "").trim().replace(",", ".");
    if (!txt) return null;
    var num = Number(txt);
    return isFinite(num) ? num : NaN;
  }

  function isValidNota(val) {
    return val !== null && !isNaN(val) && val >= 0 && val <= 10;
  }

  function fmt(val, casas) {
    return val.toFixed(casas).replace(".", ",");
  }

  function setMode(mode) {
    activeMode = mode === "unidades" ? "unidades" : "media";
    mediaPanel.hidden = activeMode !== "media";
    unidadesPanel.hidden = activeMode !== "unidades";
    modeButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-calc-mode") === activeMode));
    });
    calcular();
  }

  function calcular() {
    var mm = null;
    var linhas = [];

    if (activeMode === "unidades") {
      var u1 = parseNota(u1Input.value);
      var u2 = parseNota(u2Input.value);
      var u3 = parseNota(u3Input.value);

      if (!isValidNota(u1) || !isValidNota(u2) || !isValidNota(u3)) {
        output.innerHTML = "<p>Preencha as <strong>3 notas das unidades</strong> (valores válidos entre <code>0,0</code> e <code>10,0</code>) para calcular a média parcial e a nota mínima na Prova Final.</p>";
        return;
      }

      mm = (u1 + u2 + u3) / 3;
      linhas.push(
        "<p><strong>Média parcial calculada (M<sub>m</sub>): " + fmt(mm, 2) + "</strong> — (" + fmt(u1, 1) + " + " + fmt(u2, 1) + " + " + fmt(u3, 1) + ") ÷ 3.</p>"
      );
    } else {
      mm = parseNota(mmInput.value);
      if (!isValidNota(mm)) {
        output.innerHTML = "<p>Informe uma <strong>média parcial (M<sub>m</sub>)</strong> válida entre <code>0,0</code> e <code>10,0</code> para calcular quanto precisa na Prova Final.</p>";
        return;
      }
    }

    if (mm >= 7 - 1e-9) {
      linhas.push("<p><strong>Aprovado(a) direto por média!</strong> Com M<sub>m</sub> = <strong>" + fmt(mm, 2) + "</strong> (igual ou maior que 7,0), você não precisa fazer a Prova Final.</p>");
    } else {
      var efExact = (50 - 7 * mm) / 3;
      if (efExact > 10 + 1e-9) {
        var maxMf = (7 * mm + 30) / 10;
        linhas.push(
          "<p><strong>Não atinge 5,0 apenas com a Prova Final:</strong> com M<sub>m</sub> = <strong>" + fmt(mm, 2) + "</strong>, mesmo tirando <strong>10,0</strong> no exame final a média máxima ficaria em <strong>" + fmt(maxMf, 2) + "</strong> (abaixo de 5,0).</p>"
        );
      } else {
        var efMin1 = Math.max(0, Math.ceil(efExact * 10 - 1e-9) / 10);
        var detalheExato = Math.abs(efMin1 - efExact) > 0.005 ? " (valor exato: " + fmt(efExact, 2) + ")" : "";
        linhas.push(
          "<p><strong>Você precisa tirar pelo menos " + fmt(efMin1, 1) + " na Prova Final (E<sub>f</sub>)</strong>" + detalheExato + " para fechar a disciplina com média final <strong>5,0</strong>.</p>" +
          "<p class='card__meta'>Conta pela regra: (7 × " + fmt(mm, 2) + " + 3 × E<sub>f</sub>) ÷ 10 ≥ 5,0.</p>"
        );
      }
    }

    linhas.push("<p class='card__meta'>Lembrete oficial (Regimento Geral UNEB / Res. CONSU nº 966/2013): só faz a Prova Final quem cumpriu pelo menos <strong>75% de frequência</strong> nas aulas.</p>");
    output.innerHTML = linhas.join("");
  }

  modeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setMode(btn.getAttribute("data-calc-mode"));
    });
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    calcular();
  });
  mmInput.addEventListener("input", calcular);
  u1Input.addEventListener("input", calcular);
  u2Input.addEventListener("input", calcular);
  u3Input.addEventListener("input", calcular);
})();
