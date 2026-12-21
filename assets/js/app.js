(() => {
  "use strict";

  const EMAIL = "wesleyalvessilva@outlook.com.br";
  const THEME_KEY = "bitners-editorial-theme";
  const BASE_PATH = document.documentElement.dataset.base || ".";
  const DEFAULT_LANG = document.documentElement.dataset.defaultLang === "en" ? "en" : "pt";

  const CV_PATHS = {
    pt: `${BASE_PATH}/assets/docs/cv-wesley-2024.pdf`,
    en: `${BASE_PATH}/assets/docs/cv-wesley-2023 - english.pdf`,
  };

  const I18N = {
    pt: {
      meta_title: "Wesley Silva — Desenvolvedor Back-End C# / .NET",
      meta_desc:
        "Portfólio de Wesley Silva (BitNers), Desenvolvedor Back-End C# / .NET Pleno no Rio de Janeiro. ASP.NET Core, SOLID, Logging, Métricas e Traces (OpenTelemetry), RabbitMQ e SQL Server.",
      skip_content: "Pular para o conteúdo principal",

      nav_exp: "Experiência",
      nav_arch: "Arquitetura",
      nav_proj: "Projetos",
      nav_contact: "Contato",
      aria_theme_toggle: "Alternar tema claro e escuro",
      aria_menu_toggle: "Abrir menu de navegação",

      hero_role: "Desenvolvedor Back-End C# / .NET Pleno · Rio de Janeiro, RJ",
      hero_title:
        "Desenvolvimento de APIs, mensageria e integrações em C# e .NET para sistemas em produção.",
      hero_intro_html:
        "Atuo como <strong>Desenvolvedor Back-End Pleno</strong> construindo e sustentando aplicações em <strong>C# (.NET Core e .NET Framework)</strong> com foco em <strong>SOLID</strong>, observabilidade (<strong>Logging, Métricas e Traces</strong>), filas assíncronas com <strong>RabbitMQ</strong> e performance em <strong>SQL Server, PostgreSQL e MongoDB</strong>.",
      hero_cta_proj: "Ver Projetos",
      hero_cta_cv: "Baixar Currículo (PDF)",

      hl1_k: "C# & ASP.NET Core",
      hl1_v: "Web APIs, Workers & DI",
      hl2_k: "SOLID & Clean Code",
      hl2_v: "Desacoplamento & xUnit",
      hl3_k: "Logging, Metrics & Traces",
      hl3_v: "Serilog, ILogger & OTel",
      hl4_k: "RabbitMQ & EF Core",
      hl4_v: "SQL Tuning & MongoDB",

      exp_label: "01 · Experiência",
      exp_title: "Trajetória Profissional",
      exp_desc:
        "Evolução prática desde a operação de ambientes de produção no IBGE até o desenvolvimento Back-End em C# (.NET) e integrações de sistemas corporativos.",

      exp1_period: "Mar 2023 — Atual",
      exp1_tag: "Atual",
      exp1_role: "Analista de Desenvolvimento de Sistemas (Back-End C# / .NET)",
      exp1_company: "Fadami — Software & Innovation · Rio de Janeiro, RJ",
      exp1_b1:
        "<strong>Aplicações web e APIs em C# (.NET Core):</strong> desenvolvimento e manutenção evolutiva de sistemas voltados à gestão operacional de concessionárias de rodovias.",
      exp1_b2:
        "<strong>Integrações com operadoras e agências reguladoras:</strong> implementação e sustentação de comunicação com serviços de arrecadação e órgãos reguladores (ANTT e AGERBA).",
      exp1_b3:
        "<strong>Mensageria, bancos de dados e operação:</strong> evolução de filas em RabbitMQ, suporte a bancos relacionais e MongoDB e monitoramento de serviços em Linux (systemd) e Windows Server.",

      exp2_period: "Jun 2021 — Dez 2022",
      exp2_role: "Analista de Desenvolvimento de Sistemas (C# / SQL Server)",
      exp2_company: "MyCloud Software · Rio de Janeiro, RJ",
      exp2_b1:
        "<strong>Sistemas corporativos em C# (.NET Framework):</strong> desenvolvimento, manutenção e suporte a aplicações integradas a rotinas de ERP, BackOffice e SAP.",
      exp2_b2:
        "<strong>Performance em Microsoft SQL Server:</strong> modelagem, melhorias estruturais e otimização de consultas com análise de Execution Plans.",
      exp2_b3:
        "<strong>Aplicativos corporativos:</strong> manutenção e evolução de módulos mobile em Flutter, Java para Android e WebView.",

      exp3_period: "Jun 2019 — Jun 2021",
      exp3_role: "Estagiário — Gerência de TI em Produção",
      exp3_company: "IBGE — Instituto Brasileiro de Geografia e Estatística · Rio de Janeiro, RJ",
      exp3_b1:
        "<strong>Ambientes de produção em escala nacional:</strong> monitoramento de servidores e apoio operacional em sistemas ligados ao Censo Demográfico e à PNADC.",
      exp3_b2:
        "<strong>Automação de rotinas:</strong> criação de scripts em Python, PowerShell e Shell Script para automatizar deploys e tarefas recorrentes das equipes.",
      exp3_b3:
        "<strong>PostgreSQL e documentação técnica:</strong> prática em bancos de dados PostgreSQL, elaboração de manuais técnicos e portais internos.",

      arch_label: "02 · Engenharia & Arquitetura .NET na Prática",
      arch_title: "Boas práticas em C#, Observabilidade e fluxo real em produção",
      arch_desc:
        "Mais do que fazer o endpoint responder 200 OK: os pilares que aplico no código C# e um simulador vivo de requisição passando por API, RabbitMQ, Worker, Banco e OpenTelemetry.",

      pil1_title: "SOLID, DI & Código Testável",
      pil1_desc:
        "Controllers enxutos, regras isoladas em serviços/casos de uso via interfaces (DIP/SRP), atenção aos ciclos de vida da DI (Scoped/Singleton) e cobertura de regras críticas com xUnit.",
      pil2_title: "Observabilidade: Logs, Métricas & Traces",
      pil2_desc:
        "Logging estruturado com ILogger<T> e Serilog (sem interpolação custosa), propagação de TraceId/CorrelationId da API ao Worker via OpenTelemetry (ActivitySource) e métricas de latência/volume.",
      pil3_title: "Mensageria & Resiliência",
      pil3_desc:
        "Desacoplamento com RabbitMQ, BackgroundService em .NET, retentativas exponenciais com Polly, idempotência no consumo e tratamento explícito de falhas com Dead-Letter Queue.",
      pil4_title: "EF Core & Performance SQL",
      pil4_desc:
        "Leituras sem overhead usando AsNoTracking() e projeções Select enxutas, consultas SARGables validadas com Execution Plans no SQL Server e auditoria de payloads no MongoDB.",

      sim_badge: "TOUR INTERATIVO · CENÁRIO REAL",
      sim_heading: "Como uma requisição crítica percorre uma arquitetura .NET em produção",
      sim_invite:
        "Acompanhe no seu ritmo como um evento de pedágio passa pela API, fila RabbitMQ, Worker .NET, bancos de dados e OpenTelemetry — com resumo de valor para negócio e o código C# real de cada etapa.",
      btn_sim_idle: "▶ Iniciar Tour Guiado",
      btn_sim_pause: "⏸ Pausar Tour",
      btn_sim_resume: "▶ Continuar Tour",
      btn_sim_replay: "↻ Simular Novamente",
      btn_step_prev: "← Anterior",
      btn_step_next: "Próxima →",
      aria_step_prev: "Ir para etapa anterior",
      aria_step_next: "Ir para próxima etapa",
      lbl_impact: "Valor na prática:",
      step_word: "Etapa",
      of_word: "de",
      btn_copy_code: "Copiar",
      btn_code_copied: "Copiado!",

      arch_n1_sub: "SOLID · DI · JWT",
      arch_n2_sub: "AMQP + TraceId",
      arch_n3_sub: "Polly · Escopo DI",
      arch_n4_sub: "EF Core + Mongo",
      arch_n5_sub: "Logs · Metrics · Traces",
      trace_bar_title: "Console de Telemetria (.NET · Serilog + OpenTelemetry)",
      trace_status_idle: "Pronto para simular",
      trace_status_running: "Tour em andamento",
      trace_status_paused: "Tour pausado",
      trace_status_done: "Fluxo concluído (5/5)",
      trace_waiting: "Clique em \"▶ Iniciar Tour Guiado\" para ver o fluxo em ritmo confortável de leitura, ou navegue com \"← Anterior / Próxima →\".",
      trace_done_summary: "✓ Requisição concluída ponta a ponta (5/5 etapas) — clique em qualquer log acima ou use \"← Anterior / Próxima →\" para revisar o código C# com calma.",

      proj_label: "03 · Projetos & Estudos de Caso",
      proj_title: "Trabalhos em Destaque",
      proj_desc:
        "Seleção 100% focada em desenvolvimento Back-End, APIs .NET, banco de dados e fundamentos de Ciência da Computação.",
      lbl_problem: "Problema",
      lbl_solution: "Solução Técnica",
      lbl_outcome: "Resultado",
      link_github: "Ver código no GitHub ↗",
      link_portal: "Abrir portal ↗",
      note_proprietary: "Projeto corporativo em produção (código-fonte proprietário)",

      p1_title: "Integração Regulatória & Mensageria em .NET Core",
      p1_summary: "Pipeline assíncrono em C# (.NET Core), RabbitMQ e persistência híbrida para concessionárias de rodovias.",
      p1_kind: "Produção · Fadami",
      p1_prob:
        "Concessionárias precisam sincronizar eventos operacionais e dados de arrecadação com operadoras externas e agências reguladoras (ANTT, AGERBA) sem travar a aplicação quando um serviço externo oscila.",
      p1_sol:
        "Desacoplamento do envio via filas RabbitMQ, serviços C# (.NET Core) rodando em servidores Linux (systemd) e armazenamento combinando banco SQL relacional com MongoDB para histórico dos payloads.",
      p1_res:
        "Integrações mais resilientes a falhas de terceiros, reprocessamento controlado e rastreabilidade completa dos envios em produção.",

      p2_title: "NotesAPI — Autenticação OpenID Connect & Web API em .NET 7",
      p2_summary: "API REST multiusuário com servidor de identidade OpenIddict, JWT e Entity Framework Core.",
      p2_kind: "Open Source · C#",
      p2_prob:
        "Criar uma Web API de usuários e notas adotando padrões consolidados de autenticação e autorização (OAuth 2.0 / OpenID Connect) sem depender de controle de sessão improvisado.",
      p2_sol:
        "Separação da solução em projeto de Identity (OpenIddict) e API de recursos em ASP.NET Core 7, validação stateless de tokens JWT e acesso a dados via Entity Framework Core em SQL Server.",
      p2_res:
        "Arquitetura limpa e reutilizável para APIs .NET autenticadas, com isolamento seguro por usuário e coleção de testes versionada.",

      p3_title: "Tuning de Consultas SQL Server & Automação em Python",
      p3_summary: "Otimização de queries de ERP com Execution Plans e automação de rotinas operacionais.",
      p3_kind: "Dados & Operação",
      p3_prob:
        "Consultas pesadas de relatórios ERP apresentavam lentidão em produção, enquanto verificações de ambiente e deploys dependiam de procedimentos manuais repetitivos.",
      p3_sol:
        "Análise de Execution Plans no SQL Server para refatorar joins e revisar índices críticos, aliada a scripts de automação em Python, PowerShell, Shell Script e containers Docker.",
      p3_res:
        "Redução de contenção nas consultas mais acessadas e rotinas de suporte/deploy mais rápidas e padronizadas.",

      p4_title: "Ciência da Computação de A a Z (CS From Scratch)",
      p4_summary: "Portal público e repositório didático com notas estruturadas de fundamentos de computação.",
      p4_kind: "Open Source · Notas",
      p4_prob:
        "Consolidar em um único espaço aberto e fácil de consultar conceitos base de Ciência da Computação que apoiam decisões sólidas no desenvolvimento de software.",
      p4_sol:
        "Organização contínua de conteúdos didáticos sobre fundamentos, estruturas de dados e redes publicados diretamente via GitHub Pages.",
      p4_res:
        "Material vivo de consulta técnica que reforça clareza de comunicação e domínio da base teórica por trás do código.",

      proj_more_prefix: "Outros repositórios e estudos em C#, Docker e Node.js disponíveis no",
      proj_more_link: "GitHub (@BitNers) ↗",

      stack_label: "04 · Stack & Sobre",
      stack_title: "Tecnologias & Práticas do Dia a Dia",
      stack_desc: "Ecossistema que utilizo em produção para desenvolver, observar, otimizar e manter aplicações Back-End.",
      st_l1: "Ecossistema C# & .NET",
      st_l2: "Boas Práticas & Observabilidade",
      st_l3: "Bancos de Dados & Mensageria",
      st_l4: "Infraestrutura & Ferramentas",

      about_title: "Sobre mim",
      about_p1_html:
        "Sou <strong>Wesley Silva</strong>, moro no Rio de Janeiro e sou Bacharel em <strong>Ciência da Computação</strong> pela UNIAN (2018–2021). Comecei minha trajetória na Gerência de TI em Produção do IBGE, onde aprendi na prática a importância de sistemas estáveis, monitoramento e automação antes de mergulhar no desenvolvimento Back-End com C# e .NET.",
      about_p2:
        "No dia a dia, valorizo código legível orientado a SOLID, observabilidade desde o início, consultas SQL rápidas e comunicação clara com o time. Nas horas vagas, também gosto de explorar eletrônica e microcontroladores por curiosidade técnica.",
      about_edu: "B.Sc. Ciência da Computação · UNIAN (2018–2021)",
      about_lang: "Português (Nativo) · Inglês (B2 / C1 Leitura Técnica)",

      contact_label: "05 · Contato",
      contact_title: "Vamos conversar?",
      contact_desc:
        "Aberto a oportunidades como Desenvolvedor Back-End C# / .NET Pleno e conversas técnicas. Copie meu e-mail com um clique ou chame no LinkedIn.",
      btn_copy: "Copiar e-mail",
      btn_copied: "Copiado!",
      btn_mailto: "Abrir e-mail ↗",
      copy_live: "Endereço de e-mail copiado para a área de transferência.",
      contact_cv_title: "Currículo (PDF)",
      contact_cv_sub: "cv-wesley-2024.pdf",

      footer_left: "© 2026 Wesley Silva · Rio de Janeiro, Brasil",
      footer_right: "Desenvolvedor Back-End C# / .NET",
    },
    en: {
      meta_title: "Wesley Silva — C# / .NET Back-End Developer",
      meta_desc:
        "Portfolio of Wesley Silva (BitNers), Mid-Level C# / .NET Back-End Developer in Rio de Janeiro. ASP.NET Core, SOLID, Logging, Metrics & Traces (OpenTelemetry), RabbitMQ, and SQL Server.",
      skip_content: "Skip to main content",

      nav_exp: "Experience",
      nav_arch: "Architecture",
      nav_proj: "Projects",
      nav_contact: "Contact",
      aria_theme_toggle: "Toggle light and dark theme",
      aria_menu_toggle: "Open navigation menu",

      hero_role: "Mid-Level C# / .NET Back-End Developer · Rio de Janeiro, Brazil",
      hero_title:
        "Building APIs, messaging pipelines, and integrations in C# and .NET for production systems.",
      hero_intro_html:
        "I work as a <strong>Mid-Level Back-End Developer</strong> building and maintaining applications in <strong>C# (.NET Core and .NET Framework)</strong> focused on <strong>SOLID</strong> principles, observability (<strong>Logging, Metrics &amp; Traces</strong>), asynchronous <strong>RabbitMQ</strong> queues, and performance in <strong>SQL Server, PostgreSQL, and MongoDB</strong>.",
      hero_cta_proj: "View Projects",
      hero_cta_cv: "Download Resume (PDF)",

      hl1_k: "C# & ASP.NET Core",
      hl1_v: "Web APIs, Workers & DI",
      hl2_k: "SOLID & Clean Code",
      hl2_v: "Decoupling & xUnit",
      hl3_k: "Logging, Metrics & Traces",
      hl3_v: "Serilog, ILogger & OTel",
      hl4_k: "RabbitMQ & EF Core",
      hl4_v: "SQL Tuning & MongoDB",

      exp_label: "01 · Experience",
      exp_title: "Professional Experience",
      exp_desc:
        "Hands-on progression from production IT operations at IBGE to Back-End C# (.NET) software development and enterprise integrations.",

      exp1_period: "Mar 2023 — Present",
      exp1_tag: "Current",
      exp1_role: "Systems Development Analyst (Back-End C# / .NET)",
      exp1_company: "Fadami — Software & Innovation · Rio de Janeiro, RJ",
      exp1_b1:
        "<strong>C# (.NET Core) web apps &amp; APIs:</strong> building and evolving back-end systems supporting operational management for highway concessionaires.",
      exp1_b2:
        "<strong>Operator &amp; regulatory integrations:</strong> implementing and maintaining integrations with toll-collection service operators and regulatory agencies (ANTT and AGERBA).",
      exp1_b3:
        "<strong>Messaging, databases &amp; operations:</strong> improving RabbitMQ queues, supporting relational databases and MongoDB, and monitoring services on Linux (systemd) and Windows Server.",

      exp2_period: "Jun 2021 — Dec 2022",
      exp2_role: "Systems Development Analyst (C# / SQL Server)",
      exp2_company: "MyCloud Software · Rio de Janeiro, RJ",
      exp2_b1:
        "<strong>Enterprise C# (.NET Framework) systems:</strong> developing, maintaining, and supporting applications integrated with ERP, BackOffice, and SAP workflows.",
      exp2_b2:
        "<strong>Microsoft SQL Server performance:</strong> schema improvements and query optimization backed by Execution Plan analysis.",
      exp2_b3:
        "<strong>Enterprise mobile modules:</strong> maintaining and improving mobile applications built with Flutter, Java for Android, and WebView.",

      exp3_period: "Jun 2019 — Jun 2021",
      exp3_role: "Production IT Management Intern",
      exp3_company: "IBGE — Brazilian Institute of Geography and Statistics · Rio de Janeiro, RJ",
      exp3_b1:
        "<strong>National-scale production environments:</strong> monitoring servers and supporting systems powering Brazil's Census and PNADC surveys.",
      exp3_b2:
        "<strong>Operational automation:</strong> created Python, PowerShell, and Shell Script utilities to automate deployments and routine team tasks.",
      exp3_b3:
        "<strong>PostgreSQL &amp; technical documentation:</strong> hands-on work with PostgreSQL databases, technical manuals, and internal portals.",

      arch_label: "02 · .NET Engineering & Architecture in Practice",
      arch_title: "C# best practices, Observability, and real production flow",
      arch_desc:
        "More than returning 200 OK: the engineering pillars I apply in C# paired with an interactive request simulator flowing through API, RabbitMQ, Worker, Database, and OpenTelemetry.",

      pil1_title: "SOLID, DI & Testable Code",
      pil1_desc:
        "Thin controllers, business rules isolated behind focused interfaces (DIP/SRP), mindful DI lifetimes (Scoped/Singleton), and automated tests with xUnit.",
      pil2_title: "Observability: Logs, Metrics & Traces",
      pil2_desc:
        "Structured logging via ILogger<T> and Serilog, TraceId/CorrelationId propagation from API to Worker via OpenTelemetry (ActivitySource), and latency/throughput counters.",
      pil3_title: "Messaging & Resilience",
      pil3_desc:
        "Asynchronous decoupling with RabbitMQ, .NET BackgroundService workers, Polly exponential retries, idempotent consumers, and explicit Dead-Letter Queue handling.",
      pil4_title: "EF Core & SQL Performance",
      pil4_desc:
        "Low-overhead reads with AsNoTracking() and lean Select projections, SARGable queries verified via SQL Server Execution Plans, and raw audit logs in MongoDB.",

      sim_badge: "INTERACTIVE TOUR · REAL SCENARIO",
      sim_heading: "How a critical request flows through a production .NET architecture",
      sim_invite:
        "Follow at reading pace how a highway toll event moves through the API, RabbitMQ queue, .NET Worker, databases, and OpenTelemetry — with plain-language business value and real C# code at every step.",
      btn_sim_idle: "▶ Start Guided Tour",
      btn_sim_pause: "⏸ Pause Tour",
      btn_sim_resume: "▶ Resume Tour",
      btn_sim_replay: "↻ Replay Tour",
      btn_step_prev: "← Prev",
      btn_step_next: "Next →",
      aria_step_prev: "Go to previous step",
      aria_step_next: "Go to next step",
      lbl_impact: "Why it matters:",
      step_word: "Step",
      of_word: "of",
      btn_copy_code: "Copy",
      btn_code_copied: "Copied!",

      arch_n1_sub: "SOLID · DI · JWT",
      arch_n2_sub: "AMQP + TraceId",
      arch_n3_sub: "Polly · DI Scope",
      arch_n4_sub: "EF Core + Mongo",
      arch_n5_sub: "Logs · Metrics · Traces",
      trace_bar_title: "Telemetry Console (.NET · Serilog + OpenTelemetry)",
      trace_status_idle: "Ready to simulate",
      trace_status_running: "Tour running",
      trace_status_paused: "Tour paused",
      trace_status_done: "Flow completed (5/5)",
      trace_waiting: "Click \"▶ Start Guided Tour\" to watch the flow at comfortable reading pace, or step through with \"← Prev / Next →\".",
      trace_done_summary: "✓ End-to-end request completed (5/5 stages) — click any log line above or use \"← Prev / Next →\" to inspect the C# code at your own pace.",

      proj_label: "03 · Projects & Case Studies",
      proj_title: "Selected Work",
      proj_desc:
        "100% focused on Back-End software development, .NET APIs, databases, and Computer Science fundamentals.",
      lbl_problem: "Problem",
      lbl_solution: "Technical Solution",
      lbl_outcome: "Outcome",
      link_github: "View code on GitHub ↗",
      link_portal: "Open portal ↗",
      note_proprietary: "Production enterprise project (proprietary source code)",

      p1_title: "Regulatory Integration & Messaging in .NET Core",
      p1_summary: "Asynchronous C# (.NET Core), RabbitMQ, and hybrid storage pipeline for highway concessionaires.",
      p1_kind: "Production · Fadami",
      p1_prob:
        "Highway concessionaires must synchronize operational events and toll-collection data with external operators and regulatory agencies (ANTT, AGERBA) without blocking the app during third-party outages.",
      p1_sol:
        "Decoupled delivery using RabbitMQ queues, C# (.NET Core) services managed on Linux (systemd), and hybrid persistence pairing relational SQL with MongoDB for payload audit trails.",
      p1_res:
        "Integrations resilient to external downtime, controlled reprocessing, and full production traceability.",

      p2_title: "NotesAPI — OpenID Connect Identity & .NET 7 Web API",
      p2_summary: "Multi-user REST API with an OpenIddict identity server, JWT validation, and Entity Framework Core.",
      p2_kind: "Open Source · C#",
      p2_prob:
        "Build a multi-user Notes Web API using industry-standard authentication and authorization (OAuth 2.0 / OpenID Connect) rather than ad-hoc session code.",
      p2_sol:
        "Separated the solution into an Identity server (OpenIddict) and a .NET 7 resource API with stateless JWT validation and Entity Framework Core on SQL Server.",
      p2_res:
        "Clean, reusable architecture for OIDC-secured .NET APIs with per-user data isolation and a versioned request suite.",

      p3_title: "SQL Server Query Tuning & Python Automation",
      p3_summary: "Optimizing ERP queries with Execution Plans and automating recurring operational tasks.",
      p3_kind: "Data & Operations",
      p3_prob:
        "Heavy ERP reporting queries slowed down under production workloads while server checks and deployments depended on repetitive manual procedures.",
      p3_sol:
        "Analyzed SQL Server Execution Plans to refactor joins and critical indexes, combined with Python, PowerShell, Shell Script, and Docker automation.",
      p3_res:
        "Lower database contention on critical routines and faster, more predictable support and deployment workflows.",

      p4_title: "Computer Science — From Zero to Hero (CS From Scratch)",
      p4_summary: "Public portal and open repository compiling core Computer Science fundamentals.",
      p4_kind: "Open Source · Notes",
      p4_prob:
        "Consolidate foundational Computer Science topics into a clear, searchable open reference that supports everyday engineering decisions.",
      p4_sol:
        "Ongoing compilation of practical notes covering computer science basics, data structures, and networking published via GitHub Pages.",
      p4_res:
        "A living technical study resource highlighting clear communication and solid theoretical grounding.",

      proj_more_prefix: "More C#, Docker, and Node.js repositories and experiments on",
      proj_more_link: "GitHub (@BitNers) ↗",

      stack_label: "04 · Stack & About",
      stack_title: "Everyday Stack & Practices",
      stack_desc: "Ecosystem I rely on in production to build, observe, optimize, and maintain Back-End applications.",
      st_l1: "C# & .NET Ecosystem",
      st_l2: "Best Practices & Observability",
      st_l3: "Databases & Messaging",
      st_l4: "Infrastructure & Tools",

      about_title: "About me",
      about_p1_html:
        "I am <strong>Wesley Silva</strong>, based in Rio de Janeiro with a B.Sc. in <strong>Computer Science</strong> from UNIAN (2018–2021). I started in Production IT Management at IBGE, where I learned firsthand the value of stable systems, monitoring, and automation before focusing on Back-End development with C# and .NET.",
      about_p2:
        "Day to day, I value SOLID readable code, observability from day one, fast SQL queries, and clear teamwork. In my spare time, I also enjoy tinkering with microcontrollers and electronics out of personal curiosity.",
      about_edu: "B.Sc. Computer Science · UNIAN (2018–2021)",
      about_lang: "Portuguese (Native) · English (B2 / C1 Technical Reading)",

      contact_label: "05 · Contact",
      contact_title: "Let's talk?",
      contact_desc:
        "Open to Mid-Level C# / .NET Back-End Developer opportunities and technical conversations. Copy my email in one click or reach out on LinkedIn.",
      btn_copy: "Copy email",
      btn_copied: "Copied!",
      btn_mailto: "Send email ↗",
      copy_live: "Email address copied to clipboard.",
      contact_cv_title: "Resume (PDF)",
      contact_cv_sub: "cv-wesley-2023 - english.pdf",

      footer_left: "© 2026 Wesley Silva · Rio de Janeiro, Brazil",
      footer_right: "C# / .NET Back-End Developer",
    },
  };

  const ARCH_ORDER = ["api", "queue", "worker", "data", "obs"];

  const NET_ARCH_NODES = {
    api: {
      file: "Controllers/EventosController.cs",
      pt: {
        title: "01. ASP.NET Core API & SOLID — Entrada Limpa e Desacoplada",
        impact: "Resposta imediata para quem consome a API (202 Accepted) sem travar a tela, com código modular fácil de testar e manter pela equipe.",
        desc: "Controller enxuto seguindo SRP e inversão de dependência (DIP): valida o contrato HTTP, delega para a abstração IRegistrarEventoUseCase e responde 202 Accepted com CorrelationId.",
        logSrc: "API",
        logMsg: "POST /api/v1/eventos validado (SRP/DIP) -> 202 Accepted",
        logMs: "3ms",
        code: `// SOLID: Controller apenas orquestra HTTP e depende de abstracao (DIP)
[Authorize]
[HttpPost("api/v1/eventos")]
public async Task<IActionResult> RegistrarAsync(
    [FromBody] EventoRequest request,
    [FromServices] IRegistrarEventoUseCase useCase,
    CancellationToken ct)
{
    var result = await useCase.ExecutarAsync(request, ct);
    return Accepted(new { result.CorrelationId, Status = "Queued" });
}`,
      },
      en: {
        title: "01. ASP.NET Core API & SOLID — Thin, Decoupled Entry Point",
        impact: "Instant response for API consumers (202 Accepted) without blocking callers, backed by modular code that is easy to test and maintain.",
        desc: "Thin controller applying SRP and Dependency Inversion (DIP): validates the HTTP contract, delegates to IRegisterEventUseCase, and returns 202 Accepted with a CorrelationId.",
        logSrc: "API",
        logMsg: "POST /api/v1/events validated (SRP/DIP) -> 202 Accepted",
        logMs: "3ms",
        code: `// SOLID: Controller only handles HTTP and depends on abstraction (DIP)
[Authorize]
[HttpPost("api/v1/events")]
public async Task<IActionResult> EnqueueAsync(
    [FromBody] TollEventRequest request,
    [FromServices] IRegisterEventUseCase useCase,
    CancellationToken ct)
{
    var result = await useCase.ExecuteAsync(request, ct);
    return Accepted(new { result.CorrelationId, Status = "Queued" });
}`,
      },
    },
    queue: {
      file: "Messaging/RabbitMqPublisher.cs",
      pt: {
        title: "02. Fila RabbitMQ — Publicação Durável com Contexto de Trace",
        impact: "Nenhuma transação é perdida mesmo que um órgão regulador ou serviço externo fique lento ou fora do ar — a fila absorve picos com segurança.",
        desc: "Publica eventos em fila durável propagando Activity.Current?.Id (W3C traceparent) nos headers AMQP para que o Worker dê continuidade ao mesmo Distributed Trace.",
        logSrc: "RabbitMQ",
        logMsg: "Publicado exchange=integracoes.topic routingKey=antt.envio (traceparent propagado)",
        logMs: "5ms",
        code: `// Propagacao de TraceContext nos headers AMQP para rastreio ponta a ponta
public Task PublishAsync<T>(string routingKey, T payload, CancellationToken ct)
{
    var props = _channel.CreateBasicProperties();
    props.Persistent = true;
    props.Headers = new Dictionary<string, object>
    {
        ["traceparent"] = Activity.Current?.Id ?? string.Empty
    };

    var body = JsonSerializer.SerializeToUtf8Bytes(payload);
    _channel.BasicPublish("integracoes.topic", routingKey, props, body);
    return Task.CompletedTask;
}`,
      },
      en: {
        title: "02. RabbitMQ Queue — Durable Publish with Trace Propagation",
        impact: "Zero transactions lost if a regulatory agency or third-party API slows down or goes offline — the durable queue safely absorbs spikes.",
        desc: "Publishes persistent AMQP messages carrying Activity.Current?.Id (W3C traceparent) in headers so background workers seamlessly continue the same Distributed Trace.",
        logSrc: "RabbitMQ",
        logMsg: "Published exchange=integrations.topic routingKey=regulatory.sync (traceparent attached)",
        logMs: "5ms",
        code: `// Propagate TraceContext inside AMQP headers for end-to-end tracing
public Task PublishAsync<T>(string routingKey, T payload, CancellationToken ct)
{
    var props = _channel.CreateBasicProperties();
    props.Persistent = true;
    props.Headers = new Dictionary<string, object>
    {
        ["traceparent"] = Activity.Current?.Id ?? string.Empty
    };

    var body = JsonSerializer.SerializeToUtf8Bytes(payload);
    _channel.BasicPublish("integrations.topic", routingKey, props, body);
    return Task.CompletedTask;
}`,
      },
    },
    worker: {
      file: "Workers/IntegracaoWorker.cs",
      pt: {
        title: "03. .NET Worker Service — Escopo DI & Resiliência (Polly)",
        impact: "Processamento resiliente em segundo plano: oscilações temporárias de rede são recuperadas automaticamente sem intervenção manual do suporte.",
        desc: "BackgroundService resolve dependências Scoped de forma segura via IServiceScopeFactory e executa a integração externa sob política de retry exponencial (Polly) antes de enviar ACK.",
        logSrc: "Worker",
        logMsg: "Escopo DI criado -> IntegracaoHandler executado (Polly.Retry=0 falhas)",
        logMs: "16ms",
        code: `// BackgroundService com escopo DI isolado + politica de resiliencia Polly
protected override async Task ExecuteAsync(CancellationToken ct)
{
    await _consumer.SubscribeAsync<EventoCommand>("eventos.regulatorios", async (cmd, token) =>
    {
        using var scope = _scopeFactory.CreateScope();
        var handler = scope.ServiceProvider.GetRequiredService<IIntegracaoHandler>();

        await _resiliencePipeline.ExecuteAsync(
            async innerCt => await handler.ProcessarAsync(cmd, innerCt), token);
    }, ct);
}`,
      },
      en: {
        title: "03. .NET Worker Service — Scoped DI & Polly Resilience",
        impact: "Resilient background processing: transient network glitches recover automatically without manual intervention from operations.",
        desc: "BackgroundService resolves Scoped services safely via IServiceScopeFactory and runs external calls inside a Polly exponential retry pipeline before acknowledging the message.",
        logSrc: "Worker",
        logMsg: "DI scope created -> IntegrationHandler succeeded (Polly.Retries=0)",
        logMs: "16ms",
        code: `// BackgroundService with isolated DI scope + Polly resilience pipeline
protected override async Task ExecuteAsync(CancellationToken ct)
{
    await _consumer.SubscribeAsync<EventCommand>("regulatory.events", async (cmd, token) =>
    {
        using var scope = _scopeFactory.CreateScope();
        var handler = scope.ServiceProvider.GetRequiredService<IIntegrationHandler>();

        await _resiliencePipeline.ExecuteAsync(
            async innerCt => await handler.ProcessAsync(cmd, innerCt), token);
    }, ct);
}`,
      },
    },
    data: {
      file: "Repositories/TransacaoRepository.cs",
      pt: {
        title: "04. EF Core (SQL Server) & MongoDB — Leitura Enxuta & Auditoria",
        impact: "Relatórios e consultas rápidos sem sobrecarregar o SQL Server, combinados a histórico completo no MongoDB para auditoria regulatória.",
        desc: "Consultas otimizadas sem ChangeTracker (AsNoTracking), filtros SARGables para uso de índice no SQL Server e registro de payload bruto no MongoDB para trilha de auditoria.",
        logSrc: "EFCore+Mongo",
        logMsg: "Commit SQL Server (Index Seek, 14 logical reads) + AuditDoc gravado no MongoDB",
        logMs: "8ms",
        code: `// Leitura leve com AsNoTracking + filtro SARGable + projecao direta
public async Task<IReadOnlyList<ResumoTransacaoDto>> ListarPendentesAsync(
    DateTime inicio, DateTime fim, CancellationToken ct)
{
    return await _db.Transacoes
        .AsNoTracking()
        .Where(t => t.Status == StatusEnvio.Pendente
                 && t.DataEvento >= inicio && t.DataEvento < fim)
        .OrderByDescending(t => t.DataEvento)
        .Select(t => new ResumoTransacaoDto(t.Id, t.ConcessaoId, t.ValorTarifa))
        .ToListAsync(ct);
}`,
      },
      en: {
        title: "04. EF Core (SQL Server) & MongoDB — Lean Reads & Audit Trail",
        impact: "Fast reports and queries without overloading SQL Server, paired with a complete MongoDB payload archive for regulatory audits.",
        desc: "Tracker-free queries using AsNoTracking(), SARGable date ranges for SQL Server index seeks, and raw payload storage in MongoDB for clean regulatory auditing.",
        logSrc: "EFCore+Mongo",
        logMsg: "SQL Server commit (Index Seek, 14 logical reads) + MongoDB AuditDoc saved",
        logMs: "8ms",
        code: `// Lean read with AsNoTracking + SARGable date filter + direct projection
public async Task<IReadOnlyList<TransactionSummaryDto>> GetPendingAsync(
    DateTime from, DateTime to, CancellationToken ct)
{
    return await _db.Transactions
        .AsNoTracking()
        .Where(t => t.Status == SyncStatus.Pending
                 && t.EventDate >= from && t.EventDate < to)
        .OrderByDescending(t => t.EventDate)
        .Select(t => new TransactionSummaryDto(t.Id, t.ConcessionId, t.TariffAmount))
        .ToListAsync(ct);
}`,
      },
    },
    obs: {
      file: "Observability/IntegracaoTelemetry.cs",
      pt: {
        title: "05. Observabilidade — Logging Estruturado, Métricas & Traces",
        impact: "Visibilidade total em produção: qualquer lentidão ou falha é diagnosticada em segundos pelo TraceId, reduzindo custos e tempo de resposta.",
        desc: "Instrumentação nativa em .NET: ActivitySource abre spans para Distributed Tracing (OpenTelemetry), Meter registra métricas de negócio/latência e ILogger grava logs estruturados pesquisáveis (Serilog).",
        logSrc: "OTel",
        logMsg: "Span finalizado Status=OK | metric:eventos_processados_total+1 | Total=32ms",
        logMs: "1ms",
        code: `// OpenTelemetry (ActivitySource + Meter) + Logging estruturado (ILogger/Serilog)
public void RegistrarEnvioConcluido(Guid concessaoId, double duracaoMs)
{
    using var activity = _activitySource.StartActivity("Integracao.Concluida");
    activity?.SetTag("concessao.id", concessaoId);

    _eventosProcessados.Add(1, new KeyValuePair<string, object?>("status", "ok"));
    _latenciaHistogram.Record(duracaoMs);

    _logger.LogInformation(
        "Evento regulatorio enviado para {ConcessaoId} em {DuracaoMs}ms",
        concessaoId, duracaoMs);
}`,
      },
      en: {
        title: "05. Observability — Structured Logging, Metrics & Traces",
        impact: "Full production visibility: bottlenecks or errors are pinpointed in seconds via TraceId, cutting incident response time.",
        desc: "Native .NET instrumentation: ActivitySource records distributed trace spans (OpenTelemetry), Meter tracks throughput/latency metrics, and ILogger emits structured logs (Serilog).",
        logSrc: "OTel",
        logMsg: "Span closed Status=OK | metric:events_processed_total+1 | Total=32ms",
        logMs: "1ms",
        code: `// OpenTelemetry (ActivitySource + Meter) + Structured Logging (ILogger/Serilog)
public void RecordDispatchCompleted(Guid concessionId, double durationMs)
{
    using var activity = _activitySource.StartActivity("Integration.Completed");
    activity?.SetTag("concession.id", concessionId);

    _eventsProcessed.Add(1, new KeyValuePair<string, object?>("status", "ok"));
    _latencyHistogram.Record(durationMs);

    _logger.LogInformation(
        "Regulatory event dispatched for {ConcessionId} in {DurationMs}ms",
        concessionId, durationMs);
}`,
      },
    },
  };

  let currentLang = DEFAULT_LANG;
  let currentArchKey = "api";
  let simTimer = null;
  let tourState = "idle"; // "idle" | "running" | "paused" | "done"
  let tourIndex = 0;
  let stepStartedAt = 0;
  let remainingMs = 0;
  let currentTraceId = "idle";
  let recordedLogs = [];

  /* ---------------- Safe C# Syntax Highlighter ---------------- */
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightCSharp(raw) {
    const escaped = escapeHtml(raw);
    const tokenRegex =
      /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|\[[A-Za-z0-9_]+(?:\([^\]]*\))?\]|\b(?:public|protected|private|override|async|await|var|using|return|new|void|string|double|object)\b|\b(?:Task|IActionResult|CancellationToken|DateTime|Guid|IReadOnlyList|Dictionary|KeyValuePair|Activity|JsonSerializer|StatusEnvio|SyncStatus|IRegistrarEventoUseCase|IRegisterEventUseCase|IIntegracaoHandler|IIntegrationHandler|EventoRequest|TollEventRequest|EventoCommand|EventCommand|ResumoTransacaoDto|TransactionSummaryDto)\b)/g;

    return escaped.replace(tokenRegex, (match) => {
      if (match.startsWith("//")) return `<span class="tok-cmt">${match}</span>`;
      if (match.startsWith('"')) return `<span class="tok-str">${match}</span>`;
      if (match.startsWith("[")) return `<span class="tok-attr">${match}</span>`;
      if (/^(public|protected|private|override|async|await|var|using|return|new|void|string|double|object)$/.test(match)) {
        return `<span class="tok-kw">${match}</span>`;
      }
      return `<span class="tok-type">${match}</span>`;
    });
  }

  /* ---------------- Theme Management ---------------- */
  function getSystemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#111113" : "#FAFAFA");
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-pressed", String(resolved === "dark"));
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
      paramTheme === "dark" || paramTheme === "light"
        ? paramTheme
        : saved === "dark" || saved === "light"
          ? saved
          : getSystemTheme();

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

  /* ---------------- Interactive .NET Architecture + Guided Tour Simulator ---------------- */
  function getStepDurationMs() {
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return reduced ? 120 : 2800;
  }

  function clearTourTimer() {
    if (simTimer) {
      clearTimeout(simTimer);
      simTimer = null;
    }
  }

  function resetAllNodeBars() {
    document.querySelectorAll(".arch-node-bar-fill").forEach((fill) => {
      fill.style.transition = "none";
      fill.style.width = "0%";
    });
  }

  function animateNodeBar(key, fromPct, durationMs) {
    resetAllNodeBars();
    const fill = document.querySelector(`[data-arch-node="${key}"] .arch-node-bar-fill`);
    if (!fill) return;
    fill.style.transition = "none";
    fill.style.width = `${fromPct}%`;
    void fill.offsetWidth;
    fill.style.transition = `width ${durationMs}ms linear`;
    fill.style.width = "100%";
  }

  function freezeNodeBar(key, pct) {
    const fill = document.querySelector(`[data-arch-node="${key}"] .arch-node-bar-fill`);
    if (!fill) return;
    fill.style.transition = "none";
    fill.style.width = `${pct}%`;
  }

  function updateSimControlsUI() {
    const dict = I18N[currentLang];
    const simBtn = document.getElementById("simulate-flow-btn");
    const statusBadge = document.getElementById("trace-status-badge");

    if (simBtn) {
      simBtn.classList.toggle("running", tourState === "running");
      if (tourState === "running") simBtn.textContent = dict.btn_sim_pause;
      else if (tourState === "paused") simBtn.textContent = dict.btn_sim_resume;
      else if (tourState === "done") simBtn.textContent = dict.btn_sim_replay;
      else simBtn.textContent = dict.btn_sim_idle;
    }

    if (statusBadge) {
      statusBadge.classList.remove("is-running", "is-paused", "is-done");
      if (tourState === "running") {
        statusBadge.textContent = `${dict.trace_status_running} (${tourIndex + 1}/${ARCH_ORDER.length})`;
        statusBadge.classList.add("is-running");
      } else if (tourState === "paused") {
        statusBadge.textContent = `${dict.trace_status_paused} (${tourIndex + 1}/${ARCH_ORDER.length})`;
        statusBadge.classList.add("is-paused");
      } else if (tourState === "done") {
        statusBadge.textContent = dict.trace_status_done;
        statusBadge.classList.add("is-done");
      } else {
        statusBadge.textContent = dict.trace_status_idle;
      }
    }
  }

  function renderTraceConsole() {
    const logOut = document.getElementById("trace-log-output");
    const traceBadge = document.getElementById("trace-id-badge");
    const dict = I18N[currentLang];

    if (traceBadge) traceBadge.textContent = `TraceId=${currentTraceId}`;
    if (!logOut) return;

    if (recordedLogs.length === 0) {
      logOut.innerHTML = `<span class="log-ts">${escapeHtml(dict.trace_waiting)}</span>`;
      return;
    }

    logOut.innerHTML = "";
    recordedLogs.forEach((entry, idx) => {
      const data = NET_ARCH_NODES[entry.key][currentLang];
      const line = document.createElement("div");
      line.className = "trace-line" + (idx === recordedLogs.length - 1 ? " is-latest" : "");
      line.setAttribute("data-log-key", entry.key);
      line.innerHTML =
        `<span class="log-ts">[${escapeHtml(entry.time)}</span> ` +
        `<span class="log-lvl">INF</span><span class="log-ts">]</span> ` +
        `<span class="log-src">[${escapeHtml(data.logSrc)}]</span> ` +
        `${escapeHtml(data.logMsg)} ` +
        `<span class="log-meta">(${escapeHtml(data.logMs)})</span>`;
      logOut.appendChild(line);
    });

    if (tourState === "done") {
      const summary = document.createElement("div");
      summary.className = "trace-summary";
      summary.textContent = dict.trace_done_summary;
      logOut.appendChild(summary);
    }
  }

  function renderArchNode(key, animate = false) {
    const node = NET_ARCH_NODES[key] || NET_ARCH_NODES.api;
    currentArchKey = NET_ARCH_NODES[key] ? key : "api";
    const stepNum = ARCH_ORDER.indexOf(currentArchKey) + 1;
    const dict = I18N[currentLang];
    const localized = node[currentLang];

    document.querySelectorAll("[data-arch-node]").forEach((btn) => {
      const active = btn.getAttribute("data-arch-node") === currentArchKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const counterEl = document.getElementById("sim-step-counter");
    if (counterEl) {
      counterEl.textContent = `${dict.step_word} ${stepNum} / ${ARCH_ORDER.length}`;
    }

    const detail = document.getElementById("arch-detail");
    const updateContent = () => {
      const pillEl = document.getElementById("arch-step-pill");
      const titleEl = document.getElementById("arch-detail-title");
      const impactEl = document.getElementById("arch-detail-impact");
      const descEl = document.getElementById("arch-detail-desc");
      const fileEl = document.getElementById("arch-code-file");
      const codeEl = document.getElementById("arch-code");

      if (pillEl) {
        pillEl.textContent = `${dict.step_word.toUpperCase()} 0${stepNum} ${dict.of_word.toUpperCase()} 0${ARCH_ORDER.length}`;
      }
      if (titleEl) titleEl.textContent = localized.title;
      if (impactEl) impactEl.textContent = localized.impact;
      if (descEl) descEl.textContent = localized.desc;
      if (fileEl) fileEl.textContent = node.file;
      if (codeEl) codeEl.innerHTML = highlightCSharp(localized.code);
    };

    if (animate && detail) {
      detail.classList.add("swapping");
      setTimeout(() => {
        updateContent();
        detail.classList.remove("swapping");
      }, 90);
    } else {
      updateContent();
    }
  }

  function generateTraceId() {
    return Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  }

  function formatTimeNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function enterTourStep(index) {
    clearTourTimer();
    if (index >= ARCH_ORDER.length) {
      tourState = "done";
      resetAllNodeBars();
      updateSimControlsUI();
      renderTraceConsole();
      return;
    }

    tourIndex = index;
    const key = ARCH_ORDER[tourIndex];
    const duration = getStepDurationMs();

    renderArchNode(key, false);

    const nodeBtn = document.querySelector(`[data-arch-node="${key}"]`);
    if (nodeBtn) nodeBtn.classList.add("completed");

    if (!recordedLogs.some((item) => item.key === key)) {
      recordedLogs.push({ key, time: formatTimeNow() });
    }
    renderTraceConsole();

    remainingMs = duration;
    stepStartedAt = performance.now();
    animateNodeBar(key, 0, duration);
    updateSimControlsUI();

    simTimer = setTimeout(() => {
      enterTourStep(tourIndex + 1);
    }, duration);
  }

  function startTour() {
    clearTourTimer();
    resetAllNodeBars();
    tourState = "running";
    tourIndex = 0;
    currentTraceId = generateTraceId();
    recordedLogs = [];

    document.querySelectorAll("[data-arch-node]").forEach((btn) => {
      btn.classList.remove("completed");
    });

    enterTourStep(0);
  }

  function pauseTour() {
    if (tourState !== "running") return;
    clearTourTimer();
    const duration = getStepDurationMs();
    const elapsed = Math.max(0, performance.now() - stepStartedAt);
    remainingMs = Math.max(150, remainingMs - elapsed);
    const pct = Math.min(98, Math.max(0, ((duration - remainingMs) / duration) * 100));
    freezeNodeBar(ARCH_ORDER[tourIndex], pct);
    tourState = "paused";
    updateSimControlsUI();
  }

  function resumeTour() {
    if (tourState !== "paused") return;
    clearTourTimer();
    tourState = "running";
    const key = ARCH_ORDER[tourIndex];
    const duration = getStepDurationMs();
    const currentPct = Math.min(98, Math.max(0, ((duration - remainingMs) / duration) * 100));
    stepStartedAt = performance.now();
    animateNodeBar(key, currentPct, remainingMs);
    updateSimControlsUI();

    simTimer = setTimeout(() => {
      enterTourStep(tourIndex + 1);
    }, remainingMs);
  }

  function goToManualStage(key) {
    clearTourTimer();
    resetAllNodeBars();
    const nextIdx = ARCH_ORDER.indexOf(key);
    if (nextIdx >= 0) tourIndex = nextIdx;
    if (tourState === "running") {
      tourState = "paused";
      remainingMs = getStepDurationMs();
    }
    renderArchNode(key, true);
    updateSimControlsUI();
  }

  function initArchDiagram() {
    renderArchNode("api", false);
    updateSimControlsUI();

    document.querySelectorAll("[data-arch-node]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToManualStage(btn.getAttribute("data-arch-node"));
      });
    });

    const simBtn = document.getElementById("simulate-flow-btn");
    if (simBtn) {
      simBtn.addEventListener("click", () => {
        if (tourState === "running") pauseTour();
        else if (tourState === "paused") resumeTour();
        else startTour();
      });
    }

    const prevBtn = document.getElementById("step-prev-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const curIdx = ARCH_ORDER.indexOf(currentArchKey);
        const targetIdx = (curIdx - 1 + ARCH_ORDER.length) % ARCH_ORDER.length;
        goToManualStage(ARCH_ORDER[targetIdx]);
      });
    }

    const nextBtn = document.getElementById("step-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const curIdx = ARCH_ORDER.indexOf(currentArchKey);
        const targetIdx = (curIdx + 1) % ARCH_ORDER.length;
        goToManualStage(ARCH_ORDER[targetIdx]);
      });
    }

    const logOut = document.getElementById("trace-log-output");
    if (logOut) {
      logOut.addEventListener("click", (ev) => {
        const line = ev.target.closest("[data-log-key]");
        if (line) {
          goToManualStage(line.getAttribute("data-log-key"));
        }
      });
    }

    const copyCodeBtn = document.getElementById("copy-code-btn");
    if (copyCodeBtn) {
      let codeTimer = null;
      copyCodeBtn.addEventListener("click", async () => {
        const raw = NET_ARCH_NODES[currentArchKey][currentLang].code;
        const ok = await copyText(raw);
        if (ok) {
          copyCodeBtn.textContent = I18N[currentLang].btn_code_copied;
          clearTimeout(codeTimer);
          codeTimer = setTimeout(() => {
            copyCodeBtn.textContent = I18N[currentLang].btn_copy_code;
          }, 1800);
        }
      });
    }
  }

  /* ---------------- Fluid CSS Grid Projects Accordion ---------------- */
  function initProjectsList() {
    document.querySelectorAll(".project-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const collapse = document.getElementById(panelId);
        if (!collapse) return;

        const next = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(next));
        collapse.classList.toggle("is-open", next);
        collapse.setAttribute("aria-hidden", String(!next));
        if (next) {
          collapse.removeAttribute("inert");
        } else {
          collapse.setAttribute("inert", "");
        }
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

    renderArchNode(currentArchKey, false);
    updateSimControlsUI();
    renderTraceConsole();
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

  /* ---------------- Shared Clipboard Helper + Copy Email ---------------- */
  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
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
    const label = document.getElementById("copy-email-label");
    const live = document.getElementById("copy-live-region");
    if (!btn || !label) return;

    let timer = null;
    btn.addEventListener("click", async () => {
      if (await copyText(EMAIL)) {
        const dict = I18N[currentLang];
        btn.classList.add("copied");
        label.textContent = dict.btn_copied;
        if (live) live.textContent = dict.copy_live;

        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove("copied");
          label.textContent = I18N[currentLang].btn_copy;
          if (live) live.textContent = "";
        }, 2500);
      }
    });
  }

  /* ---------------- Scroll Fluidity, Progress Bar & Navigation ---------------- */
  function initScrollFluidity() {
    const progressEl = document.getElementById("scroll-progress");
    const header = document.querySelector(".site-header");
    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      if (progressEl) progressEl.style.width = `${pct}%`;
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );
    updateScroll();

    // Progressive Reveal (safe fallback: immediately reveals elements in or above viewport)
    const reveals = document.querySelectorAll("[data-reveal]");
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduced && "IntersectionObserver" in window && reveals.length > 0) {
      document.documentElement.classList.add("js-ready");

      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.04 }
      );

      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add("is-visible");
        } else {
          revealObserver.observe(el);
        }
      });
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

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
        { rootMargin: "-22% 0px -64% 0px", threshold: 0 }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initArchDiagram();
    initProjectsList();
    initCopyEmail();
    initScrollFluidity();
    initNavigation();
  });
})();
