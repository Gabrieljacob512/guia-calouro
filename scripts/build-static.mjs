import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CHECK_ONLY = process.argv.includes("--check");

const HTML_FILES = [
  "index.html",
  "campus-ii.html",
  "vida-academica.html",
  "aulas-online.html",
  "nupe.html",
  "nais-inclusao.html",
  "beneficios.html",
  "assistencia-estudantil.html",
  "pos-graduacao.html",
  "portais-e-contatos.html",
  "404.html",
];

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function externalIconSvg() {
  return '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
}

function renderHeader(headerTpl, filename) {
  if (filename === "404.html") return headerTpl.trim();
  const re = new RegExp(`(<a\\s+class="primary-nav__link"\\s+href="${filename.replace(".", "\\.")}"[^>]*)(>)`, "g");
  return headerTpl.replace(re, '$1 aria-current="page"$2').trim();
}

function renderDepartamentosCards(deptData) {
  return (
    '<div class="grid-3">\n' +
    deptData.departamentos
      .map((d) => {
        const cursosHtml = d.cursos
          .map(
            (c) =>
              `<li><strong><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.nome)}</a></strong> (${esc(c.grau)} · ${esc(c.turno)} · ${esc(c.duracao)})</li>`
          )
          .join("\n        ");
        return `  <article class="card" id="${esc(d.id)}" data-filter-item data-depto="${esc(d.id)}">
    <h3>${esc(d.sigla)} — ${esc(d.nome)}</h3>
    <p>${esc(d.resumo)}</p>
    <h4>Cursos de Graduação</h4>
    <ul>
      ${cursosHtml}
    </ul>
    <p class="card__meta"><strong>TI local:</strong> ${esc(d.ti_contato)}<br><strong>Protocolo:</strong> ${esc(d.protocolo_email)}</p>
    <div class="callout">
      <p class="callout__title">Aviso sobre o site oficial deste departamento</p>
      <p>${esc(d.alerta_portal)}</p>
    </div>
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(d.portal_url)}" target="_blank" rel="noopener noreferrer">Site oficial do ${esc(d.sigla)} ${externalIconSvg()}</a>
      <a class="btn btn--outline" href="${esc(d.estrutura_url)}" target="_blank" rel="noopener noreferrer">Contatos e Setores ${externalIconSvg()}</a>
    </div>
  </article>`;
      })
      .join("\n") +
    "\n</div>"
  );
}

function renderBibliotecaTransporte(deptData) {
  const b = deptData.biblioteca;
  const t = deptData.campus.transporte;
  return `<div class="grid-2">
  <article class="card">
    <h3>${esc(b.nome)}</h3>
    <p><strong>Horário:</strong> ${esc(b.horario)}</p>
    <p>${esc(b.regras)}</p>
    <p class="card__meta"><strong>Contatos locais:</strong> ${esc(b.contatos)}</p>
    <div class="callout callout--info">
      <p class="callout__title">Atenção na página de cadastro</p>
      <p>${esc(b.alerta)}</p>
    </div>
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(b.portal_url)}" target="_blank" rel="noopener noreferrer">Cadastro da Biblioteca (Quiz) ${externalIconSvg()}</a>
      <a class="btn btn--outline" href="${esc(b.pergamum_url)}" target="_blank" rel="noopener noreferrer">Pergamum Web ${externalIconSvg()}</a>
      <a class="btn btn--outline" href="${esc(b.minha_biblioteca_url)}" target="_blank" rel="noopener noreferrer">Minha Biblioteca ${externalIconSvg()}</a>
    </div>
  </article>
  <article class="card card--terracotta" id="transporte">
    <h3>Ônibus e Meia-Passagem em Alagoinhas</h3>
    <p><strong>Linhas até o campus:</strong> ${esc(t.linhas)}</p>
    <p><strong>Cartão estudantil:</strong> ${esc(t.cartao)}</p>
    <p><strong>Domingos e feriados:</strong> ${esc(t.tarifa_zero)}</p>
    <div class="card__actions">
      <a class="btn btn--secondary" href="mailto:meiapassagem@uneb.br">E-mail Meia-Passagem UNEB</a>
      <a class="btn btn--outline" href="https://www.alagoinhas.ba.gov.br/index.php/cartao-estudantil-no-transporte-coletivo-e-retomado-em-alagoinhas/" target="_blank" rel="noopener noreferrer">Regras SMTT Alagoinhas ${externalIconSvg()}</a>
    </div>
  </article>
</div>`;
}

function renderCalendario2027(calData) {
  const rows = calData.marcos_2027
    .map(
      (m) => `      <tr>
        <th scope="row">${esc(m.marco)}</th>
        <td>${esc(m.semestre_2027_1)}</td>
        <td>${esc(m.semestre_2027_2)}</td>
      </tr>`
    )
    .join("\n");
  return `<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th scope="col">Marco Acadêmico (Res. CONSEPE nº 2.337/2026)</th>
        <th scope="col">Semestre 2027.1</th>
        <th scope="col">Semestre 2027.2</th>
      </tr>
    </thead>
    <tbody>
${rows}
    </tbody>
  </table>
</div>`;
}

function renderNupeCards(deptData) {
  return (
    '<div class="grid-3">\n' +
    deptData.departamentos
      .map((d) => {
        const alertaHtml = d.nupe_alerta
          ? `<div class="callout"><p class="callout__title">Atenção editorial</p><p>${esc(d.nupe_alerta)}</p></div>`
          : "";
        return `  <article class="card">
    <h3>NUPE — ${esc(d.sigla)}</h3>
    <p>${esc(d.nupe_coord)}</p>
    ${alertaHtml}
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(d.nupe_url)}" target="_blank" rel="noopener noreferrer">Portal do NUPE ${esc(d.sigla)} ${externalIconSvg()}</a>
    </div>
  </article>`;
      })
      .join("\n") +
    "\n</div>"
  );
}

function renderNaisCards(deptData) {
  return (
    '<div class="grid-3">\n' +
    deptData.departamentos
      .map(
        (d) => `  <article class="card">
    <h3>NAI — ${esc(d.sigla)}</h3>
    <p>Atendimento acessível para discentes do ${esc(d.nome)}.</p>
    <p><strong>E-mail oficial:</strong> <a href="mailto:${esc(d.nai_email)}">${esc(d.nai_email)}</a></p>
  </article>`
      )
      .join("\n") +
    "\n</div>"
  );
}

function renderBeneficiosSelosLegenda(benData) {
  return (
    '<div class="grid-2">\n' +
    benData.selos
      .map(
        (s) => `  <div class="card">
    <span class="badge ${esc(s.classe)}">${esc(s.titulo)}</span>
    <p>${esc(s.descricao)}</p>
  </div>`
      )
      .join("\n") +
    "\n</div>"
  );
}

function renderBeneficiosLista(benData) {
  const badgeMap = Object.fromEntries(benData.selos.map((s) => [s.id, s.classe]));
  const subMap = Object.fromEntries(benData.subcategorias.map((s) => [s.id, s.titulo]));
  return (
    '<div class="grid-2">\n' +
    benData.itens
      .map((item) => {
        const badgeClass = badgeMap[item.selo] || "badge--eligible";
        const subTitle = subMap[item.subcategoria] || item.subcategoria;
        return `  <article class="card" id="${esc(item.id)}" data-filter-item data-subcat="${esc(item.subcategoria)}" data-selo="${esc(item.selo)}">
    <span class="badge ${esc(badgeClass)}">${esc(item.selo_label)}</span>
    <h3>${esc(item.titulo)}</h3>
    <p class="card__meta">Subcategoria: ${esc(subTitle)}</p>
    <p>${esc(item.resumo)}</p>
    <details class="accordion">
      <summary>Como ativar e observações importantes</summary>
      <div class="accordion__body">
        <p><strong>Como funciona:</strong> ${esc(item.como_ativar)}</p>
        <p><strong>Atenção:</strong> ${esc(item.observacao)}</p>
      </div>
    </details>
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.rotulo_botao)} ${externalIconSvg()}</a>
    </div>
  </article>`;
      })
      .join("\n") +
    "\n</div>"
  );
}

function renderAssistenciaProgramas(assData) {
  const alertsHtml =
    '<div class="callout">\n  <p class="callout__title">Transparência antes de solicitar (Campus II — Alagoinhas)</p>\n  <ul>\n' +
    assData.alertas_transparencia.map((a) => `    <li>${esc(a)}</li>`).join("\n") +
    "\n  </ul>\n</div>";

  const cardsHtml =
    '<div class="grid-2">\n' +
    assData.programas
      .map(
        (p) => `  <article class="card" id="${esc(p.id)}">
    <h3>${esc(p.titulo)}</h3>
    <p class="card__meta">${esc(p.orgao)}</p>
    <p><strong>Benefício / valor:</strong> ${esc(p.valor)}</p>
    <p><strong>Critério de renda:</strong> ${esc(p.renda_maxima)}</p>
    <details class="accordion">
      <summary>Requisitos e como solicitar</summary>
      <div class="accordion__body">
        <p><strong>Critérios:</strong> ${esc(p.criterios)}</p>
        <p><strong>Como solicitar:</strong> ${esc(p.como_solicitar)}</p>
      </div>
    </details>
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.rotulo_botao)} ${externalIconSvg()}</a>
    </div>
  </article>`
      )
      .join("\n") +
    "\n</div>";

  const matrixRows = assData.matriz_acumulacao
    .map(
      (r) => `      <tr>
        <td>${esc(r.programa_a)}</td>
        <td>${esc(r.programa_b)}</td>
        <td><strong>${esc(r.situacao)}</strong></td>
      </tr>`
    )
    .join("\n");

  const matrixHtml = `<section class="section" id="matriz-acumulo">
  <h2>O que pode acumular com o quê?</h2>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th scope="col">Auxílio / Bolsa Principal</th>
          <th scope="col">Outro Auxílio ou Bolsa</th>
          <th scope="col">Situação</th>
        </tr>
      </thead>
      <tbody>
${matrixRows}
      </tbody>
    </table>
  </div>
</section>`;

  return `${alertsHtml}\n${cardsHtml}\n${matrixHtml}`;
}

function renderPosProgramas(posData) {
  const rows = posData.programas
    .map(
      (p) => `      <tr>
        <th scope="row">${esc(p.sigla)} — ${esc(p.nome)}</th>
        <td>${esc(p.departamento)}</td>
        <td>${esc(p.nivel)}</td>
        <td>${p.tem_doutorado ? "<strong>Sim (Mestrado e Doutorado)</strong>" : "Não"}</td>
        <td>${esc(p.capes)}</td>
      </tr>`
    )
    .join("\n");

  const tableHtml = `<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th scope="col">Programa</th>
        <th scope="col">Departamento</th>
        <th scope="col">Nível Ofertado</th>
        <th scope="col">Tem Doutorado?</th>
        <th scope="col">Conceito</th>
      </tr>
    </thead>
    <tbody>
${rows}
    </tbody>
  </table>
</div>`;

  const cards =
    '<div class="grid-2">\n' +
    posData.programas
      .map((p) => {
        const deptoKey = p.departamento.toLowerCase().includes("dcet")
          ? "dcet-ii"
          : p.departamento.toLowerCase().includes("dedc")
          ? "dedc-ii"
          : "dllartes-ii";
        const logoHtml = p.logo
          ? `\n    <div class="section-logo-row"><img class="official-logo official-logo--compact" src="${esc(p.logo.src)}" width="${p.logo.w}" height="${p.logo.h}" loading="lazy" decoding="async" alt="${esc(p.logo.alt)}"></div>`
          : "";
        return `  <article class="card" id="${esc(p.id)}" data-filter-item data-depto="${deptoKey}" data-tipo="${esc(p.tipo)}">${logoHtml}
    <span class="badge ${p.tem_doutorado ? "badge--official" : "badge--eligible"}">${esc(p.nivel)}</span>
    <h3>${esc(p.sigla)} — ${esc(p.nome)}</h3>
    <p class="card__meta">${esc(p.departamento)} · ${esc(p.duracao_creditos)} · ${esc(p.capes)}</p>
    <p>${esc(p.descricao)}</p>
    <p><strong>Seleção:</strong> ${esc(p.selecao)}<br><strong>Contato:</strong> ${esc(p.contato)}</p>
    <div class="callout callout--info">
      <p class="callout__title">Nota importante</p>
      <p>${esc(p.alerta)}</p>
    </div>
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Portal do ${esc(p.sigla)} ${externalIconSvg()}</a>
      <a class="btn btn--outline" href="${esc(p.url_selecao)}" target="_blank" rel="noopener noreferrer">Seleção / Editais ${externalIconSvg()}</a>
    </div>
  </article>`;
      })
      .join("\n") +
    "\n</div>";

  return `${tableHtml}\n${cards}`;
}

function renderPortaisLista(portaisData) {
  return (
    '<div class="grid-2">\n' +
    portaisData.portais
      .map(
        (p) => `  <article class="official-access-card" id="portal-${esc(p.id)}" data-filter-item data-cat="${esc(p.categoria)}">
    <span class="official-access-card__eyebrow">${esc(p.categoria_label)}</span>
    <h3>${esc(p.nome)}</h3>
    <p>${esc(p.descricao)}</p>
    <p class="card__meta"><strong>Acesso / login:</strong> ${esc(p.login)}</p>
    <div class="card__actions">
      <a class="btn btn--primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.rotulo)} ${externalIconSvg()}</a>
    </div>
  </article>`
      )
      .join("\n") +
    "\n</div>"
  );
}

function renderGlossarioLista(portaisData) {
  return (
    '<dl class="glossary-list">\n' +
    portaisData.glossario
      .map(
        (g) => `  <div class="glossary-item" data-filter-item>
    <dt>${esc(g.sigla)}</dt>
    <dd>${esc(g.significado)}</dd>
  </div>`
      )
      .join("\n") +
    "\n</dl>"
  );
}

function buildSearchIndex(deptData, benData, assData, posData, portaisData) {
  const entries = [
    { title: "Início e Primeiros 5 Passos", category: "Página principal", url: "index.html", keywords: "inicio guia calouro 5 passos busca parabens boas-vindas vestibular sisu semana integracao imprimir checklist", summary: "Boas-vindas, parabenização e roteiro inicial de 5 passos para começar na UNEB Campus II sem confusão." },
    { title: "Campus II — Departamentos, Cursos, Biblioteca e Ônibus", category: "Campus II", url: "campus-ii.html", keywords: "alagoinhas br-110 dcet dedc dllartes biblioteca carlos drummond pergamum onibus 5135 06 all card kim tarifa zero", summary: "Os 3 departamentos, 11 cursos de graduação, biblioteca e transporte em Alagoinhas." },
    { title: "Vida Acadêmica, Sagres, Prova Final, Lattes e ACC", category: "Vida Acadêmica", url: "vida-academica.html", keywords: "sagres matricula grade curricular pre-requisito fluxograma acc extensao 10% trancamento frequencia 75 media 7 prova final exame final lattes cnpq certificados sei calendario 2027 cps", summary: "Como montar a grade, cálculo da Prova Final, dicas de certificados ACC, Currículo Lattes e calendário 2027." },
    { title: "Calculadora da Prova Final (Exame Final UNEB)", category: "Vida Acadêmica", url: "vida-academica.html#notas-faltas", keywords: "prova final exame final calculo calculadora nota media 5 7 formula mm ef mf quanto preciso tirar", summary: "Descubra quanto precisa tirar na prova final usando a fórmula oficial (7×Mm + 3×Ef)/10 ≥ 5." },
    { title: "Currículo Lattes (CNPq) e Dicas de Certificados ACC", category: "Vida Acadêmica", url: "vida-academica.html#curriculo-lattes", keywords: "curriculo lattes cnpq cadastro certificados acc guardar pasta onedrive colegiado", summary: "Passo a passo para criar o Lattes no 1º semestre e organizar certificados para entregar na ACC." },
    { title: "Aulas Online (Salas UNEAD, AVA Moodle, CLOn e Teams)", category: "Aulas Online", url: "aulas-online.html", keywords: "aulas online avate moodle unead clon cursos livres teams portal 365 letramento digital senha 12345 Aa", summary: "Todos os acessos oficiais de aulas virtuais, senhas iniciais e aviso de segurança do AVA." },
    { title: "NUPE — Núcleo de Pesquisa e Extensão", category: "Pesquisa e Extensão", url: "nupe.html", keywords: "nupe iniciacao cientifica picin pibic sonic sisproex proiex sge spgu ppg proex pesquisa extensao", summary: "O que é o NUPE, como conseguir bolsas e links diretos por departamento." },
    { title: "NAIs, SAIN, Apoio Psicossocial, Anti-Trote e Ouvidoria", category: "Inclusão e Apoio", url: "nais-inclusao.html", keywords: "nai nais sain acessibilidade inclusao pcd tea tdah dislexia monitor apoiador prosain emae dois altos cvv 188 ouvidoria trote denuncia assedio acolhimento nome social resolucao 1094 ouvidoria mulher", summary: "Apoio à inclusão (Res. 1.700/2025), saúde mental, combate ao trote, Nome Social e ouvidoria." },
    { title: "Recepção Segura, Combate ao Trote, Nome Social e Ouvidoria", category: "Inclusão e Apoio", url: "nais-inclusao.html#apoio-psicossocial", keywords: "trote denuncia recepcao acolhimento nome social resolucao 1094 identidade genero ouvidoria mulher tag oge assedio", summary: "Canais oficiais contra trote abusivo e assédio, Ouvidoria e como solicitar o Nome Social na UNEB." },
    { title: "Benefícios com Vínculo UNEB (Microsoft, Azure, Dev, Design e Descontos)", category: "Benefícios", url: "beneficios.html", keywords: "email uneb portal 365 windows azure github student jetbrains gemini google ai figma notion autodesk capes cafe spotify youtube apple dne id jovem", summary: "Subcategorias de benefícios com 4 selos verificados e passo a passo via Sagres." },
    { title: "Assistência Estudantil, Casas de Estudantes e Mais Futuro", category: "Assistência e Moradia", url: "assistencia-estudantil.html", keywords: "praes sisba residencia casa de estudantes moradia renda per capita mais futuro 400 800 parental afirmativa proaf emergencial pibid monitoria ru bar", summary: "Critérios exatos de renda, Casas de Estudantes, Mais Futuro e matriz de acúmulo." },
    { title: "Pós-Graduação no Campus II (PPGMSB, Pós-Crítica e mais)", category: "Pós-Graduação", url: "pos-graduacao.html", keywords: "pos graduacao mestrado doutorado especializacao ppgmsb biossistemas ppgbveg ppgem ppgh historia pos critica ssppg", summary: "Todos os 6 programas do Campus II, diferenciando Mestrado, Doutorado e Especialização." },
    { title: "Central de Portais Oficiais e Glossário Completo", category: "Portais e Siglas", url: "portais-e-contatos.html", keywords: "portais links contatos siglas glossario gerinf praes prograd cps sisba sagres lattes", summary: "Todos os links diretos oficiais e o dicionário das siglas da UNEB." },
  ];

  for (const d of deptData.departamentos) {
    for (const c of d.cursos) {
      entries.push({
        title: `${c.nome} (${d.sigla})`,
        category: `Curso de Graduação · ${d.sigla}`,
        url: `campus-ii.html#${d.id}`,
        keywords: `${d.sigla} ${c.grau} ${c.turno} ${c.nome}`,
        summary: `${c.grau} · ${c.turno} · ${c.duracao}.`,
      });
    }
  }

  for (const b of benData.itens) {
    entries.push({
      title: b.titulo,
      category: `Benefícios (${b.selo_label})`,
      url: `beneficios.html#${b.id}`,
      keywords: `${b.subcategoria} ${b.selo_label} ${b.como_ativar}`,
      summary: b.resumo,
    });
  }

  for (const p of assData.programas) {
    entries.push({
      title: p.titulo,
      category: "Assistência e Moradia",
      url: `assistencia-estudantil.html#${p.id}`,
      keywords: `${p.orgao} ${p.valor} ${p.renda_maxima}`,
      summary: `${p.valor} — ${p.renda_maxima}`,
    });
  }

  for (const pg of posData.programas) {
    entries.push({
      title: `${pg.sigla} — ${pg.nome}`,
      category: `Pós-Graduação (${pg.departamento})`,
      url: `pos-graduacao.html#${pg.id}`,
      keywords: `${pg.nivel} ${pg.tem_doutorado ? "doutorado" : "sem doutorado"} ${pg.departamento}`,
      summary: `${pg.nivel} · ${pg.duracao_creditos}`,
    });
  }

  for (const g of portaisData.glossario) {
    entries.push({
      title: `Sigla: ${g.sigla}`,
      category: "Glossário de Siglas",
      url: "portais-e-contatos.html#glossario",
      keywords: g.sigla,
      summary: g.significado,
    });
  }

  return `// GERADO AUTOMATICAMENTE POR scripts/build-static.mjs — NÃO EDITAR MANUALMENTE\nwindow.GUIA_SEARCH_INDEX=${JSON.stringify(entries)};\n`;
}

function replaceBlock(html, marker, content) {
  const startTag = `<!-- @${marker}:start -->`;
  const endTag = `<!-- @${marker}:end -->`;
  const sIdx = html.indexOf(startTag);
  const eIdx = html.indexOf(endTag);
  if (sIdx === -1 || eIdx === -1 || eIdx < sIdx) return html;
  return `${html.slice(0, sIdx + startTag.length)}\n${content}\n${html.slice(eIdx)}`;
}

function main() {
  const headerTpl = fs.readFileSync(path.join(ROOT, "partials/header.html"), "utf8");
  const footerTpl = fs.readFileSync(path.join(ROOT, "partials/footer.html"), "utf8").trim();

  const calData = readJson("assets/data/calendario-editais.json");
  const deptData = readJson("assets/data/departamentos.json");
  const benData = readJson("assets/data/beneficios.json");
  const posData = readJson("assets/data/pos-graduacao.json");
  const assData = readJson("assets/data/assistencia-estudantil.json");
  const portaisData = readJson("assets/data/portais-oficiais.json");

  const dataRenderers = {
    "data:departamentos-cards": renderDepartamentosCards(deptData),
    "data:biblioteca-e-transporte": renderBibliotecaTransporte(deptData),
    "data:calendario-2027": renderCalendario2027(calData),
    "data:nupe-cards": renderNupeCards(deptData),
    "data:nais-cards": renderNaisCards(deptData),
    "data:beneficios-selos-legenda": renderBeneficiosSelosLegenda(benData),
    "data:beneficios-lista": renderBeneficiosLista(benData),
    "data:assistencia-programas": renderAssistenciaProgramas(assData),
    "data:pos-programas": renderPosProgramas(posData),
    "data:portais-lista": renderPortaisLista(portaisData),
    "data:glossario-lista": renderGlossarioLista(portaisData),
  };

  let outOfSync = 0;

  for (const file of HTML_FILES) {
    const abs = path.join(ROOT, file);
    if (!fs.existsSync(abs)) {
      console.error(`ERRO: arquivo ausente: ${file}`);
      process.exitCode = 1;
      continue;
    }
    const original = fs.readFileSync(abs, "utf8");
    let next = replaceBlock(original, "partial:header", renderHeader(headerTpl, file));
    next = replaceBlock(next, "partial:footer", footerTpl);
    for (const [marker, rendered] of Object.entries(dataRenderers)) {
      next = replaceBlock(next, marker, rendered);
    }

    if (next !== original) {
      if (CHECK_ONLY) {
        console.error(`DESATUALIZADO: ${file} precisa de node scripts/build-static.mjs`);
        outOfSync += 1;
      } else {
        fs.writeFileSync(abs, next, "utf8");
        console.log(`Sincronizado: ${file}`);
      }
    }
  }

  const indexRel = "assets/data/busca-indice.js";
  const indexAbs = path.join(ROOT, indexRel);
  const indexContent = buildSearchIndex(deptData, benData, assData, posData, portaisData);
  const oldIndex = fs.existsSync(indexAbs) ? fs.readFileSync(indexAbs, "utf8") : "";
  if (indexContent !== oldIndex) {
    if (CHECK_ONLY) {
      console.error(`DESATUALIZADO: ${indexRel} precisa de node scripts/build-static.mjs`);
      outOfSync += 1;
    } else {
      fs.writeFileSync(indexAbs, indexContent, "utf8");
      console.log(`Gerado: ${indexRel}`);
    }
  }

  if (CHECK_ONLY && outOfSync > 0) {
    process.exit(1);
  }
  console.log(CHECK_ONLY ? "SSOT OK: todos os 11 HTMLs e busca-indice.js estão sincronizados." : "Build estático concluído com sucesso.");
}

main();
