# Benefícios Estudantis e E-mail Institucional — UNEB (Campus II — Alagoinhas)

> **Escopo:** Guia verificado sobre credenciais digitais da UNEB, pacotes Microsoft/Azure/Windows, desenvolvimento/cloud, design/pesquisa acadêmica e descontos/direitos estudantis.  
> **Data de referência:** Dezembro de 2026  
> **Público-alvo:** Calouros, veteranos e familiares da UNEB — Campus II (DCET II, DEDC II e DLLARTES II)

---

## Resumo Rápido para o Calouro (O que você precisa saber antes de tudo)

Antes de tentar ativar qualquer benefício com "@uneb.br", entenda **como a conta institucional dos estudantes da UNEB funciona na prática**:

1. **A UNEB não usa o nome "SGTI":** o setor central de TI da universidade é a **GERINF (Gerência de Informática)**, vinculada à **UDO (Unidade de Desenvolvimento Organizacional)**, além das **Coordenações de TI/Informática locais** de cada departamento no Campus II.
2. **Qual é o seu login institucional:** o padrão oficial da UNEB para discentes é **`[número de matrícula]@uneb.br`** (domínio `@uneb.br`, **não** `@discente.uneb.br` nem `@uneb.com`), com a mesma senha do **Portal Acadêmico Sagres**.
3. **Ponto crítico sobre caixa de e-mail discente:** os tutoriais técnicos oficiais da UNEB informam que **discentes utilizam `[matrícula]@uneb.br` como login de acesso ao Portal 365 (Office online, Teams e OneDrive), mas não possuem caixa de e-mail institucional (UnebMail) habilitada por padrão**. Por isso, em plataformas externas que exigem confirmação por código enviado para o `@uneb.br`, você muitas vezes precisará usar a **verificação por Comprovante de Matrícula (via SheerID/UNiDAYS/GitHub)** emitido no **Portal Sagres** com assinatura eletrônica.

---

## 1. E-mail Institucional e Credenciais Digitais da UNEB

### 1.1 Quem gerencia (TI Central e TI do Campus II)

Na estrutura administrativa oficial da UNEB, a gestão de tecnologia da informação, acessos e sistemas é conduzida por:

- **Órgão Central:** **Unidade de Desenvolvimento Organizacional (UDO)** → **Gerência de Informática (GERINF)** (`https://gerinf.uneb.br`).
  - **Telefone da GERINF:** `(71) 3117-2216`
  - **Service Desk UNEB (suporte de acessos e senhas):** `sd@uneb.br` | `(71) 3117-2218`
  - **Central de Serviços UNEB (CSU):** `https://centraldeservicos.uneb.br/` (acesso dentro da rede física da UNEB ou externamente via VPN institucional: `https://acessovpn.uneb.br`)
- **Suporte Local de TI no Campus II — Alagoinhas** (por departamento):
  - **DCET II** (Ciências Biológicas, Engenharia Ambiental e Sanitária, Engenharia de Software e Matemática): Coordenação de TI — `(75) 3163-3526` | `gabaraujo@uneb.br` ([Estrutura DCET II](https://dcet.alagoinhas.uneb.br/estrutura/))
  - **DEDC II** (Educação Física, História e Pedagogia): Coordenação de TI e Comunicação — `(75) 3163-3526` | `dljunior@uneb.br` ([Estrutura DEDC II](https://dedc.alagoinhas.uneb.br/estrutura/))
  - **DLLARTES II** (Letras Vernáculas, Letras/Inglês e Letras/Francês): Coordenação de Informática — `(75) 3422-1139` | `tccerqueira@uneb.br` ([Estrutura DLLARTES II](https://www.dllartes2.uneb.br/estrutura/))

### 1.2 Domínio, formato da conta e diferença entre Login Microsoft e UnebMail

| Item | O que foi confirmado oficialmente | Fonte oficial |
| :--- | :--- | :--- |
| **Domínio oficial** | `@uneb.br` (não existe `@discente.uneb.br`) | [Portal365 UNEB](https://portal365.uneb.br/) / [Manual Acesso UNEB](https://manuaisdesistemas.uneb.br/pt-br/ACESSOUNEB) |
| **Formato do login discente** | `[número de matrícula]@uneb.br` (ex.: `000000000@uneb.br`) para o Portal 365; apenas o `[número de matrícula]` (sem `@uneb.br`) para Sagres e AVA | [Orientações de Acesso UNEAD (set/2026)](https://unead.uneb.br/wp-content/uploads/2026/09/Orientacoes-de-acesso-aos-nossos-portais-PDF-1.pdf) |
| **Caixa de e-mail (`UnebMail`)** | **Servidores e terceirizados autorizados** recebem caixa de e-mail institucional pessoal `@uneb.br` (e podem solicitá-la à GERINF via `sd@uneb.br`). **Discentes não recebem caixa de e-mail institucional por padrão** — conforme tutorial técnico de abril/2025 publicado em domínio `.uneb.br`: *"Alunos não possuem E-mail institucional"*, tendo acesso ao Portal 365 com o login `matrícula@uneb.br`. | [Tutorial de Acesso para alunos (abr/2025)](https://www.poscritica.uneb.br/wp-content/uploads/2025/04/Tutorial-de-acesso-para-alunos.pdf) / [Manual SPGU (mar/2025)](https://manualspgu.uneb.br/doku.php?id=acesso) |

> **Dica prática de ouro:** Ao tentar usar um benefício estudantil na internet, faça primeiro o teste prático abrindo o aplicativo **Outlook** dentro de `https://portal365.uneb.br/` (caso apareça habilitado para seu perfil/vínculo). Se o Outlook não estiver ativo ou não receber mensagens externas, **não perca tempo esperando código**: utilize o fluxo de **verificação por documento acadêmico (Comprovante de Matrícula do Sagres)** sempre que disponível, ou consulte o Service Desk (`sd@uneb.br`) informando nome completo, matrícula, CPF e telefone caso participe de projeto/eleição/bolsa que exija caixa de e-mail institucional.

### 1.3 Quem tem direito, prazo após matrícula e passo a passo de ativação

- **Quem tem direito:** todo estudante regularmente matriculado na UNEB (graduação presencial, EAD/UNEAD e pós-graduação) com vínculo ativo no Portal Acadêmico (Sagres).
- **Prazo após a matrícula:** a UNEB não publica em norma pública um prazo fixo em horas/dias para a liberação automática das credenciais no Active Directory/Portal 365; a liberação ocorre após a efetivação da matrícula e geração do número de matrícula no Sagres. Se o acesso não funcionar após a primeira semana de aula, acione a Coordenação de TI do seu departamento no Campus II ou o Service Desk (`sd@uneb.br`).
- **Passo a passo para primeiro acesso e gestão da senha:**
  1. **Descubra sua matrícula e acesse o Sagres:** entre em `https://www.portalacademico.uneb.br/` usando seu **número de matrícula** como usuário.
  2. **Senha padrão inicial:** conforme manuais recentes da UNEB (2025–2026), a senha inicial padrão segue a fórmula:
     - **1ª letra do primeiro nome (MAIÚSCULA) + 2ª letra do primeiro nome (minúscula) + `@` + os 7 primeiros dígitos do CPF**  
     *(Exemplo oficial: Pedro Santos, CPF `00011000000` → senha `Pe@0001100`).*  
     *(Observação: alguns comunicados mais antigos citam os 6 primeiros dígitos do CPF — se a primeira tentativa falhar, verifique antes na secretaria acadêmica ou no `acesso.uneb.br`).*
  3. **Troque sua senha e cadastre recuperação (`Acesso UNEB`):** acesse `https://acesso.uneb.br/`, informe seu login institucional (`matrícula@uneb.br`), escolha **Troca de Senha** (para definir senha forte de 8 a 25 caracteres com maiúscula, minúscula, número e símbolo) ou **Esqueci minha senha** (validação por SMS ou e-mail pessoal alternativo cadastrado no Active Directory). Após alterar no `acesso.uneb.br`, aguarde alguns minutos para a nova senha valer em toda a rede UNEB (Sagres, Portal 365, Rede CAFe).
  4. **Autenticação em Dois Fatores (MFA Microsoft):** caso solicitado ao entrar no Portal 365, configure o código por SMS ou telefone em `https://account.activedirectory.windowsazure.com/proofup.aspx?proofup=1`.
  5. **Atualize seu e-mail pessoal de recuperação:** se o e-mail pessoal alternativo cadastrado para recuperar senha estiver desatualizado ou vazio, envie e-mail ao Service Desk (`sd@uneb.br`) com nome completo, matrícula, CPF e telefone.
  6. **Acesse o Portal 365:** entre em `https://portal365.uneb.br/` com `númerodematrícula@uneb.br` e a mesma senha.
  7. **Emita seu Comprovante de Matrícula (chave para benefícios externos):** no Portal Sagres (`https://www.portalacademico.uneb.br/`), clique em **Portal do Aluno → Menu (canto superior direito) → Comprovante de Matrícula** e salve o PDF com **Assinatura Eletrônica** no rodapé. Ele será aceito na maioria das verificações estudantis (DNE, Spotify, YouTube, GitHub, Figma, Autodesk, UNiDAYS).

---

## 2. Quadro Geral de Rigor Factual e Selos de Verificação

Legenda dos selos usados neste guia:

- **`Confirmado UNEB`** — Serviço ou convênio divulgado e confirmado oficialmente pela UNEB / GERINF / SISB / RNP.
- **`Elegível via e-mail acadêmico`** — Benefício oferecido diretamente pelos portais educacionais a estudantes de universidades credenciadas mediante verificação da conta/domínio `@uneb.br` (observando que a disponibilidade pode depender de caixa de entrada ativa ou aprovação do domínio pelo parceiro).
- **`Requer comprovante de matrícula`** — Benefício que exige envio de comprovante de matrícula do Sagres (ou DNE/CadÚnico) via verificadores como SheerID ou UNiDAYS, seja por regra da plataforma, seja como alternativa prática para alunos da UNEB sem caixa de e-mail ativa.
- **`Não disponível / Restrito`** — Benefício frequentemente citado em listas da internet, mas **não disponível** para universitários da UNEB ou no Brasil (incluído para evitar frustração e desinformação).

| Categoria | Benefício / Plataforma | Selo de Verificação | Resumo de Disponibilidade para Alunos UNEB |
| :--- | :--- | :--- | :--- |
| **Microsoft & Azure** | **Microsoft 365 Education (Portal 365)** | `Confirmado UNEB` | Confirmado pela UNEB: Word, Excel, PowerPoint, OneNote (web/mobile), Teams e **100 GB no OneDrive**. Sem pacote Office Desktop gratuito (licença A1). |
| **Microsoft & Azure** | **Azure for Students** | `Elegível via e-mail acadêmico` | US$ 100 em créditos por 12 meses sem cartão. Testar com `matrícula@uneb.br` ou resgatar via GitHub Student Pack aprovado. |
| **Microsoft & Azure** | **Azure Dev Tools / Windows Education** | `Elegível via e-mail acadêmico` *(sem confirmação UNEB)* | **Não há convênio público confirmado pela UNEB/GERINF.** Só libera chave Windows 10/11 Education se a instituição tiver contrato Volume Licensing ativo e habilitado no Azure Education Hub. |
| **Dev & Cloud** | **GitHub Student Developer Pack** | `Elegível via e-mail acadêmico` / `Requer comprovante de matrícula` | GitHub Pro, Copilot Student, Azure $100, JetBrains, domínios e 80+ ofertas. Pode ser aprovado enviando Comprovante de Matrícula do Sagres + explicação da ausência de e-mail discente. |
| **Dev & Cloud** | **JetBrains Education (Student Pack)** | `Elegível via e-mail acadêmico` / `Requer comprovante de matrícula` | Todas as IDEs profissionais (IntelliJ, PyCharm, WebStorm etc.) grátis por 1 ano (renovável). Pode ativar vinculando o **GitHub Student Pack** aprovado. |
| **Dev & Cloud** | **Google Gemini (Google AI Plus 1 ano)** | `Requer comprovante de matrícula` | 1 ano grátis de Google AI Plus (400 GB + Gemini Omni + notebooks de estudo) no Brasil via SheerID; oferta vigente para resgate até 31/12/2026 (pede forma de pagamento). |
| **Dev & Cloud** | **Google Skills (Google Cloud Edu)** | `Elegível via e-mail acadêmico` | 200 créditos anuais gratuitos de laboratórios no Google Skills para estudantes. |
| **Design & Pesquisa** | **Figma for Education** | `Elegível via e-mail acadêmico` / `Requer comprovante de matrícula` | Plano Profissional gratuito (1 ano renovável) + FigJam + Dev Mode + créditos de IA para Ensino Superior via SheerID. |
| **Design & Pesquisa** | **Canva Educação / Canva Universidades** | `Não disponível / Restrito` | **Canva Educação gratuito é só para Educação Básica (K-12).** Ensino Superior exige contrato pago pela universidade (não há convênio público na UNEB); aluno usa o Canva Grátis padrão. |
| **Design & Pesquisa** | **Notion Education (Plano Plus)** | `Elegível via e-mail acadêmico` | Acesso direto exige e-mail institucional que receba confirmação (não aceita PDF). **Caminho alternativo:** resgate oficial via GitHub Student Pack aprovado. |
| **Design & Pesquisa** | **Autodesk Education** | `Requer comprovante de matrícula` | AutoCAD, Revit, Fusion, Civil 3D e mais, grátis por 1 ano (renovável) via SheerID com Comprovante de Matrícula do Sagres. |
| **Design & Pesquisa** | **Miro Education** | `Não disponível / Restrito` | **Novas solicitações suspensas** (confirmado pela equipe Miro em nov/2026). Disponível apenas o plano Free padrão (3 quadros). |
| **Design & Pesquisa** | **Portal de Periódicos CAPES (Rede CAFe)** | `Confirmado UNEB` | **UNEB integra oficialmente a Rede CAFe da RNP.** Acesso remoto gratuito a 45 mil+ periódicos com login da Rede UNEB. |
| **Design & Pesquisa** | **Minha Biblioteca (UNEB / SISB)** | `Confirmado UNEB` | Biblioteca digital com e-books técnico-científicos em português incluída para discentes ativos da UNEB. |
| **Descontos & Direitos** | **Spotify Premium Universitário** | `Requer comprovante de matrícula` | R$ 12,90/mês (1 mês grátis; até 4 anos) via SheerID com comprovante do Sagres. |
| **Descontos & Direitos** | **YouTube Premium Estudante** | `Requer comprovante de matrícula` | R$ 16,90/mês (inclui YouTube Music Premium; até 4 anos) via SheerID com comprovante do Sagres. |
| **Descontos & Direitos** | **Amazon Prime Student** | `Não disponível / Restrito` | **Não existe no Brasil.** Amazon Brasil oferece apenas o plano padrão (R$ 19,90/mês ou R$ 166,80/ano). |
| **Descontos & Direitos** | **Apple Educação Brasil + Apple Music** | `Requer comprovante de matrícula` | Apple Music Universitário a R$ 12,90/mês (com **Apple TV grátis**, até 48 meses) e descontos em Mac/iPad/Creator Studio via UNiDAYS / documento. |
| **Descontos & Direitos** | **DNE / CIE (Meia-entrada)** | `Requer comprovante de matrícula` | Meia-entrada legal (40% das vagas) em shows, cinemas e esportes; DNE Nacional R$ 50 + frete (2026/2027). |
| **Descontos & Direitos** | **ID Jovem (Governo Federal)** | `Requer comprovante de matrícula` *(CadÚnico)* | Gratuito (15–29 anos, CadÚnico atualizado, renda familiar até 2 s.m.): meia-entrada cultural, passagens interestaduais grátis/50% e isenção de taxa da CIE. |

---

## 3. Subcategoria 1 — Microsoft, Windows e Azure

### 3.1 Microsoft 365 Education (Portal 365 UNEB)
- **Selo:** `Confirmado UNEB`
- **O que oferece concretamente:** acesso gratuito às versões web (navegador) e apps móveis do **Word, Excel, PowerPoint e OneNote**, além de **Microsoft Teams** (usado para aulas síncronas, reuniões e eventos) e **OneDrive com 100 GB** de armazenamento na nuvem (limite padrão do plano Office 365 A1 gratuito desde fevereiro de 2024).
- **O que NÃO inclui:** instalação gratuita dos aplicativos completos de área de trabalho (Word/Excel/PowerPoint desktop no Windows/Mac). A própria UNEB e o comunicado oficial divulgam o benefício como *"Office 365 online para estudantes"*, compatível com a licença educacional gratuita A1 da Microsoft (a licença desktop exige plano pago A3/A5 institucional via *Student Use Benefit*).
- **Como ativar (passo a passo):**
  1. Acesse `https://portal365.uneb.br/`.
  2. Faça login com `[número de matrícula]@uneb.br`.
  3. Insira a mesma senha usada no Portal Acadêmico Sagres / Acesso UNEB.
  4. Caso seja solicitado configurar autenticação em dois fatores, siga as instruções na tela (ou gerencie em `https://account.activedirectory.windowsazure.com/proofup.aspx?proofup=1`).
- **Links oficiais verificados:**
  - Portal 365 UNEB: https://portal365.uneb.br/
  - Tutorial de Acesso UNEB (GERINF/Pós-Crítica 2025): https://www.poscritica.uneb.br/wp-content/uploads/2025/04/Tutorial-de-acesso-para-alunos.pdf
  - Orientações Portal 365 UNEAD (set/2026): https://unead.uneb.br/wp-content/uploads/2026/09/Orientacoes-de-acesso-aos-nossos-portais-PDF-1.pdf
  - Descrição oficial Microsoft 365 Education (limites A1 / 100 GB): https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start/all-license
- **Observações e limitações:** válido enquanto houver vínculo ativo de matrícula na UNEB; após a formatura ou desligamento, o acesso é encerrado — faça backup dos arquivos do OneDrive antes de concluir o curso. A Microsoft também anunciou em nov/2026 mudanças futuras para o modelo gratuito A1 a partir de 2028, sem impacto imediato para os ingressantes de 2026/2027.

### 3.2 Azure for Students
- **Selo:** `Elegível via e-mail acadêmico`
- **O que oferece concretamente:** **US$ 100 em créditos no Microsoft Azure** válidos por 12 meses **sem exigir cartão de crédito** no cadastro, além de cotas mensais gratuitas de 20+ serviços por 12 meses (máquinas virtuais Linux/Windows na nuvem, PostgreSQL, MySQL, Azure Container Registry) e 65+ serviços sempre gratuitos (App Service, Azure Functions, Azure SQL, Cosmos DB, Static Web Apps, acesso a modelos no Azure OpenAI / Microsoft Foundry). Renovável anualmente enquanto você for estudante universitário (18+ anos).
- **Como ativar e testar na prática (para alunos da UNEB):**
  1. Acesse https://azure.microsoft.com/en-us/free/students e clique em **Start free** / **Sign up**.
  2. **Teste 1 (login institucional direto):** tente entrar com sua conta Microsoft da UNEB (`[matrícula]@uneb.br`). Se o portal exigir confirmação via código enviado para uma caixa de entrada `@uneb.br` e você não tiver acesso a e-mail no Outlook/UnebMail, passe para o Teste 2.
  3. **Teste 2 (via GitHub Student Developer Pack — caminho mais confiável para UNEB):** primeiro obtenha sua aprovação no [GitHub Student Developer Pack](https://education.github.com/pack) usando seu Comprovante de Matrícula do Sagres; em seguida, resgate a oferta **Microsoft Azure** dentro do portal de benefícios do GitHub Education (que vincula a verificação acadêmica do GitHub ao Azure sem depender de caixa de entrada institucional).
- **Links oficiais verificados:**
  - Página oficial Azure for Students: https://azure.microsoft.com/en-us/free/students
  - Detalhes e elegibilidade da oferta: https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p
  - FAQ oficial Azure Education Hub: https://learn.microsoft.com/en-us/azure/education-hub/azure-dev-tools-teaching/program-faq
- **Observações e limitações:** uso estritamente educacional/não comercial (não se aplica a Marketplace de terceiros). Após 12 meses ou esgotamento dos US$ 100, os recursos são suspensos a menos que você renove como estudante ou migre para conta paga. **Atenção:** o Azure for Students permite rodar máquinas virtuais Windows *na nuvem*, mas **não fornece chave de ativação de Windows para o seu notebook pessoal**.

### 3.3 Licença / Chave de Windows (Windows 10/11 Education) e Azure Dev Tools for Teaching
- **Selo:** `Elegível via e-mail acadêmico` *(depende de contratação institucional — **não confirmado pela UNEB**)*
- **Rigor factual obrigatório:**
  - **Não existe convênio público divulgado ou confirmado pela UNEB/GERINF garantindo chave gratuita de Windows 10/11 Education aos discentes.**
  - Conforme a documentação oficial da Microsoft (*Azure Education Hub FAQ*, atualizada em agosto/2026), **apenas instituições acadêmicas que contrataram um acordo de Volume Licensing com a Microsoft** (Campus Agreement / EES / OVS-ES) podem se inscrever no **Azure Dev Tools for Teaching** e disponibilizar downloads gratuitos de **Windows 11 Education, Windows 10, Visual Studio Enterprise, Visio Professional, Project Professional, SQL Server e Windows Server** no Education Hub Store.
  - Diferentemente do Azure for Students, o acesso ao catálogo de chaves e ISOs do Windows no Dev Tools for Teaching **depende integralmente de o tenant/contrato da universidade (ou do departamento) estar ativo e atribuído ao aluno**.
- **Como o estudante testa na prática se o seu vínculo tem acesso:**
  1. Acesse diretamente o portal oficial do programa: https://azureforeducation.microsoft.com/devtools/ (ou acesse `https://portal.azure.com/`, pesquise por **Education** no topo e clique na aba **Software**).
  2. Entre com sua conta `[matrícula]@uneb.br`.
  3. Verifique se o item **Windows 11 Education** (ou **Windows 10 Education**) aparece listado na seção **Software**.
  4. **Resultado esperado e orientação honesta:** se aparecer a opção de baixar ISO e visualizar chave (*View Key*), significa que o contrato/tenant institucional da UNEB ou do seu curso está ativo e atribuído ao seu perfil. Se o catálogo aparecer vazio ou informar falta de elegibilidade, **a UNEB não oferece licença gratuita de Windows pelo programa** (para confirmar eventual licença departamental em cursos de computação, consulte a Coordenação de TI do DCET II em `gabaraujo@uneb.br`).
- **Links oficiais verificados:**
  - Portal Azure Dev Tools for Teaching: https://azureforeducation.microsoft.com/devtools/
  - Sobre o programa (Microsoft Learn): https://learn.microsoft.com/en-us/azure/education-hub/azure-dev-tools-teaching/about-program
  - FAQ oficial (requisito de Volume Licensing + catálogo Windows 11 Education): https://learn.microsoft.com/en-us/azure/education-hub/azure-dev-tools-teaching/program-faq

---

## 4. Subcategoria 2 — Desenvolvimento, Cloud e Tecnologia

### 4.1 GitHub Student Developer Pack
- **Selo:** `Elegível via e-mail acadêmico` / `Requer comprovante de matrícula`
- **O que oferece concretamente:** o maior pacote gratuito para estudantes de tecnologia e computação (80+ ofertas de parceiros), incluindo:
  - **GitHub Pro** gratuito enquanto for estudante;
  - **GitHub Copilot Student** (autocompletar de código com IA ilimitado + cota mensal de créditos de IA/chat e agentes);
  - **GitHub Codespaces** (nível Pro para programar direto no navegador);
  - **Microsoft Azure for Students** (US$ 100 em créditos sem cartão);
  - **JetBrains Student Pack** (todas as IDEs profissionais grátis por 1 ano renovável);
  - **Notion Education Plus** (resgate oficial sem depender de caixa de e-mail institucional);
  - **Domínios e hospedagem:** 1 domínio `.me` + certificado SSL grátis por 1 ano (Namecheap), 1 domínio `.tech` por 1 ano, domínio grátis na Name.com (extensões como `.live`, `.app`, `.dev`, `.studio`), **Heroku** (US$ 13/mês por 24 meses), **MongoDB Atlas** (US$ 50 em créditos + certificação), **DigitalOcean / Appwrite / Deepnote / Sentry / Datadog / 1Password (2 anos) / DataCamp (3 meses) / FrontendMasters (6 meses)**.
- **Como ativar (passo a passo para calouros da UNEB):**
  1. Crie uma conta pessoal no GitHub (ou use a sua atual; ative autenticação em 2 fatores no GitHub e preencha seu nome completo no perfil de cobrança exatamente igual ao do comprovante da UNEB).
  2. Acesse https://education.github.com/pack e clique em **Sign up for Student Developer Pack** (ou vá direto em `https://github.com/settings/education/benefits` → **Start an application**).
  3. Selecione a instituição (**Universidade do Estado da Bahia - UNEB**).
  4. Como estudantes da UNEB não contam com caixa de e-mail institucional ativa por padrão, caso o formulário permita enviar documento acadêmico, faça o upload nítido do **Comprovante de Matrícula do Sagres** (PDF convertido em imagem/JPG ou foto legível mostrando nome completo, nome da UNEB, curso e data do semestre atual). Se a etapa exigir explicação da ausência de e-mail discente, siga a orientação oficial do GitHub Docs anexando captura/link do tutorial oficial da UNEB (`https://portal365.uneb.br/` / documento informando que discentes usam matrícula sem caixa de e-mail).
  5. Habilite a localização no navegador se solicitado (a análise antifraude compara se você está na região da universidade) e aguarde a aprovação (geralmente de minutos a poucos dias).
- **Links oficiais verificados:**
  - Portal GitHub Student Developer Pack: https://education.github.com/pack
  - Documentação oficial de resolução de problemas e envio de comprovante: https://docs.github.com/en/education/about-github-education/github-education-for-students/solving-problems-with-your-github-education-access
- **Observações e limitações:** exige ter 13+ anos e vínculo regular em curso de graduação ou pós-graduação. Renovável enquanto você permanecer matriculado; ofertas com prazo contado (ex.: Heroku 24 meses, DataCamp 3 meses) começam a contar no momento em que são resgatadas.

### 4.2 JetBrains Education (Student Pack)
- **Selo:** `Elegível via e-mail acadêmico` / `Requer comprovante de matrícula`
- **O que oferece concretamente:** licença educacional gratuita de 1 ano (renovável todos os anos durante a faculdade) dando acesso completo às IDEs profissionais da JetBrains: **IntelliJ IDEA Ultimate** (Java/Kotlin), **PyCharm** (Python/Ciência de Dados), **WebStorm** (JS/TS), **PhpStorm**, **CLion** (C/C++), **DataGrip** (SQL), **GoLand**, **Rider** (.NET), entre outras.
- **Como ativar (passo a passo):**
  1. Acesse https://www.jetbrains.com/academy/student-pack/ e clique em **Apply now**.
  2. Para alunos da UNEB, o método mais simples é clicar na aba **GitHub** (vinculando sua conta já aprovada no *GitHub Student Developer Pack*), ou solicitar via **Official Document** (enviando o Comprovante de Matrícula do Sagres) / carteirinha **ISIC**.
  3. Após aprovação, crie sua conta JetBrains e faça login dentro da IDE instalada para ativar a licença.
- **Links oficiais verificados:**
  - Página oficial JetBrains Student Pack: https://www.jetbrains.com/academy/student-pack/
  - Central de ajuda oficial (elegibilidade e renovação): https://sales.jetbrains.com/hc/en-gb/articles/207241195-Do-you-offer-free-educational-licenses-for-students-and-teachers
- **Observações e limitações:** uso estritamente educacional e não comercial (não pode ser usada em projetos remunerados de empresa). Renovação obrigatória a cada 12 meses.

### 4.3 Google Gemini para Estudantes — Google AI Plus (1 ano grátis no Brasil)
- **Selo:** `Requer comprovante de matrícula`
- **O que oferece concretamente:** em agosto de 2026, o Google lançou no Brasil o programa **1 ano grátis do plano Google AI Plus para estudantes universitários**, que inclui: acesso ao **Gemini Omni**, limites de uso 2x maiores no Gemini, **400 GB de armazenamento na nuvem (Google One)**, uploads ilimitados para **notebooks de estudo**, quizzes personalizados, visualizações interativas 3D e **Gemini Live com Deep Research** (além de descontos educacionais no plano **Google AI Pro**, que inclui YouTube Premium Lite).
- **Como ativar (passo a passo):**
  1. Acesse a página oficial no Brasil: https://gemini.google/br/students/?hl=pt-BR.
  2. Clique em **Resgate seu plano de estudante grátis** usando sua Conta Google pessoal (18+ anos).
  3. Conclua a verificação de estudante via **SheerID** informando seus dados, selecionando a UNEB e enviando seu Comprovante de Matrícula do Sagres quando solicitado.
  4. Adicione uma forma de pagamento válida (necessária para ativar a assinatura).
- **Links oficiais verificados:**
  - Página oficial Gemini para Estudantes (Brasil): https://gemini.google/br/students/?hl=pt-BR
  - Anúncio oficial Blog do Google Brasil (ago/2026): https://blog.google/intl/pt-br/produtos/semestre-com-1-ano-de-gemini-estudante/
  - Google One para Estudantes: https://one.google.com/intl/pt-BR_br/about/articles/google-ai-for-students/
- **Observações e limitações críticas:** oferta promocional com **prazo de resgate indicado até 31 de dezembro de 2026** na página oficial (verifique na URL oficial se houve nova janela em 2027). **Atenção à cobrança:** após 12 meses gratuitos, se não cancelar antes, o Google AI Plus passa a cobrar **R$ 24,99/mês** automaticamente. Verifique seu status anualmente se continuar elegível.

### 4.4 Google Cloud for Students / Google Skills
- **Selo:** `Elegível via e-mail acadêmico`
- **O que oferece concretamente:** **200 créditos gratuitos no Google Skills (antigo Cloud Skills Boost)** com validade de 1 ano para laboratórios práticos em nuvem, dados e IA (com emissão de *Skill Badges* para o currículo/LinkedIn). Além disso, qualquer estudante pode usar o nível gratuito padrão do **Google Cloud Free Program** (US$ 300 em créditos iniciais por 90 dias + 20+ produtos sempre gratuitos até os limites mensais — este último exige cartão para verificação antispam).
- **Como ativar:** acesse https://cloud.google.com/edu/students e siga o fluxo de inscrição para estudantes no Google Skills (`https://www.skills.google/`).
- **Links oficiais verificados:**
  - Google Cloud for Education — Students: https://cloud.google.com/edu/students
  - Plataforma Google Skills: https://www.skills.google/

---

## 5. Subcategoria 3 — Design, Produtividade e Pesquisa Acadêmica

### 5.1 Figma for Education
- **Selo:** `Elegível via e-mail acadêmico` / `Requer comprovante de matrícula`
- **O que oferece concretamente:** acesso gratuito ao **plano Profissional (Professional)** do Figma (arquivos e páginas ilimitados em equipes educacionais, bibliotecas de componentes, **Dev Mode**, **FigJam**, **Figma Slides**, publicação de 1 site no **Figma Sites** sem domínio próprio e **3.000 créditos mensais de IA** incluindo *Figma Make* para ensino superior).
- **Como ativar (passo a passo):**
  1. Crie uma conta em https://www.figma.com/ (ou entre na sua).
  2. Acesse https://www.figma.com/education/apply, selecione **Escola → Estudante → Ensino Superior** e clique em verificar status no plano Profissional.
  3. Preencha o formulário da **SheerID** com seus dados e o nome da UNEB; caso não possua caixa de entrada ativa em `@uneb.br`, envie o **Comprovante de Matrícula do Sagres** (não envie ementa de curso — a SheerID exige comprovante de matrícula ativo).
  4. Após aprovado, atualize ou crie sua equipe educacional gratuita no Figma.
- **Links oficiais verificados:**
  - Guia oficial em português (Figma Help): https://help.figma.com/hc/pt-br/articles/360041061214-Figma-for-Education
  - Portal Figma Education: https://www.figma.com/education/
- **Observações e limitações:** válido por **1 ano** para estudantes (renovável anualmente). **Cuidado:** se você alterar o e-mail vinculado à conta Figma após a verificação, o status Educação é revogado. Ao formar ou não renovar, equipes com mais de 3 arquivos ficam bloqueadas para edição até mover/excluir arquivos excedentes.

### 5.2 Canva Educação vs. Canva para Universidades (Canva Campus)
- **Selo:** `Não disponível / Restrito` *(para universitários individuais sem convênio institucional)*
- **Esclarecimento essencial para não cair em mito:**
  - O **Canva Educação** 100% gratuito (que libera recursos Pro) é **exclusivo para professores e alunos da Educação Básica** (ensino infantil, fundamental e médio). As diretrizes oficiais do Canva afirmam explicitamente que **faculdades, universidades e estudantes de ensino superior NÃO têm direito ao Canva Educação gratuito**.
  - Para faculdades existe o **Canva para Universidades (*Canva for Campus*)**, que é um **produto pago** contratado pela própria universidade para toda a instituição. Como **não há contratação institucional divulgada pela UNEB**, o estudante da UNEB utiliza gratuitamente o **Canva Grátis** padrão (que já permite apresentações, slides, pôsteres acadêmicos e trabalho em grupo, apenas sem os elementos e recursos pagos do Canva Pro).
- **Links oficiais verificados:**
  - Diretrizes de Elegibilidade Canva Educação: https://www.canva.com/pt_br/educacao/elegibilidade/
  - Canva para Estudantes (diferença Ensino Básico vs. Ensino Superior): https://www.canva.com/pt_br/educacao/estudantes/

### 5.3 Notion Education (Plano Plus)
- **Selo:** `Elegível via e-mail acadêmico` *(com resgate alternativo via GitHub Student Pack)*
- **O que oferece concretamente:** upgrade gratuito do workspace pessoal (1 membro) para o equivalente ao **plano Plus (Notion Education)**: páginas e blocos ilimitados, upload de arquivos até **10 GB de armazenamento no workspace**, histórico de edição de 30 dias e colaboração com até **100 convidados** (ideal para organizar disciplinas, resumos, TCC e cronogramas).
- **Ponto crítico para alunos da UNEB e como resolver:**
  - Na inscrição direta pelo site do Notion (`https://www.notion.com/help/notion-for-education`), **o sistema exige que seu e-mail institucional seja o e-mail principal da conta e receba verificação anual** — **o Notion NÃO aceita comprovante de matrícula nem carteirinha de estudante no fluxo direto**.
  - **Solução oficial para alunos da UNEB sem caixa de entrada em `@uneb.br`:** aprove primeiro o seu **GitHub Student Developer Pack** (enviando o Comprovante de Matrícula do Sagres) e depois resgate gratuitamente o **Notion Education Plus Plan** (inclusive com respostas extras de Notion AI) pela parceria oficial em **https://app.notion.com/githubstudentpack**.
- **Links oficiais verificados:**
  - Notion for Education (regras oficiais): https://www.notion.com/help/notion-for-education
  - Parceria oficial Notion + GitHub Student Pack: https://app.notion.com/githubstudentpack
- **Observações e limitações:** cada conta estudantil só pode resgatar a oferta uma vez, para um único workspace (que deve estar no plano Free com apenas 1 membro). Se não conseguir revalidar ao término de 12 meses, o workspace volta ao plano Free (limite de 512 MB para novos uploads, mantendo leitura/download dos arquivos antigos).

### 5.4 Autodesk Education
- **Selo:** `Requer comprovante de matrícula`
- **O que oferece concretamente:** licença gratuita de **1 ano** (renovável todos os anos enquanto estudante) para quase todo o portfólio profissional da Autodesk: **AutoCAD, Revit, Fusion, Civil 3D, Inventor, Maya, 3ds Max, Forma**, entre outros — muito útil especialmente para estudantes de **Engenharia Ambiental e Sanitária** e demais exatas do DCET II.
- **Como ativar (passo a passo):**
  1. Acesse https://www.autodesk.com/education/home e crie sua conta Autodesk (ou faça login).
  2. Selecione o software desejado (ex.: AutoCAD) para iniciar a verificação educacional.
  3. Complete o formulário **SheerID** escolhendo a UNEB e enviando o **Comprovante de Matrícula do Sagres** (PDF com nome completo, instituição e data vigente).
  4. Aguarde a aprovação (instantânea ou até 2 dias úteis / 7 dias em análise manual) e baixe o instalador oficial.
- **Links oficiais verificados:**
  - Autodesk Education Home: https://www.autodesk.com/education/home
  - Elegibilidade Autodesk: https://www.autodesk.com/support/account/education/students-educators/eligibility
- **Observações e limitações:** proibido qualquer uso comercial, freelance ou com fins lucrativos; arquivos criados são seus, mas a licença vence após 12 meses se não for renovada.

### 5.5 Miro Education
- **Selo:** `Não disponível / Restrito` *(novas solicitações suspensas)*
- **Situação verificada em 2026:** embora o Miro tenha oferecido no passado 2 anos grátis no plano Education para universitários, em **12 de novembro de 2026** a equipe oficial da empresa confirmou na Miro Community que **o programa não está aceitando novas solicitações para o plano Miro Education** (*"we're currently not accepting new requests for the Miro Education plan"*).
- **Alternativa prática:** o calouro pode criar conta gratuita comum do Miro (até 3 quadros editáveis simultâneos) ou usar o **FigJam** gratuitamente dentro do **Figma for Education** (que oferece quadros ilimitados para estudantes verificados!).
- **Links verificados:**
  - Comunicado oficial da equipe Miro (nov/2026): https://community.miro.com/ask-the-community-45/educational-miro-accounts-29601
  - Página Miro Education: https://miro.com/education-whiteboard/

### 5.6 Portal de Periódicos da CAPES (Acesso via Rede CAFe) + Biblioteca Virtual UNEB
- **Selo:** `Confirmado UNEB`
- **O que oferece concretamente:**
  - **Portal de Periódicos da CAPES via Rede CAFe (RNP):** a **Universidade do Estado da Bahia (UNEB)** integra oficialmente a **Comunidade Acadêmica Federada (CAFe)** da RNP (listada oficialmente como cliente ativo da CAFe). Isso garante acesso remoto gratuito, de casa ou de qualquer lugar, a mais de **45 mil periódicos científicos**, livros digitais, teses e bases internacionais de ponta (Scopus, Web of Science, ScienceDirect/Elsevier, Springer, IEEE, CAS SciFinder, etc.).
  - **Minha Biblioteca UNEB (Biblioteca Virtual):** acesso gratuito a milhares de e-books acadêmicos técnicos e científicos em português (disponível para discentes com matrícula ativa).
- **Como ativar (passo a passo):**
  - **Para o Portal de Periódicos da CAPES (CAFe):**
    1. Acesse https://www.periodicos.capes.gov.br/.
    2. Clique em **Acesso CAFe** no canto superior direito.
    3. Digite e selecione **UNEB — Universidade do Estado da Bahia** na lista de instituições e clique em **Enviar**.
    4. Você será redirecionado para a tela de autenticação da UNEB: digite seu **usuário e senha da Rede UNEB** (os mesmos do Sagres / Acesso UNEB).
    5. Ao retornar ao portal da CAPES, você já navega com acesso institucional completo (e pode cadastrar seu perfil em *Meu Espaço* para salvar artigos e participar de treinamentos com certificado).
  - **Para a Minha Biblioteca e acervo físico do Campus II:**
    1. Acesse https://dliportal.zbra.com.br/ (ou clique em **Biblioteca Virtual** em `https://portal.uneb.br/discentes/`).
    2. Entre com **usuário = número da matrícula** e **senha = mesma do Portal Acadêmico (Sagres)**. Se der erro no primeiro acesso, solicite atualização cadastral à Biblioteca do Campus II (`(75) 3163-3545`, `https://bibliotecacampus2.uneb.br/`, onde também é feito o pré-cadastro presencial de livros).
- **Links oficiais verificados:**
  - Lista oficial de clientes Rede CAFe (RNP — UNEB confirmada): https://ajuda.rnp.br/cafe/cafe/lista-clientes
  - Portal de Periódicos da CAPES: https://www.periodicos.capes.gov.br/
  - Tutorial oficial RNP de acesso CAFe: https://www.rnp.br/2020/12/17/como-acessar-o-portal-de-peridicos-da-capes-usando-a-cafe/
  - Portal Discentes UNEB (links Minha Biblioteca e Meu Pergamum): https://portal.uneb.br/discentes/
  - Biblioteca Campus II UNEB (Alagoinhas): https://bibliotecacampus2.uneb.br/

---

## 6. Subcategoria 4 — Descontos Promocionais e Direitos Estudantis

### 6.1 Spotify Premium Universitário
- **Selo:** `Requer comprovante de matrícula`
- **O que oferece concretamente:** plano Premium completo (músicas e podcasts sem anúncios, download para ouvir offline e áudio em alta qualidade) por **R$ 12,90/mês** (em vez de R$ 23,90/mês no plano Individual), com **1 mês grátis** para novos assinantes.
- **Como ativar (passo a passo):**
  1. Acesse https://www.spotify.com/br-pt/student/ e faça login na sua conta Spotify (pode usar seu e-mail pessoal normal — o Spotify **não exige** registrar e-mail acadêmico na conta).
  2. Inicie a verificação pela **SheerID**, selecionando a UNEB.
  3. Faça upload do **Comprovante de Matrícula do Sagres** (PDF ou imagem nítida do semestre atual).
  4. Após a confirmação por e-mail da SheerID, retorne à conta Spotify e finalize o pagamento com cartão/Pix/método direto aceito (não é possível pagar via fatura de operadora de celular/internet).
- **Links oficiais verificados:**
  - Spotify Premium Universitário (Brasil): https://www.spotify.com/br-pt/student/
  - Suporte oficial Spotify (regras SheerID): https://support.spotify.com/br-pt/article/premium-student/
- **Observações e limitações:** exige idade mínima de 18 anos e matrícula ativa no ensino superior; validade máxima de **4 anos**, exigindo renovação anual a cada 12 meses.

### 6.2 YouTube Premium Estudante
- **Selo:** `Requer comprovante de matrícula`
- **O que oferece concretamente:** assinatura com desconto por **R$ 16,90/mês** (em vez de R$ 26,90/mês no Individual, após reajuste de 2025), oferecendo vídeos no YouTube **sem anúncios**, reprodução em segundo plano com a tela bloqueada, downloads offline e **YouTube Music Premium incluso** (com 1 mês de teste gratuito para novos assinantes).
- **Como ativar (passo a passo):**
  1. Acesse https://www.youtube.com/premium/student logado na sua Conta Google pessoal (se já tiver assinatura Individual/Família, cancele-a antes para poder migrar).
  2. Clique para iniciar a verificação da **SheerID**, informe seus dados e selecione a UNEB.
  3. Envie o **Comprovante de Matrícula do Sagres** do semestre vigente.
  4. Após aprovação da SheerID, conclua a forma de pagamento por R$ 16,90/mês.
- **Links oficiais verificados:**
  - Página de assinatura estudantil YouTube: https://www.youtube.com/premium/student
  - Ajuda oficial YouTube (regras no Brasil): https://support.google.com/youtube/answer/9158808?hl=pt-BR
  - Guia de preços e etapas no Brasil (DNE nov/2026): https://www.documentodoestudante.com.br/blog/2026/11/11/youtube-premium-para-estudante/
- **Observações e limitações:** limitado a até **4 anos consecutivos** de desconto, com reverificação anual obrigatória. Se não revalidar no prazo, migra automaticamente para o valor cheio do plano Individual (R$ 26,90/mês).

### 6.3 Amazon Prime (Atenção: não há plano estudante no Brasil)
- **Selo:** `Não disponível / Restrito`
- **Esclarecimento factual obrigatório:** embora existam planos *Prime Student* / *Prime Jovem* na Amazon dos EUA e de países europeus (como Espanha e Itália), **a Amazon Brasil (`amazon.com.br`) NÃO oferece plano nem desconto de estudante no Brasil**. A informação foi confirmada oficialmente pela equipe da Amazon no Fórum Oficial da Amazon Brasil (junho/2025). No Brasil, há apenas a assinatura padrão (atualmente R$ 19,90/mês ou R$ 166,80/ano, com 30 dias grátis de teste para novos assinantes).
- **Fonte oficial verificada:**
  - Resposta oficial da equipe Amazon Brasil: https://br.amazonforum.com/s/question/0D5Kf00003VL1DAKA1/desconto-para-estudante

### 6.4 Apple Educação Brasil (Apple Store Educacional + Apple Music Universitário)
- **Selo:** `Requer comprovante de matrícula`
- **O que oferece concretamente:**
  1. **Apple Music Universitário + Apple TV grátis:** assinatura do Apple Music por **R$ 12,90/mês** (1 mês grátis para novos assinantes, contra R$ 23,90 do Individual) que **inclui acesso gratuito ao Apple TV** enquanto o plano universitário estiver ativo. Funciona em Android, Windows, Web, iPhone/iPad e Mac.
  2. **Apple Store para Educação (Hardware e Software):** preços educacionais diferenciados para estudantes universitários (e até mesmo para quem acabou de ser **aprovado no vestibular**) na compra de **Mac, iPad e acessórios** (Apple Pencil, Magic Keyboard), **até 10% de desconto no AppleCare Protection Plan** e assinatura do **Apple Creator Studio** (Final Cut Pro, Logic Pro, Pixelmator Pro) por **R$ 14,90/mês**.
- **Como ativar (passo a passo):**
  - **Apple Music Universitário:** acesse https://offers.applemusic.apple/pt-br/student-offer (ou abra o app Apple Music → Estudante), conclua a verificação via **UNiDAYS** (ou SheerID caso solicitado no app) enviando seu Comprovante de Matrícula do Sagres e finalize a assinatura no ID Apple.
  - **Apple Store para Educação:** acesse https://www.apple.com/br-edu/store; caso solicitado durante a compra ou no atendimento, comprove vínculo com documento oficial/comprovante de matrícula da UNEB ou verificação UNiDAYS.
- **Links oficiais verificados:**
  - Oferta Apple Music Estudantes Brasil: https://offers.applemusic.apple/pt-br/student-offer
  - Suporte Apple Music Universitário (regras e 48 meses): https://support.apple.com/pt-br/106008
  - Apple Store para Educação Brasil: https://www.apple.com/br-edu/store
  - Termos e Condições Apple Educação Brasil (elegibilidade e cotas anuais): https://www.apple.com/br-edu/shop/open/salespolicies
- **Observações e limitações:** Apple Music Universitário vale por até **48 meses (4 anos)** com revalidação anual e não pode ser compartilhado em grupo familiar. Na Apple Store Educacional há limite anual por CPF (1 desktop, 1 Mac mini, 1 MacBook, 2 iPads e 2 acessórios com desconto/ano).

### 6.5 Documento Nacional do Estudante (DNE / CIE — Meia-Entrada)
- **Selo:** `Requer comprovante de matrícula`
- **O que oferece concretamente:** é a **Carteira de Identificação Estudantil (CIE)** no padrão nacional oficial emitido por **UNE, UBES e ANPG** com certificação digital do **ITI**, garantida pela **Lei da Meia-Entrada (Lei nº 12.933/2013 e Decreto nº 8.537/2015)**. Assegura **50% de desconto (meia-entrada)** em cinemas, teatros, shows, festivais e eventos esportivos em todos os 27 estados (em cota de até 40% dos ingressos disponíveis por evento).
- **Valores e validade (referência 2026/2027):**
  - **DNE Nacional:** **R$ 50,00 + frete** (válida até 31/03/2027). A versão digital fica disponível em minutos no aplicativo após aprovação; a via física chega pelos Correios.
  - **DNE Internacional (ISIC):** **R$ 80,00 + frete** (válida até 31/03/2027), somando descontos internacionais em mais de 130 países.
- **Como ativar (passo a passo):**
  1. Baixe seu **Comprovante de Matrícula** atualizado (com assinatura eletrônica) no Portal Sagres.
  2. Acesse https://www.documentodoestudante.com.br/ e clique em **Solicitar DNE**.
  3. Preencha seus dados, envie RG/CNH, uma foto sua de rosto (estilo documento) e o Comprovante de Matrícula do Sagres.
  4. Pague via Pix, cartão ou boleto e acesse a versão digital no aplicativo **DNE Digital**.
- **Link oficial verificado:** https://www.documentodoestudante.com.br/
- **Observações e limitações:** lembre-se que estudantes de baixa renda com **ID Jovem** (item abaixo) já têm direito à meia-entrada gratuitamente e também à isenção de taxa na emissão da carteira estudantil prevista no decreto.

### 6.6 ID Jovem (Identidade Jovem — Governo Federal)
- **Selo:** `Requer comprovante de matrícula` *(requisito é o CadÚnico atualizado — vale inclusive antes da matrícula ou para quem não é estudante)*
- **O que oferece concretamente (100% gratuito):**
  - **Meia-entrada** em cinemas, teatros, shows, eventos artísticos, culturais e esportivos em todo o Brasil (sem precisar pagar pela carteirinha da UNE/DNE!);
  - **2 vagas gratuitas** em transporte coletivo interestadual (ônibus, trem ou embarcação) por viagem + **2 vagas com 50% de desconto** caso as gratuitas já tenham sido preenchidas (muito útil para estudantes do interior que viajam entre estados);
  - **Isenção de pagamento de taxa** para emissão de Identidade Estudantil.
- **Quem tem direito:** jovens de **15 a 29 anos** com **renda familiar mensal total de até 2 salários mínimos**, inscritos no **Cadastro Único (CadÚnico)** com informações atualizadas nos últimos **24 meses**.
- **Como ativar (passo a passo):**
  1. Caso ainda não tenha ou esteja desatualizado há mais de 2 anos, procure o **CRAS** ou o setor do **CadÚnico** da sua prefeitura com os documentos da família.
  2. Com o CadÚnico ativo, acesse https://idjovem.juventude.gov.br/emitir-carteirinha (ou baixe o aplicativo **ID Jovem** na Google Play / App Store) e entre com sua conta **Gov.br** (informando CPF ou NIS).
  3. Gere a carteirinha virtual gratuitamente na hora.
- **Links oficiais verificados:**
  - Portal oficial ID Jovem: https://idjovem.juventude.gov.br/
  - Serviço oficial Gov.br: https://www.gov.br/pt-br/servicos/obter-a-carteira-de-identidade-jovem

---

## 7. Fontes Consultadas (URLs Verificadas)

### Fontes Oficiais da UNEB e RNP/CAPES
1. Portal oficial UNEB (Administração Central, contatos GERINF, UDO e Service Desk): https://portal.uneb.br/contatos-adm-central-2/
2. Portal UNEB — Página Principal e Acesso Rápido: https://portal.uneb.br/
3. Portal UNEB — Discentes: https://portal.uneb.br/discentes/
4. Portal 365 UNEB (Office 365 para alunos): https://portal365.uneb.br/
5. Acesso UNEB (Troca e recuperação de senha): https://acesso.uneb.br/
6. Manual oficial Acesso UNEB (GERINF/Manuais de Sistemas): https://manuaisdesistemas.uneb.br/pt-br/ACESSOUNEB
7. Manual oficial Acesso UNEB (PDF GERINF): https://gerinf.uneb.br/wp-content/uploads/2023/01/Manual-Acesso-UNEB-troca-de-senha.pdf
8. Infográfico Acesso UNEB (EPP/GERINF): https://epp.uneb.br/wp-content/uploads/2023/02/Infografico_Acesso-UNEB-Fev_2023.pdf
9. Manual Central de Serviços UNEB (CSU): https://manuaisdesistemas.uneb.br/pt-br/CSU
10. Manual SPGU/UNEB (regras sobre e-mail institucional de servidores/terceirizados e `sd@uneb.br`): https://manualspgu.uneb.br/doku.php?id=acesso
11. Tutorial de Acesso para Alunos (Pós-Crítica/UNEB, abr/2025 — confirma Portal 365, OneDrive 100 GB, Minha Biblioteca e ausência de caixa de e-mail institucional discente): https://www.poscritica.uneb.br/wp-content/uploads/2025/04/Tutorial-de-acesso-para-alunos.pdf
12. Orientações de Acesso aos Portais UNEB/UNEAD (set/2026 — passo a passo Sagres, senha padrão e Portal 365): https://unead.uneb.br/wp-content/uploads/2026/09/Orientacoes-de-acesso-aos-nossos-portais-PDF-1.pdf
13. Portal Acadêmico Sagres UNEB: https://www.portalacademico.uneb.br/
14. Estrutura DCET II — Alagoinhas (Coordenação de TI): https://dcet.alagoinhas.uneb.br/estrutura/
15. Estrutura DEDC II — Alagoinhas (Coordenação de TI e Comunicação): https://dedc.alagoinhas.uneb.br/estrutura/
16. Estrutura DLLARTES II — Alagoinhas (Coordenação de Informática): https://www.dllartes2.uneb.br/estrutura/
17. Biblioteca Campus II — Alagoinhas (Cadastramento SISB): https://bibliotecacampus2.uneb.br/
18. Lista Oficial de Clientes Rede CAFe — RNP (UNEB confirmada): https://ajuda.rnp.br/cafe/cafe/lista-clientes
19. Portal de Periódicos da CAPES: https://www.periodicos.capes.gov.br/
20. Guia oficial RNP — Acesso ao Portal de Periódicos da CAPES via CAFe: https://www.rnp.br/2020/12/17/como-acessar-o-portal-de-peridicos-da-capes-usando-a-cafe/

### Fontes Oficiais de Plataformas, Programas e Direitos Estudantis
21. Microsoft 365 Education Licenses (limites A1 / OneDrive 100 GB): https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start/all-license
22. Compare planos Microsoft 365 Education (Brasil): https://www.microsoft.com/pt-br/education/products/microsoft-365/compare-microsoft-365-education-plans
23. Azure for Students (Microsoft Azure): https://azure.microsoft.com/en-us/free/students
24. Azure for Students — Detalhes da oferta: https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p
25. Azure Dev Tools for Teaching: https://azureforeducation.microsoft.com/devtools/
26. Azure Education Hub FAQ (Volume Licensing e Windows 11 Education): https://learn.microsoft.com/en-us/azure/education-hub/azure-dev-tools-teaching/program-faq
27. GitHub Student Developer Pack: https://education.github.com/pack
28. GitHub Education Docs (troubleshooting e documento de matrícula): https://docs.github.com/en/education/about-github-education/github-education-for-students/solving-problems-with-your-github-education-access
29. JetBrains Student Pack: https://www.jetbrains.com/academy/student-pack/
30. JetBrains Support (licenças educacionais e renovação): https://sales.jetbrains.com/hc/en-gb/articles/207241195-Do-you-offer-free-educational-licenses-for-students-and-teachers
31. Google Gemini para Estudantes (Brasil): https://gemini.google/br/students/?hl=pt-BR
32. Blog do Google Brasil — 1 ano de Gemini AI Plus estudante (ago/2026): https://blog.google/intl/pt-br/produtos/semestre-com-1-ano-de-gemini-estudante/
33. Google One para Estudantes (Brasil): https://one.google.com/intl/pt-BR_br/about/articles/google-ai-for-students/
34. Google Cloud for Students: https://cloud.google.com/edu/students
35. Figma for Education (Central de Ajuda PT-BR): https://help.figma.com/hc/pt-br/articles/360041061214-Figma-for-Education
36. Canva Educação — Diretrizes de Elegibilidade (exclusivo Educação Básica): https://www.canva.com/pt_br/educacao/elegibilidade/
37. Canva para Estudantes (Ensino Básico vs. Universidades): https://www.canva.com/pt_br/educacao/estudantes/
38. Notion for Education (Help Center): https://www.notion.com/help/notion-for-education
39. Notion + GitHub Student Pack (resgate alternativo oficial): https://app.notion.com/githubstudentpack
40. Autodesk Education Home: https://www.autodesk.com/education/home
41. Miro Community — Confirmação oficial de suspensão de novas contas Miro Education (nov/2026): https://community.miro.com/ask-the-community-45/educational-miro-accounts-29601
42. Spotify Premium Universitário (Brasil): https://www.spotify.com/br-pt/student/
43. Spotify Support — Premium Universitário: https://support.spotify.com/br-pt/article/premium-student/
44. YouTube Premium Estudante: https://www.youtube.com/premium/student
45. Ajuda do YouTube — Desconto de estudante: https://support.google.com/youtube/answer/9158808?hl=pt-BR
46. Blog do DNE — YouTube Premium para estudante no Brasil (nov/2026): https://www.documentodoestudante.com.br/blog/2026/11/11/youtube-premium-para-estudante/
47. Fórum Oficial Amazon Brasil — Ausência de desconto/plano estudante (jun/2025): https://br.amazonforum.com/s/question/0D5Kf00003VL1DAKA1/desconto-para-estudante
48. Apple Store para Educação Brasil: https://www.apple.com/br-edu/store
49. Apple Educação Brasil — Termos e Condições: https://www.apple.com/br-edu/shop/open/salespolicies
50. Apple Music — Oferta Estudantes Brasil: https://offers.applemusic.apple/pt-br/student-offer
51. Suporte Apple — Assinatura Estudantil Apple Music: https://support.apple.com/pt-br/106008
52. Documento Nacional do Estudante (DNE / CIE): https://www.documentodoestudante.com.br/
53. Portal Oficial ID Jovem (Secretaria Nacional de Juventude): https://idjovem.juventude.gov.br/
54. Portal Gov.br — Obter ID Jovem: https://www.gov.br/pt-br/servicos/obter-a-carteira-de-identidade-jovem
