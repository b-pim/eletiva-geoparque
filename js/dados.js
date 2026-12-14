window.GEOPARQUE = {
  titulo: "Expedição Geoparque Corumbataí",
  subtitulo: "Eletiva Geoparque Corumbataí • 2026",
  escola: "E.E. Silvia Aparecida Bueno Ortolan — Ipeúna/SP",
  creditos: {
    aplicativo: "Profº Bruno Pim (Física — E.E. Silvia Aparecida Bueno Ortolan)",
    eletiva: [
      "Profº Gabriel Duque (Geografia — E.E. Silvia Aparecida Bueno Ortolan)",
      "Profº Bruno Pim (Física — E.E. Silvia Aparecida Bueno Ortolan)",
      "Profº Rodolfo Schiavon (Geologia — UNESP Rio Claro)",
      "Profº Matheus Lisboa (Geologia — UNESP Rio Claro)"
    ]
  },
  mapa: "assets/mapa/mapa.jpg",
  sprite: "assets/personagem/player.png",
  mundo: { largura: 1016, altura: 1486 },
  inicio: { x: 508, y: 1320 },
  velocidade: 92,
  raioInteracao: 46,
  marcadorRaio: 22,
  campos: [
    {
      id: "campo1",
      numero: 1,
      nome: "Campo 1 — Assistência",
      curto: "Assistência",
      subtitulo: "Formação Irati • Permiano",
      cor: "#e0a63c",
      posicao: { x: 790, y: 1080 },
      capa: "assets/fotos/campo1/campo1-01.jpg",
      localizacao: {
        municipio: "Rio Claro/SP",
        local: "Distrito de Assistência — Parque Geológico de Assistência",
        descricao: "Afloramento de calcário e folhelho da Formação Irati, no distrito de Assistência. É a área da seção-tipo do Membro Assistência, um dos geossítios mais importantes do Projeto Geoparque Corumbataí.",
        coordenadas: null
      },
      geologia: {
        formacao: "Formação Irati — Membro Assistência",
        idade: "Permiano, aproximadamente 278 milhões de anos",
        ambiente: "Mar epicontinental raso e restrito, semelhante a um golfo",
        rochas: ["calcário dolomítico", "folhelho pirobetuminoso", "sílex", "gesso", "arenito", "siltito"],
        fosseis: ["Mesosaurus (mesossaurídeos)", "conchas", "crustáceos"],
        resumo: "A Formação Irati registra um mar interior restrito da Bacia do Paraná. O Membro Assistência é marcado por calcários dolomíticos e folhelhos pretos pirobetuminosos, com sílex e gesso. Os fósseis de Mesosaurus são importantes evidências da deriva continental e da ligação entre Brasil e África no supercontinente Gondwana.",
        curiosidades: [
          "As “bonequinhas” vistas pelos alunos são concreções de sílex.",
          "O folhelho pirobetuminoso contém indícios de petróleo.",
          "O calcário dolomítico da região é usado como corretivo de solo.",
          "A seção-tipo do Membro Assistência fica no distrito de Assistência."
        ],
        linhaDoTempo: [
          { idade: "~278 Ma", texto: "Deposição da Formação Irati em mar restrito." },
          { idade: "~250 Ma", texto: "Continuação da história da Bacia do Paraná." },
          { idade: "Hoje", texto: "Afloramentos usados para ensino e geoconservação." }
        ],
        fonte: "Geoparque Corumbataí; Atlas Ambiental da Bacia do Corumbataí (UNESP); SIGEP 125."
      },
      relatos: [
        {
          autor: "Daniel e Gabi Gama",
          texto: "Que tipos de rocha vocês viram lá? Vimos bonequinhas de sílex, calcário, arenito, gesso, início de caverna, rochas com petróleo e fósseis de mesossauro. A formação é a Irati. Havia fósseis de mesossauro e de conchas. A formação se deu em ambiente de deserto e mar fechado."
        },
        {
          autor: "Maria Clara e Isabelly",
          texto: "Achamos o campo muito interessante, principalmente as rochas nas paredes, que iam mudando com o tempo, e as crateras que a água ia formando, que pareciam “cavernas”. A experiência de ver petróleo também foi muito boa. Vimos bonequinhas de sílex, gesso e calcário. A formação é a Irati. Vimos fósseis de mesossauro."
        },
        {
          autor: "Gabriel Jesus e Caio Eduardo",
          texto: "1º campo (Assistência): sílex, siltitos e calcário. A formação tem 278 milhões de anos (Permiano). Fósseis de mesossauro. Gabriel: gostei bastante, pois era bem nítida a formação das camadas entre calcário e arenito. Caio: gostei dos fósseis de mesossauro."
        },
        {
          autor: "Mayra, Cláudia e Isabelle",
          texto: "No começo fizemos uma caminhada até o local do paredão, estudamos um pouco sobre as bonequinhas de sílex e fomos desafiados a encontrá-las. Depois fomos separados em grupos para subir a um local um pouquinho mais alto e observar pedaços de fósseis (costela de mesossauro). Na parte de baixo, conseguimos observar as diferentes rochas que compõem o paredão: algumas camadas de calcário, rochas com petróleo e arenito."
        },
        {
          autor: "Samanta e Sophia",
          texto: "O Parque da Assistência é a Formação Irati. Foi legal ver o paredão, as bonequinhas de sílex e algumas rochas que tinham petróleo, calcário e rochas sedimentares. No paredão era extraído o calcário. A idade da formação é de aproximadamente 278 milhões de anos. Também havia fósseis de mesossauro, e ali era um mar fechado."
        }
      ],
      fotos: [
        { src: "assets/fotos/campo1/campo1-01.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-02.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-03.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-04.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-05.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-06.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-07.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-08.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-09.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-10.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-11.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-12.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-13.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-14.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-15.jpg", legenda: "Registro do Campo 1 — Assistência." },
        { src: "assets/fotos/campo1/campo1-16.jpg", legenda: "Registro do Campo 1 — Assistência." }
      ]
    },
    {
      id: "campo2",
      numero: 2,
      nome: "Campo 2 — Cuesta do Índio",
      curto: "Cuesta do Índio",
      subtitulo: "Arenitos e relevo de cuesta",
      cor: "#6fa86a",
      posicao: { x: 430, y: 900 },
      capa: "assets/fotos/campo2/campo2-01.jpg",
      localizacao: {
        municipio: "Ipeúna/SP",
        local: "Serra do Itaqueri — Cuesta do Índio",
        descricao: "Área de relevo de cuesta na Serra do Itaqueri, com arenitos e nascentes. O caminho passa por solos e paisagens diferentes até a casa usada como ponto de observação.",
        coordenadas: null
      },
      geologia: {
        formacao: "Formações Pirambóia e Botucatu, com possíveis derrames de basalto da Formação Serra Geral",
        idade: "Mesozoico, com rochas formadas aproximadamente entre 250 e 140 milhões de anos",
        ambiente: "Antigos desertos, rios e dunas; hoje, relevo de cuesta",
        rochas: ["arenito", "arenito eólico", "basalto", "folhelho", "calcário"],
        fosseis: ["nenhum registrado nos relatos"],
        resumo: "A Cuesta do Índio marca a transição entre a Depressão Periférica e o Planalto Ocidental. Predominam arenitos das formações Pirambóia e Botucatu, com camadas de basalto da Formação Serra Geral. O relevo de cuesta se forma pela diferença de resistência das rochas à erosão.",
        curiosidades: [
          "Os alunos observaram areia branca, gramado e areia vermelha no caminho.",
          "As nascentes de água aparecem no contato entre camadas.",
          "A “casinha” é usada como parada para estudar o arenito.",
          "As idades citadas pelos grupos variam; a geologia indica rochas mesozoicas."
        ],
        linhaDoTempo: [
          { idade: "~250 Ma", texto: "Deposição dos arenitos da Formação Pirambóia." },
          { idade: "~200–140 Ma", texto: "Dunas da Formação Botucatu e magmatismo Serra Geral." },
          { idade: "Hoje", texto: "Relevo de cuesta e nascentes na Serra do Itaqueri." }
        ],
        fonte: "Atlas Ambiental da Bacia do Corumbataí (UNESP); Prefeitura de Ipeúna; Geoparque Corumbataí."
      },
      relatos: [
        {
          autor: "Daniel e Gabi Gama",
          texto: "No segundo campo (Cuesta do Índio), achamos a formação e o tamanho diferentes. Rochas: arenito e rochas basálticas. A formação tem cerca de 280 milhões de anos."
        },
        {
          autor: "Maria Clara e Isabelly",
          texto: "Gostamos muito das paisagens e das trilhas que fizemos. Vimos nascentes de água e partes cheias de areia por ser uma formação mais “deserta”. Vimos arenitos. Era a Formação Pirambóia e Botucatu. Não havia fósseis."
        },
        {
          autor: "Mayra, Cláudia e Isabelle",
          texto: "Foi incrível; só foi um pouco cansativo na caminhada até a casinha, e deu um pouco de medo por causa dos bois. No caminho passamos por vários solos diferentes: areia branca, gramado e areia vermelha. Na casinha estudamos sobre o arenito e observamos que predominam rochas sedimentares e formações típicas da Bacia do Paraná."
        },
        {
          autor: "Samanta e Sophia",
          texto: "Foi bem legal: vimos bastante coisas novas, formações de montanhas, nascente e a casa. Também gostamos da comida. Vimos arenitos, calcário, rochas sedimentares, rochas vulcânicas e folhelhos. A formação da Cuesta do Índio é de 200 milhões de anos atrás, durante a era Mesozoica. Não tinha fósseis, mas a vista e a experiência foram incríveis."
        },
        {
          autor: "Yasmin",
          texto: "A comida era muito boa, e o lugar era bem refrescante. Rochas: arenitos e derrames de basalto. De quando é: 280 milhões de anos. Havia formigas e muitos mosquitos."
        }
      ],
      fotos: [
        { src: "assets/fotos/campo2/campo2-01.jpg", legenda: "Registro do Campo 2 — Cuesta do Índio." },
        { src: "assets/fotos/campo2/campo2-02.jpg", legenda: "Registro do Campo 2 — Cuesta do Índio." },
        { src: "assets/fotos/campo2/campo2-03.jpg", legenda: "Registro do Campo 2 — Cuesta do Índio." },
        { src: "assets/fotos/campo2/campo2-04.jpg", legenda: "Registro do Campo 2 — Cuesta do Índio." }
      ]
    },
    {
      id: "campo3",
      numero: 3,
      nome: "Campo 3 — Salto do Altarúgio",
      curto: "Salto do Altarúgio",
      subtitulo: "Diabásio e águas",
      cor: "#6f8fb0",
      posicao: { x: 545, y: 804 },
      capa: "assets/fotos/campo3/campo3-01.jpg",
      localizacao: {
        municipio: "Ipeúna/SP",
        local: "Geossítio Águas do Altarúgio — Salto do Altarúgio",
        descricao: "Área rural de Ipeúna com quedas d'água, fraturas e rochas escuras. O geossítio está relacionado a diques e soleiras de diabásio do magmatismo Serra Geral.",
        coordenadas: null
      },
      geologia: {
        formacao: "Formação Serra Geral — diques e soleiras de diabásio",
        idade: "Cretáceo, aproximadamente 130 a 140 milhões de anos",
        ambiente: "Intrusões de magma em rochas sedimentares, seguidas de erosão e fraturas",
        rochas: ["diabásio", "basalto", "soleiras", "argila", "quartzo"],
        fosseis: ["não esperados nas rochas ígneas; conchas podem ocorrer em camadas sedimentares próximas"],
        resumo: "O Salto do Altarúgio está associado ao magmatismo da Formação Serra Geral. Diques e soleiras de diabásio intrudiram as rochas sedimentares da Bacia do Paraná. A erosão diferencial e as fraturas condicionam o relevo e as quedas d'água. As rochas ígneas são escuras e resistentes.",
        curiosidades: [
          "As conchas citadas pelos alunos podem vir de camadas sedimentares associadas, não das rochas ígneas.",
          "O local tem forte correnteza; não é recomendável nadar.",
          "A arquitetura antiga citada por um grupo se relaciona à ocupação histórica da região.",
          "O diabásio é uma rocha ígnea intrusiva de coloração escura."
        ],
        linhaDoTempo: [
          { idade: "~140 Ma", texto: "Intrusão de diques e soleiras de diabásio." },
          { idade: "Depois", texto: "Erosão e fraturamento das rochas." },
          { idade: "Hoje", texto: "Cachoeiras e corredeiras no Salto do Altarúgio." }
        ],
        fonte: "Geoparque Corumbataí; Prefeitura de Ipeúna; Atlas Ambiental da Bacia do Corumbataí."
      },
      relatos: [
        {
          autor: "Daniel e Gabi Gama",
          texto: "No Campo 3 (Salto do Altarúgio), vimos rochas ígneas e diabásio, associadas ao magmatismo da formação. A formação tem aproximadamente 130 a 140 milhões de anos. A arquitetura antiga tem um pouco mais de 140 anos e hoje está sendo revitalizada."
        },
        {
          autor: "Maria Clara e Isabelly",
          texto: "Gostamos desse campo, principalmente pelos fenômenos das águas que se encontram de frente e pelas rochas no meio das águas, que formavam pequenas “cachoeiras”. Vimos rochas de diabásio. Era uma formação magmática “vulcânica”. Não havia fósseis."
        },
        {
          autor: "Mayra, Cláudia e Isabelle",
          texto: "Na descida escorrega, e para subir é um pouco íngreme. No lugar havia bastante conchas e algumas pedras de quartzo. As rochas principais foram formadas a partir do derramamento de lavas e possuem uma cor bem escura. No local onde descemos para acessar as rochas de lava, havia uma parte da formação que era argila. Não é recomendável nadar no local por causa da forte correnteza."
        },
        {
          autor: "Samanta e Sophia",
          texto: "O Salto do Altarúgio foi legal, mas o caminho é chato de andar, porque é descida e escorrega para subir; também foi um pouco difícil por ser bem inclinado. As rochas que havia lá eram diabásio, soleiras e rochas magmáticas. A formação é de 130 a 135 milhões de anos atrás. Lá havia conchas fossilizadas."
        },
        {
          autor: "Yasmin",
          texto: "Fiquei com medo porque era muito íngreme, mas foi muito legal ver os dois rios se juntando, e havia conchas que não sabíamos explicar de onde vinham. Rochas: derrames de basalto. De quando é: 250 a 145 milhões de anos. Havia muitas aranhas e muitas borboletas."
        }
      ],
      fotos: [
        { src: "assets/fotos/campo3/campo3-01.jpg", legenda: "Registro do Campo 3 — Salto do Altarúgio." },
        { src: "assets/fotos/campo3/campo3-02.jpg", legenda: "Registro do Campo 3 — Salto do Altarúgio." },
        { src: "assets/fotos/campo3/campo3-03.jpg", legenda: "Registro do Campo 3 — Salto do Altarúgio." },
        { src: "assets/fotos/campo3/campo3-04.jpg", legenda: "Registro do Campo 3 — Salto do Altarúgio." }
      ]
    },
    {
      id: "campo4",
      numero: 4,
      nome: "Campo 4 — Trilha do Vagalume",
      curto: "Trilha do Vagalume",
      subtitulo: "Arenitos do antigo deserto",
      cor: "#b07ac8",
      posicao: { x: 560, y: 620 },
      capa: "assets/fotos/campo4/campo4-01.jpg",
      localizacao: {
        municipio: "Ipeúna/SP",
        local: "Trilha do Vagalume — Serra do Itaqueri",
        descricao: "Trilha de estrada de areia e trechos estreitos que termina em frente ao paredão conhecido como Cara do Índio, na Serra do Itaqueri. O percurso passa por arenitos, erosões e leitos de rios.",
        coordenadas: null
      },
      geologia: {
        formacao: "Formações Pirambóia e Botucatu",
        idade: "Mesozoico, aproximadamente entre 250 e 140 milhões de anos",
        ambiente: "Deserto com dunas e áreas interdunas; hoje, trilha e paredões",
        rochas: ["arenito", "arenito eólico", "siltito", "folhelho", "argila", "quartzo"],
        fosseis: ["nenhum registrado nos relatos"],
        resumo: "A Trilha do Vagalume percorre arenitos eólicos das formações Pirambóia e Botucatu, com camadas que registram antigos desertos. A trilha termina próximo ao paredão Cara do Índio, na Serra do Itaqueri. Quartzos e argilas aparecem nas paredes e no solo.",
        curiosidades: [
          "A trilha é usada por bicicletas e motos, por isso tem trechos estreitos.",
          "As camadas de arenito mostram a variação do antigo deserto.",
          "As idades citadas nos relatos variam; a geologia indica rochas mesozoicas.",
          "O paredão Cara do Índio é um marco visual da Serra do Itaqueri."
        ],
        linhaDoTempo: [
          { idade: "~250 Ma", texto: "Deposição dos arenitos Pirambóia." },
          { idade: "~200–140 Ma", texto: "Dunas e arenitos eólicos Botucatu." },
          { idade: "Hoje", texto: "Trilha, erosões e paredões da Serra do Itaqueri." }
        ],
        fonte: "Prefeitura de Ipeúna; Atlas Ambiental da Bacia do Corumbataí; Geoparque Corumbataí."
      },
      relatos: [
        {
          autor: "Daniel e Gabi Gama",
          texto: "No Campo 4 (Trilha do Vagalume), vimos rochas sedimentares. Formação Pirambóia e Botucatu. Tempo de formação: de 260 a 65 milhões de anos."
        },
        {
          autor: "Maria Clara e Isabelly",
          texto: "Gostamos de fazer a trilha porque conseguimos ver de perto as rochas mudando com o tempo. Vimos rochas de arenito e argila. Era uma formação desértica. Não havia fósseis."
        },
        {
          autor: "Mayra, Cláudia e Isabelle",
          texto: "Fizemos uma trilha por onde costumam passar bicicletas e motos; é uma estrada de areia com um trecho bem estreito. Durante a trilha, nas paredes havia muitos quartzos e muitas aranhas, além de teias. Havia uma parte que estava úmida."
        },
        {
          autor: "Samanta e Sophia",
          texto: "Na Trilha do Vagalume foi bem legal, apesar de a trilha ser bem estreita por ser de bicicleta e ter bastante insetos. Gostamos bastante da caminhada. Havia bastantes tipos de rocha: arenito, siltitos, folhelhos, calcário e sedimentos. A formação aconteceu há cerca de 30 milhões de anos, no período Cenozoico. Não tinha fóssil, mas a experiência foi incrível."
        },
        {
          autor: "Yasmin",
          texto: "Achei muito legal; foi uma experiência muito diferente e saiu bem do normal. Rochas: arenito Pirambóia e partes que parecem várias camadas de quando era deserto. De quando é: 265 milhões a 65 milhões de anos. Havia cigarra, aranha e formiga."
        }
      ],
      fotos: [
        { src: "assets/fotos/campo4/campo4-01.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-02.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-03.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-04.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-05.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-06.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-07.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-08.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-09.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-10.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-11.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-12.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-13.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-14.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-15.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-16.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-17.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-18.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-19.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-20.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-21.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-22.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-23.jpg", legenda: "Trilha do Vagalume — registro de campo." },
        { src: "assets/fotos/campo4/campo4-24.jpg", legenda: "Trilha do Vagalume — registro de campo." }
      ]
    },
    {
      id: "campo5",
      numero: 5,
      nome: "Campo 5 — Morro do Cuscuzeiro",
      curto: "Morro do Cuscuzeiro",
      subtitulo: "Arenito Botucatu e basalto",
      cor: "#c98a4b",
      posicao: { x: 520, y: 360 },
      capa: "assets/fotos/campo5/campo5-01.jpg",
      localizacao: {
        municipio: "Analândia/SP",
        local: "Morro do Cuscuzeiro e Morro do Camelo — Analândia/SP",
        descricao: "Morro-testemunho da transição entre a Depressão Periférica e o Planalto Ocidental, formado por arenitos da Formação Botucatu e basalto da Formação Serra Geral. É um dos principais atrativos turísticos de Analândia.",
        coordenadas: "-22.1177, -47.6945"
      },
      geologia: {
        formacao: "Formação Botucatu (arenitos) com basalto da Formação Serra Geral",
        idade: "Jurássico a Cretáceo, aproximadamente 150 a 130 milhões de anos",
        ambiente: "Deserto de dunas no Jurássico e derrames de basalto no Cretáceo; hoje, morro-testemunho",
        rochas: ["arenito Botucatu", "arenito silicificado", "arenito eólico", "basalto", "diabásio"],
        fosseis: ["nenhum registrado nos relatos"],
        resumo: "O Morro do Cuscuzeiro é um morro-testemunho sustentado por arenitos da Formação Botucatu. A erosão diferencial entre o arenito e o basalto mais resistente da Formação Serra Geral deixou o morro isolado na paisagem, com cerca de 60 metros de rocha exposta. O arenito aparece silicificado e com estratificação cruzada, registro das antigas dunas do deserto.",
        curiosidades: [
          "É um morro-testemunho: um remanescente da antiga escarpa depois do recuo da erosão.",
          "O arenito silicificado é mais resistente e ajuda a sustentar o morro.",
          "O Morro do Camelo, ao lado, lembra um camelo quando visto de longe.",
          "O morro aparece no brasão de Analândia e é usado para escalada e rapel.",
          "As rochas têm estratificação cruzada, marca das antigas dunas."
        ],
        linhaDoTempo: [
          { idade: "~150 Ma", texto: "Formação das dunas e dos arenitos Botucatu em ambiente desértico." },
          { idade: "~150–110 Ma", texto: "Derrames de basalto da Formação Serra Geral sobre os arenitos." },
          { idade: "Hoje", texto: "Erosão diferencial e formação dos morros-testemunho." }
        ],
        fonte: "SGB/CPRM — Geossítio Morro do Cuscuzeiro; Projeto Geoparque Corumbataí; AltaMontanha."
      },
      relatos: [
        {
          autor: "Daniel e Gabi Gama",
          texto: "No Morro do Cuscuzeiro, as rochas que vimos foram arenito e basalto. Gostamos da vista e do Morro do Camelo, que, visto de longe, realmente parece um camelo."
        },
        {
          autor: "Mayra, Cláudia e Isabelle",
          texto: "Bom, nós vimos as rochas arenito e basalto. Fizemos uma mini caminhada para ver mais de perto o Morro do Camelo. Não havia fósseis lá. Gostamos bastante da experiência e do passeio, tiramos bastante fotos e deixamos registrado que passamos por lá com nossas iniciais."
        },
        {
          autor: "Marlon",
          texto: "O Morro do Cuscuzeiro é um morro bem grande que forma o formato de um gorila na ponta dele quando visto de lado. Essa imagem, que está explícita diante de nós, mostra uma formação de pedra de arenito e basalto, especificamente arenito Botucatu. Ela tem 150 milhões de anos e mais ou menos 50 a 52 metros de rochas formadas."
        },
        {
          autor: "Yasmin",
          texto: "Minha experiência: foi algo impressionante, e era um lugar muito bonito; vimos a rocha que recebeu o nome de “cabeça do gorila”. Rochas: basalto e arenito (visíveis). De quanto tempo é: 150 milhões de anos atrás. Havia animais ou insetos: não."
        }
      ],
      fotos: [
        { src: "assets/fotos/campo5/campo5-01.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-02.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-03.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-04.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-05.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-06.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-07.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-09.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-10.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-11.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-12.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-13.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-14.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-15.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." },
        { src: "assets/fotos/campo5/campo5-16.jpg", legenda: "Morro do Cuscuzeiro — registro de campo." }
      ]
    }
  ]
};
