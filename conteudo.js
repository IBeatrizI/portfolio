/*
 * EDITAR AQUI: conteúdo principal do portefólio e do CV online.
 * Altera os textos entre aspas e mantém a pontuação de JavaScript.
 * Não incluas dados pessoais privados. Contactos e links vazios não aparecem no site.
 */
window.PORTFOLIO = {
  nome: "Beatriz Caixeiro",
  iniciais: "BC",
  localizacao: "Portugal",
  funcao: "Finalista de Engenharia Informática",
  instituicao: "Universidade Politécnica de Beja · Escola Superior de Tecnologia e de Gestão",
  anoLetivo: "2026/2027",
  titulo: "Bases de dados, desenvolvimento web, desenvolvimento de software e análise e modelação de dados.",
  resumo: "Sou finalista da Licenciatura em Engenharia Informática na Universidade Politécnica de Beja, após ter concluído o CTeSP de Tecnologias Web e Dispositivos Móveis. No estágio curricular em Desenvolvimento Web na Waymotion, trabalhei numa aplicação para consulta e visualização de indicadores de sustentabilidade. Atualmente, aprofundo competências em bases de dados, desenvolvimento web e de software, bem como em análise e modelação de dados, através de projetos académicos.",
  cvPerfil: "Finalista de Engenharia Informática, com CTeSP em Tecnologias Web e Dispositivos Móveis. Experiência de estágio curricular em Desenvolvimento Web na Waymotion, com React, Spring Boot, PostgreSQL e Docker. Interesse em bases de dados, desenvolvimento web, desenvolvimento de software e análise e modelação de dados.",
  sobre: [
    "O meu interesse pela tecnologia e pela resolução de problemas levou-me a concluir o CTeSP em Tecnologias Web e Dispositivos Móveis e a prosseguir para a Licenciatura em Engenharia Informática, que atualmente frequento no último ano, na Universidade Politécnica de Beja.",
    "Ao longo do meu percurso académico, desenvolvi um particular interesse pelas bases de dados, pela análise e modelação de dados e pelo desenvolvimento web e de software, com foco na criação de soluções tecnológicas que respondam a necessidades concretas. O estágio curricular em Desenvolvimento Web na Waymotion permitiu-me aplicar os conhecimentos adquiridos em contexto empresarial, compreender as diferentes etapas do desenvolvimento de uma aplicação e reforçar a minha autonomia, capacidade de adaptação e resolução de problemas.",
    "A participação em projetos académicos individuais e de equipa tem-me permitido consolidar competências técnicas e desenvolver uma abordagem de trabalho assente no rigor, na organização, no pensamento analítico e na colaboração. Valorizo a aprendizagem contínua e a capacidade de compreender um problema antes de desenvolver a respetiva solução.",
    "Procuro oportunidades profissionais que me permitam aprofundar conhecimentos, assumir novos desafios e contribuir para o desenvolvimento de soluções tecnológicas úteis, eficientes e bem estruturadas, num ambiente que valorize a colaboração e a evolução profissional."
  ],
  interesses: ["Bases de dados", "Desenvolvimento web", "Desenvolvimento de software", "Análise e modelação de dados"],
  contactos: {
    email: "bcaixeiro0@gmail.com",
    github: "https://github.com/IBeatrizI",
    exemplosParaSubstituir: false,
    localizacaoPublica: "Portugal"
  },
  formacao: [
    {
      titulo: "Licenciatura em Engenharia Informática",
      entidade: "Universidade Politécnica de Beja · Escola Superior de Tecnologia e de Gestão",
      periodo: "Em curso · 3.º ano, 2026/2027",
      descricao: "Formação em engenharia de software, programação, bases de dados e sistemas de informação, com aplicação dos conhecimentos em projetos desenvolvidos em equipa.",
      cvDescricao: "Programação, bases de dados, engenharia de software e desenvolvimento de aplicações."
    },
    {
      titulo: "CTeSP de Tecnologias Web e Dispositivos Móveis",
      entidade: "Instituto Politécnico de Beja (atual Universidade Politécnica de Beja)",
      periodo: "Concluído em 25/07/2024 · Classificação final: 15/20",
      descricao: "Formação superior profissional orientada para aplicações web e móveis, programação e bases de dados; incluiu estágio curricular em contexto empresarial.",
      cvDescricao: "Desenvolvimento web e móvel, programação e bases de dados, com estágio curricular."
    }
  ],
  experiencias: [
    {
      titulo: "Estágio curricular em Desenvolvimento Web",
      entidade: "Waymotion, Lda. · Lisboa, Portugal",
      periodo: "2024",
      descricao: "Desenvolvimento de uma aplicação web para explorar os 17 Objetivos de Desenvolvimento Sustentável, respetivas metas e indicadores, bem como rankings e visualizações por país. Trabalho no front-end em React, na API REST em Java/Spring Boot e na base de dados PostgreSQL, com Docker Compose para integração dos serviços.",
      cvDescricao: "Desenvolvimento full-stack de aplicação sobre os 17 ODS, metas, indicadores e rankings, com React, Spring Boot (Java), PostgreSQL e Docker Compose."
    }
  ],
  competencias: [
    {
      titulo: "Desenvolvimento web",
      descricao: "Interfaces e aplicações web",
      itens: ["React", "JavaScript", "TypeScript", "HTML", "CSS"]
    },
    {
      titulo: "Back-end & APIs",
      descricao: "Desenvolvimento de serviços e integração",
      itens: ["Java", "Spring Boot", "Python", "FastAPI", "PHP", "Laravel", "REST APIs"]
    },
    {
      titulo: "Bases de dados & GIS",
      descricao: "Modelação e gestão de informação",
      itens: ["SQL", "PostgreSQL", "PostGIS", "MySQL", "DBeaver", "Modelação relacional"]
    },
    {
      titulo: "Ferramentas & práticas",
      descricao: "Desenvolvimento e colaboração",
      itens: ["Git", "GitHub", "Docker", "Docker Compose", "Postman", "Figma"]
    }
  ],
  competenciasTransversais: ["Trabalho em equipa", "Resolução de problemas", "Organização", "Comunicação", "Aprendizagem autónoma"],
  filtros: [
    { id: "todos", nome: "Todos" },
    { id: "concluido", nome: "Concluídos" },
    { id: "desenvolvimento", nome: "Em desenvolvimento" }
  ],
  areasProjeto: [
    { id: "todas", nome: "Todas as áreas" },
    { id: "web", nome: "Desenvolvimento web" },
    { id: "dados", nome: "Dados e GIS" },
    { id: "mobile", nome: "Aplicações móveis" }
  ],
  idiomas: ["Português: Língua materna", "Inglês"],
  projetos: [
    {
      id: "sustentabilidade",
      numero: "01",
      titulo: "Projeto Web de Sustentabilidade: Gráficos a partir de Indicadores",
      subtitulo: "Estágio curricular em Desenvolvimento Web · Waymotion · CTeSP",
      estado: "Concluído · 2024",
      categorias: ["concluido", "web", "dados"],
      descricao: "Aplicação web desenvolvida durante o estágio na Waymotion para explorar os 17 ODS, consultar metas e indicadores e visualizar rankings de países. Integra uma interface React, uma API Spring Boot e uma base de dados PostgreSQL.",
      contributo: "Trabalhei nas diferentes camadas da solução: modelação de dados, desenvolvimento de serviços REST, construção das páginas React e configuração do ambiente com Docker Compose. O estágio permitiu-me aplicar, em conjunto, competências de frontend, backend e persistência de dados.",
      tecnologias: ["React", "Java", "Spring Boot", "PostgreSQL", "Docker", "Docker Compose"],
      tipo: "Estágio curricular em Desenvolvimento Web",
      mostrarNoCV: false, // O projeto já é descrito na experiência de estágio do CV
      link: ""
    },
    {
      id: "ulsba",
      numero: "02",
      titulo: "Plataforma de Apoio a Equipas de Cuidados Paliativos",
      subtitulo: "Projeto Integrado · Licenciatura · ULSBA",
      estado: "Em desenvolvimento",
      categorias: ["desenvolvimento", "dados", "web"],
      descricao: "Plataforma web em desenvolvimento para apoiar a organização de cuidados paliativos domiciliários. Reúne gestão de utentes, prioridades, visitas, equipas e viaturas, com uma componente cartográfica de apoio ao planeamento.",
      contributo: "Como responsável pela componente Data & GIS, trabalho no modelo de dados PostgreSQL/PostGIS, nas migrações e nas consultas espaciais, utilizando dados fictícios para testes. Articulo estas estruturas com os requisitos definidos pela equipa e com os módulos de API e mapa.",
      tecnologias: ["PostgreSQL", "PostGIS", "SQL", "React", "FastAPI", "Leaflet", "Docker"],
      tipo: "Académico · Equipa",
      mostrarNoCV: true,
      cvDescricao: "Responsabilidade pela componente Data & GIS: modelação, migrações e consultas espaciais em PostgreSQL/PostGIS para apoio a visitas domiciliárias.",
      cvTecnologias: ["PostgreSQL", "PostGIS", "SQL"],
      link: "https://github.com/SalomaoCunha/ulsba-projeto-final"
    },
    {
      id: "moviesapp",
      numero: "03",
      titulo: "MoviesApp · Android e Web",
      subtitulo: "Projeto académico · Desenvolvimento de aplicações",
      estado: "Concluído · Trabalho académico",
      categorias: ["concluido", "web", "mobile"],
      descricao: "Projeto académico de exploração de filmes e séries, com versões web e Android. A interface web, apresentada com a identidade Cinemateca, reúne pesquisa, filtros por género, páginas de detalhe e uma lista pessoal.",
      contributo: "Desenvolvi interfaces para consulta e organização de conteúdos audiovisuais, com autenticação, navegação por categorias e gestão de favoritos. O projeto permitiu trabalhar diferenças de apresentação e interação entre web e Android.",
      tecnologias: ["Android", "Web", "UI / UX", "Navegação multiplataforma"],
      tipo: "Académico",
      mostrarNoCV: true,
      cvDescricao: "Projeto web e Android para pesquisa de filmes e séries, exploração de catálogos e organização de favoritos.",
      cvTecnologias: ["Android", "Web", "UI / UX"],
      link: "https://github.com/IBeatrizI/MoviesApp" // Link para o repositório do projeto
    },
    {
      id: "presencas",
      numero: "04",
      titulo: "Sistema de Gestão de Presenças",
      subtitulo: "Desenvolvimento de Aplicações Web · Licenciatura",
      estado: "Em desenvolvimento",
      categorias: ["desenvolvimento", "dados", "web"],
      descricao: "Solução académica em desenvolvimento para apoiar docentes na gestão de pautas, planeamento de aulas e registo de presenças. Os protótipos apresentam os fluxos de criação de pautas e a organização semanal das aulas.",
      contributo: "Contribuí para a análise de requisitos, casos de uso, modelação de dados e prototipagem da experiência do docente. Os ecrãs documentam o fluxo de criação de pautas, o calendário semanal e o agendamento de aulas, incluindo validações previstas.",
      tecnologias: ["Requisitos", "Casos de uso", "Wireframes", "Modelação de dados", "UX"],
      tipo: "Académico · Equipa",
      mostrarNoCV: true,
      cvDescricao: "Análise de requisitos, modelação de dados e protótipos dos fluxos de pautas, aulas e presenças.",
      cvTecnologias: ["Requisitos", "Wireframes", "Modelação de dados"],
      link: "https://github.com/IBeatrizI/DAW-2627"
    }
  ]
};

/* Conteúdo adicional das páginas individuais de projeto.
 * Atualiza estes campos quando houver resultados, capturas ou ligações reais.
 * Não atribuas ao teu trabalho decisões ou entregáveis que pertençam a outros membros da equipa.
 */
window.PORTFOLIO.estudosDeCaso = {
  ulsba: {
    destaque: true, visual: "assets/visuals/ulsba-card.png", visualReal: true, visualAlt: "Captura real da plataforma de cuidados paliativos com gestão de visitas e mapa do percurso", categoriaVisual: "DADOS / GIS",
    desafio: "O planeamento de visitas domiciliárias exige coordenar informação sobre utentes, prioridades de acompanhamento, equipas e viaturas. Este Projeto Integrado procura concentrar esses elementos numa plataforma web, associando informação operacional a localizações no mapa para apoiar a consulta e a organização do trabalho diário.",
    abordagem: "A solução articula React e TypeScript na interface, FastAPI na API e PostgreSQL com PostGIS na gestão de informação georreferenciada. A componente de mapa recorre a Leaflet e OpenStreetMap. O âmbito funcional inclui consulta de utentes, prioridades, agenda, equipas e viaturas; a implementação e validação decorrem por etapas.",
    contributoDetalhado: "Assumo a responsabilidade técnica pela área de dados e GIS: desenho do modelo relacional, preparação de migrações, organização de dados fictícios e desenvolvimento de consultas espaciais em PostgreSQL/PostGIS. Trabalho para que as relações entre utentes, visitas, prioridades, equipas e viaturas respondam aos requisitos e possam ser utilizadas pelos serviços e pelo mapa.",
    estadoDetalhado: "Em desenvolvimento no âmbito da licenciatura. Existem ecrãs e fluxos de interface demonstrados nas capturas, mas a conclusão e validação integral das funcionalidades da plataforma continuam em curso.",
    nota: "Projeto desenvolvido em equipa. As capturas mostram a interface em evolução com dados de demonstração; não representam uma implementação clínica em produção."
  },
  sustentabilidade: {
    destaque: true, visual: "assets/visuals/sustentabilidade-card.png", visualReal: true, visualAlt: "Captura real do projeto de sustentabilidade com ranking global dos ODS", categoriaVisual: "FULL-STACK / DADOS",
    desafio: "O estágio curricular na Waymotion teve como objetivo disponibilizar informação dos Objetivos de Desenvolvimento Sustentável numa aplicação acessível através do navegador. A proposta reúne os 17 ODS, as suas metas e indicadores e uma área de rankings e visualizações por país, facilitando a exploração de informação relacionada com sustentabilidade.",
    abordagem: "O projeto segue uma arquitetura full-stack: React para a interface, Java com Spring Boot para a API REST e PostgreSQL para persistência. Os serviços são integrados através de Docker e Docker Compose. No frontend, a página inicial apresenta os ODS e o ranking; a página de detalhe organiza metas e indicadores. O ranking resulta do processamento de dados consultados pelo serviço, não devendo ser confundido com uma classificação oficial do progresso nos ODS.",
    contributoDetalhado: "Desenvolvi o projeto nas várias camadas da aplicação: estruturação da base de dados, implementação de controladores e serviços Spring Boot, configuração do ambiente em contentores e criação de componentes React. Entre os elementos documentados estão a HomePage, a ObjectivePage e o RankedCountryList, com pedidos à API através de Axios e utilização de React Hooks para gerir a apresentação dos dados.",
    estadoDetalhado: "Projeto de estágio concluído em 2024, com páginas de consulta dos ODS, detalhe de metas e indicadores e visualizações de ranking documentadas no relatório e nas capturas.",
    nota: "As imagens apresentadas documentam a interface desenvolvida no estágio. A secção de ranking representa o tratamento implementado no projeto, não uma certificação de desempenho dos países pela ONU."
  },
  presencas: {
    destaque: false, visual: "assets/evidencias/presencas-pautas.png", visualTipo: "prototipo", visualLabel: "PROTÓTIPO DE INTERFACE", visualAlt: "Protótipo do Sistema de Gestão de Presenças com seleção e criação de pautas", categoriaVisual: "WEB / UX",
    desafio: "O projeto procura simplificar o trabalho do docente na organização de turmas e aulas e no acompanhamento da assiduidade. Os fluxos analisados abrangem a seleção de pautas, a criação de novas pautas a partir de dados académicos importados e a calendarização de aulas, com preparação para o registo de presenças.",
    abordagem: "Foram definidos percursos de utilização e protótipos de interface: seleção de pautas existentes, criação de pauta num modal com unidade curricular, ano letivo e turma, consulta de calendário semanal e agendamento de aulas. A conceção é acompanhada por análise de requisitos, casos de uso e modelação de dados; as verificações de sobreposição de horários e disponibilidade de salas integram o comportamento previsto.",
    contributoDetalhado: "Contribuí para a análise de requisitos e casos de uso, para a modelação da informação académica e para a representação dos fluxos de interação em wireframes, storyboards e protótipos. O meu trabalho incidiu na clareza da navegação e na consistência das operações de criação e consulta de pautas e aulas.",
    estadoDetalhado: "Projeto académico em desenvolvimento. Os ecrãs apresentados são protótipos de interação e documentam decisões de desenho; não comprovam, por si só, a implementação completa das funcionalidades.",
    nota: "Protótipos de interface apresentados com nomes, turmas e datas fictícios (ano letivo 2026/2027). Não representam uma aplicação final validada em produção."
  },
  moviesapp: {
    destaque: false, visual: "assets/visuals/moviesapp-card.png", visualReal: true, visualAlt: "Captura real da versão web do projeto MoviesApp, com catálogo de filmes e interface escura", categoriaVisual: "WEB / MOBILE",
    desafio: "O objetivo foi desenvolver uma aplicação académica para descobrir e organizar filmes e séries, com experiência de utilização adaptada à web e ao Android. Na versão web, a identidade Cinemateca reúne entrada na plataforma, exploração por categorias, consulta de detalhes e gestão de uma lista pessoal.",
    abordagem: "A interface web apresenta um catálogo com pesquisa, filtros por género e cartões de títulos. A vista de detalhe reúne sinopse, classificação e ações de favoritos; a área «A minha lista» organiza conteúdos guardados. A adaptação visual para telemóvel é apresentada como conceito, separado das capturas reais da aplicação web.",
    contributoDetalhado: "Trabalhei no desenvolvimento académico das versões web e Android, com atenção à estrutura de navegação, à apresentação dos catálogos e à organização das ações de consulta e favoritos. As capturas documentam a versão web; não atribuo ao Android funcionalidades específicas que não estejam demonstradas.",
    estadoDetalhado: "Projeto académico concluído. A galeria documenta as principais vistas da interface web, complementadas por um conceito visual para telemóvel.",
    nota: "As imagens web são capturas da interface Cinemateca. O mockup mobile foi criado para apresentação do portefólio e não corresponde a uma captura da versão Android."
  }
};

// Texto em destaque na página inicial — personaliza aqui.
window.PORTFOLIO.hero = {
  tituloAntes: "Engenharia de software,",
  tituloDestaque: "aplicações web e bases de dados.",
  resumoCurto: "Finalista de Engenharia Informática, com formação prévia em tecnologias web e móveis e experiência de estágio em desenvolvimento full-stack. Trabalho em projetos de aplicações web, bases de dados e georreferenciação."
};


/* Estudos de caso aprofundados: algumas evidências são capturas reais, outras protótipos ou mockups.
 * Mantém a origem de cada imagem explícita em real, título e legenda.
 * Não atribuas métricas nem funcionalidades que ainda não estejam verificadas.
 */
window.PORTFOLIO.estudosDeCasoAvancados = {
  sustentabilidade: {
    papel: "Desenvolvimento full-stack em estágio curricular na Waymotion",
    resultado: "Aplicação desenvolvida e documentada no estágio de 2024, com apresentação dos 17 ODS, consulta de metas e indicadores e componentes de ranking e curiosidades por país. A galeria mostra os ecrãs produzidos.",
    etapas: [
      { nome: "Análise e estrutura", detalhe: "Organização dos requisitos em áreas de navegação: página inicial, detalhe dos objetivos, ranking de países e curiosidades." },
      { nome: "Modelo de dados", detalhe: "Modelação das relações entre objetivos, metas e indicadores em PostgreSQL; utilização do DBeaver para consulta e gestão dos dados." },
      { nome: "Back-end", detalhe: "Desenvolvimento de entidades, repositórios e endpoints REST em Java/Spring Boot, incluindo o serviço de consulta e tratamento de dados usados no ranking." },
      { nome: "Front-end", detalhe: "Construção das páginas HomePage e ObjectivePage e dos componentes de ranking e consulta, utilizando React, Axios e Hooks." }
    ],
    evidenceIntro: "As capturas seguintes documentam as principais áreas da aplicação desenvolvida no estágio: objetivos, ranking, curiosidades e detalhe de metas e indicadores.",
    evidenceHeading: "Capturas reais do projeto",
    evidencias: [
      { imagemExemplo: "assets/evidencias/sustentabilidade-ods-grid.png", titulo: "Página inicial — objetivos dos ODS", legenda: "Grelha dos 17 ODS na página inicial, permitindo selecionar um objetivo e consultar a informação associada.", alt: "Página inicial da aplicação com os 17 Objetivos de Desenvolvimento Sustentável", real: true },
      { imagemExemplo: "assets/evidencias/sustentabilidade-ranking.png", titulo: "Ranking global e desempenho por ODS", legenda: "Tabela de países com pontuação agregada e barras de cor por ODS, de acordo com o tratamento de dados implementado na aplicação.", alt: "Tabela de ranking global dos países e desempenho por Objetivos de Desenvolvimento Sustentável", real: true },
      { imagemExemplo: "assets/evidencias/sustentabilidade-curiosidades.png", titulo: "Secção de curiosidades", legenda: "Vista comparativa por objetivo, destacando os países com valores máximos e mínimos na informação apresentada.", alt: "Secção de curiosidades da aplicação com destaques por objetivo", real: true },
      { imagemExemplo: "assets/evidencias/sustentabilidade-objetivo.png", titulo: "Página de detalhe de um objetivo", legenda: "Detalhe de um ODS: descrição do objetivo e organização hierárquica de metas e indicadores.", alt: "Página de detalhe de um objetivo ODS com metas e indicadores", real: true }
    ],
    aprendizagem: "Esta experiência consolidou a minha compreensão da ligação entre interface, API e base de dados, bem como a autonomia na análise de problemas de integração e na organização de uma aplicação full-stack."
  },
  ulsba: {
    papel: "Data & GIS Lead — componente da base de dados e georreferenciação",
    resultado: "Projeto em desenvolvimento, com ecrãs de gestão e visualização cartográfica já representados nas capturas. O meu trabalho incide na componente Data & GIS: modelo relacional, migrações, dados fictícios e consultas espaciais para apoiar a integração da solução.",
    etapas: [
      { nome: "Requisitos", detalhe: "Análise das entidades e operações necessárias para utentes, prioridades, visitas, equipas, viaturas e agenda." },
      { nome: "Modelação", detalhe: "Estruturação do modelo relacional e das relações de integridade para dados operacionais e logísticos." },
      { nome: "PostGIS", detalhe: "Preparação de geometria e consultas em PostGIS para suportar localizações e pesquisa espacial no mapa." },
      { nome: "Integração", detalhe: "Alinhamento do modelo de dados com os contratos da API e com as necessidades da interface cartográfica." }
    ],
    evidenceIntro: "Os ecrãs seguintes mostram a interface do projeto em desenvolvimento, com informação de demonstração e sem dados reais de utentes.",
    evidenceHeading: "Capturas reais da plataforma",
    evidencias: [
      { imagemExemplo: "assets/evidencias/ulsba-gestao-cuidados.png", titulo: "Gestão de cuidados domiciliários", legenda: "Vista de uma volta programada, com equipa, viatura, sequência de visitas, horários e localização no mapa.", alt: "Ecrã de gestão de cuidados domiciliários com visitas, horários e mapa do percurso", real: true },
      { imagemExemplo: "assets/evidencias/ulsba-mapa-prioridades.png", titulo: "Mapa de utentes e prioridades", legenda: "Mapa operacional com filtros de prioridade, pesquisa e ficha resumida de utente, utilizando dados de demonstração.", alt: "Ecrã de mapa com utentes georreferenciados e prioridades clínicas", real: true },
      { imagemExemplo: "assets/evidencias/ulsba-lista-utentes.png", titulo: "Lista de utentes", legenda: "Diretório com pesquisa e filtros por prioridade, complexidade, estado e equipa responsável.", alt: "Ecrã da lista de utentes com filtros e tabela de informação", real: true }
    ],
    codigoExemploTitulo: "Exemplo didático de consulta espacial",
    codigoExemplo: "-- Ilustração PostGIS; nomes de tabelas e valores fictícios.\nSELECT id, ST_Distance(geom::geography,\n  ST_SetSRID(ST_MakePoint(-7.86, 38.02), 4326)::geography) AS metros\nFROM locais_exemplo\nWHERE ST_DWithin(geom::geography,\n  ST_SetSRID(ST_MakePoint(-7.86, 38.02), 4326)::geography, 5000);",
    aprendizagem: "O trabalho reforça a importância de um modelo de dados consistente para funcionalidades cartográficas e de regras de negócio claras na integração entre componentes."
  },
  moviesapp: {
    papel: "Desenvolvimento académico das versões web e Android",
    resultado: "Projeto académico concluído. As capturas da versão web mostram a entrada na aplicação, o catálogo de filmes e séries, a vista de detalhe e a lista pessoal de favoritos; a versão móvel é referida como trabalho académico separado.",
    etapas: [
      { nome: "Identidade e entrada", detalhe: "Conceção do ecrã de autenticação e da identidade visual Cinemateca na versão web." },
      { nome: "Explorar filmes e séries", detalhe: "Organização de páginas de filmes e séries com pesquisa, seleção de géneros e cartões de títulos." },
      { nome: "Detalhe e interação", detalhe: "Apresentação de sinopse, classificação e categorias na vista de detalhe, com ação para guardar conteúdos." },
      { nome: "Consistência multiplataforma", detalhe: "Exploração de estruturas de navegação adequadas a ecrãs e contextos de utilização diferentes." }
    ],
    evidenceIntro: "A galeria apresenta ecrãs reais da versão web Cinemateca. O último elemento é um mockup para telemóvel criado para o portefólio; não é uma captura da aplicação Android.",
    evidenceHeading: "Galeria da aplicação web e conceito mobile",
    evidencias: [
      { imagemExemplo: "assets/evidencias/moviesapp-login-web.png", titulo: "Entrada e autenticação", legenda: "Ecrã de entrada com identidade visual Cinemateca e formulário de início de sessão.", alt: "Página de entrada da aplicação de filmes e séries com autenticação", real: true },
      { imagemExemplo: "assets/evidencias/moviesapp-filmes-web.png", titulo: "Explorar filmes", legenda: "Catálogo de filmes com título em destaque, pesquisa, filtros por género e cartões de conteúdo.", alt: "Página do catálogo de filmes da aplicação", real: true },
      { imagemExemplo: "assets/evidencias/moviesapp-series-web.png", titulo: "Catálogo de séries", legenda: "Vista de séries organizada por géneros, com grelha de cartazes e opções de ordenação.", alt: "Página do catálogo de séries da aplicação", real: true },
      { imagemExemplo: "assets/evidencias/moviesapp-detalhe-web.png", titulo: "Detalhe de um título", legenda: "Janela de detalhe com sinopse, classificação, categorias e opção de adicionar aos favoritos.", alt: "Janela de detalhe de uma série ou filme com informação detalhada", real: true },
      { imagemExemplo: "assets/evidencias/moviesapp-lista-web.png", titulo: "A minha lista", legenda: "Área pessoal para consultar os títulos guardados e regressar à respetiva informação.", alt: "Página pessoal com conteúdos guardados pelo utilizador", real: true },
      { imagemExemplo: "assets/evidencias/moviesapp-mobile-concept.png", titulo: "Conceito para telemóvel", formato: "retrato", legenda: "Mockup conceptual atualizado, inspirado na interface Cinemateca. Não corresponde a um ecrã real da aplicação Android.", alt: "Mockup conceptual da aplicação em telemóvel", real: false }
    ],
    aprendizagem: "O projeto reforçou competências de conceção de interfaces, organização de informação visual e adaptação da navegação a plataformas diferentes, com foco na clareza da experiência de utilização."
  },
  presencas: {
    papel: "Análise de requisitos, modelação e prototipagem de interfaces",
    resultado: "Projeto em desenvolvimento. Estão documentados, através de protótipos com dados fictícios, os percursos de seleção e criação de pautas, consulta do calendário semanal e agendamento de aulas.",
    etapas: [
      { nome: "Pautas do docente", detalhe: "Prototipagem da vista inicial do docente para consultar pautas e iniciar a criação de uma nova." },
      { nome: "Criação de pauta", detalhe: "Desenho do modal de criação com unidade curricular, ano letivo e turma previamente importados." },
      { nome: "Planeamento semanal", detalhe: "Organização de aulas num calendário semanal com horários e navegação entre semanas." },
      { nome: "Registo de aulas", detalhe: "Prototipagem do formulário de aula, incluindo os campos necessários e a indicação de verificações de conflitos de horário." }
    ],
    evidenceIntro: "Os quatro protótipos mostram os fluxos do docente com dados fictícios de 2026/2027: seleção de pauta, criação de pauta, calendário semanal e criação de aula. Representam opções de desenho, não funcionalidades integralmente validadas.",
    evidenceHeading: "Protótipos da Gestão de Presenças",
    evidencias: [
      { imagemExemplo: "assets/evidencias/presencas-pautas.png", titulo: "01 · As minhas pautas", legenda: "Protótipo da vista inicial do docente: pautas por unidade curricular e turma e acesso à criação de pauta.", alt: "Protótipo da lista de pautas do docente com cartões por turma", real: false },
      { imagemExemplo: "assets/evidencias/presencas-criar-pauta.png", titulo: "02 · Criar nova pauta", legenda: "Protótipo do formulário de criação, com seleção dos dados académicos importados e preparação do calendário letivo.", alt: "Protótipo do modal de criação de pauta com campos de unidade curricular, ano letivo e turma", real: false },
      { imagemExemplo: "assets/evidencias/presencas-calendario.png", titulo: "03 · Calendário semanal de aulas", legenda: "Protótipo de calendário semanal com aulas por dia e faixa horária e navegação entre semanas.", alt: "Protótipo do calendário semanal de uma pauta com aulas distribuídas por horário", real: false },
      { imagemExemplo: "assets/evidencias/presencas-criar-aula.png", titulo: "04 · Adicionar aula", legenda: "Protótipo do modal de aula, com data, tipo, horários e sala; as validações de conflitos estão previstas no fluxo.", alt: "Protótipo do formulário de criação de aula com horários, tipo e sala", real: false }
    ],
    aprendizagem: "Este trabalho reforçou a análise de requisitos, o desenho de fluxos coerentes e a representação visual de regras de negócio antes da implementação."
  }
};

/* Ligação entre competências e experiência demonstrável. */
window.PORTFOLIO.competenciasComContexto = [
  { area: "Front-end", tecnologias: "React · JavaScript · TypeScript · HTML · CSS", contexto: "React aplicado no estágio Waymotion; React e TypeScript fazem parte da stack de equipa da plataforma ULSBA." },
  { area: "Back-end e APIs", tecnologias: "Java · Spring Boot · Python · FastAPI · PHP · Laravel", contexto: "Serviços REST em Java/Spring Boot no estágio; FastAPI no backend da plataforma ULSBA; PHP/Laravel em trabalhos académicos." },
  { area: "Bases de dados e GIS", tecnologias: "PostgreSQL · PostGIS · SQL · MySQL · DBeaver", contexto: "PostgreSQL no projeto de estágio; modelação relacional, migrações e consultas espaciais com PostGIS no projeto ULSBA." },
  { area: "Ferramentas e colaboração", tecnologias: "Docker · Docker Compose · Git · GitHub · Postman · Figma", contexto: "Utilização de Docker Compose na integração do projeto de estágio e de Git/GitHub, Postman e Figma no contexto de desenvolvimento académico." }
];
