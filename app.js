(function () {
  "use strict";

  const site = "https://calcautomacao.com.br";
  const nav = [
    ["/", "Início"],
    ["/calc", "A CALC"],
    ["/solucoes", "Soluções"],
    ["/solucoes-calc", "Soluções CALC"],
    ["/tecnologias", "Tecnologias"],
    ["/realizacoes", "Realizações"],
    ["/blog", "Insights"],
    ["/contato", "Contato"]
  ];

  const pages = {
    "/calc": {
      title: "A CALC — Quem somos | CALC Automação",
      description: "Conheça a CALC, sua experiência e forma de atuar em automação industrial.",
      heading: "Experiência técnica para decisões que precisam funcionar.",
      intro: "A CALC conecta engenharia, automação e visão de processo para transformar desafios industriais em soluções confiáveis.",
      sections: [["Uma engenharia próxima da operação", "Trabalhamos lado a lado com equipes de produção, manutenção e engenharia para entender o processo real, reduzir incertezas e entregar resultado sustentável."], ["Compromisso desde 2017", "Projetos de automação industrial, integração, comissionamento e suporte técnico com foco em segurança, continuidade e evolução operacional."]]
    },
    "/solucoes": {
      title: "Soluções e Serviços — Automação Industrial | CALC",
      description: "Soluções de automação industrial, programação, integração, comissionamento e suporte.",
      heading: "Do projeto ao desempenho em campo.",
      intro: "Soluções completas de automação para máquinas, linhas e processos contínuos, com responsabilidade técnica em cada etapa.",
      items: ["Automação de máquinas e processos", "Programação de CLP, SCADA e IHM", "Redes industriais e integração TI/TA", "Comissionamento, TAF, TAC e startup", "Retrofit de sistemas legados", "Suporte técnico e melhoria contínua"]
    },
    "/solucoes-calc": {
      title: "Soluções CALC — Ecossistema CALC_X 4.0",
      description: "Conheça o ecossistema de soluções digitais e industriais da CALC.",
      heading: "Tecnologia aplicada ao processo que você conhece.",
      intro: "O ecossistema CALC_X aproxima dados, operação e engenharia para dar mais visibilidade e controle às decisões industriais.",
      sections: [["CALCX Pulse", "Indicadores operacionais, contexto de processo e acompanhamento de desempenho para agir antes que o problema cresça."], ["Integração sem ruptura", "Evoluímos sistemas existentes com método, documentação e respeito ao ritmo da operação."], ["Informação para a decisão", "Dados organizados para que produção, manutenção e gestão trabalhem com a mesma visão."]]
    },
    "/tecnologias": {
      title: "Tecnologias que utilizamos — CALC Automação",
      description: "Tecnologias, plataformas e ferramentas para automação e integração industrial.",
      heading: "A melhor tecnologia é a que sustenta a operação.",
      intro: "Selecionamos plataformas, redes e arquiteturas pela aderência ao processo, ciclo de vida e capacidade de suporte.",
      items: ["Siemens, Rockwell, Schneider, Mitsubishi, WEG e Altus", "SCADA, IHM, DCS e historiadores", "Ethernet industrial, Profinet, Profibus e redes redundantes", "Integração entre sistemas de operação, informação e gestão", "Documentação, padronização e segurança operacional"]
    },
    "/realizacoes": {
      title: "Realizações — CALC Automação e Processos Industriais",
      description: "Projetos de automação industrial e engenharia realizados pela CALC.",
      heading: "Projetos que continuam entregando depois da partida.",
      intro: "Nossa experiência atravessa alimentos, bebidas, automotivo, agro, química, portos e outros ambientes industriais.",
      sections: [["Automação e controle", "Arquiteturas de controle, painéis, programação, supervisão e integração para máquinas e processos."], ["Comissionamento e startup", "TAF, TAC, partida assistida e ramp-up com foco em segurança, estabilidade e transferência de conhecimento."], ["Evolução de legados", "Modernização planejada para reduzir risco e ampliar a vida útil da infraestrutura existente."]]
    },
    "/carreiras": {
      title: "Carreiras — CALC Automação",
      description: "Junte-se à CALC e desenvolva sua carreira em engenharia e automação.",
      heading: "Gente curiosa, cuidadosa e inquieta.",
      intro: "Na CALC, cada projeto conecta pessoas, processos e tecnologia. Procuramos profissionais que gostem de aprender e assumir responsabilidade.",
      items: ["Engenharia com aplicação prática", "Ambiente de colaboração e autonomia", "Aprendizado em projetos industriais reais", "Cuidado com pessoas, equipamentos e processos"]
    },
    "/vagas": {
      title: "Vagas — CALC Automação",
      description: "Confira as oportunidades abertas na CALC e candidate-se.",
      heading: "Vamos construir o próximo avanço juntos.",
      intro: "Não encontrou uma vaga aberta? Envie seu perfil e conte onde sua experiência pode gerar impacto.",
      sections: [["Como se apresentar", "Envie currículo, LinkedIn e uma breve mensagem sobre os projetos em que você gerou resultado."], ["Perfil que valorizamos", "Responsabilidade, comunicação clara, vontade de aprender e respeito pelo ambiente industrial."]]
    },
    "/contato": {
      title: "Contato — CALC Automação",
      description: "Fale com a CALC sobre seu projeto de automação industrial.",
      heading: "Conte para nós sobre seu projeto.",
      intro: "Nossa equipe de engenharia responde com clareza e direciona o próximo passo para sua necessidade.",
      contact: true
    }
  };

  function escape(value) {
    return String(value).replace(/[&<>"']/g, function (char) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]; });
  }

  function header(path) {
    return '<header class="site-header"><div class="header-inner"><a class="brand" href="/" data-route="/"><span class="brand-mark">C</span><span>CALC<small>Automação e processos industriais</small></span></a><button class="menu-button" aria-label="Abrir menu" aria-expanded="false">☰</button><nav class="nav">' + nav.map(function (item) { return '<a href="' + item[0] + '" data-route="' + item[0] + '"' + (path === item[0] ? ' aria-current="page"' : '') + '>' + item[1] + '</a>'; }).join("") + '<a class="nav-cta" href="/contato" data-route="/contato">Falar com a CALC</a></nav></div></header>';
  }

  function footer() {
    return '<footer class="footer"><div class="footer-inner"><span>© ' + new Date().getFullYear() + ' CALC Automação e Processos Industriais</span><a href="/contato" data-route="/contato">Entre em contato →</a></div></footer>';
  }

  function pageHero(data) {
    return '<section class="page-hero"><div class="page-hero-inner"><p class="eyebrow">CALC Automação e Processos Industriais</p><h1>' + escape(data.heading) + '</h1><p>' + escape(data.intro) + '</p></div></section>';
  }

  function cards(items) {
    return '<div class="grid">' + items.map(function (item, index) { return '<article class="card"><span class="card-number">0' + (index + 1) + '</span><h3>' + escape(item) + '</h3><p>Aplicação orientada ao processo, à segurança e à continuidade da operação.</p></article>'; }).join("") + '</div>';
  }

  function sections(items) {
    return '<div class="grid">' + items.map(function (item, index) { return '<article class="card"><span class="card-number">0' + (index + 1) + '</span><h3>' + escape(item[0]) + '</h3><p>' + escape(item[1]) + '</p></article>'; }).join("") + '</div>';
  }

  function contactBox() {
    return '<div class="contact-box"><div><strong>Fale com a equipe de engenharia</strong><p>Descreva o processo, desafio ou projeto que você quer evoluir. Retornaremos com o melhor caminho.</p><div class="actions"><a class="button button-primary" href="mailto:calcautomation17@gmail.com">Enviar mensagem</a></div></div><div><strong>Onde estamos</strong><p>Augusto de Mari, 2315<br>Guaíra · Curitiba — PR<br>Atendimento nacional e internacional</p></div></div>';
  }

  function home() {
    return '<section class="hero"><div class="hero-inner"><p class="eyebrow">Engenharia · Automação · Processos</p><h1>Engenharia que transforma processos em desempenho.</h1><p class="hero-copy">Automação industrial, integração e soluções digitais para operações mais seguras, eficientes e previsíveis.</p><div class="actions"><a class="button button-primary" href="/contato" data-route="/contato">Fale com a CALC</a><a class="button button-secondary" href="/solucoes" data-route="/solucoes">Conheça nossas soluções</a></div></div></section><section class="section"><div class="section-head"><h2>Do desafio de campo ao resultado que permanece.</h2><p class="section-intro">Unimos experiência de engenharia, domínio de automação e visão de processo para apoiar decisões críticas da indústria.</p></div>' + cards(["Automação industrial", "Integração e controle", "Comissionamento e startup"]) + '</section><section class="band"><div class="section"><div class="section-head"><h2>Uma visão completa da operação.</h2><p class="section-intro">Projetos mais previsíveis começam com escuta, método e responsabilidade técnica.</p></div><div class="stat-grid"><div class="stat"><strong>2017</strong><span>ano de início da nossa jornada</span></div><div class="stat"><strong>360°</strong><span>da engenharia à operação</span></div><div class="stat"><strong>24/7</strong><span>suporte quando o processo precisa</span></div><div class="stat"><strong>1</strong><span>parceiro para cada desafio</span></div></div></div></section><section class="section"><div class="section-head"><h2>Pronto para avançar?</h2><p class="section-intro">Conte o que sua operação precisa resolver e fale diretamente com nossa equipe.</p></div><a class="button button-primary" href="/contato" data-route="/contato">Conversar com a CALC →</a></section>';
  }

  function render(path) {
    const normalized = path === "/" ? "/" : path.replace(/\/$/, "");
    const data = pages[normalized];
    let content;
    if (normalized === "/" || !normalized) {
      content = home();
    } else if (normalized === "/blog" || normalized.indexOf("/blog/") === 0) {
      content = pageHero({ heading: "Insights para fazer a operação avançar.", intro: "Conteúdo prático sobre automação, engenharia, dados e decisões industriais." }) + '<section class="section"><div class="section-head"><h2>Conhecimento aplicado ao chão de fábrica.</h2><p class="section-intro">Em breve, reuniremos aqui notas técnicas, aprendizados de campo e perspectivas da indústria.</p></div>' + sections([["Automação sem improviso", "Como estruturar decisões de arquitetura, documentação e comissionamento."], ["Dados que viram ação", "O papel do contexto para transformar informação operacional em resultado."], ["Evolução de legados", "Caminhos para modernizar sistemas sem colocar a produção em risco."]]) + '</section>';
    } else if (!data) {
      content = pageHero({ heading: "Página não encontrada.", intro: "O endereço mudou, mas a CALC continua pronta para ajudar." }) + '<section class="section"><p class="prose">Volte para a página inicial ou fale com nossa equipe para encontrar o conteúdo que procura.</p><div class="actions"><a class="button button-primary" href="/" data-route="/">Ir para o início</a><a class="button" href="/contato" data-route="/contato">Falar com a CALC</a></div></section>';
    } else {
      content = pageHero(data) + '<section class="section">' + (data.items ? cards(data.items) : data.sections ? sections(data.sections) : "") + (data.contact ? contactBox() : "") + '</section>';
    }
    document.getElementById("app").innerHTML = header(normalized) + '<main class="page">' + content + '</main>' + footer();
    const title = data ? data.title : normalized === "/" ? "CALC Automação e Processos Industriais" : "CALC Automação e Processos Industriais";
    const description = data ? data.description : "Engenharia, automação industrial, comissionamento e soluções digitais para a indústria.";
    document.title = title;
    document.querySelector('meta[name="description"]').setAttribute("content", description);
    document.querySelector('link[rel="canonical"]').setAttribute("href", site + (normalized === "/" ? "/" : normalized));
    document.querySelectorAll("[data-route]").forEach(function (link) { link.addEventListener("click", navigate); });
    const menu = document.querySelector(".menu-button");
    const menuNav = document.querySelector(".nav");
    if (menu) menu.addEventListener("click", function () { const open = menuNav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); });
  }

  function navigate(event) {
    const href = event.currentTarget.getAttribute("href");
    if (!href || href.indexOf("/") !== 0 || href.indexOf("//") === 0) return;
    event.preventDefault();
    history.pushState({}, "", href);
    render(href);
    window.scrollTo(0, 0);
  }

  window.addEventListener("popstate", function () { render(window.location.pathname); });
  render(window.location.pathname);
}());
