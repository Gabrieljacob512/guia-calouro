(() => {
  var form = document.getElementById("renda-calc-form");
  var totalInput = document.getElementById("renda-total-input");
  var pessoasInput = document.getElementById("renda-pessoas-input");
  var output = document.getElementById("renda-calc-output");
  if (!form || !totalInput || !pessoasInput || !output) return;

  var sm = parseFloat(form.getAttribute("data-sm-valor") || "1621");
  var halfSm = sm * 0.5;
  var threeSm = sm * 3;
  var oneHalfSm = sm * 1.5;

  function brl(val) {
    return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function calcular() {
    var total = parseFloat(String(totalInput.value).replace(",", "."));
    var pessoas = parseInt(pessoasInput.value, 10);

    if (isNaN(total) || total < 0 || isNaN(pessoas) || pessoas < 1) {
      output.innerHTML = "<p>Informe uma renda familiar bruta válida (igual ou maior que 0) e pelo menos 1 pessoa morando na casa.</p>";
      return;
    }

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
      "<p class='card__meta'>Aviso: cálculo educativo baseado no Salário Mínimo de " + brl(sm) + ". Não substitui a análise socioeconômica oficial da PRAES ou da SEC no edital vigente.</p>"
    ];

    output.innerHTML = linhas.join("");
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    calcular();
  });

  totalInput.addEventListener("input", calcular);
  pessoasInput.addEventListener("input", calcular);
})();
