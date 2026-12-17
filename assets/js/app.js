(() => {
  "use strict";

  const EMAIL = "wesleyalvessilva@outlook.com.br";
  const THEME_KEY = "bitners-theme";
  const BASE_PATH = document.documentElement.dataset.base || ".";
  const DEFAULT_LANG = document.documentElement.dataset.defaultLang === "en" ? "en" : "pt";

  const CV_PATHS = {
    pt: `${BASE_PATH}/assets/docs/cv-wesley-2024.pdf`,
    en: `${BASE_PATH}/assets/docs/cv-wesley-2023 - english.pdf`,
  };

  const I18N = {
    pt: {
      meta_title: "Wesley Silva (BitNers) — Engenheiro Back-End | C# .NET, Python & SQL",
      meta_desc:
        "Portfólio de Wesley Silva (BitNers), Engenheiro Back-End com 7+ anos em TI e Engenharia de Software. Especialista em C# (.NET Core), Python, SQL Tuning, RabbitMQ e sistemas críticos.",
      skip_content: "Pular para o conteúdo principal",

      nav_experience: "Experiência",
      nav_projects: "Projetos",
      nav_stack: "Stack",
      nav_contact: "Contato",
      aria_theme_toggle: "Alternar tema claro e escuro",
      aria_menu_toggle: "Abrir menu de navegação",

      hero_location: "Rio de Janeiro, BR",
      hero_status: "Aberto a desafios Back-End Sênior",
      hero_role: "Engenheiro Back-End · C# (.NET), Python & Dados",
      hero_headline:
        "Arquitetura Back-End, integrações regulatórias e performance de dados para sistemas em produção.",
      hero_description:
        "Mais de 7 anos em TI e Engenharia de Software. Especialista em projetar e sustentar APIs em C# (.NET Core), fluxos assíncronos com RabbitMQ, automações em Python e tuning de bancos SQL e NoSQL.",
      hero_cta_projects: "Ver Projetos",
      hero_cta_cv: "Baixar CV",
      proof_exp_val: "7+ anos",
      proof_exp_lbl: "TI & Engenharia (2019–Atual)",
      proof_stack_val: ".NET · Python · SQL",
      proof_stack_lbl: "APIs, automação e tuning",
      proof_domain_val: "RabbitMQ · ANTT/AGERBA",
      proof_domain_lbl: "Integrações & mensageria",
      proof_edu_val: "B.Sc. Computação",
      proof_edu_lbl: "UNIAN · Rio de Janeiro",

      exp_eyebrow: "$ cat ./experiencia.log",
      exp_title: "Experiência Profissional",
      exp_subtitle:
        "Trajetória construída em ambientes de alta exigência operacional — da infraestrutura de pesquisas nacionais no IBGE a sistemas críticos de concessões rodoviárias em .NET.",

      exp1_role: "Analista de Desenvolvimento de Sistemas (Back-End .NET)",
      exp1_company: "Fadami — Software & Innovation",
      exp1_period: "Mar 2023 — Atual",
      exp1_location: "Rio de Janeiro, RJ",
      exp1_b1:
        "<strong>Sistemas críticos para concessionárias de rodovias:</strong> desenvolvimento e evolução de aplicações web e APIs em C# (.NET Core) voltadas à gestão operacional e manutenção.",
      exp1_b2:
        "<strong>Integrações regulatórias e de arrecadação:</strong> arquitetura e sustentação de integrações com operadoras de serviço de arrecadação e agências reguladoras nacionais e estaduais (ANTT e AGERBA).",
      exp1_b3:
        "<strong>Mensageria, persistência híbrida e produção:</strong> desenvolvimento e melhorias com RabbitMQ, MongoDB e bancos relacionais, além de gerenciamento e monitoramento em servidores Linux (systemd) e Windows Server.",

      exp2_role: "Analista de Desenvolvimento de Sistemas",
      exp2_company: "MyCloud Software",
      exp2_period: "Jun 2021 — Dez 2022",
      exp2_location: "Rio de Janeiro, RJ",
      exp2_b1:
        "<strong>Sistemas corporativos e ecossistema ERP:</strong> desenvolvimento, manutenção evolutiva e suporte em aplicações C# (.NET Framework) integradas a fluxos de ERP, BackOffice e SAP.",
      exp2_b2:
        "<strong>Performance em SQL Server:</strong> modelagem, melhorias estruturais e otimização de consultas críticas com análise de planos de execução em Microsoft SQL Server.",
      exp2_b3:
        "<strong>Mobile corporativo e infraestrutura:</strong> manutenção de aplicativos móveis nativos e híbridos (Flutter, Java para Android e WebView) e sustentação de ambiente de servidores e redes.",

      exp3_role: "Estagiário — Equipe de Gerência de TI em Produção",
      exp3_company: "IBGE — Instituto Brasileiro de Geografia e Estatística",
      exp3_period: "Jun 2019 — Jun 2021",
      exp3_location: "Rio de Janeiro, RJ",
      exp3_b1:
        "<strong>Operação de sistemas em escala nacional:</strong> suporte e monitoramento de ambientes de produção que sustentam pesquisas nacionais estratégicas (Censo Demográfico e PNADC).",
      exp3_b2:
        "<strong>Automação operacional:</strong> criação de scripts e serviços automatizados em Python, PowerShell e Shell Script para acelerar deploys e rotinas das equipes de TI.",
      exp3_b3:
        "<strong>Banco de dados e documentação:</strong> prática operacional em PostgreSQL, criação de manuais técnicos padronizados e manutenção de portais corporativos internos.",

      proj_eyebrow: "$ ls ./estudos-de-caso",
      proj_title: "Projetos & Estudos de Caso",
      proj_subtitle:
        "Seleção de arquitetura em produção, APIs open-source e engenharia reversa — estruturados em problema, decisões técnicas e resultado.",
      filter_all: "Todos (4)",
      filter_backend: "Back-End & .NET",
      filter_data: "Dados & Automação",
      filter_hardware: "Engenharia Reversa",

      lbl_problem: "Problema:",
      lbl_decisions: "Decisões:",
      lbl_result: "Resultado:",
      btn_details: "Arquitetura & Detalhes",
      btn_github: "Código no GitHub",

      p1_badge: "Back-End & Mensageria",
      p1_ctx: "Produção · Código Proprietário",
      p1_title: "Integração Regulatória & Mensageria para Operação Rodoviária",
      p1_problem:
        "Sincronizar eventos operacionais e transações de arrecadação entre concessionárias, operadoras e agências reguladoras (ANTT, AGERBA) sem gargalos ou perda de dados em falhas externas.",
      p1_decisions:
        "Desacoplamento assíncrono via RabbitMQ, serviços C# (.NET Core) sob daemons systemd em Linux e persistência híbrida combinando bancos SQL e MongoDB para rastreabilidade.",
      p1_result:
        "Pipeline resiliente a instabilidades de terceiros, auditoria ponta a ponta dos envios regulatórios e operação estável monitorada em produção.",

      p2_badge: "Back-End & Segurança",
      p2_ctx: "Open Source · C# .NET 7",
      p2_title: "NotesAPI — Identidade OpenID Connect & Web API em .NET",
      p2_problem:
        "Construir uma API RESTful multiusuário com autenticação e autorização aderentes a padrões abertos de mercado, eliminando controles frágeis de sessão.",
      p2_decisions:
        "Separação entre servidor de identidade (OpenIddict / OAuth 2.0 + OIDC) e API de recursos em ASP.NET Core 7, validação stateless via JWT e persistência com Entity Framework Core em SQL Server.",
      p2_result:
        "Base arquitetural modular com isolamento de dados por usuário, emissão padronizada de tokens e documentação de requisições pronta para integração.",

      p3_badge: "Dados & Automação",
      p3_ctx: "Produção · SQL & Python",
      p3_title: "Tuning de Consultas SQL Server & Automação Operacional",
      p3_problem:
        "Consultas pesadas de ERP/BackOffice sofriam degradação em produção, enquanto deploys e verificações de servidores dependiam de rotinas manuais repetitivas.",
      p3_decisions:
        "Diagnóstico via Execution Plans no SQL Server (refatoração de joins e índices críticos) aliado a automações em Python, PowerShell e Shell Script com containers Docker.",
      p3_result:
        "Menor contenção nas rotinas críticas de banco de dados, previsibilidade operacional e redução de erro humano em tarefas recorrentes de produção.",

      p4_badge: "Engenharia Reversa & IoT",
      p4_ctx: "Hardware · C/C++ Embarcado",
      p4_title: "Engenharia Reversa de Protocolo Bluetooth em Multímetro Digital",
      p4_problem:
        "Multímetros Bluetooth comerciais usam protocolos proprietários fechados, impedindo leitura remota independente em visores dedicados de campo.",
      p4_decisions:
        "Captura e engenharia reversa dos pacotes Bluetooth/seriais do equipamento, decodificação bit a bit de escala, sinal e unidade em C/C++ (Arduino) com exibição em tela OLED I2C.",
      p4_result:
        "Telemetria em tempo real sem depender do aplicativo proprietário, provando domínio de diagnóstico de baixo nível e protocolos binários.",

      proj_more_text:
        "Quer ver mais código-fonte, experimentos com Docker/Express e estudos contínuos?",
      proj_more_link: "Explorar repositórios no GitHub",

      stack_eyebrow: "$ cat ./stack.json",
      stack_title: "Stack Técnica por Domínio",
      stack_subtitle:
        "Tecnologias aplicadas em sistemas reais de produção, organizadas por camada de arquitetura e responsabilidade operacional.",
      stack1_title: "Back-End & Arquitetura",
      stack1_desc:
        "Design de APIs REST, serviços distribuídos, autenticação baseada em padrões abertos e integrações críticas.",
      stack2_title: "Dados, Tuning & Mensageria",
      stack2_desc:
        "Modelagem relacional, análise de planos de execução, persistência NoSQL e processamento assíncrono em filas.",
      stack3_title: "Infraestrutura, Linux & DevOps",
      stack3_desc:
        "Sustentação de serviços em produção, conteinerização, daemons systemd, monitoramento e scripts de automação.",
      stack4_title: "Engenharia Complementar",
      stack4_desc:
        "Desenvolvimento multiplataforma, serviços auxiliares e prototipação de baixo nível com hardware e protocolos.",

      about_eyebrow: "$ cat ./sobre.md",
      about_title: "Sobre & Notas Técnicas",
      about_p1:
        "Sou <strong>Wesley Silva</strong>, engenheiro back-end baseado no Rio de Janeiro e Bacharel em <strong>Ciência da Computação</strong> pela UNIAN. Construí minha carreira com o pé na operação real — começando na Gerência de TI em Produção do IBGE e evoluindo para arquitetura e sustentação de sistemas corporativos e integrações regulatórias em .NET.",
      about_p2:
        "Gosto de resolver problemas onde engenharia e confiabilidade se encontram: consultas SQL bem ajustadas, serviços desacoplados com mensageria previsível, automações que eliminam trabalho manual e documentação clara para o time.",
      cred_edu_label: "Formação",
      cred_edu_title: "Bacharel em Ciência da Computação",
      cred_edu_sub: "UNIAN — Niterói, RJ · 2018 – 2021",
      cred_lang_label: "Idiomas",
      cred_lang_title: "Português (Nativo) · Inglês (B2 / C1 Leitura)",
      cred_lang_sub: "Comunicação técnica oral e escrita · Espanhol (Leitura B1)",
      notes_badge: "Notas Técnicas · Open Source",
      notes_title: "Ciência da Computação de A a Z",
      notes_desc:
        "Repositório público e página de estudos onde compilo fundamentos essenciais de Ciência da Computação — estruturas, algoritmos, redes e conceitos base explicados de forma didática.",
      notes_cta_site: "Acessar notas",
      notes_cta_repo: "Ver repositório",

      contact_eyebrow: "$ echo $CONTACT",
      contact_title: "Vamos conversar sobre engenharia ou novas oportunidades?",
      contact_subtitle:
        "Sem formulários longos ou telefone obrigatório. Copie meu e-mail com um clique ou conecte-se diretamente pelo LinkedIn e GitHub.",
      btn_copy_email: "Copiar e-mail",
      btn_copied: "Copiado!",
      btn_open_mail: "Enviar e-mail",
      contact_linkedin_sub: "linkedin.com/in/wesleysilva2",
      contact_github_sub: "github.com/BitNers",
      contact_cv_title: "Currículo em PDF",
      contact_cv_sub: "cv-wesley-2024.pdf",
      copy_announcement: "Endereço de e-mail copiado para a área de transferência.",

      footer_copy: "© 2026 Wesley Silva (BitNers) · Rio de Janeiro, Brasil",
      footer_tech: "HTML semântico · CSS moderno · Zero frameworks pesados",

      modal_flow_title: "Fluxo de Arquitetura",
      modal_problem_h: "1. Contexto & Problema",
      modal_decisions_h: "2. Decisões Técnicas",
      modal_stack_h: "3. Stack & Ferramentas",
      modal_result_h: "4. Resultado & Impacto",
      modal_close: "Fechar",
      modal_proprietary_note: "Projeto corporativo em produção (código-fonte proprietário)",
    },
    en: {
      meta_title: "Wesley Silva (BitNers) — Back-End Software Engineer | C# .NET, Python & SQL",
      meta_desc:
        "Portfolio of Wesley Silva (BitNers), Back-End Software Engineer with 7+ years across Software Engineering & Production IT. Specialized in C# (.NET Core), Python, SQL Tuning, and RabbitMQ.",
      skip_content: "Skip to main content",

      nav_experience: "Experience",
      nav_projects: "Projects",
      nav_stack: "Stack",
      nav_contact: "Contact",
      aria_theme_toggle: "Toggle light and dark theme",
      aria_menu_toggle: "Open navigation menu",

      hero_location: "Rio de Janeiro, Brazil",
      hero_status: "Open to Senior Back-End roles",
      hero_role: "Back-End Software Engineer · C# (.NET), Python & Data",
      hero_headline:
        "Back-End architecture, regulatory integrations, and data performance for production systems.",
      hero_description:
        "7+ years across Software Engineering and Production IT. Specialized in building and operating C# (.NET Core) APIs, asynchronous RabbitMQ pipelines, Python automation, and SQL/NoSQL database tuning.",
      hero_cta_projects: "View Projects",
      hero_cta_cv: "Download CV",
      proof_exp_val: "7+ years",
      proof_exp_lbl: "IT & Engineering (2019–Present)",
      proof_stack_val: ".NET · Python · SQL",
      proof_stack_lbl: "APIs, automation & tuning",
      proof_domain_val: "RabbitMQ · ANTT/AGERBA",
      proof_domain_lbl: "Integrations & messaging",
      proof_edu_val: "B.Sc. Computer Science",
      proof_edu_lbl: "UNIAN · Rio de Janeiro",

      exp_eyebrow: "$ cat ./experience.log",
      exp_title: "Professional Experience",
      exp_subtitle:
        "A career grounded in high-reliability production environments — from national statistical infrastructure at IBGE to mission-critical highway concessionaire systems in .NET.",

      exp1_role: "Systems Development Analyst (Back-End .NET)",
      exp1_company: "Fadami — Software & Innovation",
      exp1_period: "Mar 2023 — Present",
      exp1_location: "Rio de Janeiro, RJ",
      exp1_b1:
        "<strong>Mission-critical highway concession systems:</strong> design and evolution of C# (.NET Core) web applications and APIs supporting operational management and maintenance.",
      exp1_b2:
        "<strong>Regulatory and toll-collection integrations:</strong> engineering and maintaining integrations across collection service operators and national/state regulatory agencies (ANTT and AGERBA).",
      exp1_b3:
        "<strong>Messaging, polyglot storage & production ops:</strong> building and improving asynchronous flows with RabbitMQ, MongoDB, and relational databases while managing Linux (systemd) and Windows Server services.",

      exp2_role: "Systems Development Analyst",
      exp2_company: "MyCloud Software",
      exp2_period: "Jun 2021 — Dec 2022",
      exp2_location: "Rio de Janeiro, RJ",
      exp2_b1:
        "<strong>Enterprise systems & ERP ecosystem:</strong> development, maintenance, and support of C# (.NET Framework) systems integrated with ERP, BackOffice, and SAP workflows.",
      exp2_b2:
        "<strong>SQL Server performance:</strong> schema improvements, troubleshooting, and query optimization backed by execution plan analysis in Microsoft SQL Server.",
      exp2_b3:
        "<strong>Enterprise mobile & infrastructure:</strong> maintaining native and hybrid mobile applications (Flutter, Java for Android, and WebView) alongside Windows servers and network infrastructure.",

      exp3_role: "Production IT Management Intern",
      exp3_company: "IBGE — Brazilian Institute of Geography and Statistics",
      exp3_period: "Jun 2019 — Jun 2021",
      exp3_location: "Rio de Janeiro, RJ",
      exp3_b1:
        "<strong>National-scale production operations:</strong> monitoring and supporting production servers powering flagship national surveys (Brazilian Census and PNADC).",
      exp3_b2:
        "<strong>Operational automation:</strong> built automated deployment and operations scripts using Python, PowerShell, and Shell Script to support engineering and IT teams.",
      exp3_b3:
        "<strong>Databases & technical documentation:</strong> hands-on work with PostgreSQL databases, authoring technical runbooks, and supporting internal corporate portals.",

      proj_eyebrow: "$ ls ./case-studies",
      proj_title: "Featured Case Studies & Projects",
      proj_subtitle:
        "Production architecture cases, open-source .NET APIs, and hardware reverse engineering — structured by problem, technical decisions, and outcome.",
      filter_all: "All (4)",
      filter_backend: "Back-End & .NET",
      filter_data: "Data & Automation",
      filter_hardware: "Reverse Engineering",

      lbl_problem: "Problem:",
      lbl_decisions: "Decisions:",
      lbl_result: "Outcome:",
      btn_details: "Architecture & Details",
      btn_github: "GitHub Code",

      p1_badge: "Back-End & Messaging",
      p1_ctx: "Production · Proprietary Code",
      p1_title: "Regulatory Integration & Messaging Pipeline for Highway Operations",
      p1_problem:
        "Synchronizing operational events and toll-collection transactions between concessionaires, service operators, and regulatory agencies (ANTT, AGERBA) without bottlenecks or data loss during external outages.",
      p1_decisions:
        "Asynchronous decoupling via RabbitMQ, C# (.NET Core) services running under Linux systemd daemons, and hybrid persistence pairing relational SQL with MongoDB for payload traceability.",
      p1_result:
        "Resilient pipeline insulated from third-party downtime, end-to-end auditability of regulatory transmissions, and stable monitored operation in production.",

      p2_badge: "Back-End & Security",
      p2_ctx: "Open Source · C# .NET 7",
      p2_title: "NotesAPI — OpenID Connect Identity & REST API in .NET",
      p2_problem:
        "Designing a multi-user RESTful API with standards-compliant authentication and authorization, avoiding ad-hoc or fragile session schemes.",
      p2_decisions:
        "Separated identity server (OpenIddict / OAuth 2.0 + OIDC) from the resource API in ASP.NET Core 7, enforcing stateless JWT validation and Entity Framework Core persistence on SQL Server.",
      p2_result:
        "Modular architecture with per-user data isolation, standardized token issuance/validation, and ready-to-test request collections.",

      p3_badge: "Data & Automation",
      p3_ctx: "Production · SQL & Python",
      p3_title: "SQL Server Query Tuning & Python Operational Automation",
      p3_problem:
        "Heavy ERP/BackOffice reporting queries degraded under production workloads, while deployments and server health checks relied on repetitive manual steps.",
      p3_decisions:
        "Execution Plan diagnostics in SQL Server (join refactoring and targeted indexing) combined with Python, PowerShell, and Shell Script automation alongside Docker containers.",
      p3_result:
        "Reduced contention on critical database routines, repeatable operational workflows, and fewer manual errors during production deployments.",

      p4_badge: "Reverse Engineering & IoT",
      p4_ctx: "Hardware · Embedded C/C++",
      p4_title: "Bluetooth Protocol Reverse Engineering on Digital Multimeter",
      p4_problem:
        "Commercial Bluetooth multimeters transmit over closed proprietary protocols, limiting standalone remote telemetry on dedicated bench or field displays.",
      p4_decisions:
        "Captured and reverse-engineered serial/Bluetooth data packets, decoding measurement scale, sign, and unit frames bit-by-bit in C/C++ (Arduino) and rendering live output on an I2C OLED screen.",
      p4_result:
        "Real-time remote telemetry without depending on a vendor mobile app, demonstrating low-level troubleshooting and binary protocol decoding.",

      proj_more_text:
        "Want to explore additional open-source code, Docker/Express labs, and study repositories?",
      proj_more_link: "Browse repositories on GitHub",

      stack_eyebrow: "$ cat ./stack.json",
      stack_title: "Technical Stack by Domain",
      stack_subtitle:
        "Production-proven technologies organized by architectural layer and operational responsibility.",
      stack1_title: "Back-End & Architecture",
      stack1_desc:
        "REST API design, distributed services, standards-based authentication, and mission-critical integrations.",
      stack2_title: "Data, Tuning & Messaging",
      stack2_desc:
        "Relational modeling, execution plan optimization, NoSQL storage, and asynchronous message queues.",
      stack3_title: "Infrastructure, Linux & DevOps",
      stack3_desc:
        "Production service operations, containerization, systemd daemons, monitoring, and automation scripts.",
      stack4_title: "Complementary Engineering",
      stack4_desc:
        "Cross-platform apps, auxiliary services, and low-level hardware prototyping and protocol analysis.",

      about_eyebrow: "$ cat ./about.md",
      about_title: "About & Technical Notes",
      about_p1:
        "I am <strong>Wesley Silva</strong>, a Back-End Software Engineer based in Rio de Janeiro with a B.Sc. in <strong>Computer Science</strong> from UNIAN. My background started close to real production infrastructure at IBGE and evolved into designing and operating enterprise .NET applications and regulatory integrations.",
      about_p2:
        "I focus on the intersection of software engineering and reliability: well-tuned SQL queries, decoupled message-driven services, practical automation that removes toil, and clear technical documentation.",
      cred_edu_label: "Education",
      cred_edu_title: "B.Sc. in Computer Science",
      cred_edu_sub: "UNIAN — Niterói, RJ · 2018 – 2021",
      cred_lang_label: "Languages",
      cred_lang_title: "Portuguese (Native) · English (B2 / C1 Reading)",
      cred_lang_sub: "Technical reading, writing & verbal communication · Spanish (B1 Reading)",
      notes_badge: "Technical Notes · Open Source",
      notes_title: "Computer Science — From Zero to Hero",
      notes_desc:
        "Public study repository and web portal where I compile and organize core Computer Science fundamentals — data structures, networking, and foundational concepts written clearly.",
      notes_cta_site: "Read notes",
      notes_cta_repo: "View repository",

      contact_eyebrow: "$ echo $CONTACT",
      contact_title: "Let's talk about engineering, architecture, or senior roles.",
      contact_subtitle:
        "No bloated forms or required phone fields. Copy my email in one click or reach out directly on LinkedIn and GitHub.",
      btn_copy_email: "Copy email",
      btn_copied: "Copied!",
      btn_open_mail: "Send email",
      contact_linkedin_sub: "linkedin.com/in/wesleysilva2",
      contact_github_sub: "github.com/BitNers",
      contact_cv_title: "Resume PDF",
      contact_cv_sub: "cv-wesley-2023 - english.pdf",
      copy_announcement: "Email address copied to clipboard.",

      footer_copy: "© 2026 Wesley Silva (BitNers) · Rio de Janeiro, Brazil",
      footer_tech: "Semantic HTML · Modern CSS · Zero heavy frameworks",

      modal_flow_title: "Architecture Flow",
      modal_problem_h: "1. Context & Problem",
      modal_decisions_h: "2. Technical Decisions",
      modal_stack_h: "3. Stack & Tools",
      modal_result_h: "4. Outcome & Impact",
      modal_close: "Close",
      modal_proprietary_note: "Production enterprise system (proprietary source code)",
    },
  };

  const CASE_STUDIES = {
    "highway-integrations": {
      tags: ["C#", ".NET Core", "RabbitMQ", "MongoDB", "SQL", "Linux (systemd)", "ANTT / AGERBA"],
      repoUrl: null,
      image: null,
      pt: {
        badge: "Produção · Arquitetura Back-End",
        title: "Integração Regulatória & Mensageria para Operação Rodoviária",
        flow: [
          "Operadoras / Arrecadação",
          "API C# .NET Core",
          "RabbitMQ Broker",
          "Workers Linux (systemd)",
          "ANTT / AGERBA + SQL & MongoDB",
        ],
        problem:
          "Concessionárias de rodovias precisam transmitir eventos operacionais e registros de arrecadação para operadoras externas e agências reguladoras (como ANTT e AGERBA). Chamadas síncronas diretas ficam vulneráveis a latência ou indisponibilidade dos endpoints externos, gerando risco de enfileiramento bloqueante ou perda de rastreabilidade.",
        decisions:
          "Adoção de mensageria assíncrona com RabbitMQ para desacoplar ingestão e envio regulatório; serviços back-end em C# (.NET Core) executados e monitorados via daemons systemd em Linux (além de serviços Windows Server); persistência poliglota utilizando banco relacional para dados estruturados/transacionais e MongoDB para payloads e históricos de integração.",
        result:
          "Fluxo resiliente a quedas temporárias de parceiros externos, reprocessamento controlado, auditoria confiável dos envios regulatórios e sustentação estável em produção.",
      },
      en: {
        badge: "Production · Back-End Architecture",
        title: "Regulatory Integration & Messaging Pipeline for Highway Operations",
        flow: [
          "Toll / Collection Operators",
          "C# .NET Core API",
          "RabbitMQ Broker",
          "Linux Workers (systemd)",
          "ANTT / AGERBA + SQL & MongoDB",
        ],
        problem:
          "Highway concessionaires must reliably transmit operational events and collection records to service operators and regulatory agencies (such as ANTT and AGERBA). Direct synchronous calls are vulnerable to external latency or downtime, risking blocked pipelines and broken traceability.",
        decisions:
          "Introduced asynchronous decoupling via RabbitMQ between event ingestion and external regulatory delivery; engineered C# (.NET Core) back-end services managed under Linux systemd daemons (alongside Windows Server hosts); paired relational SQL for transactional integrity with MongoDB for integration payloads and audit trails.",
        result:
          "Resilient integration pipeline insulated from third-party outages, controlled retries, end-to-end regulatory traceability, and stable production operations.",
      },
    },
    "notes-api": {
      tags: ["C#", "ASP.NET Core 7", "OpenIddict", "OAuth 2.0 / OIDC", "JWT", "EF Core", "SQL Server"],
      repoUrl: "https://github.com/BitNers/NotesAPI",
      image: null,
      pt: {
        badge: "Open Source · Identidade & REST API",
        title: "NotesAPI — Autenticação OpenID Connect & Web API em .NET",
        flow: [
          "Cliente HTTP",
          "Identity Server (OpenIddict)",
          "Token JWT (OIDC)",
          "ASP.NET Core 7 API",
          "EF Core → SQL Server",
        ],
        problem:
          "Criar uma API REST de gerenciamento de usuários e notas com segurança baseada em padrões consolidados de mercado (OAuth 2.0 / OpenID Connect), evitando soluções improvisadas de autenticação e acoplamento entre identidade e domínio.",
        decisions:
          "Estruturação da solução em projetos dedicados (servidor Identity com OpenIddict + Web API de recursos em .NET 7), validação stateless de tokens JWT nos endpoints protegidos, persistência relacional com Entity Framework Core sobre SQL Server e coleção de testes versionada no repositório.",
        result:
          "Arquitetura limpa e reutilizável para APIs .NET autenticadas via OpenID Connect, com separação clara de responsabilidades entre emissão de identidade e regras de negócio.",
      },
      en: {
        badge: "Open Source · Identity & REST API",
        title: "NotesAPI — OpenID Connect Identity & REST API in .NET",
        flow: [
          "HTTP Client",
          "Identity Server (OpenIddict)",
          "JWT Token (OIDC)",
          "ASP.NET Core 7 API",
          "EF Core → SQL Server",
        ],
        problem:
          "Build a multi-user Notes REST API secured with open industry standards (OAuth 2.0 / OpenID Connect), avoiding ad-hoc authentication logic and tight coupling between identity and domain resources.",
        decisions:
          "Separated the solution into dedicated Identity (OpenIddict) and Resource API (.NET 7 Web API) projects, enforced stateless JWT validation across protected endpoints, implemented data access with Entity Framework Core on SQL Server, and versioned an Insomnia request suite.",
        result:
          "Clean, reusable blueprint for OIDC-secured .NET APIs with clear separation between identity issuance and domain business logic.",
      },
    },
    "sql-python-ops": {
      tags: ["SQL Server", "PostgreSQL", "Execution Plans", "Python", "PowerShell", "Shell Script", "Docker"],
      repoUrl: null,
      image: null,
      pt: {
        badge: "Produção · Dados & Automação",
        title: "Tuning de Consultas SQL Server & Automação Operacional",
        flow: [
          "Queries Críticas ERP",
          "Análise de Execution Plan",
          "Índices & Refatoração SQL",
          "Scripts Python / PowerShell",
          "Deploy & Monitoramento Padronizado",
        ],
        problem:
          "Sistemas ERP/BackOffice acumulavam consultas lentas e contenção em bancos relacionais, enquanto deploys e rotinas de verificação em servidores de produção exigiam execução manual suscetível a falhas.",
        decisions:
          "Investigação sistemática utilizando Execution Plans e análise de cardinalidade/índices no SQL Server (e atuação prática com PostgreSQL), combinada à criação de utilitários de automação em Python, PowerShell e Shell Script e padronização de ambientes com Docker.",
        result:
          "Consultas críticas mais eficientes e previsíveis, menor carga operacional para as equipes de TI e padronização documentada dos procedimentos em produção.",
      },
      en: {
        badge: "Production · Data & Automation",
        title: "SQL Server Query Tuning & Operational Automation",
        flow: [
          "Critical ERP Queries",
          "Execution Plan Analysis",
          "Indexing & SQL Refactoring",
          "Python / PowerShell Scripts",
          "Repeatable Deploy & Checks",
        ],
        problem:
          "Enterprise ERP/BackOffice workloads experienced slow queries and database contention, while production deployments and server checks relied on repetitive manual procedures.",
        decisions:
          "Performed systematic Execution Plan diagnostics, join refactoring, and index tuning on Microsoft SQL Server (alongside hands-on PostgreSQL operations), paired with Python, PowerShell, and Shell automation scripts and Docker containerization.",
        result:
          "More predictable database performance on critical routines, lower operational toil for engineering teams, and repeatable documented production procedures.",
      },
    },
    "ble-multimeter": {
      tags: ["C/C++", "Arduino", "Engenharia Reversa", "Bluetooth / Serial", "OLED I2C"],
      repoUrl: "https://github.com/BitNers?tab=repositories",
      image: `${BASE_PATH}/assets/images/projects/arduino.jpg`,
      pt: {
        badge: "Hardware · Engenharia Reversa",
        title: "Engenharia Reversa de Protocolo Bluetooth em Multímetro Digital",
        flow: [
          "Multímetro Bluetooth",
          "Sniffing de Pacotes BLE/Serial",
          "Decodificação Bit-a-Bit",
          "Firmware Arduino (C/C++)",
          "Display OLED I2C",
        ],
        problem:
          "Multímetros digitais com conectividade Bluetooth costumam operar com protocolos proprietários sem documentação pública, restringindo a leitura dos dados ao aplicativo oficial do fabricante.",
        decisions:
          "Interceptação e análise dos pacotes binários enviados pelo multímetro para mapear bits de dígitos, ponto decimal, polaridade e unidades de medida; implementação do parser leve em C/C++ para microcontrolador Arduino exibindo leituras em tempo real num display OLED I2C.",
        result:
          "Protótipo funcional de visor remoto de bancada/campo útil para eletricistas, evidenciando capacidade de investigação em baixo nível e decodificação de protocolos sem documentação.",
      },
      en: {
        badge: "Hardware · Reverse Engineering",
        title: "Bluetooth Protocol Reverse Engineering on Digital Multimeter",
        flow: [
          "Bluetooth Multimeter",
          "BLE/Serial Packet Sniffing",
          "Bit-Level Frame Decoding",
          "Arduino Firmware (C/C++)",
          "I2C OLED Display",
        ],
        problem:
          "Commercial Bluetooth multimeters rely on undocumented proprietary protocols, locking measurement telemetry inside the manufacturer's mobile application.",
        decisions:
          "Captured and analyzed raw binary frames transmitted by the meter to map digit segments, decimal positions, sign flags, and measurement units; wrote a lightweight C/C++ parser on Arduino to drive an external I2C OLED display in real time.",
        result:
          "Working standalone remote display prototype useful for electricians and bench testing, showcasing low-level debugging and binary protocol analysis.",
      },
    },
  };

  let currentLang = DEFAULT_LANG;
  let lastTriggerButton = null;

  /* ---------------- Theme Management ---------------- */
  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "light" ? "#F8FAFC" : "#0B0F17");
    }
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(resolved === "light"));
    }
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
      paramTheme === "light" || paramTheme === "dark" ? paramTheme : saved || "dark";
    applyTheme(initial);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {
          // Ignore storage restrictions
        }
      });
    }
  }

  /* ---------------- Language / i18n ---------------- */
  function setLanguage(lang) {
    const target = lang === "en" ? "en" : "pt";
    const dict = I18N[target];
    if (!dict) return;

    currentLang = target;
    document.documentElement.lang = target === "en" ? "en" : "pt-BR";
    document.title = dict.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.meta_desc);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    // Update CV download links cleanly respecting root vs /global/ base path
    document.querySelectorAll("[data-cv-link]").forEach((link) => {
      link.setAttribute("href", CV_PATHS[target]);
    });

    // Update PT / EN buttons
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === target;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // If modal is currently open, re-render its localized content
    const modal = document.getElementById("case-modal");
    if (modal && modal.open && modal.dataset.caseId) {
      renderCaseModal(modal.dataset.caseId);
    }
  }

  function initLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "en" || paramLang === "pt") {
      setLanguage(paramLang);
    } else {
      // Sync button active state & CV links with page default language
      setLanguage(DEFAULT_LANG);
    }

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang-btn");
        setLanguage(lang);
      });
    });
  }

  /* ---------------- Project Filters ---------------- */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll(".project-card[data-category]");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-category") === filter;
          card.hidden = !match;
        });
      });
    });
  }

  /* ---------------- Case Study Modal ---------------- */
  function renderCaseModal(caseId) {
    const data = CASE_STUDIES[caseId];
    if (!data) return;

    const modal = document.getElementById("case-modal");
    const dict = I18N[currentLang];
    const localized = data[currentLang];

    modal.dataset.caseId = caseId;
    document.getElementById("modal-badge").textContent = localized.badge;
    document.getElementById("modal-title").textContent = localized.title;
    document.getElementById("modal-flow-title").textContent = dict.modal_flow_title;
    document.getElementById("modal-problem-h").textContent = dict.modal_problem_h;
    document.getElementById("modal-problem").textContent = localized.problem;
    document.getElementById("modal-decisions-h").textContent = dict.modal_decisions_h;
    document.getElementById("modal-decisions").textContent = localized.decisions;
    document.getElementById("modal-stack-h").textContent = dict.modal_stack_h;
    document.getElementById("modal-result-h").textContent = dict.modal_result_h;
    document.getElementById("modal-result").textContent = localized.result;

    // Architecture Flow Nodes
    const flowContainer = document.getElementById("modal-flow");
    flowContainer.innerHTML = "";
    localized.flow.forEach((step, idx) => {
      const node = document.createElement("span");
      node.className = "flow-node";
      node.textContent = step;
      flowContainer.appendChild(node);

      if (idx < localized.flow.length - 1) {
        const arrow = document.createElement("span");
        arrow.className = "flow-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        flowContainer.appendChild(arrow);
      }
    });

    // Stack Chips
    const stackContainer = document.getElementById("modal-tags");
    stackContainer.innerHTML = "";
    data.tags.forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "tag";
      chip.textContent = tag;
      stackContainer.appendChild(chip);
    });

    // Optional visual image (e.g. Bluetooth Multimeter hardware prototype)
    const imgEl = document.getElementById("modal-image");
    if (data.image) {
      imgEl.src = data.image;
      imgEl.alt = localized.title;
      imgEl.hidden = false;
    } else {
      imgEl.hidden = true;
      imgEl.removeAttribute("src");
    }

    // Repo Link or Proprietary Notice
    const repoLink = document.getElementById("modal-repo-link");
    const repoNote = document.getElementById("modal-proprietary-note");
    if (data.repoUrl) {
      repoLink.href = data.repoUrl;
      repoLink.querySelector("span").textContent = dict.btn_github;
      repoLink.hidden = false;
      repoNote.hidden = true;
    } else {
      repoLink.hidden = true;
      repoNote.textContent = dict.modal_proprietary_note;
      repoNote.hidden = false;
    }
  }

  function initCaseModal() {
    const modal = document.getElementById("case-modal");
    if (!modal) return;

    document.querySelectorAll("[data-case-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lastTriggerButton = btn;
        const caseId = btn.getAttribute("data-case-open");
        renderCaseModal(caseId);
        if (typeof modal.showModal === "function") {
          modal.showModal();
        } else {
          modal.setAttribute("open", "");
        }
      });
    });

    const closeModal = () => {
      if (typeof modal.close === "function") {
        modal.close();
      } else {
        modal.removeAttribute("open");
      }
      if (lastTriggerButton) {
        lastTriggerButton.focus();
      }
    };

    document.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });

    // Close when clicking the backdrop outside dialog content
    modal.addEventListener("click", (event) => {
      const rect = modal.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        closeModal();
      }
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
    const copyBtn = document.getElementById("copy-email-btn");
    const copyLabel = document.getElementById("copy-email-label");
    const liveRegion = document.getElementById("copy-live-region");
    if (!copyBtn || !copyLabel) return;

    let timerId = null;

    copyBtn.addEventListener("click", async () => {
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
        copyBtn.classList.add("copied");
        copyLabel.textContent = dict.btn_copied;
        if (liveRegion) {
          liveRegion.textContent = dict.copy_announcement;
        }

        clearTimeout(timerId);
        timerId = setTimeout(() => {
          copyBtn.classList.remove("copied");
          copyLabel.textContent = I18N[currentLang].btn_copy_email;
          if (liveRegion) {
            liveRegion.textContent = "";
          }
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

    // Active section scroll spy (also observes #top to clear highlight at hero)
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
        {
          rootMargin: "-28% 0px -58% 0px",
          threshold: 0,
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ---------------- Bootstrap ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initProjectFilters();
    initCaseModal();
    initCopyEmail();
    initNavigation();
  });
})();
