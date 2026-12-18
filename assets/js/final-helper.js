(() => {
  var form = document.getElementById("final-calc-form");
  var mmInput = document.getElementById("final-mm-input");
  var efInput = document.getElementById("final-ef-input");
  var output = document.getElementById("final-calc-output");
  if (!form || !mmInput || !efInput || !output) return;

  function parseNota(raw) {
    var txt = String(raw || "").trim().replace(",", ".");
    if (!txt) return null;
    var num = Number(txt);
    return isFinite(num) ? num : NaN;
  }

  function fmt(val, casas) {
    return val.toFixed(casas).replace(".", ",");
  }

  function calcular() {
    var mm = parseNota(mmInput.value);
    if (mm === null || isNaN(mm) || mm < 0 || mm > 10) {
      output.innerHTML = "<p>Informe uma <strong>média parcial (M<sub>m</sub>)</strong> válida entre <code>0,0</code> e <code>10,0</code> para calcular quanto precisa na Prova Final.</p>";
      return;
    }

    var linhas = [];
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

    var ef = parseNota(efInput.value);
    if (ef !== null) {
      if (isNaN(ef) || ef < 0 || ef > 10) {
        linhas.push("<p><strong>Simulação:</strong> digite uma nota de Prova Final válida entre <code>0,0</code> e <code>10,0</code>.</p>");
      } else {
        var mf = (7 * mm + 3 * ef) / 10;
        var passou = mf >= 5 - 1e-9;
        linhas.push(
          "<p><strong>Simulação com E<sub>f</sub> = " + fmt(ef, 1) + ":</strong> Média Final (M<sub>f</sub>) = <strong>" + fmt(mf, 2) + "</strong> — " +
          (passou ? "<strong>Aprovado(a) na Final (≥ 5,0).</strong>" : "<strong>Abaixo da média final 5,0</strong> (faltam " + fmt(5 - mf, 2) + " na média final).") + "</p>"
        );
      }
    }

    linhas.push("<p class='card__meta'>Lembrete oficial (Regimento Geral UNEB / Res. CONSU nº 966/2013): só faz a Prova Final quem cumpriu pelo menos <strong>75% de frequência</strong> nas aulas.</p>");
    output.innerHTML = linhas.join("");
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    calcular();
  });
  mmInput.addEventListener("input", calcular);
  efInput.addEventListener("input", calcular);
})();
