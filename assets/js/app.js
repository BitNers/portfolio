(() => {
  "use strict";

  const EMAIL = "wesleyalvessilva@outlook.com.br";
  const THEME_KEY = "bitners-datasheet-theme";
  const BASE_PATH = document.documentElement.dataset.base || ".";
  const DEFAULT_LANG = document.documentElement.dataset.defaultLang === "en" ? "en" : "pt";

  const CV_PATHS = {
    pt: `${BASE_PATH}/assets/docs/cv-wesley-2024.pdf`,
    en: `${BASE_PATH}/assets/docs/cv-wesley-2023 - english.pdf`,
  };

  const I18N = {
    pt: {
      meta_title: "DOC // WESLEY SILVA — Engenheiro Back-End (.NET, Python, SQL Tuning)",
      meta_desc:
        "Datasheet profissional de Wesley Silva (BitNers), Engenheiro Back-End com 7+ anos em TI e Engenharia de Software. C# (.NET Core), Python, SQL Tuning, RabbitMQ e Hardware/Engenharia Reversa.",
      skip_content: "Pular para o conteúdo",

      nav_exp: "Trajetória",
      nav_proj: "Projetos",
      nav_stack: "Stack",
      nav_contact: "Contato",
      btn_theme_paper: "DARK",
      btn_theme_dark: "PAPER",
      aria_theme_toggle: "Alternar modo papel técnico e grafite escuro",
      aria_menu_toggle: "Abrir menu",
      btn_menu: "MENU",

      hero_kicker: "SEC 00 // ENGENHARIA BACK-END · RIO DE JANEIRO, BR",
      hero_title: "Engenharia Back-End, integrações críticas e performance de dados em produção.",
      hero_summary:
        "Mais de 7 anos em TI e Engenharia de Software projetando e sustentando APIs em C# (.NET Core), mensageria assíncrona com RabbitMQ, automações operacionais em Python e otimização de consultas em SQL Server e PostgreSQL.",
      hero_cta_proj: "Ver Índice de Projetos [↓]",
      hero_cta_cv: "Baixar CV [PDF]",

      spec_k_role: "Especialidade",
      spec_v_role: "Back-End .NET, Mensageria & Tuning SQL",
      spec_k_stack: "Stack Primária",
      spec_v_stack: "C# (.NET Core) · Python · SQL Server · RabbitMQ",
      spec_k_exp: "Experiência",
      spec_v_exp: "7+ Anos (Jun 2019 — Atual)",
      spec_k_now: "Operação Atual",
      spec_v_now: "Fadami — Software & Innovation",
      spec_k_edu: "Formação",
      spec_v_edu: "B.Sc. Ciência da Computação (UNIAN)",
      spec_k_lang: "Idiomas",
      spec_v_lang: "PT-BR (Nativo) · EN (B2/C1 Técnico)",

      sec1_title: "Experiência Profissional",
      sec1_meta: "REGISTRO CRONOLÓGICO // 2019 — 2026",

      exp1_code: "01.1 // MAR 2023 — ATUAL",
      exp1_company: "Fadami — Software & Innovation",
      exp1_role: "Analista de Desenvolvimento de Sistemas (Back-End .NET)",
      exp1_loc: "RIO DE JANEIRO, RJ · PRODUÇÃO ATIVA",
      exp1_b1:
        "<strong>Sistemas para concessionárias de rodovias:</strong> desenvolvimento e manutenção evolutiva de aplicações web e APIs em C# (.NET Core) voltadas à gestão operacional.",
      exp1_b2:
        "<strong>Integrações regulatórias e de arrecadação:</strong> sustentação e arquitetura de integrações com operadoras de arrecadação e agências reguladoras (ANTT e AGERBA).",
      exp1_b3:
        "<strong>Mensageria, dados híbridos e infraestrutura:</strong> implementação de filas em RabbitMQ, persistência em MongoDB e bancos relacionais, além de operação de serviços em Linux (systemd) e Windows Server.",

      exp2_code: "01.2 // JUN 2021 — DEZ 2022",
      exp2_company: "MyCloud Software",
      exp2_role: "Analista de Desenvolvimento de Sistemas",
      exp2_loc: "RIO DE JANEIRO, RJ",
      exp2_b1:
        "<strong>Sistemas corporativos e ERP:</strong> desenvolvimento e manutenção de aplicações em C# (.NET Framework) integradas a fluxos de ERP, BackOffice e SAP.",
      exp2_b2:
        "<strong>Otimização em SQL Server:</strong> diagnóstico de planos de execução, tuning de consultas críticas e melhorias estruturais em Microsoft SQL Server.",
      exp2_b3:
        "<strong>Mobile corporativo e servidores:</strong> manutenção de aplicativos em Flutter, Java para Android e WebView, além de administração de infraestrutura Windows/redes.",

      exp3_code: "01.3 // JUN 2019 — JUN 2021",
      exp3_company: "IBGE — Instituto Brasileiro de Geografia e Estatística",
      exp3_role: "Estagiário — Gerência de TI em Produção",
      exp3_loc: "RIO DE JANEIRO, RJ",
      exp3_b1:
        "<strong>Operação de pesquisas nacionais:</strong> monitoramento e suporte em ambientes de produção críticos para pesquisas de escala nacional (Censo Demográfico e PNADC).",
      exp3_b2:
        "<strong>Automação operacional:</strong> desenvolvimento de scripts e rotinas automatizadas em Python, PowerShell e Shell Script para reduzir tarefas manuais de deploy e suporte.",
      exp3_b3:
        "<strong>Banco de dados e documentação:</strong> prática operacional em PostgreSQL, criação de manuais técnicos e portais corporativos internos.",

      sec2_title: "Índice Técnico de Projetos",
      filter_all: "Todos [04]",
      filter_backend: "Back-End",
      filter_data: "Dados & SQL",
      filter_hardware: "Hardware",

      th_id: "ID",
      th_proj: "Projeto / Sistema",
      th_dom: "Domínio",
      th_stack: "Stack Principal",
      th_ref: "Ref",
      th_state: "Abrir",

      lbl_prob: "01 // Problema",
      lbl_dec: "02 // Decisão Técnica",
      lbl_res: "03 // Resultado",
      link_github: "Repositório GitHub ↗",
      link_github_all: "Explorar GitHub ↗",
      note_prop: "SISTEMA CORPORATIVO EM PRODUÇÃO (CÓDIGO PROPRIETÁRIO)",

      p1_name: "Integração Regulatória & Mensageria Rodoviária",
      p1_dom: "Back-End & Filas",
      p1_stack: "C# .NET Core · RabbitMQ · MongoDB",
      p1_ref: "2023—ATUAL",
      p1_prob:
        "Concessionárias de rodovias precisam transmitir eventos operacionais e transações de arrecadação para operadoras e agências reguladoras (ANTT, AGERBA). Fluxos síncronos sofrem bloqueio e risco de perda de rastreabilidade quando serviços externos oscilam.",
      p1_dec:
        "Desacoplamento assíncrono via filas RabbitMQ, serviços C# (.NET Core) executados como daemons systemd em Linux e persistência híbrida unindo banco relacional (consistência transacional) e MongoDB (payloads e histórico de auditoria).",
      p1_res:
        "Pipeline resiliente a indisponibilidades temporárias de terceiros, reprocessamento controlado, auditoria ponta a ponta dos envios regulatórios e operação estável monitorada.",
      p1_flow: "[ARRECADAÇÃO] ──► [API .NET CORE] ──► [RABBITMQ] ──► [WORKERS SYSTEMD] ──► [ANTT/AGERBA + SQL/MONGO]",

      p2_name: "NotesAPI — Identidade OpenID Connect & REST API",
      p2_dom: "Back-End & Auth",
      p2_stack: "ASP.NET Core 7 · OpenIddict · SQL Server",
      p2_ref: "OPEN SOURCE",
      p2_prob:
        "Construir uma Web API multiusuário com autenticação e autorização baseadas em padrões abertos de mercado (OAuth 2.0 / OpenID Connect), evitando controle improvisado de sessão.",
      p2_dec:
        "Separação arquitetural entre servidor de identidade (OpenIddict) e API de recursos em .NET 7, validação stateless via JWT, persistência com Entity Framework Core em SQL Server e coleção de testes versionada.",
      p2_res:
        "Arquitetura modular pronta para múltiplos clientes autenticados, isolamento de dados por usuário e fluxos padronizados de emissão e validação de tokens.",
      p2_flow: "[CLIENTE] ──► [IDENTITY OPENIDDICT] ──► [JWT OIDC] ──► [ASP.NET CORE 7 API] ──► [EF CORE / SQL SERVER]",

      p3_name: "Tuning de Consultas SQL Server & Automação em Python",
      p3_dom: "Dados & Operação",
      p3_stack: "SQL Server · Execution Plans · Python",
      p3_ref: "ERP & OPS",
      p3_prob:
        "Consultas críticas de relatórios ERP degradavam sob carga em produção por predicados não otimizados, enquanto deploys e verificações de servidores dependiam de execução manual repetitiva.",
      p3_dec:
        "Diagnóstico sistemático via Execution Plans no SQL Server (refatoração SARGable e criação de índices cobertos) aliado a scripts em Python, PowerShell, Shell Script e containers Docker.",
      p3_res:
        "Redução expressiva de leituras lógicas e contenção em banco, padronização de deploys e menor incidência de erro humano nas rotinas de produção (veja o simulador técnico abaixo).",
      p3_flow: "[QUERY ERP LENTA] ──► [EXECUTION PLAN + ÍNDICE INCLUDE] ──► [INDEX SEEK] // [PYTHON + POWERSHELL OPS]",

      p4_name: "Engenharia Reversa de Protocolo Bluetooth em Multímetro",
      p4_dom: "Hardware & C++",
      p4_stack: "C/C++ · Arduino · BLE Serial · OLED I2C",
      p4_ref: "PROTÓTIPO",
      p4_prob:
        "Multímetros digitais Bluetooth operam com protocolos proprietários sem documentação aberta, restringindo a telemetria remota ao aplicativo fechado do fabricante.",
      p4_dec:
        "Captura e engenharia reversa dos pacotes binários Bluetooth/seriais do instrumento, decodificação bit a bit de escala, polaridade e unidade em C/C++ (Arduino) e renderização em tempo real em visor OLED I2C.",
      p4_res:
        "Visor remoto independente funcional para bancada e campo (útil para eletricistas), comprovando capacidade de análise de baixo nível e decodificação de protocolos binários.",
      p4_flow: "[MULTÍMETRO BLE] ──► [SNIFFING BINÁRIO] ──► [PARSER C/C++ ARDUINO] ──► [DISPLAY OLED 128x64 I2C]",
      p4_fig_label: "FIG 04.1 // PROTÓTIPO EM BANCADA",
      p4_fig_desc:
        "Leitura decodificada em tempo real exibida em display OLED I2C conectado à protoboard via firmware C/C++ próprio.",

      lab_title: "LAB 02.B // INSPEÇÃO INTERATIVA DE SQL EXECUTION PLAN",
      lab_btn_before: "[01] ANTES: TABLE SCAN · 1.420 ms",
      lab_btn_after: "[02] DEPOIS: INDEX SEEK · 8 ms",
      lab_code_label: "CONSULTA T-SQL & ESTRATÉGIA DE ÍNDICE",
      lab_m1_label: "TEMPO DECORRIDO",
      lab_m2_label: "LOGICAL READS",
      lab_m3_label: "SUBTREE COST",
      lab_ops_label: "ÁRVORE DE OPERADORES DO EXECUTION PLAN",

      sec3_title: "Matriz de Stack Técnica",
      sec3_meta: "ORGANIZADA POR CAMADA OPERACIONAL",
      st1_title: "Back-End & Arquitetura",
      st2_title: "Dados, Tuning & Mensageria",
      st3_title: "Infraestrutura & Operação",
      st4_title: "Hardware & Complementar",

      about_kicker: "NOTA DE ENGENHARIA // PERFIL",
      about_p1:
        "<strong>Wesley Silva</strong> atua com desenvolvimento Back-End no Rio de Janeiro e é Bacharel em <strong>Ciência da Computação</strong> pela UNIAN (2018–2021). Sua base foi formada diretamente na Gerência de TI em Produção do IBGE, evoluindo para sistemas corporativos ERP e arquitetura de integrações críticas em .NET.",
      about_p2:
        "A abordagem técnica prioriza previsibilidade em produção: código desacoplado, análise objetiva de planos de execução em banco de dados, automação de tarefas operacionais e diagnóstico de baixo nível quando necessário.",

      notes_kicker: "REF // DOCUMENTAÇÃO ABERTA",
      notes_title: "Ciência da Computação de A a Z",
      notes_desc:
        "Repositório público e portal técnico compilando fundamentos de Ciência da Computação — estruturas de dados, redes e conceitos base organizados de forma direta.",
      notes_cta_site: "Abrir Portal ↗",
      notes_cta_repo: "Código-Fonte ↗",

      contact_kicker: "SEC 04 // CONTATO DIRETO",
      contact_heading: "Canal direto para engenharia, arquitetura ou posições Back-End Sênior.",
      contact_sub:
        "Sem formulários com campo de telefone ou serviços externos instáveis. Copie o endereço abaixo com um clique ou utilize os links diretos.",
      btn_copy: "COPIAR E-MAIL",
      btn_copied: "COPIADO [OK]",
      btn_mailto: "MAILTO ↗",
      copy_live: "Endereço de e-mail copiado.",
      link_cv_label: "03 // CURRÍCULO PDF (PT)",
      link_cv_file: "cv-wesley-2024.pdf",

      footer_left: "DOC // WESLEY.SILVA.PORTFOLIO · REV 2026",
      footer_right: "HTML/CSS/JS ESTÁTICO · ZERO DEPENDÊNCIAS EXTERNAS · RIO DE JANEIRO, BR",
    },
    en: {
      meta_title: "DOC // WESLEY SILVA — Back-End Engineer (.NET, Python, SQL Tuning)",
      meta_desc:
        "Technical datasheet portfolio of Wesley Silva (BitNers), Back-End Software Engineer with 7+ years across Software Engineering & Production IT. C# (.NET Core), Python, SQL Tuning, RabbitMQ & Hardware Reverse Engineering.",
      skip_content: "Skip to content",

      nav_exp: "Experience",
      nav_proj: "Projects",
      nav_stack: "Stack",
      nav_contact: "Contact",
      btn_theme_paper: "DARK",
      btn_theme_dark: "PAPER",
      aria_theme_toggle: "Toggle technical paper and dark graphite theme",
      aria_menu_toggle: "Open menu",
      btn_menu: "MENU",

      hero_kicker: "SEC 00 // BACK-END SOFTWARE ENGINEERING · RIO DE JANEIRO, BR",
      hero_title: "Back-End engineering, critical integrations, and production data performance.",
      hero_summary:
        "7+ years across Software Engineering and Production IT designing and operating C# (.NET Core) APIs, asynchronous RabbitMQ messaging, Python operational automation, and SQL Server / PostgreSQL query optimization.",
      hero_cta_proj: "View Project Index [↓]",
      hero_cta_cv: "Download CV [PDF]",

      spec_k_role: "Specialty",
      spec_v_role: ".NET Back-End, Messaging & SQL Tuning",
      spec_k_stack: "Primary Stack",
      spec_v_stack: "C# (.NET Core) · Python · SQL Server · RabbitMQ",
      spec_k_exp: "Experience",
      spec_v_exp: "7+ Years (Jun 2019 — Present)",
      spec_k_now: "Current Role",
      spec_v_now: "Fadami — Software & Innovation",
      spec_k_edu: "Education",
      spec_v_edu: "B.Sc. Computer Science (UNIAN)",
      spec_k_lang: "Languages",
      spec_v_lang: "PT-BR (Native) · EN (B2/C1 Working)",

      sec1_title: "Professional Experience",
      sec1_meta: "CHRONOLOGICAL LEDGER // 2019 — 2026",

      exp1_code: "01.1 // MAR 2023 — PRESENT",
      exp1_company: "Fadami — Software & Innovation",
      exp1_role: "Systems Development Analyst (Back-End .NET)",
      exp1_loc: "RIO DE JANEIRO, RJ · ACTIVE PRODUCTION",
      exp1_b1:
        "<strong>Highway concessionaire systems:</strong> designing and maintaining C# (.NET Core) web applications and APIs supporting operational management.",
      exp1_b2:
        "<strong>Regulatory and toll-collection integrations:</strong> architecting and operating integrations with toll-collection operators and regulatory agencies (ANTT and AGERBA).",
      exp1_b3:
        "<strong>Messaging, hybrid data &amp; infrastructure:</strong> implementing RabbitMQ queues, MongoDB and relational SQL persistence, and managing Linux (systemd) and Windows Server services.",

      exp2_code: "01.2 // JUN 2021 — DEC 2022",
      exp2_company: "MyCloud Software",
      exp2_role: "Systems Development Analyst",
      exp2_loc: "RIO DE JANEIRO, RJ",
      exp2_b1:
        "<strong>Enterprise systems &amp; ERP:</strong> developing and maintaining C# (.NET Framework) applications integrated with ERP, BackOffice, and SAP workflows.",
      exp2_b2:
        "<strong>SQL Server optimization:</strong> execution plan diagnostics, critical query tuning, and schema improvements on Microsoft SQL Server.",
      exp2_b3:
        "<strong>Enterprise mobile &amp; servers:</strong> maintaining Flutter, Java Android, and WebView applications alongside Windows server and network infrastructure.",

      exp3_code: "01.3 // JUN 2019 — JUN 2021",
      exp3_company: "IBGE — Brazilian Institute of Geography and Statistics",
      exp3_role: "Production IT Management Intern",
      exp3_loc: "RIO DE JANEIRO, RJ",
      exp3_b1:
        "<strong>National survey operations:</strong> monitoring and supporting high-visibility production servers powering Brazil's Census and PNADC surveys.",
      exp3_b2:
        "<strong>Operational automation:</strong> built automated deployment and support scripts in Python, PowerShell, and Shell Script to eliminate manual toil.",
      exp3_b3:
        "<strong>Databases &amp; documentation:</strong> hands-on PostgreSQL operations, technical runbooks, and internal corporate portals.",

      sec2_title: "Technical Project Index",
      filter_all: "All [04]",
      filter_backend: "Back-End",
      filter_data: "Data & SQL",
      filter_hardware: "Hardware",

      th_id: "ID",
      th_proj: "Project / System",
      th_dom: "Domain",
      th_stack: "Primary Stack",
      th_ref: "Ref",
      th_state: "Toggle",

      lbl_prob: "01 // Problem",
      lbl_dec: "02 // Technical Decision",
      lbl_res: "03 // Outcome",
      link_github: "GitHub Repository ↗",
      link_github_all: "Explore GitHub ↗",
      note_prop: "PRODUCTION ENTERPRISE SYSTEM (PROPRIETARY SOURCE)",

      p1_name: "Regulatory Integration & Highway Messaging Pipeline",
      p1_dom: "Back-End & Queues",
      p1_stack: "C# .NET Core · RabbitMQ · MongoDB",
      p1_ref: "2023—NOW",
      p1_prob:
        "Highway concessionaires must transmit operational events and toll-collection transactions to external operators and regulatory agencies (ANTT, AGERBA). Synchronous pipelines block and risk losing audit trails during external downtime.",
      p1_dec:
        "Asynchronous decoupling via RabbitMQ queues, C# (.NET Core) services running under Linux systemd daemons, and polyglot storage pairing relational SQL (transactional integrity) with MongoDB (payloads and audit history).",
      p1_res:
        "Resilient pipeline insulated from third-party outages, controlled retries, end-to-end regulatory traceability, and stable monitored production operations.",
      p1_flow: "[OPERATORS] ──► [.NET CORE API] ──► [RABBITMQ] ──► [SYSTEMD WORKERS] ──► [ANTT/AGERBA + SQL/MONGO]",

      p2_name: "NotesAPI — OpenID Connect Identity & REST API",
      p2_dom: "Back-End & Auth",
      p2_stack: "ASP.NET Core 7 · OpenIddict · SQL Server",
      p2_ref: "OPEN SOURCE",
      p2_prob:
        "Build a multi-user Web API secured by open industry standards (OAuth 2.0 / OpenID Connect), avoiding fragile ad-hoc session management.",
      p2_dec:
        "Separated Identity server (OpenIddict) from the .NET 7 resource API, enforced stateless JWT validation, implemented Entity Framework Core persistence on SQL Server, and versioned a request test suite.",
      p2_res:
        "Modular architecture ready for authenticated clients, per-user data isolation, and standardized token issuance and validation flows.",
      p2_flow: "[CLIENT] ──► [OPENIDDICT IDENTITY] ──► [JWT OIDC] ──► [ASP.NET CORE 7 API] ──► [EF CORE / SQL SERVER]",

      p3_name: "SQL Server Query Tuning & Python Operational Automation",
      p3_dom: "Data & Ops",
      p3_stack: "SQL Server · Execution Plans · Python",
      p3_ref: "ERP & OPS",
      p3_prob:
        "Critical ERP reporting queries degraded under production workloads due to non-optimized predicates, while deployments and server checks relied on repetitive manual procedures.",
      p3_dec:
        "Systematic Execution Plan diagnostics in SQL Server (SARGable predicate refactoring and covering indexes) combined with Python, PowerShell, Shell Script, and Docker automation.",
      p3_res:
        "Sharp drop in logical reads and lock contention, repeatable deployment workflows, and reduced human error in production operations (see interactive lab below).",
      p3_flow: "[SLOW ERP QUERY] ──► [EXECUTION PLAN + INCLUDE INDEX] ──► [INDEX SEEK] // [PYTHON + POWERSHELL OPS]",

      p4_name: "Bluetooth Protocol Reverse Engineering on Digital Multimeter",
      p4_dom: "Hardware & C++",
      p4_stack: "C/C++ · Arduino · BLE Serial · OLED I2C",
      p4_ref: "PROTOTYPE",
      p4_prob:
        "Commercial Bluetooth multimeters transmit over undocumented proprietary protocols, locking live measurement telemetry inside vendor mobile apps.",
      p4_dec:
        "Captured and reverse-engineered raw Bluetooth/serial binary packets, decoding scale, polarity, and unit bits in C/C++ (Arduino) and rendering live output on an I2C OLED display.",
      p4_res:
        "Working standalone remote display prototype for bench and field work (useful for electricians), proving low-level debugging and binary protocol decoding skill.",
      p4_flow: "[BLE MULTIMETER] ──► [BINARY SNIFFING] ──► [ARDUINO C/C++ PARSER] ──► [128x64 I2C OLED]",
      p4_fig_label: "FIG 04.1 // BENCH PROTOTYPE",
      p4_fig_desc:
        "Live decoded measurement rendered on a 128x64 I2C OLED module on a breadboard running custom C/C++ parser firmware.",

      lab_title: "LAB 02.B // INTERACTIVE SQL EXECUTION PLAN INSPECTOR",
      lab_btn_before: "[01] BEFORE: TABLE SCAN · 1,420 ms",
      lab_btn_after: "[02] AFTER: INDEX SEEK · 8 ms",
      lab_code_label: "T-SQL QUERY & INDEX STRATEGY",
      lab_m1_label: "ELAPSED TIME",
      lab_m2_label: "LOGICAL READS",
      lab_m3_label: "SUBTREE COST",
      lab_ops_label: "EXECUTION PLAN OPERATOR TREE",

      sec3_title: "Technical Stack Matrix",
      sec3_meta: "GROUPED BY OPERATIONAL LAYER",
      st1_title: "Back-End & Architecture",
      st2_title: "Data, Tuning & Messaging",
      st3_title: "Infrastructure & Operations",
      st4_title: "Hardware & Complementary",

      about_kicker: "ENGINEERING NOTE // PROFILE",
      about_p1:
        "<strong>Wesley Silva</strong> is a Back-End Software Engineer based in Rio de Janeiro with a B.Sc. in <strong>Computer Science</strong> from UNIAN (2018–2021). His foundation was built inside Production IT Management at IBGE before advancing into ERP systems and critical .NET integrations.",
      about_p2:
        "The engineering approach favors production predictability: decoupled services, evidence-based database execution plan tuning, practical operational automation, and low-level troubleshooting when required.",

      notes_kicker: "REF // OPEN DOCUMENTATION",
      notes_title: "Computer Science — From Zero to Hero",
      notes_desc:
        "Public repository and technical study portal compiling core Computer Science fundamentals — data structures, networking, and foundational concepts.",
      notes_cta_site: "Open Portal ↗",
      notes_cta_repo: "Source Repo ↗",

      contact_kicker: "SEC 04 // DIRECT CONTACT",
      contact_heading: "Direct channel for engineering, architecture, or Senior Back-End roles.",
      contact_sub:
        "No forms asking for phone numbers or fragile third-party endpoints. Copy the email address in one click or use the direct links.",
      btn_copy: "COPY EMAIL",
      btn_copied: "COPIED [OK]",
      btn_mailto: "MAILTO ↗",
      copy_live: "Email address copied to clipboard.",
      link_cv_label: "03 // RESUME PDF (EN)",
      link_cv_file: "cv-wesley-2023 - english.pdf",

      footer_left: "DOC // WESLEY.SILVA.PORTFOLIO · REV 2026",
      footer_right: "STATIC HTML/CSS/JS · ZERO EXTERNAL RUNTIME DEPS · RIO DE JANEIRO, BR",
    },
  };

  const SQL_PLANS = {
    before: {
      pt: {
        code: `-- Predicado nao-SARGable impede uso de indice + SELECT *\nSELECT *\nFROM dbo.TransacoesArrecadacao\nWHERE YEAR(dt_evento) = 2026\n  AND status_envio = 'PENDENTE'\nORDER BY dt_evento DESC;`,
        note: "A função YEAR(dt_evento) na cláusula WHERE obriga o SQL Server a varrer todas as páginas da tabela (Table Scan) e ordenar 1,2M de registros em memória/tempdb.",
        elapsed: "1.420 ms",
        reads: "18.420",
        cost: "14.820",
        verdict: "DIAGNÓSTICO // GARGALO: TABLE SCAN (84%) + SORT EM MEMÓRIA — NON-SARGABLE",
        isBad: true,
        ops: [
          { name: "Table Scan [dbo.TransacoesArrecadacao]", pct: 84, meta: "1.240.000 rows read · 18.420 pages (8KB)", bottleneck: true },
          { name: "Sort (ORDER BY dt_evento DESC)", pct: 14, meta: "Memory grant spike · TempDB spill risk", bottleneck: false },
          { name: "SELECT (Output Projection)", pct: 2, meta: "All columns transferred (SELECT *)", bottleneck: false },
        ],
      },
      en: {
        code: `-- Non-SARGable predicate blocks index seek + SELECT *\nSELECT *\nFROM dbo.TollTransactions\nWHERE YEAR(event_date) = 2026\n  AND sync_status = 'PENDING'\nORDER BY event_date DESC;`,
        note: "Wrapping event_date inside YEAR() prevents index seeks, forcing SQL Server to scan every data page (Table Scan) and sort 1.2M rows.",
        elapsed: "1,420 ms",
        reads: "18,420",
        cost: "14.820",
        verdict: "DIAGNOSTIC // BOTTLENECK: TABLE SCAN (84%) + SORT SPILL — NON-SARGABLE",
        isBad: true,
        ops: [
          { name: "Table Scan [dbo.TollTransactions]", pct: 84, meta: "1,240,000 rows read · 18,420 pages (8KB)", bottleneck: true },
          { name: "Sort (ORDER BY event_date DESC)", pct: 14, meta: "High memory grant · TempDB spill risk", bottleneck: false },
          { name: "SELECT (Output Projection)", pct: 2, meta: "Wide row transfer (SELECT *)", bottleneck: false },
        ],
      },
    },
    after: {
      pt: {
        code: `-- Indice coberto + predicado SARGable por intervalo\nCREATE NONCLUSTERED INDEX IX_Transacoes_Status_Data\n  ON dbo.TransacoesArrecadacao (status_envio, dt_evento DESC)\n  INCLUDE (id_concessao, valor_tarifa);\n\nSELECT id_concessao, dt_evento, valor_tarifa\nFROM dbo.TransacoesArrecadacao\nWHERE status_envio = 'PENDENTE'\n  AND dt_evento >= '2026-01-01' AND dt_evento < '2027-01-01'\nORDER BY dt_evento DESC;`,
        note: "O filtro por intervalo habilita Index Seek direto na B-Tree já ordenada por dt_evento DESC, enquanto INCLUDE elimina Key Lookups na tabela base.",
        elapsed: "8 ms",
        reads: "42",
        cost: "0.038",
        verdict: "DIAGNÓSTICO // ÓTIMO: COVERING INDEX SEEK · -99.4% LATÊNCIA · 0 KEY LOOKUPS",
        isBad: false,
        ops: [
          { name: "Index Seek [IX_Transacoes_Status_Data]", pct: 12, meta: "310 rows read · 42 logical reads · 0 Key Lookups", bottleneck: false },
          { name: "Sort Eliminated (Index Ordered DESC)", pct: 0, meta: "Zero TempDB spill · Pre-ordered B-Tree leaf pages", bottleneck: false },
          { name: "SELECT (Covered Columns Only)", pct: 2, meta: "Narrow payload (3 columns)", bottleneck: false },
        ],
      },
      en: {
        code: `-- Covering index + SARGable range predicate\nCREATE NONCLUSTERED INDEX IX_Toll_Status_Date\n  ON dbo.TollTransactions (sync_status, event_date DESC)\n  INCLUDE (concession_id, tariff_amount);\n\nSELECT concession_id, event_date, tariff_amount\nFROM dbo.TollTransactions\nWHERE sync_status = 'PENDING'\n  AND event_date >= '2026-01-01' AND event_date < '2027-01-01'\nORDER BY event_date DESC;`,
        note: "Range filtering unlocks a direct B-Tree Index Seek already ordered by event_date DESC, while INCLUDE columns eliminate Key Lookups.",
        elapsed: "8 ms",
        reads: "42",
        cost: "0.038",
        verdict: "DIAGNOSTIC // OPTIMAL: COVERING INDEX SEEK · -99.4% LATENCY · 0 KEY LOOKUPS",
        isBad: false,
        ops: [
          { name: "Index Seek [IX_Toll_Status_Date]", pct: 12, meta: "310 rows read · 42 logical reads · 0 Key Lookups", bottleneck: false },
          { name: "Sort Eliminated (Ordered B-Tree)", pct: 0, meta: "Zero TempDB spill · Leaf pages pre-sorted DESC", bottleneck: false },
          { name: "SELECT (Covered Columns Only)", pct: 2, meta: "Narrow payload (3 columns)", bottleneck: false },
        ],
      },
    },
  };

  let currentLang = DEFAULT_LANG;
  let currentSqlMode = "before";
  let oledChannel = 0; // 0 = Scroll V-DC Multimeter, 1 = System Metrics
  const startTime = Date.now();
  const waveHistory = new Array(28).fill(0);

  /* ---------------- Theme Management (Default: Technical Paper #F2F1EC) ---------------- */
  function updateThemeButtonLabel(theme) {
    const label = document.getElementById("theme-label");
    if (!label) return;
    const dict = I18N[currentLang];
    label.textContent = theme === "dark" ? dict.btn_theme_dark : dict.btn_theme_paper;
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#121211" : "#F2F1EC");
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(resolved === "dark"));
    }
    updateThemeButtonLabel(resolved);
    drawOled();
  }

  function initTheme() {
    const paramTheme = new URLSearchParams(window.location.search).get("theme");
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    const initial =
      paramTheme === "dark" || paramTheme === "light" ? paramTheme : saved || "light";
    applyTheme(initial);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
      });
    }
  }

  /* ---------------- Micro OLED 128x64 Telemetry Instrument ---------------- */
  function getScrollRatio() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(1, Math.max(0, window.scrollY / max));
  }

  function drawOled() {
    const canvas = document.getElementById("oled-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width; // 128
    const H = canvas.height; // 64
    const ratio = getScrollRatio();
    const volts = (ratio * 5.0).toFixed(2);
    const pct = Math.round(ratio * 100);
    const uptime = Math.floor((Date.now() - startTime) / 1000);

    // Clear OLED screen
    ctx.fillStyle = "#0D0D0C";
    ctx.fillRect(0, 0, W, H);

    // Top status bar divider (SSD1306 two-zone aesthetic)
    ctx.fillStyle = "#FF5624";
    ctx.font = '600 8px "IBM Plex Mono", monospace';
    ctx.textBaseline = "top";
    if (oledChannel === 0) {
      ctx.fillText("SSD1306", 3, 2);
      ctx.fillText("CH1:V-DC", 78, 2);
    } else {
      ctx.fillText("SSD1306", 3, 2);
      ctx.fillText("CH2:SYS", 82, 2);
    }

    ctx.fillStyle = "#3A3935";
    ctx.fillRect(0, 12, W, 1);

    if (oledChannel === 0) {
      // Main multimeter reading
      ctx.fillStyle = "#F2F1EC";
      ctx.font = '700 20px "IBM Plex Mono", monospace';
      ctx.fillText(`${volts}V`, 4, 17);

      // Right-aligned scroll percentage
      ctx.fillStyle = "#FF5624";
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.fillText(`SCR:${String(pct).padStart(3, "0")}%`, 76, 25);

      // Bottom oscilloscope waveform trace
      ctx.strokeStyle = "#2E2D29";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(2, 59);
      ctx.lineTo(W - 2, 59);
      ctx.stroke();

      ctx.strokeStyle = "#FF5624";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (let i = 0; i < waveHistory.length; i++) {
        const x = 4 + (i / (waveHistory.length - 1)) * (W - 8);
        const y = 58 - waveHistory[i] * 14;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else {
      // System telemetry readout
      ctx.fillStyle = "#F2F1EC";
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillText(`VP: ${window.innerWidth}x${window.innerHeight}`, 4, 18);
      ctx.fillText(`UP: ${String(uptime).padStart(4, "0")}s`, 4, 33);

      const themeCode = document.documentElement.getAttribute("data-theme") === "dark" ? "DRK" : "PPR";
      ctx.fillStyle = "#FF5624";
      ctx.fillText(`MODE: ${currentLang.toUpperCase()}/${themeCode}`, 4, 48);
    }
  }

  function initOledDisplay() {
    const chBtn = document.getElementById("oled-ch-btn");
    const pushWave = () => {
      waveHistory.shift();
      waveHistory.push(getScrollRatio());
      drawOled();
    };

    pushWave();

    window.addEventListener("scroll", pushWave, { passive: true });
    window.addEventListener("resize", drawOled, { passive: true });

    if (chBtn) {
      chBtn.addEventListener("click", () => {
        oledChannel = oledChannel === 0 ? 1 : 0;
        chBtn.setAttribute("data-channel", String(oledChannel + 1));
        drawOled();
      });
    }

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      setInterval(() => {
        pushWave();
      }, 1000);
    }
  }

  /* ---------------- Tabular Project Index (Accordion + Filters) ---------------- */
  function initProjectIndex() {
    const triggers = document.querySelectorAll(".index-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const next = !expanded;
        btn.setAttribute("aria-expanded", String(next));
        panel.hidden = !next;
        const stateBadge = btn.querySelector(".col-state");
        if (stateBadge) {
          stateBadge.textContent = next ? "−" : "+";
        }
      });
    });

    const filterButtons = document.querySelectorAll("[data-filter]");
    const items = document.querySelectorAll(".index-item[data-category]");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        items.forEach((item) => {
          const match = filter === "all" || item.getAttribute("data-category") === filter;
          item.hidden = !match;
        });
      });
    });
  }

  /* ---------------- Interactive SQL Execution Plan Inspector ---------------- */
  function renderSqlPlan(mode) {
    const resolved = mode === "after" ? "after" : "before";
    currentSqlMode = resolved;
    const plan = SQL_PLANS[resolved][currentLang];
    if (!plan) return;

    document.querySelectorAll("[data-sql-mode]").forEach((btn) => {
      const active = btn.getAttribute("data-sql-mode") === resolved;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const codeEl = document.getElementById("sql-code");
    const noteEl = document.getElementById("sql-note");
    const elapsedEl = document.getElementById("sql-elapsed");
    const readsEl = document.getElementById("sql-reads");
    const costEl = document.getElementById("sql-cost");
    const opsEl = document.getElementById("sql-ops");
    const verdictEl = document.getElementById("sql-verdict");

    if (codeEl) codeEl.textContent = plan.code;
    if (noteEl) noteEl.textContent = plan.note;
    if (elapsedEl) {
      elapsedEl.textContent = plan.elapsed;
      elapsedEl.classList.toggle("highlight", plan.isBad);
    }
    if (readsEl) {
      readsEl.textContent = plan.reads;
      readsEl.classList.toggle("highlight", plan.isBad);
    }
    if (costEl) costEl.textContent = plan.cost;

    if (opsEl) {
      opsEl.innerHTML = "";
      plan.ops.forEach((op) => {
        const row = document.createElement("div");
        row.className = "op-row";
        row.innerHTML = `
          <div class="op-head">
            <span class="op-name"></span>
            <span class="op-cost"></span>
          </div>
          <div class="op-bar-track">
            <div class="op-bar-fill${op.bottleneck ? " bottleneck" : ""}" style="width: ${op.pct}%;"></div>
          </div>
          <span class="op-meta"></span>
        `;
        row.querySelector(".op-name").textContent = op.name;
        row.querySelector(".op-cost").textContent = `${op.pct}%`;
        row.querySelector(".op-meta").textContent = op.meta;
        opsEl.appendChild(row);
      });
    }

    if (verdictEl) {
      verdictEl.textContent = plan.verdict;
      verdictEl.classList.toggle("is-bad", plan.isBad);
    }
  }

  function initSqlLab() {
    renderSqlPlan("before");
    document.querySelectorAll("[data-sql-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderSqlPlan(btn.getAttribute("data-sql-mode"));
      });
    });
  }

  /* ---------------- Bilingual i18n ---------------- */
  function setLanguage(lang) {
    const target = lang === "en" ? "en" : "pt";
    const dict = I18N[target];
    if (!dict) return;

    currentLang = target;
    document.documentElement.lang = target === "en" ? "en" : "pt-BR";
    document.title = dict.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta_desc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-cv-link]").forEach((link) => {
      link.setAttribute("href", CV_PATHS[target]);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const match = btn.getAttribute("data-lang-btn") === target;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-pressed", String(match));
    });

    const curTheme = document.documentElement.getAttribute("data-theme") || "light";
    updateThemeButtonLabel(curTheme);
    renderSqlPlan(currentSqlMode);
    drawOled();
  }

  function initLanguage() {
    const paramLang = new URLSearchParams(window.location.search).get("lang");
    setLanguage(paramLang === "en" || paramLang === "pt" ? paramLang : DEFAULT_LANG);

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  /* ---------------- 1-Click Copy Email ---------------- */
  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const live = document.getElementById("copy-live-region");
    if (!btn) return;

    let timer = null;
    btn.addEventListener("click", async () => {
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(EMAIL);
          copied = true;
        } catch (_) {
          copied = fallbackCopyText(EMAIL);
        }
      } else {
        copied = fallbackCopyText(EMAIL);
      }

      if (copied) {
        const dict = I18N[currentLang];
        btn.classList.add("copied");
        btn.textContent = dict.btn_copied;
        if (live) live.textContent = dict.copy_live;

        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = I18N[currentLang].btn_copy;
          if (live) live.textContent = "";
        }, 2500);
      }
    });
  }

  /* ---------------- Navigation Scroll Spy & Mobile Menu ---------------- */
  function initNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("nav-mobile");

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sections = document.querySelectorAll("#top, section[data-nav-section]");
    const navLinks = document.querySelectorAll(".nav-link[data-section-link]");

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("data-section-link") === id);
              });
            }
          });
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initOledDisplay();
    initProjectIndex();
    initSqlLab();
    initCopyEmail();
    initNavigation();
  });
})();
