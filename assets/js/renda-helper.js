(() => {
  var form = document.getElementById("renda-calc-form");
  var totalInput = document.getElementById("renda-total-input");
  var pessoasInput = document.getElementById("renda-pessoas-input");
  var smInput = document.getElementById("renda-sm-input");
  var output = document.getElementById("renda-calc-output");
  if (!form || !totalInput || !pessoasInput || !smInput || !output) return;

  function parseDecimal(raw) {
    var cleaned = String(raw || "").trim().replace(/\s+/g, "");
    if (!cleaned) return NaN;
    if (cleaned.indexOf(",") !== -1 && cleaned.indexOf(".") !== -1) {
      cleaned = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      cleaned = cleaned.replace(",", ".");
    }
    return parseFloat(cleaned);
  }

  function brl(val) {
    return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function calcular() {
    var total = parseDecimal(totalInput.value);
    var pessoas = parseInt(pessoasInput.value, 10);
    var sm = parseDecimal(smInput.value);

    if (isNaN(total) || total < 0 || isNaN(pessoas) || pessoas < 1 || isNaN(sm) || sm <= 0) {
      output.innerHTML = "<p>Informe uma renda familiar bruta válida (igual ou maior que 0), pelo menos 1 pessoa morando na casa e o valor do Salário Mínimo vigente (maior que 0).</p>";
      return;
    }

    var halfSm = sm * 0.5;
    var threeSm = sm * 3;
    var oneHalfSm = sm * 1.5;

    var perCapita = total / pessoas;
    var atendeMaisFuturo = perCapita <= halfSm && total <= threeSm;
    var atendeParental = perCapita <= halfSm;
    var atendeCasa = perCapita <= oneHalfSm;

    var linhas = [
      "<p><strong>Renda estimada por pessoa (per capita):</strong> " + brl(perCapita) + "</p>",
      "<ul>",
      "<li><strong>Mais Futuro e Auxílio Parental (limite de 1/2 salário mínimo por pessoa = " + brl(halfSm) + "):</strong> " +
        (atendeParental ? "Dentro da faixa por pessoa." : "Acima da faixa de 1/2 salário mínimo.") +
        (atendeParental && !atendeMaisFuturo ? " Atenção: no Mais Futuro a renda familiar total também não pode passar de " + brl(threeSm) + " (3 salários mínimos)." : "") +
      "</li>",
      "<li><strong>Casa de Estudantes / Residência UNEB (limite de 1,5 salário mínimo por pessoa = " + brl(oneHalfSm) + "):</strong> " +
        (atendeCasa ? "Dentro da faixa de renda máxima." : "Acima da faixa de 1,5 salário mínimo.") +
      "</li>",
      "</ul>",
      "<p class='card__meta'>Aviso: cálculo educativo baseado no Salário Mínimo informado (" + brl(sm) + "). Não substitui a análise socioeconômica oficial da PRAES ou da SEC no edital vigente.</p>"
    ];

    output.innerHTML = linhas.join("");
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    calcular();
  });

  totalInput.addEventListener("input", calcular);
  pessoasInput.addEventListener("input", calcular);
  smInput.addEventListener("input", calcular);
})();
