import type { LessonEnrichment, UnitEnrichment } from "./types";

/** Números, Deuteronômio e Ester. A primeira alternativa de cada pergunta é a correta. */
export const wave3bLessons: Record<string, LessonEnrichment> = {
 "numbers-u01-l01": {
  "learn": [
   {
    "title": "O livro do deserto",
    "body": "O nome hebraico do livro é No deserto, e o título grego Números vem dos dois recenseamentos que o moldam. Tudo começa no Sinai, no segundo ano depois da saída do Egito. Depois de receber a lei e o plano do tabernáculo, o povo precisa se tornar uma comunidade organizada, pronta para caminhar rumo à terra prometida.",
    "points": [
     "O livro narra a travessia entre o Sinai e Moabe",
     "Organização precede a marcha"
    ]
   },
   {
    "title": "Contar os que podiam guerrear",
    "body": "Deus manda contar os homens de vinte anos para cima, aptos para a guerra, tribo por tribo, com um líder de cada uma ajudando Moisés e Arão. O resultado soma mais de seiscentos mil homens, cumprimento visível da promessa feita a Abraão de uma descendência numerosa. Cada nome importava: ninguém era massa anônima diante de Deus.",
    "points": [
     "O censo mostra a promessa de Abraão se cumprindo",
     "Cada tribo e cada nome tinham lugar"
    ]
   },
   {
    "title": "Os levitas ficam de fora",
    "body": "A tribo de Levi não entra na contagem militar, pois recebe outra vocação: cuidar do tabernáculo, montá-lo, desmontá-lo e acampar ao redor dele. Assim, a defesa da fé não se confunde com a força das armas. Para nós, mostra que há chamados diferentes na mesma comunidade, e todos são necessários para que o povo caminhe com Deus.",
    "points": [
     "Levi é separada para o culto, não para a guerra",
     "Vocações diferentes servem ao mesmo povo"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que o censo de Números 1 revela sobre as promessas de Deus a Abraão?",
    "options": [
     "Que a descendência prometida já havia crescido muito",
     "Que a terra prometida já estava sob domínio do povo para todos os casos",
     "Que o povo já não precisava mais depender de Deus",
     "Que as tribos já estavam prontas para se separar"
    ],
    "explanation": "Números 1 registra uma multidão, sinal de que a promessa de descendência avançava.",
    "concept": "num-first-census"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem ajudava Moisés e Arão a fazer a contagem em cada tribo?",
    "options": [
     "Um líder escolhido de cada uma das tribos de Israel",
     "Os sacerdotes mais velhos de todas as famílias de Levi",
     "Os profetas que acompanhavam a nuvem durante a marcha",
     "Os juízes que decidiam as questões do povo no deserto"
    ],
    "explanation": "Números 1:4 diz que um homem de cada tribo, chefe de sua família, os auxiliaria.",
    "concept": "num-first-census"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os levitas foram encarregados de cuidar do",
    "after": "e de acampar ao redor dele.",
    "options": [
     "tabernáculo",
     "exército de Israel",
     "caminho do povo",
     "tesouro do templo"
    ],
    "explanation": "Números 1:50-53 entrega aos levitas o cuidado do tabernáculo.",
    "concept": "num-first-census"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Qual é a ideia por trás de separar uma tribo da contagem militar?",
    "options": [
     "O culto e a presença de Deus têm lugar próprio no povo",
     "A guerra era vista como assunto menos importante ao povo",
     "Os levitas eram fracos demais para lutar ao lado dos outros",
     "O número de soldados importava menos que o de sacerdotes"
    ],
    "explanation": "Números 1:47-53 mostra Levi dedicada ao serviço sagrado, não à guerra.",
    "concept": "num-first-census-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a lista de nomes e números de Números 1 comunica a quem lê hoje?",
    "options": [
     "Que Deus conhece e conta o seu povo, pessoa por pessoa",
     "Que o valor de cada tribo dependia de sua força militar",
     "Que listas de nomes são apenas um registro burocrático",
     "Que apenas os homens de guerra pertenciam ao povo"
    ],
    "explanation": "Números 1 registra tribo por tribo, mostrando um povo conhecido por Deus.",
    "concept": "num-first-census-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u01-l02": {
  "learn": [
   {
    "title": "Estandartes e tribos",
    "body": "Cada tribo acampava sob a sua bandeira, junto às insígnias de sua família, em direções definidas: Judá, Rúben, Efraim e Dã lideravam os quatro lados. Era uma disposição ordenada, que evitava a confusão de um grande povo em movimento. O texto diz que fizeram tudo como o Senhor ordenou a Moisés, tema de obediência que se repete.",
    "points": [
     "Quatro grupos de tribos cercavam o centro",
     "O povo obedeceu à ordem dada por Deus"
    ]
   },
   {
    "title": "O tabernáculo no meio",
    "body": "A tenda do encontro ficava no centro, com os levitas à sua volta, entre o santuário e as demais tribos. A posição diz algo teológico: Deus habitava no meio do povo, e todo o resto se organizava a partir dele. Moisés, Arão e os sacerdotes ficavam a leste, junto à entrada, como guardas do lugar santo.",
    "points": [
     "Deus habita no meio do seu povo",
     "Toda a vida do povo gira em torno dele"
    ]
   },
   {
    "title": "Ordem que protege",
    "body": "A ordem do acampamento não era mero capricho. Os levitas funcionavam como uma barreira que protegia o povo da ira que cairia sobre quem se aproximasse indevidamente do santuário. Santidade e proximidade caminham juntas: Deus está perto, mas não é banal. Hoje, a adoração organizada lembra que nos aproximamos com reverência e gratidão.",
    "points": [
     "A presença santa exige reverência",
     "A ordem serve ao cuidado do povo"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual tribo marchava à frente, no lado leste, segundo Números 2?",
    "options": [
     "Judá, com as tribos de Issacar e Zebulom",
     "Rúben, com as tribos de Simeão e Gade",
     "Efraim, com as tribos de Manassés e Benjamim",
     "Dã, com as tribos de Aser e Naftali"
    ],
    "explanation": "Números 2:3 coloca Judá com Issacar e Zebulom no lado leste, na frente.",
    "concept": "num-camp-order"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Que mensagem a posição central do tabernáculo comunica ao povo?",
    "options": [
     "Que Deus está no meio e que a vida gira em torno dele",
     "Que o culto era assunto separado da vida cotidiana",
     "Que as tribos eram livres para escolher onde acampar",
     "Que os levitas eram mais importantes que as outras tribos"
    ],
    "explanation": "Números 2:2,17 coloca a tenda no centro do acampamento organizado.",
    "concept": "num-camp-order"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os filhos de Israel fizeram tudo conforme o",
    "after": "ordenara a Moisés.",
    "options": [
     "Senhor",
     "povo",
     "profeta",
     "sacerdote"
    ],
    "explanation": "Números 2:34 afirma que fizeram tudo como o Senhor ordenou a Moisés.",
    "concept": "num-camp-order"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Por que os levitas acampavam entre o tabernáculo e as demais tribos?",
    "options": [
     "Para proteger o povo da ira sobre quem violasse o santuário",
     "Para vigiar as tribos do acampamento e impedir que elas se dividissem entre si",
     "Para ficar longe do povo e viver em separado dele",
     "Para guardar os tesouros que o povo trouxera do Egito"
    ],
    "explanation": "Números 1:53 explica que os levitas acampavam ao redor para que não viesse ira sobre o povo.",
    "concept": "num-camp-order-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a ordem do acampamento ensina sobre a adoração nos dias de hoje?",
    "options": [
     "Que nos aproximamos de Deus com reverência e ordem",
     "Que a ordem tira a espontaneidade e a alegria da fé",
     "Que só os líderes podem se aproximar da presença de Deus",
     "Que a forma da adoração não tem importância alguma"
    ],
    "explanation": "Números 2 mostra um povo que se aproxima do Deus presente em ordem e reverência.",
    "concept": "num-camp-order-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u01-l03": {
  "learn": [
   {
    "title": "Os levitas no lugar dos primogênitos",
    "body": "Deus declara que os levitas lhe pertencem no lugar de todos os primogênitos de Israel, lembrando a noite da Páscoa em que os primogênitos foram poupados. Os que excediam o número de levitas eram resgatados com moeda. O serviço no santuário nasce, portanto, da graça do livramento: pertencemos a Deus porque ele nos resgatou.",
    "points": [
     "Os levitas substituem os primogênitos",
     "O serviço nasce do resgate recebido"
    ]
   },
   {
    "title": "Gersom, Coate e Merari",
    "body": "Os três clãs de Levi recebem tarefas distintas. Os gersonitas cuidavam das cortinas e coberturas, os meraritas, das tábuas, barras e colunas, e os coatitas, dos objetos mais sagrados, que não podiam tocar nem olhar sem cobertura. A repartição evitava improviso e protegia o culto de descuidos perigosos.",
    "points": [
     "Cada clã tinha uma tarefa definida",
     "Os objetos sagrados exigiam muito cuidado"
    ]
   },
   {
    "title": "Serviço e dignidade",
    "body": "O capítulo 4 conta os levitas de trinta a cinquenta anos para o trabalho no tabernáculo, e cada homem tinha o seu encargo e a sua carga. Mesmo tarefas que parecem simples, como carregar tábuas ou cortinas, são chamadas de serviço do Senhor. A Bíblia dignifica o trabalho discreto e mostra que ninguém é pequeno demais na obra de Deus.",
    "points": [
     "Todo serviço feito a Deus tem dignidade",
     "O trabalho discreto também é chamado de Deus"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem os levitas substituíam, segundo Números 3?",
    "options": [
     "Os primogênitos de Israel, que pertenciam a Deus",
     "Os sacerdotes da família de Arão, que eram poucos",
     "Os anciãos das tribos, que auxiliavam Moisés",
     "Os soldados do exército, que iam à guerra"
    ],
    "explanation": "Números 3:12-13 declara que os levitas tomam o lugar dos primogênitos.",
    "concept": "num-levite-service"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Qual clã levita carregava os objetos mais sagrados do santuário?",
    "options": [
     "Os coatitas, sem poder tocá-los ou vê-los descobertos",
     "Os gersonitas, responsáveis pelas cortinas da tenda",
     "Os meraritas, responsáveis pelas tábuas e pelas colunas",
     "Os filhos de Arão, que eram os únicos sacerdotes"
    ],
    "explanation": "Números 4:4-15 entrega aos coatitas o transporte dos objetos santos cobertos.",
    "concept": "num-levite-service"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os levitas serviam dos trinta aos",
    "after": "anos de idade.",
    "options": [
     "cinquenta",
     "sessenta e cinco",
     "quarenta",
     "setenta"
    ],
    "explanation": "Números 4:3 fixa o serviço dos trinta aos cinquenta anos.",
    "concept": "num-levite-service"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Que ligação Números 3 faz entre os levitas e a noite da Páscoa?",
    "options": [
     "Os primogênitos poupados naquela noite pertencem a Deus",
     "Os levitas foram os únicos hebreus poupados naquela noite",
     "Os levitas conduziram os cordeiros que foram sacrificados",
     "Os levitas atravessaram o mar antes das outras tribos"
    ],
    "explanation": "Números 3:13 lembra que Deus consagrou os primogênitos ao poupá-los no Egito.",
    "concept": "num-levite-service-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a divisão de tarefas entre os clãs ensina sobre o serviço a Deus?",
    "options": [
     "Que cada um serve melhor na tarefa que lhe foi confiada",
     "Que todos devem fazer exatamente o mesmo trabalho",
     "Que as tarefas mais visíveis são sempre as mais valiosas",
     "Que o serviço depende da vontade pessoal de cada um"
    ],
    "explanation": "Números 3–4 distribui responsabilidades específicas a cada clã levita.",
    "concept": "num-levite-service-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u01-l04": {
  "learn": [
   {
    "title": "Pureza no acampamento",
    "body": "O capítulo 5 trata de impurezas que afastam alguém do acampamento, como doenças de pele e fluxos, porque Deus habita no meio do povo. Também ensina a confessar e reparar o mal feito ao próximo, com o acréscimo de um quinto. Santidade inclui relações justas: pecar contra o outro é pecar contra o Senhor.",
    "points": [
     "Deus habita no meio, e isso pede pureza",
     "Confissão e reparação andam juntas"
    ]
   },
   {
    "title": "O voto do nazireu",
    "body": "O capítulo 6 apresenta o nazireu, homem ou mulher que, por voto voluntário, se separava para Deus: abstinha-se de produtos da videira, deixava o cabelo crescer e evitava contato com cadáveres. Era uma forma de consagração para além do sacerdócio. Sansão e Samuel são ligados a esse tipo de dedicação, ainda que de modos diferentes.",
    "points": [
     "O nazireu se consagra por voto voluntário",
     "A consagração marca o corpo e o cotidiano"
    ]
   },
   {
    "title": "A bênção sacerdotal",
    "body": "O Senhor abençoe e te guarde; o Senhor faça resplandecer o rosto sobre ti e te conceda graça; o Senhor sobre ti levante o rosto e te dê a paz. Arão e seus filhos deviam pôr o nome de Deus sobre Israel. A bênção cresce em três etapas e termina na paz, shalom, plenitude de vida, dom que vem de Deus e não do esforço humano.",
    "points": [
     "A bênção é dada pelo nome do Senhor",
     "Termina em shalom, a paz completa"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que prática Números 5 pede a quem prejudicou o próximo?",
    "options": [
     "Confessar o pecado e reparar o dano, com acréscimo",
     "Oferecer um sacrifício sem falar com a pessoa ofendida",
     "Esperar que o tempo apague a lembrança do prejuízo",
     "Mudar-se do acampamento até que a culpa seja esquecida"
    ],
    "explanation": "Números 5:6-7 manda confessar o pecado e restituir o valor, mais um quinto.",
    "concept": "num-holiness-blessing"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que caracterizava o voto do nazireu em Números 6?",
    "options": [
     "Uma consagração voluntária e temporária a Deus",
     "Uma obrigação imposta a todos os homens de Levi",
     "Uma pena aplicada a quem tivesse quebrado a lei",
     "Uma herança passada de pai para filho mais velho"
    ],
    "explanation": "Números 6:2 descreve o voto especial feito livremente para se separar ao Senhor.",
    "concept": "num-holiness-blessing"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A bênção sacerdotal termina com o pedido de que o Senhor te dê a",
    "after": ".",
    "options": [
     "paz",
     "vida",
     "força",
     "terra"
    ],
    "explanation": "Números 6:26 encerra a bênção pedindo que o Senhor dê a paz.",
    "concept": "num-holiness-blessing"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Quem era responsável por pronunciar a bênção sobre o povo?",
    "options": [
     "Arão e seus filhos, os sacerdotes de Israel",
     "Moisés, que era o único a falar em nome de Deus",
     "Os chefes de cada tribo, em seus acampamentos",
     "Os nazireus, por serem separados para o Senhor"
    ],
    "explanation": "Números 6:23 manda Arão e seus filhos abençoarem os israelitas.",
    "concept": "num-holiness-blessing-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que significa o fato de os sacerdotes porem o nome do Senhor sobre o povo?",
    "options": [
     "Que a bênção vem de Deus, e os sacerdotes são só instrumentos",
     "Que os sacerdotes tinham poder próprio para abençoar quem eles quisessem",
     "Que o povo passava a ser dono do nome de Deus",
     "Que a bênção dependia do mérito de cada israelita"
    ],
    "explanation": "Números 6:27 diz que o Senhor mesmo abençoa quando seu nome é posto sobre o povo.",
    "concept": "num-holiness-blessing-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u02-l01": {
  "learn": [
   {
    "title": "O capítulo mais longo em repetição",
    "body": "Números 7 é longo porque repete, por doze dias, a oferta de cada chefe tribal para a dedicação do altar. Os presentes eram idênticos: uma bandeja de prata, uma bacia, uma taça de ouro com incenso e vários animais. A repetição não é descuido do autor, mas forma de honrar cada tribo igualmente diante de Deus.",
    "points": [
     "Doze ofertas iguais, uma por tribo",
     "A repetição valoriza cada tribo"
    ]
   },
   {
    "title": "Carros e bois para os levitas",
    "body": "Antes das ofertas ao altar, os chefes trouxeram seis carroças cobertas e doze bois para o transporte do tabernáculo. Moisés os repartiu entre gersonitas e meraritas conforme o serviço, mas não deu aos coatitas, que levavam os objetos santos nos ombros. A generosidade do povo respondia a necessidades reais do serviço.",
    "points": [
     "A oferta atendeu necessidades práticas",
     "Os coatitas carregavam nos ombros"
    ]
   },
   {
    "title": "Deus fala do propiciatório",
    "body": "O capítulo termina com Moisés entrando na tenda do encontro e ouvindo a voz que lhe falava de cima do propiciatório, entre os dois querubins. Depois da generosidade do povo, vem a resposta de Deus: ele fala. A comunhão acontece quando o povo oferece e Deus se revela, e a adoração se torna diálogo.",
    "points": [
     "Deus responde falando a Moisés",
     "A adoração envolve oferta e escuta"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Por que o texto repete a oferta de cada chefe, mesmo sendo idêntica?",
    "options": [
     "Para honrar igualmente cada tribo diante de Deus",
     "Para mostrar que cada tribo era maior que a anterior",
     "Para que o leitor aprendesse as quantidades de cor",
     "Para provar que apenas uma tribo havia sido fiel"
    ],
    "explanation": "Números 7:12-83 registra doze ofertas iguais, uma por dia e por tribo.",
    "concept": "num-altar-dedication"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que os chefes trouxeram antes das ofertas para o altar?",
    "options": [
     "Seis carroças e doze bois para o transporte do santuário",
     "Doze cordeiros e doze bodes para o sacrifício de cada dia",
     "Uma coluna de ouro para a entrada do tabernáculo",
     "Os primeiros frutos da colheita da terra prometida"
    ],
    "explanation": "Números 7:2-3 menciona carroças cobertas e bois para o serviço levita.",
    "concept": "num-altar-dedication"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os coatitas não receberam carroças porque levavam os objetos santos aos",
    "after": ".",
    "options": [
     "ombros",
     "pés",
     "carros",
     "camelos"
    ],
    "explanation": "Números 7:9 diz que os coatitas levavam as coisas sagradas sobre os ombros.",
    "concept": "num-altar-dedication"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "De onde Moisés ouvia a voz de Deus no fim de Números 7?",
    "options": [
     "De cima do propiciatório, entre os dois querubins",
     "Da nuvem que cobria o monte Sinai à distância",
     "De dentro da sarça que ardia sem se consumir",
     "Do altar do holocausto, no pátio do tabernáculo"
    ],
    "explanation": "Números 7:89 diz que a voz vinha de cima do propiciatório, entre os querubins.",
    "concept": "num-altar-dedication-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a generosidade igual dos doze chefes ensina à comunidade de fé?",
    "options": [
     "Que todos participam do culto, sem rivalidade entre os grupos",
     "Que a oferta só vale quando for maior que a dos vizinhos de acampamento",
     "Que a adoração depende apenas dos líderes mais ricos",
     "Que Deus prefere o que vem das tribos mais numerosas"
    ],
    "explanation": "Números 7 mostra todas as tribos ofertando o mesmo, sem competição.",
    "concept": "num-altar-dedication-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u02-l02": {
  "learn": [
   {
    "title": "As lâmpadas voltadas para a frente",
    "body": "Antes da consagração dos levitas, Arão acende as sete lâmpadas do candelabro de modo que a luz ilumine o espaço diante dele. O candelabro de ouro, trabalhado em martelo, lembra a luz de Deus no meio do povo. O serviço levita acontece sob essa luz, sinal de que o culto não é feito às escuras.",
    "points": [
     "A luz do candelabro acompanha o serviço",
     "O culto acontece à luz de Deus"
    ]
   },
   {
    "title": "Purificados e apresentados",
    "body": "Os levitas são aspergidos com a água da purificação, raspam o corpo e lavam as roupas. Depois são apresentados ao Senhor como oferta movida, com o povo pondo as mãos sobre eles. Assim, a tribo inteira é como um presente de Israel a Deus, e ao mesmo tempo um presente de Deus aos sacerdotes para auxiliá-los.",
    "points": [
     "A purificação precede o serviço",
     "Os levitas são dom de Israel e de Deus"
    ]
   },
   {
    "title": "Idade e aposentadoria",
    "body": "Os levitas serviam dos vinte e cinco aos cinquenta anos. Depois dos cinquenta, retiravam-se do trabalho pesado, mas podiam ajudar os irmãos na guarda. O texto trata o corpo humano com realismo e cuidado: o serviço tem tempo, e há lugar para quem já deu muito. A igreja também precisa valorizar os mais velhos.",
    "points": [
     "O serviço pesado tinha idade limite",
     "Quem se aposentava ainda podia ajudar"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Arão deveria fazer com as lâmpadas do candelabro?",
    "options": [
     "Acendê-las de modo que iluminassem a frente do candelabro",
     "Apagá-las antes que os levitas entrassem no santuário para servir",
     "Espalhá-las pelo acampamento durante a noite escura",
     "Guardá-las no pátio até que chegasse o dia da festa"
    ],
    "explanation": "Números 8:2-3 manda acender as sete lâmpadas para iluminar o espaço diante dele.",
    "concept": "num-levites-dedicated"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Como os levitas foram preparados para o serviço?",
    "options": [
     "Foram purificados com água, lavaram as roupas e foram apresentados a Deus",
     "Foram ungidos com óleo, vestiram as roupas dos sacerdotes e receberam uma herança de terra",
     "Passaram um tempo de jejum no monte antes da cerimônia",
     "Receberam um novo nome e um território próprio de herança"
    ],
    "explanation": "Números 8:6-11 descreve a purificação, a lavagem e a apresentação dos levitas.",
    "concept": "num-levites-dedicated"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os levitas iniciavam o serviço aos vinte e cinco anos e se retiravam aos",
    "after": ".",
    "options": [
     "cinquenta",
     "sessenta e cinco",
     "quarenta",
     "oitenta"
    ],
    "explanation": "Números 8:24-25 fixa o serviço dos vinte e cinco aos cinquenta anos.",
    "concept": "num-levites-dedicated"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Quem punha as mãos sobre os levitas na cerimônia de apresentação?",
    "options": [
     "Os filhos de Israel, o povo que os oferecia a Deus",
     "Moisés, sozinho, em nome de todo o acampamento",
     "Os sacerdotes mais velhos, por direito de herança sem exceção alguma",
     "Os anciãos que haviam recebido o Espírito de Deus"
    ],
    "explanation": "Números 8:10 diz que os filhos de Israel puseram as mãos sobre os levitas.",
    "concept": "num-levites-dedicated-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a regra sobre a idade dos levitas mostra sobre o cuidado de Deus com quem serve?",
    "options": [
     "Que o serviço respeita limites e valoriza quem já serviu muito",
     "Que Deus exige trabalho pesado até o fim da vida",
     "Que os mais jovens são sempre melhores que os mais velhos",
     "Que o serviço só tem valor quando for feito por força física"
    ],
    "explanation": "Números 8:25-26 permite ao levita mais velho ajudar sem carregar o trabalho pesado.",
    "concept": "num-levites-dedicated-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u02-l03": {
  "learn": [
   {
    "title": "Uma Páscoa no Sinai",
    "body": "Um ano depois da saída do Egito, o povo celebra a Páscoa no deserto, no dia catorze do primeiro mês. Ao mesmo tempo, alguns homens estavam impuros por terem tocado em um morto e não puderam participar. Em vez de os excluir, Deus abre uma segunda Páscoa, um mês depois, para eles e para quem estivesse em viagem.",
    "points": [
     "A Páscoa lembra o livramento do Egito",
     "Deus abre um caminho para os impedidos"
    ]
   },
   {
    "title": "Um só estatuto",
    "body": "A regra da Páscoa valia também para o estrangeiro que vivia entre eles e quisesse celebrar. O texto diz que deveria haver um só estatuto para o natural e para o estrangeiro. A memória da libertação não era fechada: quem queria viver sob o Senhor podia participar. Em contrapartida, quem não celebrava sem motivo seria cortado do povo.",
    "points": [
     "O estrangeiro podia celebrar a Páscoa",
     "Não celebrar sem motivo era grave"
    ]
   },
   {
    "title": "A nuvem que guia",
    "body": "Sobre o tabernáculo, uma nuvem de dia e uma aparência de fogo à noite indicavam a presença de Deus. Quando a nuvem se erguia, o povo partia; quando pousava, acampava, fosse por dois dias, um mês ou um ano. A marcha dependia da vontade de Deus, e não do cálculo humano, o que exige confiança e paciência.",
    "points": [
     "A nuvem e o fogo marcam a presença",
     "Partir e parar dependiam de Deus"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Por que alguns homens não puderam celebrar a Páscoa na data certa?",
    "options": [
     "Porque estavam impuros por terem tocado em um morto",
     "Porque haviam sido excluídos do povo por um pecado",
     "Porque estavam em guerra longe do acampamento",
     "Porque não tinham recebido cordeiros para o sacrifício"
    ],
    "explanation": "Números 9:6-7 diz que estavam impuros por causa de um cadáver.",
    "concept": "num-passover-cloud"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Qual foi a solução dada por Deus a esses homens?",
    "options": [
     "Uma segunda Páscoa, celebrada no mês seguinte",
     "Uma oferta especial de grãos e de vinho no altar",
     "Uma dispensa permanente da festa da Páscoa",
     "A celebração em separado, feita só pelos levitas"
    ],
    "explanation": "Números 9:10-11 estabelece a celebração no dia catorze do segundo mês.",
    "concept": "num-passover-cloud"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Quando a nuvem se erguia sobre o tabernáculo, o povo",
    "after": ".",
    "options": [
     "partia",
     "orava",
     "contava",
     "dormia"
    ],
    "explanation": "Números 9:17 diz que, ao se erguer a nuvem, os israelitas partiam.",
    "concept": "num-passover-cloud"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Números 9 diz sobre o estrangeiro e a Páscoa?",
    "options": [
     "Podia celebrá-la, havendo um só estatuto para todos",
     "Era proibido de se aproximar da mesa da festa",
     "Devia celebrá-la em outro dia, separado do povo de Israel",
     "Podia comer a festa sem seguir as ordens dadas"
    ],
    "explanation": "Números 9:14 afirma um só estatuto para o natural e o estrangeiro.",
    "concept": "num-passover-cloud-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a marcha guiada pela nuvem ensina sobre a vida de fé?",
    "options": [
     "Que seguir a Deus pede prontidão para partir e para esperar",
     "Que a fé garante caminhos sempre curtos, seguros e previsíveis",
     "Que o plano de Deus é decidido pelo próprio povo",
     "Que as paradas longas são sinal de desobediência"
    ],
    "explanation": "Números 9:18-22 mostra o povo partindo ou esperando conforme a nuvem.",
    "concept": "num-passover-cloud-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u02-l04": {
  "learn": [
   {
    "title": "Duas trombetas de prata",
    "body": "Deus manda fazer duas trombetas de prata batida. Serviam para convocar a assembleia, chamar os chefes, sinalizar a partida das tribos, dar alarme na guerra e marcar as festas e os sacrifícios. Os sacerdotes é que as tocavam. O som organizava o povo, e lembrava diante de Deus a necessidade de livramento.",
    "points": [
     "As trombetas convocavam e organizavam",
     "Os sacerdotes as tocavam"
    ]
   },
   {
    "title": "Partida do Sinai",
    "body": "No vigésimo dia do segundo mês do segundo ano, a nuvem se levanta e o povo parte do Sinai, pela primeira vez em ordem de marcha. A arca da aliança ia adiante, buscando lugar de descanso. Depois de quase um ano acampado, Israel se põe a caminho, e o livro passa da preparação para a viagem real.",
    "points": [
     "A viagem de verdade começa aqui",
     "A arca vai adiante buscando descanso"
    ]
   },
   {
    "title": "Hobabe e as palavras da arca",
    "body": "Moisés convida o cunhado Hobabe, midianita, a acompanhá-los e prometer-lhe o bem que Deus daria a Israel. Quando a arca partia, Moisés dizia: Levanta-te, Senhor, e sejam dispersos os teus inimigos. Quando pousava, pedia que ele voltasse aos milhares de Israel. O povo caminha confiando que Deus lidera, e não suas habilidades.",
    "points": [
     "Moisés convida Hobabe a caminhar com eles",
     "A arca guia, e Moisés a invoca"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem tocava as trombetas de prata, segundo Números 10?",
    "options": [
     "Os sacerdotes, filhos de Arão",
     "Os levitas, ao fim de cada jornada",
     "Os chefes de tribo, em cada acampamento",
     "Moisés, sempre que precisava falar ao povo"
    ],
    "explanation": "Números 10:8 diz que os filhos de Arão, os sacerdotes, tocariam as trombetas.",
    "concept": "num-trumpets-departure"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Qual destas era uma função das trombetas?",
    "options": [
     "Convocar a assembleia e dar sinal de partida",
     "Anunciar o nascimento dos primogênitos de Israel",
     "Contar as tribos que estavam ausentes do acampamento",
     "Avisar sobre o fim da época da colheita"
    ],
    "explanation": "Números 10:2-4 cita a convocação e a partida entre as funções das trombetas.",
    "concept": "num-trumpets-departure"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés convidou Hobabe, seu",
    "after": ", para acompanhar o povo.",
    "options": [
     "cunhado",
     "sobrinho",
     "sogro",
     "primo"
    ],
    "explanation": "Números 10:29 apresenta Hobabe como cunhado de Moisés.",
    "concept": "num-trumpets-departure"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que ia à frente do povo na primeira marcha a partir do Sinai?",
    "options": [
     "A arca da aliança, buscando lugar de descanso",
     "As tribos de Levi, com todos os objetos sagrados",
     "O exército de Judá, tocando as trombetas de prata",
     "A nuvem, junto com os carros trazidos pelos chefes"
    ],
    "explanation": "Números 10:33 diz que a arca ia adiante para buscar lugar de descanso.",
    "concept": "num-trumpets-departure-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que as palavras de Moisés ao partir e ao parar a arca revelam sobre a sua fé?",
    "options": [
     "Que confiava em Deus como o verdadeiro guia e defensor",
     "Que acreditava que o povo venceria sem precisar de ajuda",
     "Que a arca era um amuleto que garantia as vitórias",
     "Que a liderança dele dispensava a presença de Deus"
    ],
    "explanation": "Números 10:35-36 mostra Moisés invocando o Senhor ao partir e ao pousar a arca.",
    "concept": "num-trumpets-departure-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u03-l01": {
  "learn": [
   {
    "title": "O povo se queixa",
    "body": "Pouco depois de partir, o povo reclama e o fogo do Senhor consome a extremidade do acampamento. Logo, o populacho que se juntara a Israel se enche de desejo por carne, e os israelitas lembram com saudade dos peixes, pepinos e melões do Egito. A memória seletiva esquece a escravidão e despreza o maná, alimento dado por Deus a cada manhã.",
    "points": [
     "A saudade do Egito apaga a escravidão",
     "O maná é desprezado pelo povo"
    ]
   },
   {
    "title": "O peso de Moisés",
    "body": "Moisés se queixa a Deus: não pode carregar sozinho todo esse povo, como uma ama carrega uma criança. Chega a dizer que prefere morrer. Deus não o repreende, mas o ajuda: manda reunir setenta anciãos para que o Espírito que está sobre Moisés também repouse sobre eles. A liderança, na Bíblia, é compartilhada.",
    "points": [
     "Moisés declara o seu limite",
     "O Espírito repousa sobre setenta anciãos"
    ]
   },
   {
    "title": "Codornizes e juízo",
    "body": "Deus promete carne ao povo por um mês inteiro, até lhes sair pelas narinas. O vento traz codornizes em grande quantidade. Enquanto comiam, o Senhor feriu o povo com uma praga, e o lugar recebeu o nome de Quibrote-Hataavá, sepulcros da cobiça. O texto adverte contra o desejo que despreza a provisão de Deus.",
    "points": [
     "Deus atende, mas julga a cobiça",
     "Quibrote-Hataavá significa sepulcros da cobiça"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que levou o povo a lembrar do Egito com saudade em Números 11?",
    "options": [
     "O desejo de carne e a lembrança dos peixes e legumes",
     "O medo dos povos que viviam no caminho do deserto adiante",
     "O cansaço da marcha e a falta de água no caminho",
     "A vontade de voltar a servir o faraó como antes"
    ],
    "explanation": "Números 11:4-5 fala do desejo por carne e dos alimentos do Egito.",
    "concept": "num-elders-burden"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quantos anciãos Deus mandou reunir para ajudar Moisés?",
    "options": [
     "Setenta, para que o Espírito repousasse sobre eles",
     "Doze, um para cada tribo, para o ajudar a julgar",
     "Cem, todos escolhidos entre os mais jovens do povo",
     "Quarenta, de acordo com os anos que o povo passaria no deserto"
    ],
    "explanation": "Números 11:16-17 manda reunir setenta anciãos para compartilhar o peso.",
    "concept": "num-elders-burden"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O lugar onde enterraram os que tiveram cobiça chamou-se Quibrote-",
    "after": ".",
    "options": [
     "Hataavá",
     "Hamã",
     "Hazerote",
     "Taberá"
    ],
    "explanation": "Números 11:34 dá ao lugar o nome Quibrote-Hataavá, sepulcros da cobiça.",
    "concept": "num-elders-burden"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Qual foi a atitude de Moisés diante do peso da liderança?",
    "options": [
     "Reconheceu diante de Deus que não podia carregar tudo sozinho",
     "Escondeu o seu cansaço para não desanimar o povo",
     "Passou a liderança a Arão e se retirou para o monte para orar a sós",
     "Pediu que o povo escolhesse um novo chefe"
    ],
    "explanation": "Números 11:14 diz que Moisés não podia carregar sozinho todo o povo.",
    "concept": "num-elders-burden-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a resposta de Deus ao desabafo de Moisés ensina sobre a liderança?",
    "options": [
     "Que a liderança saudável divide o peso e depende do Espírito",
     "Que bons líderes nunca devem se queixar a Deus",
     "Que um só líder deve carregar tudo sozinho para ser fiel ao chamado",
     "Que o cansaço de um líder é prova de falta de fé"
    ],
    "explanation": "Números 11:16-17 mostra Deus dividindo o peso entre muitos anciãos.",
    "concept": "num-elders-burden-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u03-l02": {
  "learn": [
   {
    "title": "A crítica da família",
    "body": "Miriã e Arão falam contra Moisés por causa da mulher cuxita que ele tomara. O texto sugere que a queixa de fundo era outra: Não tem o Senhor falado também por nós? A crítica familiar envolve inveja e disputa de autoridade. O narrador acrescenta que Moisés era o homem mais manso da terra, o que ajuda a ler a cena.",
    "points": [
     "A crítica esconde inveja de autoridade",
     "Moisés é descrito como manso"
    ]
   },
   {
    "title": "O servo fiel",
    "body": "Deus os chama à tenda do encontro e distingue Moisés dos demais profetas: a eles fala em visões e sonhos, mas a Moisés fala boca a boca, claramente. Por isso o chama de servo fiel em toda a sua casa. Falar contra ele era falar contra quem o Senhor pôs em lugar singular. O texto, porém, aponta para a fidelidade, não para o orgulho.",
    "points": [
     "Moisés tem uma relação singular com Deus",
     "Deus defende o seu servo fiel"
    ]
   },
   {
    "title": "Intercessão e restauração",
    "body": "Miriã fica leprosa, branca como a neve. Arão reconhece o erro e pede a Moisés que interceda, e Moisés clama: Ó Deus, rogo-te que a cures. Deus manda que ela fique sete dias fora do acampamento, e o povo espera por ela. O texto mostra juízo real, mas também a graça de quem ora por quem o ofendeu.",
    "points": [
     "Moisés ora por quem o criticou",
     "O povo espera pela restauração de Miriã"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual era a queixa de fundo de Miriã e Arão contra Moisés?",
    "options": [
     "Ter o mesmo direito de que Deus falasse por eles",
     "Haver tomado a liderança sem consultar a família",
     "Ter dividido o povo em demasiadas tribos",
     "Não oferecer sacrifícios com a frequência necessária"
    ],
    "explanation": "Números 12:2 mostra a pergunta: Não tem o Senhor falado também por nós?",
    "concept": "num-miriam-aaron"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Como Deus descreve a sua relação com Moisés?",
    "options": [
     "Fala com ele face a face, claramente e não por enigmas",
     "Fala com ele apenas por meio de sonhos, visões e enigmas",
     "Fala com ele só quando Arão está presente",
     "Fala com ele por meio de sinais na nuvem"
    ],
    "explanation": "Números 12:6-8 diz que Deus fala com Moisés boca a boca, sem enigmas.",
    "concept": "num-miriam-aaron"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés clamou ao Senhor: Ó Deus, rogo-te que a",
    "after": ".",
    "options": [
     "cures",
     "perdoes",
     "guardes",
     "ouças"
    ],
    "explanation": "Números 12:13 registra a oração de Moisés pela cura de Miriã.",
    "concept": "num-miriam-aaron"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que o povo fez durante os sete dias em que Miriã ficou fora?",
    "options": [
     "Esperou por ela e não partiu enquanto não voltou",
     "Seguiu viagem e deixou-a para trás sozinha",
     "Fez uma festa em honra de Moisés e Arão",
     "Pediu que outra mulher ocupasse o seu lugar na liderança"
    ],
    "explanation": "Números 12:15 diz que o povo não partiu até que Miriã fosse restaurada.",
    "concept": "num-miriam-aaron-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a reação de Moisés à punição de Miriã ensina sobre responder a quem nos ofende?",
    "options": [
     "Que se pode interceder por quem nos feriu, sem se vingar",
     "Que o ofendido deve exigir que a justiça seja cumprida em geral",
     "Que a ofensa a um líder merece sempre punição pública",
     "Que é melhor guardar silêncio e não orar pelo ofensor"
    ],
    "explanation": "Números 12:13 mostra Moisés clamando a Deus pela cura de quem o criticara.",
    "concept": "num-miriam-aaron-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u03-l03": {
  "learn": [
   {
    "title": "Doze homens, uma missão",
    "body": "Em Parã, Deus manda enviar um chefe de cada tribo para espiar Canaã. Moisés os instrui a observar a terra, o povo, as cidades e o solo, e a trazer frutos. Entre eles estavam Calebe, de Judá, e Oseias, de Efraim, a quem Moisés chama de Josué. A missão era de reconhecimento, não de decisão sobre entrar.",
    "points": [
     "Um líder de cada tribo foi enviado",
     "Calebe e Josué estavam entre eles"
    ]
   },
   {
    "title": "O cacho de Escol",
    "body": "Os espias voltam depois de quarenta dias, trazendo um cacho de uvas tão grande que dois homens o levavam numa vara, além de romãs e figos. Confirmam que a terra mana leite e mel. A evidência era clara: a promessa de Deus era boa. O desacordo não estava nos fatos observados, mas no que fazer com eles.",
    "points": [
     "Os frutos provam a bondade da terra",
     "Os fatos eram comuns, a leitura é que divergiu"
    ]
   },
   {
    "title": "Minoria e maioria",
    "body": "Dez espias, ao verem as cidades fortes e os filhos de Anaque, concluem que não é possível subir e espalham um relatório desanimador: a terra devora os seus habitantes, e eles se sentiam como gafanhotos. Calebe acalma o povo e diz que podem tomar posse. A fé não ignora os gigantes, mas mede-os pela palavra de Deus.",
    "points": [
     "Dez focam nos obstáculos, Calebe na promessa",
     "A fé enxerga os gigantes à luz de Deus"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que os espias trouxeram para provar a fertilidade da terra?",
    "options": [
     "Um cacho de uvas, romãs e figos",
     "Sementes de trigo, cevada e linho",
     "Peles de animais e jarros de azeite",
     "Pedras de ouro tiradas das montanhas"
    ],
    "explanation": "Números 13:23 menciona o cacho de uvas, as romãs e os figos.",
    "concept": "num-spies"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quanto tempo os espias gastaram na exploração da terra?",
    "options": [
     "Quarenta dias",
     "Sete dias",
     "Doze dias",
     "Um mês inteiro"
    ],
    "explanation": "Números 13:25 diz que voltaram ao fim de quarenta dias.",
    "concept": "num-spies"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Dez espias disseram que se sentiam como",
    "after": "diante dos filhos de Anaque.",
    "options": [
     "gafanhotos",
     "gafanhotos de campo",
     "crianças",
     "ovelhas"
    ],
    "explanation": "Números 13:33 usa a imagem de gafanhotos diante dos gigantes.",
    "concept": "num-spies"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Qual espia pediu calma e afirmou que o povo podia tomar a terra?",
    "options": [
     "Calebe, filho de Jefoné",
     "Josué, filho de Num",
     "Arão, irmão de Moisés",
     "Hobabe, o cunhado de Moisés"
    ],
    "explanation": "Números 13:30 diz que Calebe acalmou o povo e afirmou que poderiam vencer.",
    "concept": "num-spies-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Em que os dez espias e Calebe diferiam, se viram a mesma terra?",
    "options": [
     "Na forma de interpretar os fatos à luz da promessa de Deus",
     "Nos fatos que observaram na terra durante a viagem de quarenta dias",
     "Nas ordens recebidas de Moisés antes de partirem",
     "Nas regiões que visitaram durante os quarenta dias"
    ],
    "explanation": "Números 13:27-33 mostra os mesmos fatos lidos com fé ou com medo.",
    "concept": "num-spies-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u03-l04": {
  "learn": [
   {
    "title": "A noite de choro",
    "body": "O relatório dos dez desanima a comunidade, que chora a noite toda e murmura contra Moisés e Arão. Dizem que teria sido melhor morrer no Egito ou no deserto, e até propõem escolher um chefe para voltar. A rejeição da terra é, no fundo, rejeição de Deus e da sua promessa. Josué e Calebe rasgam as vestes e pedem confiança.",
    "points": [
     "O povo prefere voltar ao Egito",
     "Josué e Calebe pedem confiança"
    ]
   },
   {
    "title": "A intercessão de Moisés",
    "body": "Deus ameaça destruir o povo e fazer de Moisés uma nação maior, mas Moisés intercede. Pede que Deus pense em sua fama diante dos egípcios e cita as palavras reveladas no Sinai: Deus é lento em irar-se, grande em amor, perdoa a iniquidade, mas não inocenta o culpado. Ele fundamenta a oração no caráter de Deus, não no mérito do povo.",
    "points": [
     "Moisés se apoia no caráter de Deus",
     "A oração cita a revelação do Sinai"
    ]
   },
   {
    "title": "Perdão com consequências",
    "body": "Deus perdoa, conforme a palavra de Moisés, mas decreta que aquela geração morrerá no deserto: um ano para cada um dos quarenta dias de exploração. Só Calebe e Josué entrarão. Os filhos, que o povo dizia que seriam presa, herdarão a terra. O perdão não apaga as consequências, e a fidelidade de Deus passa à geração seguinte.",
    "points": [
     "O perdão não elimina as consequências",
     "Os filhos herdarão a terra prometida"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem Deus ameaçou transformar em uma nação maior depois da rebelião?",
    "options": [
     "Moisés, e Deus destruiria o povo rebelde",
     "Calebe, que se destacara entre todos os espias",
     "Arão, por ser o sumo sacerdote de Israel",
     "Os levitas, que não tinham participado da queixa"
    ],
    "explanation": "Números 14:12 diz que Deus faria de Moisés uma nação maior.",
    "concept": "num-wilderness-judgment"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quanto tempo o povo passaria no deserto como consequência?",
    "options": [
     "Quarenta anos, um para cada dia da exploração",
     "Sete anos, como no tempo da purificação",
     "Doze anos, um para cada tribo de Israel",
     "Vinte anos, até que a geração mais velha morresse"
    ],
    "explanation": "Números 14:33-34 fixa quarenta anos, um por dia da missão dos espias.",
    "concept": "num-wilderness-judgment"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Dos adultos daquela geração, apenas Calebe e",
    "after": "entrariam na terra.",
    "options": [
     "Josué",
     "Arão",
     "Moisés",
     "Hobabe"
    ],
    "explanation": "Números 14:30 diz que só Calebe e Josué entrariam na terra.",
    "concept": "num-wilderness-judgment"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Moisés citou para pedir o perdão do povo?",
    "options": [
     "As palavras do Sinai sobre a misericórdia e o amor de Deus",
     "A lista de sacrifícios que o povo ofereceria depois da marcha",
     "As promessas de obediência que o povo fizera",
     "As vitórias de Israel contra os egípcios no Egito"
    ],
    "explanation": "Números 14:18 cita a revelação de que o Senhor é lento em se irar e grande em amor.",
    "concept": "num-wilderness-judgment-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que Números 14 mostra ao unir o perdão de Deus e a morte da geração no deserto?",
    "options": [
     "Que Deus perdoa e, ainda assim, deixa as consequências da incredulidade",
     "Que o perdão de Deus foi retirado depois da oração de Moisés pelo povo",
     "Que a oração de Moisés não teve efeito algum sobre Deus",
     "Que Deus perdoa somente quando o povo muda de ideia"
    ],
    "explanation": "Números 14:20-23 une o perdão concedido às consequências sobre a geração rebelde.",
    "concept": "num-wilderness-judgment-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u04-l01": {
  "learn": [
   {
    "title": "Promessas para a nova geração",
    "body": "Logo depois da sentença de quarenta anos, Deus dá leis que supõem a entrada na terra: Quando entrardes na terra... Mesmo diante do juízo, ele reafirma o futuro. As ofertas de farinha, azeite e vinho acompanhariam os sacrifícios, e valiam tanto para o israelita quanto para o estrangeiro. A promessa continua de pé, ainda que atrasada.",
    "points": [
     "Deus reafirma a terra para os filhos",
     "As ofertas valiam para o estrangeiro também"
    ]
   },
   {
    "title": "Pecado por engano e com mão levantada",
    "body": "O capítulo distingue o pecado cometido por engano, que tem sacrifício de expiação, e o cometido com mão levantada, em desafio deliberado, que não tinha sacrifício previsto. O exemplo é o homem que apanha lenha no sábado, executado conforme a ordem do Senhor. A passagem é dura e mostra a gravidade de desprezar abertamente a aliança.",
    "points": [
     "Pecado por engano tem expiação",
     "Desafio deliberado é rompimento da aliança"
    ]
   },
   {
    "title": "Franjas e cordão azul",
    "body": "Os israelitas deviam fazer franjas nas bordas das vestes, com um cordão azul. Quando as vissem, lembrariam todos os mandamentos de Deus e os cumpririam, em vez de seguir o coração e os olhos que os levavam a se prostituir. O objeto cotidiano funcionava como lembrete visível de que pertenciam ao Senhor, que os tirara do Egito.",
    "points": [
     "As franjas funcionavam como lembrete",
     "Os olhos e o coração podem desviar"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Para que serviam as franjas com cordão azul nas vestes?",
    "options": [
     "Para lembrar e cumprir todos os mandamentos de Deus",
     "Para distinguir os sacerdotes do restante do povo",
     "Para identificar a tribo a que cada israelita pertencia",
     "Para proteger quem as usasse em tempo de guerra"
    ],
    "explanation": "Números 15:39 explica que as franjas lembrariam os mandamentos do Senhor.",
    "concept": "num-tassels-memory"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Que diferença Números 15 faz entre os pecados?",
    "options": [
     "Entre o cometido por engano e o cometido com mão levantada",
     "Entre o cometido contra o próximo e o cometido contra os animais",
     "Entre o cometido pelos sacerdotes e o pelo povo",
     "Entre o cometido de dia e o cometido à noite"
    ],
    "explanation": "Números 15:27-31 distingue o pecado por inadvertência do cometido com mão levantada.",
    "concept": "num-tassels-memory"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os israelitas deviam se lembrar de que o Senhor os tirou do",
    "after": ".",
    "options": [
     "Egito",
     "Sinai",
     "deserto",
     "Jordão"
    ],
    "explanation": "Números 15:41 termina dizendo: Eu sou o Senhor, vosso Deus, que vos tirei da terra do Egito.",
    "concept": "num-tassels-memory"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Quem também podia oferecer sacrifícios sob a mesma lei, segundo o capítulo?",
    "options": [
     "O estrangeiro que vivia entre os israelitas",
     "Apenas os filhos mais velhos de cada família",
     "Os levitas que cuidavam do tabernáculo",
     "Os que haviam nascido depois da saída do Egito"
    ],
    "explanation": "Números 15:14-16 estabelece o mesmo estatuto para o israelita e para o estrangeiro.",
    "concept": "num-tassels-memory-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que as franjas ensinam sobre o papel de sinais visíveis na vida de fé?",
    "options": [
     "Que lembretes concretos ajudam a memória a conduzir à obediência",
     "Que a fé depende dos objetos que se carregam no corpo",
     "Que lembretes visíveis substituem por completo a obediência do coração",
     "Que apenas os sacerdotes precisam de lembretes da lei"
    ],
    "explanation": "Números 15:38-40 liga o sinal visível à memória e à obediência.",
    "concept": "num-tassels-memory-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u04-l02": {
  "learn": [
   {
    "title": "Uma rebelião com dois fronts",
    "body": "Corá, levita coatita, junto com Datã e Abirão, da tribo de Rúben, e duzentos e cinquenta líderes, se levanta contra Moisés e Arão. Alegam que toda a comunidade é santa, e por isso os dois se exaltam indevidamente. Há um lado levítico, que cobiça o sacerdócio, e um lado civil, de Rúben, que contesta a liderança de Moisés.",
    "points": [
     "Levitas e rubenitas se uniram contra Moisés",
     "A ambição se disfarça de igualdade"
    ]
   },
   {
    "title": "Moisés se prostra",
    "body": "Moisés reage prostrando-se com o rosto em terra, e propõe um teste: Deus mostrará quem é dele e quem é santo. Diz que Corá e os seus tinham tomado demais para si, pois já haviam recebido o serviço do tabernáculo. A reação de Moisés contrasta com a ambição: em vez de defender-se, entrega a causa a Deus.",
    "points": [
     "Moisés entrega a causa a Deus",
     "Corá desprezou o serviço já recebido"
    ]
   },
   {
    "title": "Juízo e intercessão",
    "body": "A terra se abre e engole Corá, Datã, Abirão e suas famílias, e o fogo consome os duzentos e cinquenta homens com incensários. No dia seguinte, o povo murmura contra Moisés e Arão, e uma praga começa. Arão corre com o incensário entre os mortos e os vivos para fazer expiação, e a praga para. A mediação sacerdotal salva o povo.",
    "points": [
     "A terra engoliu os rebeldes",
     "Arão faz expiação e a praga cessa"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "De que tribo eram Datã e Abirão, aliados de Corá?",
    "options": [
     "Da tribo de Rúben, o primogênito de Jacó",
     "Da tribo de Judá, a que ia à frente na marcha",
     "Da tribo de Levi, a mesma de Moisés e Arão",
     "Da tribo de Dã, que fechava a marcha do povo"
    ],
    "explanation": "Números 16:1 diz que Datã e Abirão eram filhos de Eliabe, da tribo de Rúben.",
    "concept": "num-korah"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Corá e seus seguidores queriam, no fundo?",
    "options": [
     "Também exercer o sacerdócio e ter maior autoridade",
     "Voltar para o Egito, abandonar o deserto e viver em paz",
     "Mudar a ordem das tribos no acampamento",
     "Dividir o povo em dois grupos separados"
    ],
    "explanation": "Números 16:10 mostra que Corá cobiçava também o sacerdócio.",
    "concept": "num-korah"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Como Moisés reagiu ao ouvir a acusação? Prostrou-se com o rosto em",
    "after": ".",
    "options": [
     "terra",
     "lágrimas",
     "silêncio",
     "súplica"
    ],
    "explanation": "Números 16:4 diz que Moisés se prostrou sobre o seu rosto.",
    "concept": "num-korah"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que fez Arão para interromper a praga que começou no dia seguinte?",
    "options": [
     "Correu com o incensário e fez expiação pelo povo",
     "Ofereceu um cordeiro no altar e esperou o fim",
     "Lavou as mãos diante de todos e orou em silêncio",
     "Pediu que o povo fugisse para longe do acampamento"
    ],
    "explanation": "Números 16:46-48 mostra Arão com o incensário parando entre os mortos e os vivos.",
    "concept": "num-korah-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o contraste entre Moisés e Corá ensina sobre a liderança?",
    "options": [
     "Que a verdadeira liderança serve e confia em Deus, sem disputa de poder",
     "Que líderes devem sempre responder com violência a todas as críticas feitas",
     "Que a igualdade do povo dispensa qualquer liderança",
     "Que a ambição é um sinal de que alguém foi chamado por Deus"
    ],
    "explanation": "Números 16 contrasta a humildade de Moisés com a ambição de Corá.",
    "concept": "num-korah-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u04-l03": {
  "learn": [
   {
    "title": "Doze cajados diante de Deus",
    "body": "Para acabar com as murmurações, Deus manda cada tribo trazer um cajado com o nome do chefe, e o de Levi leva o nome de Arão. Os cajados ficam diante da arca na tenda do encontro. Deus anuncia que o cajado do homem que escolher brotará. A prova seria pública e visível, e não abertura a discussões.",
    "points": [
     "Cada tribo trouxe um cajado",
     "A prova era pública e visível"
    ]
   },
   {
    "title": "Amêndoas em uma noite",
    "body": "Na manhã seguinte, o cajado de Arão havia brotado, florescido e produzido amêndoas maduras, tudo em uma noite. Moisés mostra os cajados ao povo, e o de Arão é guardado diante da arca como sinal contra os rebeldes. O ramo seco que dá fruto simboliza a vida que só Deus pode dar, e a confirmação do chamado de Arão.",
    "points": [
     "O cajado de Arão deu flores e amêndoas",
     "Foi guardado como sinal para os rebeldes"
    ]
   },
   {
    "title": "Sacerdotes e levitas, e o que lhes cabia",
    "body": "O capítulo 18 reforça os deveres e o sustento de sacerdotes e levitas. Eles não receberiam herança de terra, pois o próprio Senhor seria a herança deles. Viveriam dos dízimos e das ofertas do povo, e dariam por sua vez o dízimo do dízimo aos sacerdotes. O serviço de Deus é sustentado pela generosidade da comunidade.",
    "points": [
     "Levi não recebeu terra, mas o próprio Senhor",
     "O povo sustentava o serviço com os dízimos"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Deus mostrou quem era o escolhido para o sacerdócio?",
    "options": [
     "O cajado da tribo de Levi brotou, floresceu e deu amêndoas",
     "Uma nuvem desceu sobre a tenda de Arão durante a noite escura",
     "Fogo do céu consumiu o altar na frente do povo",
     "Uma voz do céu chamou Arão pelo nome diante de todos"
    ],
    "explanation": "Números 17:8 descreve o cajado de Arão com brotos, flores e amêndoas.",
    "concept": "num-aaron-staff"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Onde o cajado de Arão foi guardado depois do milagre?",
    "options": [
     "Diante da arca do testemunho, como sinal",
     "Na tenda de Moisés, junto com as tábuas",
     "No altar do holocausto, no pátio do santuário",
     "No centro do acampamento, à vista de todos"
    ],
    "explanation": "Números 17:10 manda guardá-lo diante do testemunho como sinal aos rebeldes.",
    "concept": "num-aaron-staff"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os levitas não recebiam terra como herança, pois o Senhor era a sua",
    "after": ".",
    "options": [
     "herança",
     "defesa",
     "riqueza",
     "espada"
    ],
    "explanation": "Números 18:20 diz que o Senhor é a parte e a herança dos sacerdotes.",
    "concept": "num-aaron-staff"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como os levitas e os sacerdotes eram sustentados?",
    "options": [
     "Com os dízimos e as ofertas do povo de Israel",
     "Com a colheita de campos que recebiam em Canaã",
     "Com os despojos que traziam das guerras do povo",
     "Com o trabalho de pastoreio nas montanhas"
    ],
    "explanation": "Números 18:21,24 destina os dízimos aos levitas e as ofertas aos sacerdotes.",
    "concept": "num-aaron-staff-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o cajado florescido comunica sobre a vocação sacerdotal?",
    "options": [
     "Que o chamado vem de Deus, e não da ambição humana",
     "Que o sacerdócio é conquistado por quem se esforça mais",
     "Que os levitas escolhem seus próprios sacerdotes",
     "Que o ofício é herdado e dispensa a escolha de Deus"
    ],
    "explanation": "Números 17 mostra Deus confirmando por um sinal a escolha de Arão.",
    "concept": "num-aaron-staff-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u04-l04": {
  "learn": [
   {
    "title": "A novilha vermelha",
    "body": "O capítulo 19 descreve a novilha vermelha, queimada fora do acampamento, cujas cinzas misturadas com água purificavam quem tocara em um morto. O ritual é curioso: tornava impuros os que o preparavam e purificava os impuros. Num deserto onde muitos morriam, o povo precisava de uma forma de voltar ao convívio e ao culto sem que a morte contaminasse tudo.",
    "points": [
     "As cinzas purificavam quem tocara em um morto",
     "O ritual dava caminho de volta ao culto"
    ]
   },
   {
    "title": "Miriã morre, e falta água",
    "body": "Em Cades, o texto registra a morte de Miriã, e logo depois a falta de água. O povo se queixa contra Moisés e Arão com palavras duras. Deus manda Moisés pegar o cajado, reunir a congregação e falar à rocha diante dos olhos de todos, para que desse água. A cena condensa quarenta anos: a mesma crise de sempre, agora com a nova geração.",
    "points": [
     "A falta de água repete a queixa antiga",
     "Deus manda falar à rocha"
    ]
   },
   {
    "title": "O pecado em Meribá",
    "body": "Moisés, irritado, chama o povo de rebeldes e bate duas vezes na rocha, em vez de falar a ela. A água sai, mas Deus diz que eles não creram para o santificar diante de Israel, e por isso não introduziriam o povo na terra. Há leituras diferentes sobre qual foi o ponto exato, mas o texto destaca a falta de honrar a Deus diante do povo.",
    "points": [
     "Moisés bateu na rocha com raiva",
     "Não santificou a Deus diante do povo"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Deus mandou Moisés fazer para que a rocha desse água?",
    "options": [
     "Falar à rocha diante de toda a comunidade",
     "Bater na rocha com o cajado de Arão",
     "Orar sobre a rocha durante sete dias seguidos",
     "Cercar a rocha com o povo em silêncio"
    ],
    "explanation": "Números 20:8 manda falar à rocha diante dos olhos do povo.",
    "concept": "num-transition-meribah"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que a água da purificação, com as cinzas, fazia segundo o capítulo 19?",
    "options": [
     "Purificava quem tivesse tocado em um morto",
     "Curava as doenças de pele que atingiam o povo",
     "Abençoava os campos antes da semeadura",
     "Protegia as tendas contra pragas e pestes"
    ],
    "explanation": "Números 19:11-13 liga a água com cinzas à purificação da impureza dos mortos.",
    "concept": "num-transition-meribah"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Em Cades morreu Miriã, e a congregação ficou sem",
    "after": ".",
    "options": [
     "água",
     "pão",
     "guia",
     "tenda"
    ],
    "explanation": "Números 20:1-2 liga a morte de Miriã à falta de água.",
    "concept": "num-transition-meribah"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como Deus explica a sua repreensão a Moisés e a Arão?",
    "options": [
     "Não creram nele para o santificar diante dos israelitas",
     "Não ofereceram os sacrifícios previstos para aquele dia",
     "Não cuidaram bem do povo durante a marcha do deserto",
     "Não obedeceram à ordem de partir de Cades a tempo"
    ],
    "explanation": "Números 20:12 diz que não creram para o santificar aos olhos de Israel.",
    "concept": "num-transition-meribah-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que Meribá ensina sobre o peso da responsabilidade de quem lidera?",
    "options": [
     "Que o líder deve honrar a Deus diante do povo, mesmo sob pressão",
     "Que a ira dos líderes é sempre justificada diante da rebeldia em geral",
     "Que líderes são perfeitos e nunca precisam de correção",
     "Que a obediência de Moisés dependia só das reações do povo"
    ],
    "explanation": "Números 20:10-12 mostra a falha de Moisés em honrar a Deus diante do povo.",
    "concept": "num-transition-meribah-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u05-l01": {
  "learn": [
   {
    "title": "Derrota e vitória em Hormá",
    "body": "Ao ser atacado pelo rei de Arade, Israel faz voto de destruir suas cidades se Deus lhe entregar o inimigo, e Deus o ouve. Em seguida, o povo contorna Edom pelo caminho do mar Vermelho e se impacienta com a viagem longa. A vitória recente é esquecida quando o caminho fica mais difícil, e a queixa volta.",
    "points": [
     "A vitória é logo esquecida",
     "A impaciência volta a falar mais alto"
    ]
   },
   {
    "title": "Serpentes ardentes",
    "body": "O povo fala contra Deus e contra Moisés e diz que detesta o maná, o pão miserável. O Senhor envia serpentes venenosas, e muitos morrem. O povo reconhece o pecado e pede que Moisés ore. A resposta de Deus não é tirar as serpentes, mas dar um meio de cura: Moisés faz uma serpente de bronze e a coloca sobre uma haste.",
    "points": [
     "As serpentes vieram depois da queixa",
     "Deus providencia cura por meio da haste"
    ]
   },
   {
    "title": "Olhar e viver",
    "body": "Quem fosse mordido e olhasse para a serpente de bronze, viveria. O remédio exigia fé: olhar para o que Deus havia indicado, sem confiar em outros métodos. No Evangelho de João, Jesus compara a sua elevação à da serpente, para que todo o que nele crê tenha a vida eterna. O olhar de fé continua sendo o caminho da vida.",
    "points": [
     "A cura exigia olhar com fé para a haste",
     "Jesus faz essa ligação em João 3"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que o povo precisava fazer para sobreviver à mordida das serpentes?",
    "options": [
     "Olhar para a serpente de bronze erguida sobre a haste",
     "Beber da água da rocha em Meribá antes do pôr do sol",
     "Oferecer um sacrifício no altar do tabernáculo",
     "Sair do acampamento e ir para longe da região"
    ],
    "explanation": "Números 21:8-9 diz que quem olhasse para a serpente de bronze viveria.",
    "concept": "num-bronze-serpent"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Que reclamação do povo precedeu o envio das serpentes?",
    "options": [
     "Dizer que o maná era um pão miserável e detestável",
     "Dizer que a água do deserto estava poluída",
     "Dizer que Moisés escolhia os seus próprios parentes",
     "Dizer que o caminho para Canaã estava fechado"
    ],
    "explanation": "Números 21:5 registra a queixa de que o povo detestava o pão miserável.",
    "concept": "num-bronze-serpent"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés fez uma serpente de",
    "after": "e a colocou sobre uma haste.",
    "options": [
     "bronze",
     "madeira",
     "ouro",
     "prata"
    ],
    "explanation": "Números 21:9 diz que Moisés fez uma serpente de bronze.",
    "concept": "num-bronze-serpent"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que o povo reconheceu depois do castigo das serpentes?",
    "options": [
     "Que havia pecado ao falar contra Deus e contra Moisés",
     "Que o deserto era mais perigoso do que ele esperava ao partir",
     "Que Moisés era o culpado pelas serpentes",
     "Que as serpentes vieram do território de Edom"
    ],
    "explanation": "Números 21:7 diz que o povo confessou: Pecamos, por termos falado contra o Senhor.",
    "concept": "num-bronze-serpent-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que Jesus quis dizer ao ligar a sua elevação à serpente de bronze, em João 3?",
    "options": [
     "Que a fé nele traz vida a quem olha e confia",
     "Que quem for mordido por serpentes será curado",
     "Que ele seria uma serpente a ser adorada pelo povo",
     "Que a cura dependeria de obras feitas no deserto"
    ],
    "explanation": "João 3:14-15 liga o olhar de fé na serpente de Números 21 à fé em Jesus.",
    "concept": "num-bronze-serpent-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u05-l02": {
  "learn": [
   {
    "title": "Balaque contrata um adivinho",
    "body": "Balaque, rei de Moabe, assustado com o povo de Israel acampado perto, manda chamar Balaão, adivinho de renome, para amaldiçoá-los. Oferece pagamento. Deus diz a Balaão que não vá e não amaldiçoe o povo, pois é abençoado. A cena mostra que a maldição não é arma ao dispor de quem paga, e que Deus guarda o seu povo mesmo sem que ele saiba.",
    "points": [
     "O rei de Moabe quer uma maldição",
     "Deus guarda o povo sem que ele saiba"
    ]
   },
   {
    "title": "A jumenta e o anjo",
    "body": "Balaão acaba indo e, no caminho, sua jumenta vê o anjo do Senhor com a espada desembainhada, e desvia, enquanto o profeta nada vê. Balaão bate nela, até que Deus abre a boca do animal. A cena tem humor e ironia: o animal vê o que o vidente não vê. Balaão é lembrado de que só pode falar o que Deus puser em sua boca.",
    "points": [
     "O animal enxerga o que o vidente não vê",
     "Balaão só pode dizer o que Deus puser"
    ]
   },
   {
    "title": "Quatro oráculos de bênção",
    "body": "Em vez de maldição, Balaão pronuncia quatro oráculos que abençoam Israel, apesar da ira de Balaque. Dizem que Deus não é homem para mentir, que não viu iniquidade em Jacó e que uma estrela procederá de Jacó, um cetro de Israel. A tradição cristã vê nessa estrela uma antecipação do Messias, enquanto outros estudiosos veem o rei Davi; ambas as leituras aparecem na história da interpretação.",
    "points": [
     "A bênção é mais forte que a maldição",
     "A estrela de Jacó foi lida de formas diferentes"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Por que Balaque chamou Balaão?",
    "options": [
     "Para amaldiçoar o povo de Israel por pagamento",
     "Para guiar o exército moabita contra Israel",
     "Para curar a doença que atingia o seu reino",
     "Para interpretar os sonhos que o inquietavam na prática"
    ],
    "explanation": "Números 22:5-6 diz que Balaque queria que Balaão amaldiçoasse Israel.",
    "concept": "num-balaam-blessing"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que a jumenta de Balaão viu no caminho?",
    "options": [
     "O anjo do Senhor com a espada na mão",
     "Um leão que protegia a estrada para Moabe",
     "Um grupo de soldados escondido no vale",
     "Uma serpente enrolada à beira do caminho"
    ],
    "explanation": "Números 22:23 diz que a jumenta viu o anjo do Senhor com a espada desembainhada.",
    "concept": "num-balaam-blessing"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Balaão disse que só poderia falar o que Deus pusesse em sua",
    "after": ".",
    "options": [
     "boca",
     "mente",
     "mão",
     "alma"
    ],
    "explanation": "Números 22:38 registra que só podia dizer a palavra que Deus pusesse em sua boca.",
    "concept": "num-balaam-blessing"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Balaão fez, em vez de amaldiçoar Israel?",
    "options": [
     "Pronunciou bênçãos sobre o povo, quatro vezes",
     "Fugiu para o deserto e não voltou a Moabe",
     "Ofereceu sacrifícios e desistiu de dizer qualquer coisa",
     "Aconselhou Balaque a fazer guerra ao povo"
    ],
    "explanation": "Números 23–24 registra os oráculos de bênção sobre Israel.",
    "concept": "num-balaam-blessing-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a história de Balaão diz sobre a proteção de Deus ao seu povo?",
    "options": [
     "Que Deus protege o seu povo mesmo contra ameaças que ele desconhece",
     "Que o povo estava seguro por causa da força de todo o seu exército na prática",
     "Que maldições só funcionam quando o povo esquece da lei",
     "Que Deus depende de um profeta para defender o seu povo"
    ],
    "explanation": "Números 22–24 mostra Deus impedindo a maldição sem que o povo soubesse.",
    "concept": "num-balaam-blessing-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u05-l03": {
  "learn": [
   {
    "title": "Sedução em Sitim",
    "body": "Acampado em Sitim, o povo começa a se prostituir com as mulheres de Moabe, que os convidam aos sacrifícios de seus deuses. Israel se une a Baal-Peor, e a ira do Senhor se acende. Mais tarde, Números 31 aponta que o conselho de Balaão esteve por trás desse episódio. O que Balaão não conseguiu com maldição, tentou por meio da sedução.",
    "points": [
     "O povo foi atraído ao culto de Baal-Peor",
     "A tentação veio por meio da sedução"
    ]
   },
   {
    "title": "A praga e o zelo de Finéias",
    "body": "Uma praga atinge o povo e mata vinte e quatro mil. Um israelita traz uma mulher midianita diante de Moisés e da comunidade que chorava à porta da tenda. Finéias, neto de Arão, toma uma lança e os mata, e a praga cessa. O texto o apresenta como zeloso pela honra de Deus, e recebe uma aliança de paz e de sacerdócio perpétuo.",
    "points": [
     "Finéias age com zelo pela honra de Deus",
     "A praga cessa e ele recebe uma aliança"
    ]
   },
   {
    "title": "Zelo que precisa de discernimento",
    "body": "A passagem é dura, e nem todo zelo humano é fiel a Deus. Aqui, o ato é narrado como resposta a uma afronta pública e à praga em curso, e é confirmado por Deus. O Novo Testamento recorda Peor como advertência (1 Coríntios 10:8). A lição não é aprovar violência, mas levar a sério a idolatria e a infidelidade à aliança.",
    "points": [
     "O Novo Testamento cita Peor como advertência",
     "O zelo exige discernimento, não violência fácil"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual era o problema de aliança em Números 25?",
    "options": [
     "O povo aderiu ao culto de Baal-Peor e à imoralidade",
     "O povo se recusou a pagar os dízimos aos levitas",
     "O povo quis voltar para o Egito e para a escravidão",
     "O povo desobedeceu às ordens de marcha dadas por Moisés"
    ],
    "explanation": "Números 25:1-3 diz que Israel se uniu a Baal-Peor com as filhas de Moabe.",
    "concept": "num-peor"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem agiu com zelo para fazer cessar a praga?",
    "options": [
     "Finéias, filho de Eleazar e neto de Arão",
     "Josué, filho de Num e auxiliar de Moisés",
     "Calebe, filho de Jefoné, da tribo de Judá",
     "Eleazar, o sumo sacerdote de Israel naquele tempo"
    ],
    "explanation": "Números 25:7-8 identifica Finéias, neto de Arão, como quem agiu.",
    "concept": "num-peor"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A praga em Peor matou",
    "after": "mil israelitas.",
    "options": [
     "vinte e quatro",
     "quinze",
     "quarenta e dois",
     "setenta"
    ],
    "explanation": "Números 25:9 informa que morreram vinte e quatro mil na praga.",
    "concept": "num-peor"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Deus concedeu a Finéias depois do seu zelo?",
    "options": [
     "Uma aliança de paz e de sacerdócio perpétuo",
     "Uma herança de terra maior que a das tribos",
     "O comando de todo o exército de Israel",
     "O lugar de Moisés como líder do povo"
    ],
    "explanation": "Números 25:12-13 promete a aliança de paz e sacerdócio perpétuo.",
    "concept": "num-peor-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Por que o Novo Testamento usa o episódio de Peor como advertência?",
    "options": [
     "Porque mostra o perigo de misturar o culto ao Senhor com a idolatria",
     "Porque prova que a lei de Moisés exigia violência contra todos os povos",
     "Porque ensina que o povo não era responsável por seus erros",
     "Porque defende que as pragas vêm sem motivo algum"
    ],
    "explanation": "1 Coríntios 10:8 cita Peor ao advertir contra a imoralidade e a idolatria.",
    "concept": "num-peor-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u05-l04": {
  "learn": [
   {
    "title": "O segundo censo",
    "body": "Depois da praga, Deus manda contar de novo o povo, agora a nova geração. O total é muito próximo ao do primeiro censo, e o texto observa que, entre os contados, não restava nenhum dos que Moisés e Arão haviam recenseado no Sinai, exceto Calebe e Josué. A palavra de juízo se cumpriu, e a promessa permanece com os filhos, prontos para a terra.",
    "points": [
     "Uma nova geração é contada",
     "Só Calebe e Josué restavam da anterior"
    ]
   },
   {
    "title": "As filhas de Zelofeade",
    "body": "Mala, Noa, Hogla, Milca e Tirza, filhas de Zelofeade, que não tivera filhos homens, pedem a Moisés uma herança entre os irmãos de seu pai, para que o nome não desaparecesse. Moisés leva o caso a Deus, que responde que elas falam com razão. Passa a haver lei para casos assim, e a terra é entendida como dom a ser preservado nas famílias.",
    "points": [
     "As filhas pedem herança e Deus lhes dá razão",
     "A terra é dom a ser guardado nas famílias"
    ]
   },
   {
    "title": "Josué é comissionado",
    "body": "Deus anuncia a Moisés que verá a terra de longe, mas não entrará, e Moisés pede um líder para que a congregação não fique como ovelhas sem pastor. Deus indica Josué, homem em quem há o Espírito. Moisés lhe impõe as mãos diante de Eleazar e da comunidade. A transição é pública e conduzida pelo próprio Deus.",
    "points": [
     "Moisés pede um pastor para o povo",
     "Josué é comissionado diante de todos"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem eram as filhas de Zelofeade?",
    "options": [
     "Mulheres que pediram herança por não haver filhos homens na família",
     "Sacerdotisas que serviam no tabernáculo de Deus",
     "Espiãs enviadas por Josué para observar Jericó",
     "Líderes de tribos que dividiram a terra de Canaã com Moisés e Josué"
    ],
    "explanation": "Números 27:1-4 apresenta as cinco filhas que pedem herança.",
    "concept": "num-inheritance-succession"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Como Moisés tratou o pedido das filhas de Zelofeade?",
    "options": [
     "Levou o caso diante do Senhor para uma decisão",
     "Rejeitou o pedido por não haver precedente algum",
     "Passou o caso aos anciãos para que votassem",
     "Adiou a resposta até o povo chegar à terra prometida"
    ],
    "explanation": "Números 27:5 diz que Moisés levou a causa diante do Senhor.",
    "concept": "num-inheritance-succession"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés pediu um líder para que o povo não fosse como ovelhas sem",
    "after": ".",
    "options": [
     "pastor",
     "rebanho",
     "campo",
     "abrigo"
    ],
    "explanation": "Números 27:17 pede um líder para que a congregação não fique como ovelhas sem pastor.",
    "concept": "num-inheritance-succession"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como Josué foi comissionado em Números 27?",
    "options": [
     "Com a imposição das mãos de Moisés diante de Eleazar e do povo",
     "Com a unção de óleo feita por Arão no monte Sinai, em segredo nesse caso",
     "Com a entrega do cajado de Moisés em segredo",
     "Com o voto das tribos reunidas em assembleia"
    ],
    "explanation": "Números 27:18-23 narra a imposição das mãos diante do sacerdote e da comunidade.",
    "concept": "num-inheritance-succession-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a decisão favorável às filhas de Zelofeade revela sobre a justiça de Deus?",
    "options": [
     "Que Deus ouve pedidos legítimos de quem tinha pouco poder no povo",
     "Que a herança passou a ser dividida igualmente entre todos os filhos e filhas",
     "Que a lei de Moisés podia ser mudada por pressão popular",
     "Que apenas as mulheres tinham direito à terra prometida"
    ],
    "explanation": "Números 27:7 afirma que as filhas falaram com razão, e Deus lhes concede a herança.",
    "concept": "num-inheritance-succession-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u06-l01": {
  "learn": [
   {
    "title": "O ritmo da adoração",
    "body": "Números 28–29 organiza o calendário de ofertas da comunidade: o holocausto diário, de manhã e à tarde, os sábados, o início de cada mês e as festas anuais da Páscoa, das Semanas e dos Tabernáculos. Cada celebração tem sua oferta definida, com animais, farinha, azeite e vinho. A adoração deixava de depender de impulsos e ganhava ritmo estável.",
    "points": [
     "Havia ofertas diárias, semanais e anuais",
     "O culto tinha ritmo estável"
    ]
   },
   {
    "title": "Antes de entrar na terra",
    "body": "Essas leis são ditas a uma geração prestes a entrar em Canaã, onde precisaria sustentar o culto sem o maná e sem a marcha. O calendário lembraria que a terra, a colheita e o tempo pertencem a Deus. Em meio ao trabalho agrícola, o povo era chamado a parar, oferecer e se alegrar diante dele.",
    "points": [
     "O culto sustentaria a vida na terra",
     "A terra e o tempo pertencem a Deus"
    ]
   },
   {
    "title": "Festas de alegria e de arrependimento",
    "body": "O sétimo mês concentra festas importantes: a Festa das Trombetas, o Dia da Expiação, com jejum e arrependimento, e a Festa dos Tabernáculos, de sete dias e muita alegria. Percebe-se uma sequência: aviso, purificação e celebração. O calendário ensina que a vida com Deus tem tempo para chorar o pecado e tempo para festejar o perdão.",
    "points": [
     "O sétimo mês traz trombetas, expiação e tabernáculos",
     "Há tempo para o arrependimento e para a festa"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que organizavam as ofertas regulares descritas em Números 28–29?",
    "options": [
     "O ritmo de adoração da comunidade ao longo do tempo",
     "A divisão da terra de Canaã entre as tribos",
     "A ordem de marcha dos clãs no deserto",
     "O pagamento de dívidas entre as famílias do povo de Israel"
    ],
    "explanation": "Números 28–29 organiza as ofertas diárias, semanais, mensais e anuais.",
    "concept": "num-offering-calendar"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quando era oferecido o holocausto diário?",
    "options": [
     "De manhã e à tarde, todos os dias",
     "Apenas no sábado, ao amanhecer",
     "No início de cada mês, na lua nova",
     "Uma vez por ano, no Dia da Expiação"
    ],
    "explanation": "Números 28:3-4 manda oferecer um cordeiro pela manhã e outro ao crepúsculo.",
    "concept": "num-offering-calendar"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O Dia da Expiação era marcado por jejum e",
    "after": "diante de Deus.",
    "options": [
     "arrependimento",
     "confraternização",
     "banquete",
     "música"
    ],
    "explanation": "Números 29:7 manda afligir a alma no Dia da Expiação.",
    "concept": "num-offering-calendar"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Para quem Números 28–29 foi ditado?",
    "options": [
     "Para a nova geração, prestes a entrar na terra",
     "Para os sacerdotes que já estavam em Canaã",
     "Para os estrangeiros que viviam no deserto",
     "Para os reis que governariam o povo de Israel"
    ],
    "explanation": "Números 28–29 vem no contexto da preparação para a entrada em Canaã.",
    "concept": "num-offering-calendar-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o calendário de ofertas ensina sobre a relação entre trabalho e adoração?",
    "options": [
     "Que a vida diária deve ser interrompida e orientada pela adoração",
     "Que a adoração só vale quando todo o trabalho estiver terminado e guardado",
     "Que a oferta substitui o cuidado com os pobres do povo",
     "Que a adoração é opcional para quem já tem terra"
    ],
    "explanation": "Números 28–29 coloca ofertas regulares no ritmo da vida agrícola do povo.",
    "concept": "num-offering-calendar-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u06-l02": {
  "learn": [
   {
    "title": "A palavra empenhada",
    "body": "Números 30 abre dizendo que, se alguém fizer um voto ao Senhor ou um juramento, não violará a sua palavra; fará tudo que prometeu. Numa cultura em que votos eram comuns, o capítulo trata a fala como compromisso sério. Quem fala diante de Deus assume uma dívida, e a honestidade das palavras faz parte da santidade do povo.",
    "points": [
     "Votos são compromissos sérios",
     "A fala honesta faz parte da santidade"
    ]
   },
   {
    "title": "Votos de mulheres e dependência",
    "body": "O capítulo trata de votos feitos por filhas ainda na casa do pai e por esposas, e permite que o pai ou o marido os anulem no dia em que os ouvem. Já a viúva e a divorciada, que não dependiam de ninguém, ficam obrigadas aos seus votos. A lei reflete a estrutura familiar antiga, protegendo a unidade da casa e a responsabilidade do chefe.",
    "points": [
     "A lei considera a estrutura familiar da época",
     "Viúvas e divorciadas respondiam por si"
    ]
   },
   {
    "title": "Responsabilidade de quem ouve",
    "body": "O pai ou marido que ouvia o voto e se calava confirmava a obrigação; se o anulasse depois, levava a culpa. O texto insiste em que há responsabilidade ao ouvir e calar. Não basta falar; também quem tem autoridade deve agir com clareza e boa-fé. A moral bíblica valoriza a palavra dita e a palavra ouvida.",
    "points": [
     "O silêncio também comprometia",
     "Autoridade exige clareza e boa-fé"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual é o princípio que abre Números 30?",
    "options": [
     "A palavra empenhada diante de Deus deve ser cumprida",
     "A palavra dita sob pressão pode ser desfeita depois nesse caso",
     "A palavra do sacerdote vale mais que a do povo",
     "A palavra escrita tem mais peso que a falada"
    ],
    "explanation": "Números 30:2 diz que quem faz voto não violará a sua palavra.",
    "concept": "num-vows"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem ficava obrigada aos próprios votos, sem anulação pela família?",
    "options": [
     "A viúva e a divorciada",
     "A filha solteira que morava com o pai",
     "A esposa que vivia com o marido",
     "A jovem que ainda não havia se casado"
    ],
    "explanation": "Números 30:9 diz que o voto da viúva e da divorciada permanece.",
    "concept": "num-vows"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Quem faz um voto ao Senhor não violará a sua",
    "after": ".",
    "options": [
     "palavra",
     "casa",
     "promessas",
     "tenda"
    ],
    "explanation": "Números 30:2 manda não violar a palavra.",
    "concept": "num-vows"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que acontecia se o pai ouvisse o voto da filha e se calasse?",
    "options": [
     "O voto ficava confirmado e a filha devia cumpri-lo",
     "O voto era automaticamente anulado pela lei",
     "O pai devia pagar uma multa ao sacerdote",
     "A filha era obrigada a recomeçar o voto no outro dia"
    ],
    "explanation": "Números 30:4 diz que, se o pai se calar, os votos da filha permanecerão.",
    "concept": "num-vows-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que Números 30 ensina sobre a seriedade da palavra dada?",
    "options": [
     "Que prometer a Deus e aos outros cria obrigações que não se tratam com leviandade",
     "Que as promessas só valem quando escritas num documento diante de testemunhas fiéis",
     "Que os votos dependiam sempre da aprovação de terceiros",
     "Que as promessas feitas a Deus podem ser esquecidas"
    ],
    "explanation": "Números 30 insiste em que a palavra empenhada ao Senhor obriga quem a profere.",
    "concept": "num-vows-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u06-l03": {
  "learn": [
   {
    "title": "Vingança contra Midiã",
    "body": "Em Números 31, Deus manda Moisés vingar Israel dos midianitas, ligados ao episódio de Peor, antes de ele ser recolhido ao seu povo. Mil homens de cada tribo, com Finéias, vão à guerra. O texto também registra que Balaão foi morto na campanha. A passagem é dura e deve ser lida no contexto do juízo contra a sedução idólatra, não como modelo de violência para hoje.",
    "points": [
     "A guerra responde à sedução de Peor",
     "Balaão morre na campanha"
    ]
   },
   {
    "title": "Purificação e partilha",
    "body": "Depois da batalha, os soldados e os despojos passam por purificação fora do acampamento, e o espólio é dividido entre os combatentes e o povo, com parte para o Senhor e para os levitas. O texto registra que nenhum soldado de Israel morreu, e as autoridades trazem uma oferta de gratidão. A guerra não é banalizada: exige purificação e gratidão.",
    "points": [
     "A guerra pedia purificação",
     "Parte do espólio ia para o Senhor"
    ]
   },
   {
    "title": "Rúben, Gade e meia tribo de Manassés",
    "body": "As tribos de Rúben e Gade, ricas em rebanhos, pedem para se estabelecer a leste do Jordão. Moisés se irrita, lembrando o pecado dos espias, mas aceita o compromisso: armados, lutarão ao lado das outras tribos até que todas recebam herança. Só depois voltariam. O acordo une interesse próprio e solidariedade com o povo.",
    "points": [
     "As tribos orientais queriam ficar a leste",
     "Prometeram lutar com as demais antes"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que compromisso as tribos de Rúben e Gade assumiram com Moisés?",
    "options": [
     "Lutar com as demais tribos até que todas recebessem herança",
     "Pagar um tributo anual às tribos do lado oeste",
     "Entregar os seus rebanhos aos levitas de Israel",
     "Esperar que o povo tomasse a terra antes de qualquer avanço"
    ],
    "explanation": "Números 32:20-22 registra o compromisso de lutar antes de voltar.",
    "concept": "num-war-east-tribes"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que Moisés se irritou com o pedido inicial dessas tribos?",
    "options": [
     "Temia que repetissem o desânimo que fez a geração anterior recuar",
     "Achava a terra a leste pobre demais para os seus rebanhos e para as famílias",
     "Queria que as tribos permanecessem junto do tabernáculo",
     "Não confiava nos líderes que fizeram o pedido a ele"
    ],
    "explanation": "Números 32:6-9 compara o pedido ao pecado dos espias.",
    "concept": "num-war-east-tribes"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os soldados voltaram da guerra e passaram por",
    "after": "fora do acampamento.",
    "options": [
     "purificação",
     "comemoração",
     "contagem",
     "descanso"
    ],
    "explanation": "Números 31:19-24 manda purificar soldados e despojos.",
    "concept": "num-war-east-tribes"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Números 31 mostra sobre o fim de Balaão?",
    "options": [
     "Foi morto à espada na campanha contra Midiã",
     "Voltou para a sua terra e viveu em paz",
     "Tornou-se conselheiro do exército de Israel",
     "Foi engolido pela terra como Corá e os seus"
    ],
    "explanation": "Números 31:8 registra que Balaão foi morto à espada.",
    "concept": "num-war-east-tribes-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o acordo com as tribos do leste ensina sobre interesse próprio e solidariedade?",
    "options": [
     "Que cuidar do próprio lugar não dispensa ajudar os irmãos em sua conquista",
     "Que cada tribo devia buscar apenas o seu proveito",
     "Que a solidariedade só é exigida em tempo de paz",
     "Que as terras a leste eram melhores e mais férteis que as de Canaã e do Jordão"
    ],
    "explanation": "Números 32:20-27 condiciona a permanência a leste à luta junto aos irmãos.",
    "concept": "num-war-east-tribes-2",
    "difficulty": "hard"
   }
  ]
 },
 "numbers-u06-l04": {
  "learn": [
   {
    "title": "O diário da viagem",
    "body": "Números 33 lista as paradas do povo do Egito até as planícies de Moabe, quarenta e duas estações. Moisés escreve a lista por ordem do Senhor. Ela é uma memória da fidelidade de Deus em cada etapa, boas e más. O povo que ouviu da boca de Deus essa lista aprendia a olhar para o passado como história de cuidado, e não apenas de derrotas.",
    "points": [
     "A lista é memória do cuidado de Deus",
     "Cada parada fazia parte do plano"
    ]
   },
   {
    "title": "Fronteiras e cuidado com o futuro",
    "body": "Deus descreve os limites da terra e nomeia os homens que a repartirão: Eleazar, Josué e um chefe de cada tribo. Manda que os levitas recebam quarenta e oito cidades, com pastagens, distribuídas pelo território das outras tribos. Assim, os levitas ficam espalhados e servem como presença espiritual por toda a terra, sem terem uma região só deles.",
    "points": [
     "Os levitas recebem cidades em todas as tribos",
     "A terra é repartida com ordem e justiça"
    ]
   },
   {
    "title": "Cidades de refúgio",
    "body": "Seis cidades de refúgio protegiam quem causara uma morte sem intenção. O acusado devia ser julgado pela comunidade e, se inocente de homicídio, ficava na cidade até a morte do sumo sacerdote. Assim se evitava a vingança de sangue precipitada. O capítulo também diz que o assassino deliberado devia morrer, e que a terra é contaminada pelo sangue derramado.",
    "points": [
     "O refúgio protege quem matou sem intenção",
     "A vida humana é tratada com gravidade"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual era a função das cidades de refúgio?",
    "options": [
     "Proteger quem causou morte acidental até o julgamento",
     "Abrigar os levitas durante as festas de peregrinação",
     "Guardar os tesouros que o povo recolhia no templo",
     "Servir de quartel para os soldados de cada tribo"
    ],
    "explanation": "Números 35:11-12 define o refúgio para quem matou sem intenção.",
    "concept": "num-land-justice"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quantas cidades de refúgio seriam estabelecidas?",
    "options": [
     "Seis, três de cada lado do Jordão",
     "Doze, uma para cada tribo de Israel",
     "Quarenta e oito, todas elas dos levitas",
     "Três, todas dentro do território de Judá"
    ],
    "explanation": "Números 35:13-14 manda separar seis cidades de refúgio.",
    "concept": "num-land-justice"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés registrou as paradas da viagem, do Egito até as planícies de",
    "after": ".",
    "options": [
     "Moabe",
     "Edom",
     "Gósen",
     "Sinai"
    ],
    "explanation": "Números 33:48 menciona as planícies de Moabe como fim da lista.",
    "concept": "num-land-justice"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Quem repartiria a terra entre as tribos, conforme Números 34?",
    "options": [
     "Eleazar, Josué e um chefe de cada tribo",
     "Moisés e Arão, com os setenta anciãos de Israel",
     "Os levitas, por sorteio feito no tabernáculo",
     "Os chefes das tribos de Rúben e Gade"
    ],
    "explanation": "Números 34:17-18 nomeia Eleazar, Josué e um chefe de cada tribo.",
    "concept": "num-land-justice-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a lei das cidades de refúgio mostra sobre a justiça de Deus?",
    "options": [
     "Que ela une proteção do inocente e seriedade diante da vida tirada",
     "Que a justiça de Deus ignora a intenção de quem comete o ato violento",
     "Que a vingança de sangue era direito de qualquer família",
     "Que um homicida deliberado também podia ficar protegido"
    ],
    "explanation": "Números 35 distingue a morte acidental da deliberada e protege com processo justo.",
    "concept": "num-land-justice-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u01-l01": {
  "learn": [
   {
    "title": "Discursos de despedida",
    "body": "Deuteronômio traz os discursos de Moisés nas planícies de Moabe, ao lado do Jordão, perto do fim da vida. Fala a uma nova geração, a que não estava adulta no Sinai, e recorda a história para que ela escolha a aliança por si mesma. O nome significa segunda lei, mas o livro é menos um novo código e mais uma exortação pastoral.",
    "points": [
     "Moisés fala em Moabe, antes de entrar na terra",
     "O livro é exortação sobre a aliança"
    ]
   },
   {
    "title": "Quando o fardo vira ressentimento",
    "body": "Moisés lembra que já não podia carregar sozinho o povo, e que por isso foram escolhidos chefes e juízes, com a ordem de julgar com imparcialidade, ouvindo o pequeno como o grande. A justiça é cuidada desde o início da viagem. Depois, em Cades, o povo recusa subir, murmura nas tendas e diz que o Senhor os odeia e os tirou do Egito para entregá-los aos amorreus.",
    "points": [
     "Juízes imparciais foram nomeados",
     "O povo leu o livramento como ódio de Deus"
    ]
   },
   {
    "title": "Medo que desmente a memória",
    "body": "Moisés lembra que Deus os carregou como um pai carrega o filho, por todo o caminho. Mesmo assim, o povo não confiou. O medo reescreveu a história: o Deus que libertou passou a ser visto como inimigo. A lição vale ainda hoje: sob pressão, é fácil esquecer o cuidado já vivido e interpretar o presente como abandono.",
    "points": [
     "Deus os carregou como um pai ao filho",
     "A pressão distorce a memória do cuidado"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Moisés descreve o cuidado de Deus durante a viagem pelo deserto?",
    "options": [
     "Como um pai que carrega o seu filho por todo o caminho",
     "Como um pastor que guia as ovelhas pelas pastagens verdes",
     "Como um general que conduz o exército pela batalha firme",
     "Como um mestre que corrige o aluno com vara de ferro"
    ],
    "explanation": "Deuteronômio 1:31 compara o cuidado de Deus ao de um pai que carrega o filho.",
    "concept": "deut-kadesh-memory"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Que orientação os juízes nomeados por Moisés receberam?",
    "options": [
     "Julgar sem parcialidade, ouvindo tanto o pequeno quanto o grande",
     "Favorecer os que fossem da própria tribo e da própria família",
     "Decidir depressa para não perder tempo com os casos difíceis",
     "Julgar apenas as questões que envolvessem os sacerdotes e levitas"
    ],
    "explanation": "Deuteronômio 1:16-17 manda não fazer acepção de pessoas no julgamento.",
    "concept": "deut-kadesh-memory"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Em Cades, o povo disse que o Senhor os tirara do Egito por",
    "after": "deles.",
    "options": [
     "ódio",
     "amor",
     "medo",
     "ciúme"
    ],
    "explanation": "Deuteronômio 1:27 registra a acusação de que Deus os odiava.",
    "concept": "deut-kadesh-memory"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Para quem Moisés fala principalmente nos discursos de Deuteronômio?",
    "options": [
     "Para a nova geração que estava prestes a entrar em Canaã",
     "Para os sacerdotes que cuidariam do tabernáculo em Canaã",
     "Para os estrangeiros que viviam entre o povo de Israel",
     "Para os reis que governariam Israel depois dele"
    ],
    "explanation": "Deuteronômio 1:1-5 situa os discursos em Moabe, diante de quem entraria na terra.",
    "concept": "deut-kadesh-memory-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a recordação de Cades mostra sobre como o medo age sobre a memória?",
    "options": [
     "Que o medo pode transformar o cuidado recebido em suspeita contra Deus",
     "Que o medo ajuda a lembrar com clareza todos os favores recebidos de Deus no deserto",
     "Que o medo só atinge quem nunca viu os milagres do Egito",
     "Que o medo é a prova de que a promessa era falsa"
    ],
    "explanation": "Deuteronômio 1:27 mostra o povo lendo o livramento do Egito como ódio de Deus.",
    "concept": "deut-kadesh-memory-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u01-l02": {
  "learn": [
   {
    "title": "Voltas pelo deserto",
    "body": "Moisés recorda que o povo rodeou o monte Seir por muito tempo, até que Deus mandou virar-se para o norte. Os trinta e oito anos desde Cades-Barneia foram um tempo de morte da geração incrédula. Ele diz que, durante esse tempo, nada lhes faltou: o Senhor abençoou toda obra de suas mãos e sabia de sua caminhada pelo grande deserto.",
    "points": [
     "O deserto foi tempo de espera e de provisão",
     "Nada faltou ao povo naquele tempo"
    ]
   },
   {
    "title": "Edom, Moabe e Amom",
    "body": "Israel é mandado a não provocar Edom, descendente de Esaú, nem Moabe e Amom, descendentes de Ló. Deus lhes dera essas terras como herança, e Israel só pagaria por alimento e água. Surpreende que o Senhor conduza também outras nações, como fez com os filisteus e os amorreus. A história é maior do que a de Israel.",
    "points": [
     "Edom, Moabe e Amom tinham terra dada por Deus",
     "Deus conduz a história de outras nações"
    ]
   },
   {
    "title": "Sihom e a guerra dada por Deus",
    "body": "Contra Sihom, rei de Hesbom, a atitude muda: Deus endureceu o seu espírito, e Israel é mandado a tomar a terra. Moisés mostra que o povo ofereceu paz com palavras, mas o rei recusou. A guerra aparece como juízo de Deus no tempo certo, e não como direito natural de Israel de tomar qualquer terra.",
    "points": [
     "Israel ofereceu paz, e Sihom recusou",
     "A guerra é descrita como juízo de Deus"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Por que Israel não devia disputar a terra de Edom?",
    "options": [
     "Porque Deus a havia dado como herança aos descendentes de Esaú",
     "Porque os edomitas eram aliados militares de Israel antigamente",
     "Porque a terra de Edom era muito pobre para o povo hebreu",
     "Porque Moisés temia o poder do exército edomita naquele tempo"
    ],
    "explanation": "Deuteronômio 2:5 diz que Deus deu o monte Seir a Esaú por herança.",
    "concept": "deut-nations-boundaries"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Israel deveria fazer para obter alimento e água dos edomitas?",
    "options": [
     "Comprá-los pagando com dinheiro, sem tomá-los à força",
     "Pedir como esmola e esperar que lhes dessem de graça de modo geral",
     "Tomá-los à força, pois eram de um povo parente",
     "Esperar que o maná fosse suficiente para o caminho"
    ],
    "explanation": "Deuteronômio 2:6 manda comprar alimento e água com dinheiro.",
    "concept": "deut-nations-boundaries"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Durante os anos no deserto, ao povo não faltou",
    "after": ".",
    "options": [
     "nada",
     "pão",
     "água",
     "paz"
    ],
    "explanation": "Deuteronômio 2:7 diz que nada lhes faltou durante a caminhada.",
    "concept": "deut-nations-boundaries"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Deuteronômio 2 mostra sobre a ação de Deus além de Israel?",
    "options": [
     "Que ele também dá terras e conduz a história de outros povos",
     "Que ele só se interessa pela história do povo de Israel",
     "Que os outros povos são instrumentos sem valor próprio algum",
     "Que as nações vizinhas viviam sem qualquer ordem divina"
    ],
    "explanation": "Deuteronômio 2:5,9,19,22 mostra Deus dando terras a Edom, Moabe, Amom e outros.",
    "concept": "deut-nations-boundaries-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a diferença entre Edom e Sihom ensina sobre a conquista da terra?",
    "options": [
     "Que Israel só avança onde Deus manda, e não onde quer",
     "Que Israel podia tomar a terra de qualquer povo vizinho",
     "Que a guerra era escolha pessoal de cada tribo de Israel",
     "Que a força militar dava a Israel o direito sobre a terra"
    ],
    "explanation": "Deuteronômio 2:5,24 distingue as terras que Israel não devia tomar das que Deus entregava.",
    "concept": "deut-nations-boundaries-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u01-l03": {
  "learn": [
   {
    "title": "Basã e as terras do leste",
    "body": "Moisés lembra a vitória sobre Ogue, rei de Basã, gigante cuja cama de ferro media quatro metros. Todas as sessenta cidades fortificadas foram tomadas. Esses territórios, a leste do Jordão, foram dados a Rúben, Gade e à meia tribo de Manassés. O relato mostra a fidelidade de Deus em cumprir o que prometera, e prepara o povo para o desafio do outro lado.",
    "points": [
     "Basã foi vencida com a ajuda de Deus",
     "As terras do leste foram repartidas"
    ]
   },
   {
    "title": "O pedido negado a Moisés",
    "body": "Moisés conta que suplicou ao Senhor para atravessar e ver a boa terra. Deus não atendeu, por causa do povo, e mandou que ele parasse de falar sobre o assunto. Moisés pôde apenas contemplar a terra do cume do Pisga. A dor é real, e o texto não suaviza: uma oração sincera pode receber um não, e mesmo assim Deus continua a guiar.",
    "points": [
     "Deus disse não ao pedido de Moisés",
     "Moisés viu a terra do monte Pisga"
    ]
   },
   {
    "title": "Josué, encorajado e preparado",
    "body": "Deus manda Moisés encorajar e fortalecer Josué, pois ele atravessaria à frente do povo. Moisés não termina amargurado, mas investe no sucessor. A liderança fiel inclui preparar quem vem depois. A obra de Deus não depende de uma pessoa só, e o seu fim para Moisés não impede a continuidade da promessa para o povo.",
    "points": [
     "Moisés prepara Josué para o futuro",
     "A obra de Deus continua além de um líder"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Deus mandou Moisés fazer em relação a Josué?",
    "options": [
     "Encorajá-lo e fortalecê-lo, pois ele conduziria o povo",
     "Entregar-lhe o cajado e retirar-se para o deserto de Zim",
     "Esperar que o povo o escolhesse como seu novo chefe",
     "Ensiná-lo a lutar contra os reis das cidades fortes"
    ],
    "explanation": "Deuteronômio 3:28 manda encorajar e fortalecer Josué.",
    "concept": "deut-moses-transition"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "De onde Moisés pôde ver a terra de Canaã?",
    "options": [
     "Do cume do monte Pisga, olhando em todas as direções",
     "Da margem do rio Jordão, sem atravessar a água",
     "Das muralhas de Jericó, depois de a cidade ser conquistada por Josué",
     "Da tenda do encontro, no centro do acampamento"
    ],
    "explanation": "Deuteronômio 3:27 manda subir ao cume do Pisga e contemplar a terra.",
    "concept": "deut-moses-transition"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés pediu para atravessar o Jordão e ver a boa",
    "after": ".",
    "options": [
     "terra",
     "casa",
     "cidade",
     "vitória"
    ],
    "explanation": "Deuteronômio 3:25 registra o pedido de ver a boa terra além do Jordão.",
    "concept": "deut-moses-transition"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que a vitória sobre Ogue, rei de Basã, mostra no relato?",
    "options": [
     "A fidelidade de Deus ao dar as vitórias que prometera",
     "A força superior do exército de Israel sobre os povos",
     "A habilidade militar de Moisés na batalha contra gigantes",
     "A necessidade de fazer paz com todos os reis do leste"
    ],
    "explanation": "Deuteronômio 3:1-3 diz que Deus entregou Ogue e todo o seu povo nas mãos de Israel.",
    "concept": "deut-moses-transition-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a reação de Moisés ao ouvir o não de Deus ensina sobre a liderança?",
    "options": [
     "Que um líder fiel investe no sucessor, mesmo com seus planos frustrados",
     "Que um líder deve insistir até que Deus mude de decisão",
     "Que um líder deve abandonar o povo e deixar a obra quando receber um não",
     "Que um líder só vale enquanto estiver no comando do povo"
    ],
    "explanation": "Deuteronômio 3:26-28 mostra Moisés aceitando o não e preparando Josué.",
    "concept": "deut-moses-transition-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u01-l04": {
  "learn": [
   {
    "title": "Ouve e põe em prática",
    "body": "Moisés abre o capítulo 4 com um chamado: ouvir os estatutos para praticá-los e viver. Proíbe acrescentar ou tirar algo da palavra de Deus. A lei não é fardo alheio, mas dom para viver na terra. Ele lembra o episódio de Baal-Peor, em que os que seguiram o ídolo foram destruídos, enquanto os que se apegaram ao Senhor continuavam vivos.",
    "points": [
     "Obedecer é caminho de vida na terra",
     "Baal-Peor serve de advertência"
    ]
   },
   {
    "title": "Nenhuma imagem no Sinai",
    "body": "No Sinai, Israel ouviu a voz de Deus no meio do fogo, mas não viu forma alguma. Por isso é proibido fazer imagens de qualquer criatura para adorar. Deus é fogo consumidor e Deus zeloso, que não aceita rivais. A adoração verdadeira se baseia na palavra ouvida, e não em figuras que o povo construa.",
    "points": [
     "No Sinai, ouviram a voz e não viram forma",
     "Deus zeloso não aceita imagens como rivais"
    ]
   },
   {
    "title": "Uma nação sábia e próxima",
    "body": "Se Israel guardar os estatutos, as nações dirão: certamente este grande povo é gente sábia e inteligente. Moisés pergunta que nação tem deuses tão perto como o Senhor está perto sempre que o invocam, e leis tão justas. A obediência de Israel seria um testemunho público, e o povo seria vitrine da sabedoria de Deus diante do mundo.",
    "points": [
     "A obediência é testemunho diante das nações",
     "Deus está perto de quem o invoca"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que as nações reconheceriam ao ver Israel praticando as leis?",
    "options": [
     "Que Israel era um povo sábio e inteligente",
     "Que Israel era o povo mais forte da terra",
     "Que Israel tinha o maior exército de todos",
     "Que Israel era o povo mais rico entre os povos"
    ],
    "explanation": "Deuteronômio 4:6 diz que as nações dirão: gente sábia e inteligente.",
    "concept": "deut-torah-witness"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que Israel não viu forma alguma de Deus no Sinai?",
    "options": [
     "Porque Deus falou do meio do fogo, e não apareceu em figura",
     "Porque o povo ficou longe do monte e não viu nada",
     "Porque uma nuvem escura cobria todo o acampamento",
     "Porque Deus mostrou apenas o seu rosto a Moisés no alto do monte Sinai"
    ],
    "explanation": "Deuteronômio 4:12 diz que ouviram a voz, mas não viram forma alguma.",
    "concept": "deut-torah-witness"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O Senhor, nosso Deus, é fogo",
    "after": "e Deus zeloso.",
    "options": [
     "consumidor",
     "vingativo",
     "ardente",
     "purificador"
    ],
    "explanation": "Deuteronômio 4:24 chama Deus de fogo consumidor e Deus zeloso.",
    "concept": "deut-torah-witness"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Moisés diz sobre acrescentar ou tirar algo da palavra de Deus?",
    "options": [
     "Que não se deve acrescentar nem tirar nada do que ele ordenou",
     "Que se pode acrescentar novas regras sempre que elas ajudem o povo a obedecer",
     "Que se pode tirar as regras mais difíceis de cumprir",
     "Que só os sacerdotes podem alterar os mandamentos"
    ],
    "explanation": "Deuteronômio 4:2 proíbe acrescentar e tirar algo do que Moisés ordena.",
    "concept": "deut-torah-witness-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que significa dizer que a obediência de Israel serviria de testemunho às nações?",
    "options": [
     "Que o modo de viver do povo mostraria a sabedoria e a proximidade de Deus",
     "Que Israel devia se isolar completamente das outras nações",
     "Que Israel devia conquistar as nações com leis mais duras",
     "Que as nações seriam salvas apenas por seguirem em detalhe a lei dada a Israel"
    ],
    "explanation": "Deuteronômio 4:6-8 liga a obediência de Israel à admiração das nações.",
    "concept": "deut-torah-witness-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u02-l01": {
  "learn": [
   {
    "title": "Uma aliança com os vivos",
    "body": "Moisés começa dizendo que o Senhor fez a aliança não com os pais, mas conosco, os que hoje estamos aqui vivos. A geração presente não é espectadora de uma história antiga: é parte dela. O Decálogo é repetido, com pequenas variações em relação a Êxodo 20, e recebe o tom pastoral de um pai que fala aos filhos.",
    "points": [
     "A aliança é renovada com a geração presente",
     "O Decálogo é repetido com tom pastoral"
    ]
   },
   {
    "title": "O sábado e a memória",
    "body": "Em Êxodo, o sábado lembra a criação; em Deuteronômio, lembra a escravidão e o livramento do Egito. Moisés insiste que o descanso alcança servos, estrangeiros e até os animais. Quem já foi escravo não deve tratar os outros como máquinas. O sábado é, assim, memória de graça e prática de justiça social.",
    "points": [
     "O sábado lembra a libertação do Egito",
     "O descanso alcança todos, até os servos"
    ]
   },
   {
    "title": "O Decálogo como resumo",
    "body": "Os dez mandamentos começam com a identidade de quem fala: Eu sou o Senhor teu Deus, que te tirei da terra do Egito. A obediência responde a uma libertação já dada. O povo, com medo do fogo, pede que Moisés fale por eles, e Deus aprova. Moisés então vai receber o restante das leis para ensiná-las ao povo na terra.",
    "points": [
     "A lei começa com a graça do livramento",
     "Moisés será o mediador das demais leis"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que razão Deuteronômio 5 dá para guardar o sábado?",
    "options": [
     "A lembrança de que Israel foi escravo e foi libertado",
     "A lembrança de que Deus descansou ao criar o mundo",
     "A lembrança de que o maná não caía no sétimo dia",
     "A lembrança de que o templo seria construído em Jerusalém"
    ],
    "explanation": "Deuteronômio 5:15 liga o sábado à memória da escravidão no Egito.",
    "concept": "deut-ten-words"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem Moisés diz que fez a aliança com o Senhor no Horebe?",
    "options": [
     "Os que estavam vivos naquele momento diante dele",
     "Apenas os pais que já haviam morrido no deserto antes da chegada a Moabe",
     "Somente os levitas e os sacerdotes de Israel",
     "Os chefes das tribos que subiram ao monte"
    ],
    "explanation": "Deuteronômio 5:3 diz que a aliança foi feita com os que estão hoje aqui vivos.",
    "concept": "deut-ten-words"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O sábado também dava descanso aos servos e aos",
    "after": ".",
    "options": [
     "estrangeiros",
     "governadores",
     "profetas",
     "soldados"
    ],
    "explanation": "Deuteronômio 5:14 inclui o estrangeiro entre os que descansam no sábado.",
    "concept": "deut-ten-words"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como os Dez Mandamentos começam em Deuteronômio 5?",
    "options": [
     "Com a lembrança de que o Senhor libertou Israel do Egito",
     "Com a ordem de adorar apenas a Deus sem exceção",
     "Com a ordem de honrar pai e mãe antes de tudo",
     "Com a promessa de dar a terra aos filhos de Israel depois da conquista"
    ],
    "explanation": "Deuteronômio 5:6 começa lembrando que o Senhor tirou Israel do Egito.",
    "concept": "deut-ten-words-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a ligação entre o sábado e a libertação ensina sobre o descanso?",
    "options": [
     "Que o descanso é dom de graça e deve alcançar também quem trabalha para nós",
     "Que o descanso é um privilégio apenas dos israelitas livres, e não dos servos de casa",
     "Que o descanso é só uma regra cerimonial do povo",
     "Que o descanso é recompensa por quem trabalha mais"
    ],
    "explanation": "Deuteronômio 5:14-15 estende o descanso aos servos por causa da memória da escravidão.",
    "concept": "deut-ten-words-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u02-l02": {
  "learn": [
   {
    "title": "O credo de Israel",
    "body": "Ouve, Israel: o Senhor nosso Deus é o único Senhor. Esse versículo, o Shemá, é a confissão central da fé judaica até hoje. Pode ser traduzido de modos diferentes, como o Senhor é um ou o Senhor, só o Senhor, mas a ideia é a mesma: lealdade exclusiva. Jesus o chamou de maior mandamento, em Marcos 12.",
    "points": [
     "O Shemá confessa um só Senhor",
     "Jesus o citou como o maior mandamento"
    ]
   },
   {
    "title": "Amar com tudo",
    "body": "Amarás o Senhor de todo o coração, de toda a alma e de toda a força. O amor aqui não é só sentimento, mas lealdade total, que inclui pensamento, vontade e ação. Na linguagem das alianças antigas, amar era ser fiel ao senhor da aliança. Por isso, o amor a Deus se expressa em guardar suas palavras e viver de acordo com elas.",
    "points": [
     "O amor é lealdade com a pessoa inteira",
     "Amar inclui obedecer à palavra"
    ]
   },
   {
    "title": "Palavras no coração e em casa",
    "body": "As palavras de Deus deviam estar no coração antes de serem ensinadas aos filhos. Falar delas em casa, no caminho, ao deitar e ao levantar fazia da fé uma conversa do dia a dia. Atar nas mãos e escrever nos batentes são imagens de uma vida em que a palavra rege o fazer e o lugar onde se mora.",
    "points": [
     "A palavra começa no coração do pai e da mãe",
     "A fé se ensina na rotina da casa"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Onde as palavras deviam estar antes de serem ensinadas aos filhos?",
    "options": [
     "No coração de quem ensina, antes de qualquer outro lugar",
     "Nos livros guardados pelos sacerdotes no tabernáculo, longe dos olhos do povo",
     "Nas pedras colocadas na entrada de cada cidade",
     "Na memória dos anciãos reunidos nos portões"
    ],
    "explanation": "Deuteronômio 6:6 diz que as palavras estarão no coração.",
    "concept": "deut-shema"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Como Deuteronômio 6 mostra que a fé deve ser ensinada aos filhos?",
    "options": [
     "No cotidiano, ao andar, ao deitar e ao levantar",
     "Apenas nas festas anuais celebradas em Jerusalém",
     "Somente por meio de sacrifícios feitos no altar",
     "Por meio de escolas mantidas pelos levitas em cada cidade"
    ],
    "explanation": "Deuteronômio 6:7 manda falar das palavras em casa, no caminho, ao deitar e ao levantar.",
    "concept": "deut-shema"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Ouve, Israel: o Senhor nosso Deus é o",
    "after": "Senhor.",
    "options": [
     "único",
     "grande",
     "mesmo",
     "santo"
    ],
    "explanation": "Deuteronômio 6:4 afirma que o Senhor é o único Senhor.",
    "concept": "deut-shema"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Jesus disse sobre o Shemá, segundo Marcos 12?",
    "options": [
     "Que é o maior e o primeiro mandamento da lei",
     "Que é um mandamento válido apenas para os judeus",
     "Que é um costume que já não faz diferença alguma",
     "Que é menor do que o mandamento do sábado"
    ],
    "explanation": "Marcos 12:29-30 cita o Shemá como o primeiro mandamento.",
    "concept": "deut-shema-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que significa amar a Deus de todo o coração, alma e força?",
    "options": [
     "Entregar a Deus a vida inteira, e não apenas uma parte dela",
     "Sentir emoções fortes quando se pensa em Deus",
     "Cumprir somente as regras mais importantes da lei",
     "Separar uma parte da vida para Deus e deixar outra parte reservada para si mesmo"
    ],
    "explanation": "Deuteronômio 6:5 pede lealdade que envolve toda a pessoa.",
    "concept": "deut-shema-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u02-l03": {
  "learn": [
   {
    "title": "Povo santo, não por mérito",
    "body": "Deus manda destruir as nações de Canaã como juízo e proíbe alianças e casamentos com elas, para que não desviem o coração de Israel. O motivo dado para a escolha de Israel é surpreendente: não por serem mais numerosos, mas porque o Senhor os amou e guardou o juramento feito aos pais. A eleição é graça, sem base no valor do povo.",
    "points": [
     "Israel foi escolhido por amor, não por mérito",
     "O juramento aos pais sustenta a eleição"
    ]
   },
   {
    "title": "Cuidado com o orgulho",
    "body": "No capítulo 8, Moisés lembra que Deus humilhou o povo no deserto e o sustentou com o maná, para ensiná-lo que nem só de pão vive o homem, mas de tudo que procede da boca do Senhor. Na prosperidade, o perigo é dizer: a minha força me deu esta riqueza. A lembrança do deserto protege do orgulho.",
    "points": [
     "O deserto ensinou a depender de Deus",
     "A prosperidade pode gerar esquecimento"
    ]
   },
   {
    "title": "Povo de dura cerviz",
    "body": "O capítulo 9 repete que a vitória sobre os povos de Canaã não vem da justiça de Israel, mas da maldade dessas nações e da promessa de Deus. Moisés recorda o bezerro de ouro, a quebra das tábuas e a sua intercessão por quarenta dias. A aliança não se mantém por mérito, mas pela fidelidade de Deus e pela mediação.",
    "points": [
     "A terra não vem da justiça de Israel",
     "O bezerro de ouro mostra a dureza do povo"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Por que Deus escolheu Israel, segundo Deuteronômio 7?",
    "options": [
     "Por amor e por fidelidade ao juramento feito aos pais",
     "Por ser o povo mais numeroso e mais forte do mundo",
     "Por ser o mais obediente dentre todos os povos antigos",
     "Por ter conquistado o favor de Deus nas guerras"
    ],
    "explanation": "Deuteronômio 7:7-8 diz que Deus os amou e guardou o juramento aos pais.",
    "concept": "deut-gracious-election"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Deus quis ensinar a Israel ao dar o maná no deserto?",
    "options": [
     "Que o homem não vive só de pão, mas de tudo que Deus fala",
     "Que o pão do deserto era melhor que o pão do Egito",
     "Que o povo devia estocar comida para os anos difíceis",
     "Que o trabalho humano sempre garante o sustento da vida"
    ],
    "explanation": "Deuteronômio 8:3 diz que nem só de pão vive o homem.",
    "concept": "deut-gracious-election"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés lembrou que Israel foi um povo de dura",
    "after": ".",
    "options": [
     "cerviz",
     "cabeça",
     "vontade",
     "mente"
    ],
    "explanation": "Deuteronômio 9:6 chama Israel de povo de dura cerviz.",
    "concept": "deut-gracious-election"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Deuteronômio 9 diz sobre os motivos da conquista de Canaã?",
    "options": [
     "Que ela veio da maldade das nações e da promessa, não da justiça de Israel",
     "Que ela veio da justiça de Israel e da sua grande fidelidade à lei do Senhor",
     "Que ela veio da força militar superior do povo hebreu",
     "Que ela veio do plano dos espias que visitaram a terra"
    ],
    "explanation": "Deuteronômio 9:4-5 explica que a conquista não vinha da justiça de Israel.",
    "concept": "deut-gracious-election-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Que perigo espiritual Deuteronômio 8 aponta para quem vive em prosperidade?",
    "options": [
     "Esquecer de Deus e atribuir a riqueza à própria força",
     "Sentir culpa excessiva por possuir riquezas e bens, ao ponto de recusar a terra",
     "Trabalhar demais e deixar de descansar no sábado",
     "Acreditar que a pobreza é sempre castigo de Deus"
    ],
    "explanation": "Deuteronômio 8:17-18 adverte contra dizer: a minha força me deu esta riqueza.",
    "concept": "deut-gracious-election-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u02-l04": {
  "learn": [
   {
    "title": "O que Deus pede",
    "body": "Que é que o Senhor pede de ti, senão que temas, andes em todos os caminhos dele, o ames e sirvas de todo o coração? Moisés resume a lei em poucas palavras. O mesmo Deus que possui os céus e a terra escolheu amar os pais de Israel. Quem é tão grande e se aproxima por amor merece resposta total.",
    "points": [
     "Deus pede temor, amor e serviço",
     "O Deus grande se aproxima por amor"
    ]
   },
   {
    "title": "Circuncidai o coração",
    "body": "Moisés manda circuncidar o prepúcio do coração e não endurecer mais a cerviz. O sinal exterior da aliança precisa apontar para uma mudança interior. Os profetas e o Novo Testamento retomam essa imagem: o que Deus quer é um coração disposto. O ritual sem a atitude interior perde o seu sentido.",
    "points": [
     "O sinal externo aponta para o coração",
     "O ritual sem coração perde o sentido"
    ]
   },
   {
    "title": "O estrangeiro, o órfão e a viúva",
    "body": "Deus faz justiça ao órfão e à viúva e ama o estrangeiro, dando-lhe pão e roupa. Por isso Israel deveria amar o estrangeiro, porque também foi estrangeiro no Egito. A memória da própria fragilidade orienta o trato com os frágeis. O capítulo 11 fecha com a bênção para quem obedece e a maldição para quem se desvia.",
    "points": [
     "Deus cuida dos mais frágeis",
     "A memória do Egito move à compaixão"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que razão é dada para Israel amar o estrangeiro?",
    "options": [
     "Eles mesmos foram estrangeiros na terra do Egito",
     "Os estrangeiros eram parentes distantes de Abraão",
     "Os estrangeiros podiam trazer riquezas e comércio",
     "Os estrangeiros também recebiam a terra como herança"
    ],
    "explanation": "Deuteronômio 10:19 liga o amor ao estrangeiro à experiência no Egito.",
    "concept": "deut-heart-covenant"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Moisés manda circuncidar em Deuteronômio 10?",
    "options": [
     "O coração, tirando dele a dureza de rebeldia",
     "Os filhos dos estrangeiros que viviam no meio do povo",
     "Os animais que seriam levados ao altar do santuário",
     "As mãos de quem fosse oferecer sacrifícios a Deus"
    ],
    "explanation": "Deuteronômio 10:16 manda circuncidar o prepúcio do coração.",
    "concept": "deut-heart-covenant"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O Senhor faz justiça ao órfão e à",
    "after": ".",
    "options": [
     "viúva",
     "serva",
     "mulher",
     "mãe"
    ],
    "explanation": "Deuteronômio 10:18 diz que Deus faz justiça ao órfão e à viúva.",
    "concept": "deut-heart-covenant"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como Deuteronômio 10 resume o que Deus pede ao seu povo?",
    "options": [
     "Temer, andar nos seus caminhos, amar e servir de todo o coração",
     "Oferecer muitos sacrifícios e guardar todas as festas do ano em termos gerais",
     "Conquistar a terra e destruir todos os seus inimigos antigos",
     "Construir um lugar para o culto e viver em silêncio"
    ],
    "explanation": "Deuteronômio 10:12 resume o que Deus pede em temor, caminhada, amor e serviço.",
    "concept": "deut-heart-covenant-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a circuncisão do coração ensina sobre a relação entre ritual e fé?",
    "options": [
     "Que o rito só tem valor quando acompanhado de um coração obediente",
     "Que o ritual é desnecessário para quem já tem fé no coração e vive em paz",
     "Que o coração muda sozinho sem a ajuda de Deus",
     "Que a circuncisão do corpo bastava para a aliança"
    ],
    "explanation": "Deuteronômio 10:16 liga o sinal externo à transformação interior.",
    "concept": "deut-heart-covenant-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u03-l01": {
  "learn": [
   {
    "title": "Destruir os altares dos cananeus",
    "body": "O capítulo 12 começa com a ordem de destruir os altares, as colunas e os postes sagrados dos povos de Canaã, nos montes e debaixo de toda árvore frondosa. Israel não devia adorar o Senhor como as nações adoravam seus deuses. A pureza do culto exigia ruptura com os lugares e práticas idólatras que cercavam o povo.",
    "points": [
     "Os lugares idólatras deviam ser destruídos",
     "O culto a Deus não imita o das nações"
    ]
   },
   {
    "title": "O lugar que o Senhor escolher",
    "body": "Moisés repete que o povo traria sacrifícios, dízimos e ofertas ao lugar que o Senhor escolhesse para pôr o seu nome. A centralização protegia o culto de variações locais e do sincretismo. A identidade da adoração vinha de Deus, e não da criatividade de cada pessoa, e unia as tribos num só povo diante de um só Deus.",
    "points": [
     "Havia um lugar escolhido por Deus para o culto",
     "A centralização protegia o povo do sincretismo"
    ]
   },
   {
    "title": "Alegria diante do Senhor",
    "body": "O culto não é só obrigação: o povo comeria diante do Senhor, e se alegraria com a família, com servos e levitas. Também podia comer carne em casa, sem ser sacrifício, desde que não comesse o sangue. A comida, a festa e a partilha com os levitas faziam parte da adoração. A fé inclui celebração e generosidade.",
    "points": [
     "As refeições diante de Deus eram feitas com alegria",
     "Os levitas eram incluídos na partilha"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que atitude devia marcar as refeições diante do Senhor?",
    "options": [
     "Alegria, com a família, os servos e os levitas",
     "Silêncio, para que ninguém falasse durante o banquete",
     "Temor, para que nada fosse desperdiçado do sacrifício",
     "Jejum, para que o povo se purificasse antes de comer"
    ],
    "explanation": "Deuteronômio 12:7,12 manda alegrar-se diante do Senhor com toda a casa.",
    "concept": "deut-central-worship"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Israel devia fazer com os altares dos povos de Canaã?",
    "options": [
     "Destruí-los e apagar o nome dos seus deuses do lugar",
     "Reaproveitá-los para oferecer sacrifícios ao Senhor",
     "Guardá-los como lembrança das conquistas feitas",
     "Cobri-los com terra e esquecê-los sem destruir"
    ],
    "explanation": "Deuteronômio 12:2-3 manda destruir altares, colunas e postes sagrados.",
    "concept": "deut-central-worship"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O povo devia oferecer sacrifícios no lugar que o Senhor",
    "after": ".",
    "options": [
     "escolhesse",
     "designasse",
     "criasse",
     "desejasse"
    ],
    "explanation": "Deuteronômio 12:5 fala do lugar que o Senhor escolher para pôr o seu nome.",
    "concept": "deut-central-worship"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Por que centralizar o culto num só lugar protegia o povo?",
    "options": [
     "Evitava que cada região adotasse práticas idólatras locais",
     "Garantia que o culto fosse mais barato para as famílias",
     "Permitia que os sacerdotes controlassem toda a vida do povo",
     "Facilitava a cobrança de impostos pelo rei de Israel"
    ],
    "explanation": "Deuteronômio 12:13-14 manda oferecer apenas no lugar escolhido, evitando o culto em qualquer lugar.",
    "concept": "deut-central-worship-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a união entre festa e culto em Deuteronômio 12 revela sobre a fé bíblica?",
    "options": [
     "Que a fé inclui alegria e partilha, e não apenas obrigação",
     "Que a fé é um fardo a ser cumprido em silêncio",
     "Que a festa e o culto devem ser mantidos separados, para não distrair o povo",
     "Que a alegria é um perigo para o culto verdadeiro"
    ],
    "explanation": "Deuteronômio 12:7 une comer, alegrar-se e adorar diante do Senhor.",
    "concept": "deut-central-worship-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u03-l02": {
  "learn": [
   {
    "title": "Quando um sinal engana",
    "body": "O capítulo 13 trata de profetas, parentes e amigos que convidassem Israel a seguir outros deuses. Mesmo se o sinal ou prodígio anunciado acontecer, não se devia ouvir. O Senhor estaria provando se o povo o ama de todo o coração. Um milagre não valida uma mensagem contrária ao que Deus já revelou.",
    "points": [
     "Sinais não validam ensino que leva a outros deuses",
     "Deus prova o amor do seu povo"
    ]
   },
   {
    "title": "Povo santo, mesa limpa",
    "body": "O capítulo 14 lembra que Israel é povo santo, filho do Senhor, e por isso não devia imitar costumes de luto pagãos, como se ferir. Apresenta a lista dos animais limpos e imundos que podiam ou não ser comidos. As leis alimentares marcavam a identidade do povo e ensinavam a distinguir o santo do comum no cotidiano.",
    "points": [
     "Israel é povo santo e filho de Deus",
     "Os alimentos marcavam a identidade do povo"
    ]
   },
   {
    "title": "O dízimo e os frágeis",
    "body": "A cada três anos, o dízimo da colheita era guardado nas cidades para o levita, o estrangeiro, o órfão e a viúva, que comeriam e se fartariam. O dízimo anual era levado ao lugar escolhido e comido com alegria. A generosidade era uma instituição, e não só caridade espontânea: o sustento dos frágeis estava inscrito na lei.",
    "points": [
     "O dízimo trienal sustentava os frágeis",
     "A generosidade estava inscrita na lei"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem participava do dízimo guardado nas cidades a cada três anos?",
    "options": [
     "O levita, o estrangeiro, o órfão e a viúva",
     "Os sacerdotes e os anciãos de cada cidade israelita",
     "Os soldados e os juízes que serviam ao povo",
     "Os reis e as famílias mais ricas do povo de Israel"
    ],
    "explanation": "Deuteronômio 14:28-29 destina o dízimo trienal a levitas, estrangeiros, órfãos e viúvas.",
    "concept": "deut-discernment-generosity"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que fazer com um profeta que fizesse um sinal e convidasse a seguir outros deuses?",
    "options": [
     "Não o ouvir, pois Deus estaria provando o amor do povo",
     "Seguir o profeta, pois o sinal prova que ele fala por Deus",
     "Esperar um segundo sinal antes de decidir se o ouvia",
     "Pedir a opinião dos vizinhos antes de tomar uma atitude"
    ],
    "explanation": "Deuteronômio 13:1-3 manda não ouvir quem leva a seguir outros deuses, mesmo com sinais.",
    "concept": "deut-discernment-generosity"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Israel era um povo",
    "after": "ao Senhor, seu Deus.",
    "options": [
     "santo",
     "justo",
     "livre",
     "grande"
    ],
    "explanation": "Deuteronômio 14:2 chama Israel de povo santo ao Senhor.",
    "concept": "deut-discernment-generosity"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que as leis sobre alimentos ensinavam a Israel?",
    "options": [
     "A distinguir o santo do comum e a lembrar a sua identidade",
     "A evitar toda carne para viver somente de plantas",
     "A comprar alimentos apenas dos povos vizinhos de Israel, nunca de outros do caminho",
     "A honrar os sacerdotes com os melhores animais da casa"
    ],
    "explanation": "Deuteronômio 14:2-3 liga as regras alimentares ao fato de Israel ser povo santo.",
    "concept": "deut-discernment-generosity-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o dízimo trienal revela sobre a visão bíblica de generosidade?",
    "options": [
     "Que o cuidado dos frágeis é parte da lei e do culto, e não só um favor",
     "Que a generosidade é opcional e depende só da vontade pessoal de cada israelita",
     "Que só os ricos eram obrigados a ajudar os necessitados",
     "Que o dízimo servia apenas para o sustento dos sacerdotes"
    ],
    "explanation": "Deuteronômio 14:28-29 institui o dízimo para sustentar levitas, estrangeiros, órfãos e viúvas.",
    "concept": "deut-discernment-generosity-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u03-l03": {
  "learn": [
   {
    "title": "O ano da remissão",
    "body": "A cada sete anos, as dívidas entre israelitas deviam ser perdoadas, e o credor não cobraria o irmão. A lei visava a que não houvesse pobres entre eles, se obedecessem à voz do Senhor. O texto reconhece, porém, que sempre haverá pobres na terra, e por isso manda abrir a mão ao irmão necessitado. O ideal e a realidade convivem na lei.",
    "points": [
     "As dívidas eram perdoadas a cada sete anos",
     "O texto reconhece que sempre haverá pobres"
    ]
   },
   {
    "title": "Sem fechar o coração",
    "body": "Moisés adverte contra o pensamento mesquinho de não emprestar porque o ano da remissão está próximo. Quem negasse ajuda por esse cálculo pecaria, e o necessitado clamaria ao Senhor contra ele. A generosidade devia ser de coração e sem má vontade, pois Deus abençoaria quem agisse assim em tudo o que fizesse.",
    "points": [
     "Calcular para não ajudar é pecado",
     "A generosidade deve vir sem má vontade"
    ]
   },
   {
    "title": "Libertar com provisão",
    "body": "O escravo hebreu seria libertado no sétimo ano e não sairia de mãos vazias: receberia animais, grãos e vinho do rebanho, da eira e do lagar. A razão é a memória: Israel foi escravo no Egito e foi resgatado. A libertação sem provisão deixaria o antigo servo vulnerável, e a graça recebida pede graça repetida.",
    "points": [
     "O servo livre saía com provisão generosa",
     "A graça recebida pede graça repetida"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como o servo devia ser enviado ao ser libertado?",
    "options": [
     "Com provisão generosa de animais, grãos e vinho",
     "Sem nada, para que aprendesse a viver por conta própria",
     "Com uma dívida para pagar ao seu antigo senhor",
     "Com a promessa de voltar para servir depois de um ano"
    ],
    "explanation": "Deuteronômio 15:13-14 manda dar generosamente do rebanho, da eira e do lagar.",
    "concept": "deut-open-hand"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Que atitude Moisés condena em quem se recusa a emprestar perto do ano da remissão?",
    "options": [
     "O cálculo egoísta de que a dívida logo será perdoada",
     "O medo de que o pobre não saiba usar o dinheiro",
     "A dúvida sobre a veracidade da necessidade do pobre",
     "O costume de emprestar sem registrar a dívida por escrito"
    ],
    "explanation": "Deuteronômio 15:9 condena o pensamento maligno de negar ajuda perto do sétimo ano.",
    "concept": "deut-open-hand"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés manda abrir a",
    "after": "ao irmão necessitado.",
    "options": [
     "mão",
     "casa",
     "porta",
     "bolsa"
    ],
    "explanation": "Deuteronômio 15:11 manda abrir a mão ao irmão pobre e necessitado.",
    "concept": "deut-open-hand"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Que razão Moisés dá para a provisão ao servo libertado?",
    "options": [
     "A memória de que Israel foi escravo e resgatado pelo Senhor",
     "A necessidade de manter o servo ligado ao seu antigo senhor",
     "O desejo de enriquecer os proprietários de terras da região",
     "A regra de que todos os servos devem receber o mesmo"
    ],
    "explanation": "Deuteronômio 15:15 lembra que foram escravos no Egito e foram resgatados.",
    "concept": "deut-open-hand-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Como a lei do ano da remissão trata a realidade da pobreza?",
    "options": [
     "Reconhece que sempre haverá pobres e manda ajudá-los com generosidade",
     "Garante que a pobreza desapareça por completo em Israel",
     "Ensina que a pobreza é sempre castigo pelos erros do próprio pobre diante de Deus",
     "Dispensa o povo de qualquer responsabilidade pelos pobres"
    ],
    "explanation": "Deuteronômio 15:4,11 une o ideal sem pobres e a ordem de abrir a mão.",
    "concept": "deut-open-hand-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u03-l04": {
  "learn": [
   {
    "title": "Três festas por ano",
    "body": "Três vezes ao ano, os homens de Israel iriam ao lugar escolhido: na Páscoa, na festa das Semanas e na festa dos Tabernáculos. Ninguém apareceria de mãos vazias, mas cada um traria conforme a bênção recebida. As festas ligavam a memória do livramento do Egito às colheitas, e juntavam família, servos, levitas, estrangeiros, órfãos e viúvas na alegria.",
    "points": [
     "Páscoa, Semanas e Tabernáculos reuniam o povo",
     "A alegria incluía os frágeis também"
    ]
   },
   {
    "title": "Juízes e oficiais",
    "body": "O capítulo 16 passa das festas à justiça. Juízes e oficiais seriam nomeados em todas as cidades, para julgar com retidão. Não deviam torcer o direito, fazer acepção de pessoas nem aceitar suborno, que cega os olhos dos sábios e perverte as palavras dos justos. A justiça é parte do culto fiel, pois Deus é justo.",
    "points": [
     "Juízes devem julgar sem acepção nem suborno",
     "A justiça é parte da fidelidade"
    ]
   },
   {
    "title": "Justiça, somente justiça",
    "body": "A frase central é: a justiça, somente a justiça seguirás. O objetivo é que Israel viva e possua a terra. A insistência no termo repetido mostra o peso do tema. Logo depois, a lei proíbe postes sagrados e colunas, ligando o culto puro à justiça social: não há adoração aceitável sem retidão nos tribunais.",
    "points": [
     "A justiça é repetida para dar ênfase",
     "Culto puro e justiça andam juntos"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que frase resume a tarefa dos juízes em Deuteronômio 16?",
    "options": [
     "A justiça, somente a justiça seguirás",
     "A misericórdia sempre vence o juízo da lei",
     "O poder dos juízes vem do povo que os escolhe",
     "A lei deve ser aplicada com a maior dureza possível"
    ],
    "explanation": "Deuteronômio 16:20 manda seguir a justiça, somente a justiça.",
    "concept": "deut-festivals-justice"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que o suborno é condenado na lei dos juízes?",
    "options": [
     "Porque cega os olhos dos sábios e perverte a causa dos justos",
     "Porque só os ricos podem pagar e ficam com vantagem",
     "Porque o juiz perde muito tempo ao receber presentes demais de todos os lados",
     "Porque os presentes deveriam ir para os sacerdotes"
    ],
    "explanation": "Deuteronômio 16:19 diz que o suborno cega os olhos dos sábios.",
    "concept": "deut-festivals-justice"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os israelitas não deviam aparecer diante do Senhor de mãos",
    "after": ".",
    "options": [
     "vazias",
     "sujas",
     "atadas",
     "fracas"
    ],
    "explanation": "Deuteronômio 16:16 manda não aparecer de mãos vazias.",
    "concept": "deut-festivals-justice"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Quais festas reuniam o povo no lugar escolhido por Deus?",
    "options": [
     "A Páscoa, as Semanas e os Tabernáculos",
     "A Lua Nova, o sábado e o ano sabático",
     "A Expiação, a Páscoa e a festa das Trombetas",
     "A dedicação, o Purim e a festa das Luzes"
    ],
    "explanation": "Deuteronômio 16:16 nomeia a Páscoa, as Semanas e os Tabernáculos.",
    "concept": "deut-festivals-justice-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que significa dizer que justiça e culto andam juntos em Deuteronômio 16?",
    "options": [
     "Que a adoração verdadeira se mostra também na retidão da vida pública",
     "Que a justiça pode substituir completamente o culto",
     "Que o culto é muito mais importante que a justiça praticada nos tribunais da cidade",
     "Que a justiça é assunto apenas para os reis do povo"
    ],
    "explanation": "Deuteronômio 16:18-20 coloca juízes justos ao lado das festas do Senhor.",
    "concept": "deut-festivals-justice-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u04-l01": {
  "learn": [
   {
    "title": "Um tribunal e um caso difícil",
    "body": "O capítulo 17 começa com a exigência de oferecer ao Senhor animais sem defeito e de punir quem adorasse outros deuses, com ao menos duas testemunhas. Depois trata do tribunal superior, ao qual se levavam os casos difíceis demais para as cidades. Os sacerdotes levitas e o juiz em exercício decidiam, e o povo devia aceitar a decisão para que o mal fosse tirado do meio.",
    "points": [
     "Casos difíceis iam ao tribunal central",
     "A decisão do tribunal devia ser acatada"
    ]
   },
   {
    "title": "O rei como irmão",
    "body": "Se Israel pedisse um rei como as nações, devia ser aquele escolhido pelo Senhor e de entre os irmãos, nunca um estrangeiro. Moisés não manda ter rei, mas regula o ofício. O rei não multiplicaria cavalos, mulheres nem prata e ouro. As três tentações clássicas do poder, a força militar, as alianças políticas e a riqueza, são limitadas desde o início.",
    "points": [
     "O rei devia ser um irmão do povo",
     "Cavalos, mulheres e ouro eram limitados"
    ]
   },
   {
    "title": "O rei que lê a lei",
    "body": "O rei devia copiar para si a lei, diante dos sacerdotes levitas, e lê-la todos os dias da vida. O fim era que aprendesse a temer o Senhor, não se achasse superior aos irmãos nem se desviasse da lei. O rei, assim, é o primeiro discípulo do povo. O poder fica sob a Palavra, e não acima dela.",
    "points": [
     "O rei copia e lê a lei todos os dias",
     "O rei é o primeiro discípulo da lei"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que o rei devia fazer com uma cópia da lei?",
    "options": [
     "Lê-la todos os dias, para aprender a temer o Senhor",
     "Guardá-la num cofre no palácio sem ler em público",
     "Entregá-la aos sacerdotes e esquecer de seu conteúdo",
     "Lê-la apenas nas festas anuais diante do povo"
    ],
    "explanation": "Deuteronômio 17:19 manda o rei ler a lei todos os dias da sua vida.",
    "concept": "deut-king-under-law"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quais tentações do poder a lei limita no rei?",
    "options": [
     "Cavalos, mulheres e prata e ouro em grande quantidade",
     "Terras, palácios e exércitos de soldados estrangeiros",
     "Viagens, banquetes e festas com muitos convidados",
     "Templos, altares e sacrifícios feitos em lugares altos"
    ],
    "explanation": "Deuteronômio 17:16-17 limita cavalos, mulheres e riquezas.",
    "concept": "deut-king-under-law"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O rei não devia se considerar superior aos seus",
    "after": ".",
    "options": [
     "irmãos",
     "juízes",
     "súditos",
     "levitas"
    ],
    "explanation": "Deuteronômio 17:20 diz que o coração do rei não se levante sobre seus irmãos.",
    "concept": "deut-king-under-law"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Quem podia ser rei de Israel segundo Deuteronômio 17?",
    "options": [
     "Alguém escolhido pelo Senhor, dentre os irmãos do povo",
     "Qualquer estrangeiro poderoso que governasse a região em termos gerais",
     "O filho mais velho de cada família de levitas",
     "O chefe do exército mais bem-sucedido na guerra"
    ],
    "explanation": "Deuteronômio 17:15 manda escolher alguém dentre os irmãos, e não um estrangeiro.",
    "concept": "deut-king-under-law-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a regra de que o rei deve ler a lei revela sobre o poder?",
    "options": [
     "Que o poder deve ficar sob a Palavra de Deus, e não acima dela",
     "Que o poder do rei é absoluto e não precisa prestar contas a ninguém do povo",
     "Que o rei é o único que pode interpretar a lei de Deus",
     "Que a lei serve para controlar o povo e proteger o rei"
    ],
    "explanation": "Deuteronômio 17:18-20 submete o rei à lei de Deus.",
    "concept": "deut-king-under-law-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u04-l02": {
  "learn": [
   {
    "title": "O sustento dos levitas",
    "body": "O capítulo 18 retoma que os sacerdotes levitas não receberiam herança de terra, mas viveriam das ofertas e das primícias do povo. O Senhor é a sua herança. Um levita de qualquer cidade podia vir ao lugar escolhido para servir e participar do sustento. A comunidade que sustenta o serviço de Deus reconhece que a vida espiritual depende de todos.",
    "points": [
     "Os levitas viviam das ofertas do povo",
     "O Senhor é a herança de Levi"
    ]
   },
   {
    "title": "Nada de adivinhação",
    "body": "Israel é proibido de imitar as práticas abomináveis dos povos: sacrifício de filhos, adivinhação, feitiçaria, magia, consulta a mortos. Quem faz isso é abominação ao Senhor, e é por causa dessas práticas que Deus expulsa as nações. Em lugar de adivinhos, Israel receberá a palavra de um profeta enviado por Deus, e não precisa buscar o futuro por meios ocultos.",
    "points": [
     "As práticas ocultas das nações são proibidas",
     "Deus dá profetas no lugar de adivinhos"
    ]
   },
   {
    "title": "Um profeta como Moisés",
    "body": "Deus promete levantar um profeta como Moisés, de entre os irmãos, e pôr nele as suas palavras. O povo devia ouvi-lo. Mas o falso profeta, que falasse em nome de outros deuses ou presumisse falar em nome do Senhor sem ter sido enviado, devia morrer. O sinal prático é este: se a palavra não se cumprir, o Senhor não a falou. O Novo Testamento vê em Jesus o cumprimento maior dessa promessa.",
    "points": [
     "A palavra que não se cumpre não vem de Deus",
     "O Novo Testamento aplica a promessa a Jesus"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que sinal revela uma palavra presunçosa, segundo o capítulo 18?",
    "options": [
     "Que a palavra anunciada não se cumpre",
     "Que o profeta fala com voz muito baixa",
     "Que o povo a recebe com alegria e festa",
     "Que ela vem acompanhada de um sinal no céu"
    ],
    "explanation": "Deuteronômio 18:22 diz que, se a palavra não se cumprir, o Senhor não a falou.",
    "concept": "deut-prophet-priest"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Deus promete levantar de entre os irmãos do povo?",
    "options": [
     "Um profeta como Moisés, com as palavras de Deus na boca",
     "Um rei como Davi, que governaria todas as nações",
     "Um sacerdote como Arão, que serviria para sempre",
     "Um juiz como Samuel, que conduziria o povo à vitória sobre os seus inimigos"
    ],
    "explanation": "Deuteronômio 18:18 promete um profeta como Moisés.",
    "concept": "deut-prophet-priest"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Deus levantaria um profeta como",
    "after": "do meio dos irmãos.",
    "options": [
     "Moisés",
     "Josué",
     "Samuel",
     "Elias"
    ],
    "explanation": "Deuteronômio 18:15 promete um profeta como Moisés.",
    "concept": "deut-prophet-priest"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que as nações de Canaã faziam que Israel não devia imitar?",
    "options": [
     "Adivinhação, feitiçaria, consulta a mortos e sacrifício de filhos",
     "Festas de colheita e ofertas dos primeiros frutos da terra, como faziam os vizinhos",
     "Reuniões nos portões para julgar as causas do povo",
     "Cuidado com os órfãos e com as viúvas das cidades"
    ],
    "explanation": "Deuteronômio 18:10-11 proíbe adivinhação, feitiçaria e consulta aos mortos.",
    "concept": "deut-prophet-priest-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Por que o teste do cumprimento sozinho não basta para provar um profeta, segundo Deuteronômio 13 e 18?",
    "options": [
     "Porque a mensagem também precisa ser fiel ao que Deus já revelou",
     "Porque os profetas verdadeiros nunca fazem previsões",
     "Porque o cumprimento sempre depende da fé do ouvinte",
     "Porque o tempo prova tudo e dispensa a necessidade de outros critérios de avaliação"
    ],
    "explanation": "Deuteronômio 13:1-3 e 18:22 pedem cumprimento e fidelidade ao Deus de Israel.",
    "concept": "deut-prophet-priest-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u04-l03": {
  "learn": [
   {
    "title": "Seis cidades de refúgio",
    "body": "Quando Israel ocupasse a terra, devia separar três cidades de refúgio para quem matasse alguém sem intenção, como num acidente com o machado. O objetivo era evitar que o vingador do sangue, movido pela dor, matasse um inocente. A lei protege contra a violência precipitada, e distingue o acidente do assassinato deliberado.",
    "points": [
     "As cidades protegiam quem matou sem intenção",
     "A lei distingue acidente de homicídio"
    ]
   },
   {
    "title": "Marcos antigos e propriedade",
    "body": "A lei proíbe mudar os marcos de divisa do vizinho, colocados pelos antepassados. Mexer neles é roubar de forma silenciosa, a cada centímetro. A terra era herança dada por Deus, e cada família tinha uma parte. Respeitar os marcos era respeitar a ordem da aliança e a justiça econômica, evitando que o forte engolisse o fraco.",
    "points": [
     "Marcos de divisa protegem a herança",
     "Roubar terra era quebrar a ordem da aliança"
    ]
   },
   {
    "title": "Mais de uma testemunha",
    "body": "Uma só testemunha não bastava para condenar alguém por crime ou pecado. Eram necessárias duas ou três. A testemunha falsa era punida com a pena que queria impor ao outro. A regra protege o inocente de acusações pessoais e obriga a comunidade a investigar com cuidado. Jesus e Paulo retomam essa regra para a vida da igreja.",
    "points": [
     "Duas ou três testemunhas eram exigidas",
     "A falsa testemunha sofre a pena que planejou"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quantas testemunhas eram necessárias para condenar alguém?",
    "options": [
     "Duas ou três, pois uma só não bastava",
     "Apenas uma, desde que fosse um sacerdote",
     "Dez, para que ninguém fosse condenado por engano",
     "Ao menos uma por cada tribo de Israel"
    ],
    "explanation": "Deuteronômio 19:15 exige duas ou três testemunhas para estabelecer a acusação.",
    "concept": "deut-refuge-witnesses"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que acontecia à testemunha falsa descoberta no julgamento?",
    "options": [
     "Sofria a pena que pretendia impor ao acusado",
     "Era exilada para fora da terra por um ano inteiro",
     "Pagava uma multa aos juízes que a ouviram",
     "Era obrigada a pedir perdão diante de todo o povo"
    ],
    "explanation": "Deuteronômio 19:19 manda dar à testemunha falsa o que ela planejava ao irmão.",
    "concept": "deut-refuge-witnesses"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Não mudarás os marcos de",
    "after": "de teu próximo.",
    "options": [
     "divisa",
     "fronteira",
     "casa",
     "campo"
    ],
    "explanation": "Deuteronômio 19:14 proíbe deslocar os marcos de divisa do vizinho.",
    "concept": "deut-refuge-witnesses"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Por que se criaram as cidades de refúgio?",
    "options": [
     "Para proteger quem matou sem intenção do vingador do sangue",
     "Para abrigar os sacerdotes durante a guerra com os vizinhos",
     "Para reunir as famílias de levitas em tempos de crise",
     "Para guardar os tesouros do santuário contra invasores"
    ],
    "explanation": "Deuteronômio 19:4-6 explica o refúgio para quem matou sem querer e sem ódio.",
    "concept": "deut-refuge-witnesses-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a exigência de várias testemunhas ensina sobre a justiça?",
    "options": [
     "Que acusar exige provas e que ninguém deve ser condenado pela palavra de um só",
     "Que o acusado deve provar sozinho a sua inocência",
     "Que a palavra dos mais velhos vale mais que a dos jovens",
     "Que a justiça depende da rapidez com que se decide o caso, e não das provas naquele contexto"
    ],
    "explanation": "Deuteronômio 19:15 exige duas ou três testemunhas para proteger o acusado.",
    "concept": "deut-refuge-witnesses-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u04-l04": {
  "learn": [
   {
    "title": "Quem pode ir à guerra",
    "body": "Antes da batalha, o sacerdote lembrava ao povo que o Senhor ia com eles, e os oficiais dispensavam quem tivesse construído casa sem a inaugurar, plantado vinha sem colher, noivado sem casar, ou estivesse com medo. A lei coloca a vida, a família e o trabalho como valores que a guerra não deve atropelar. Mesmo o medo era levado a sério, para não contagiar o grupo.",
    "points": [
     "Alguns homens eram dispensados da guerra",
     "A guerra tinha limites humanos"
    ]
   },
   {
    "title": "Cercos com limites",
    "body": "Ao cercar uma cidade, Israel devia primeiro propor paz. Em caso de recusa e conquista, não se podia derrubar as árvores frutíferas para fazer obras de cerco, pois a árvore do campo não é homem para ser sitiada. A guerra tinha limites ecológicos e éticos, protegendo a fonte de alimento mesmo do inimigo derrotado.",
    "points": [
     "Primeiro se propunha a paz à cidade",
     "As árvores frutíferas eram protegidas"
    ]
   },
   {
    "title": "Crime sem autor e dignidade",
    "body": "O capítulo 21 trata de um corpo encontrado no campo sem autor conhecido. Os anciãos da cidade mais próxima fazem um ritual e declaram a inocência, pedindo perdão. A comunidade assume responsabilidade pelo sangue derramado em sua terra. A lei também protege a mulher cativa, o primogênito de uma esposa menos amada e o corpo do executado, que não deve ficar pendurado de um dia para o outro.",
    "points": [
     "A comunidade assume responsabilidade pelo sangue",
     "A lei protege mulher cativa e o primogênito"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que árvores não deviam ser destruídas num cerco?",
    "options": [
     "As árvores frutíferas, que davam alimento",
     "As árvores de sombra, que davam abrigo",
     "As árvores que os inimigos usavam como muralha",
     "As árvores que cresciam perto dos poços"
    ],
    "explanation": "Deuteronômio 20:19-20 manda poupar as árvores frutíferas.",
    "concept": "deut-war-dignity"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem era dispensado de ir à guerra, segundo o capítulo 20?",
    "options": [
     "Quem construiu casa sem inaugurar ou noivou sem casar",
     "Quem era sacerdote em qualquer tribo de Israel",
     "Quem pertencia à tribo de Judá, por ser a tribo mais numerosa entre as doze",
     "Quem já tinha lutado em duas batalhas seguidas"
    ],
    "explanation": "Deuteronômio 20:5-7 dispensa quem construiu casa, plantou vinha ou noivou.",
    "concept": "deut-war-dignity"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Antes de atacar uma cidade, Israel devia propor a",
    "after": ".",
    "options": [
     "paz",
     "rendição",
     "guerra",
     "trégua"
    ],
    "explanation": "Deuteronômio 20:10 manda propor paz à cidade antes de atacar.",
    "concept": "deut-war-dignity"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que os anciãos faziam diante de um corpo achado sem autor conhecido?",
    "options": [
     "Faziam um ritual de expiação e declaravam a inocência da cidade",
     "Executavam o primeiro suspeito que passasse por perto do lugar onde o corpo jazia",
     "Enterravam o corpo em segredo sem avisar o povo",
     "Mandavam um mensageiro ao rei para decidir o caso"
    ],
    "explanation": "Deuteronômio 21:6-8 descreve o ritual de expiação feito pelos anciãos da cidade mais próxima.",
    "concept": "deut-war-dignity-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o cuidado com as árvores no cerco revela sobre a ética da guerra bíblica?",
    "options": [
     "Que mesmo na guerra há limites de respeito pela vida e pela criação",
     "Que as árvores eram sagradas e não podiam ser cortadas nunca",
     "Que a guerra servia para destruir todos os recursos do inimigo, sem exceção alguma",
     "Que os soldados deviam poupar tudo, menos as pessoas"
    ],
    "explanation": "Deuteronômio 20:19 protege as árvores frutíferas durante o cerco.",
    "concept": "deut-war-dignity-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u05-l01": {
  "learn": [
   {
    "title": "Não ignorar o que é do outro",
    "body": "O capítulo 22 começa com a ordem de devolver o boi ou a ovelha extraviados do irmão, ou de cuidar deles até que o dono apareça. Também manda ajudar a levantar o animal caído na estrada. Não se pode fingir que não viu. O amor ao próximo, na lei, tem formas concretas e diárias, e vale mesmo para quem não gostamos.",
    "points": [
     "Devolver o que se perdeu é dever concreto",
     "Não se pode fingir que não viu"
    ]
   },
   {
    "title": "O parapeito e a casa segura",
    "body": "Quem construísse casa nova devia fazer um parapeito no terraço, para que ninguém caísse e a culpa de sangue não recaísse sobre a casa. Os telhados planos eram usados como espaço de convivência. A lei exige responsabilidade preventiva: quem cria um perigo previsível responde por ele. Segurança também é questão de fé.",
    "points": [
     "O parapeito evita queda e culpa de sangue",
     "Prevenir riscos é responsabilidade moral"
    ]
   },
   {
    "title": "Ordem, distinção e proteção",
    "body": "O capítulo traz regras sobre não misturar certos materiais ou sementes, sobre as franjas nas roupas e sobre a proteção da mulher falsamente acusada de infidelidade. Alguns detalhes são difíceis para o leitor moderno e exigem cuidado ao interpretar. O fio comum é a ordem e a dignidade da comunidade da aliança, com atenção à justiça nos conflitos familiares e sexuais.",
    "points": [
     "O capítulo trata de ordem e de dignidade",
     "Alguns detalhes exigem cuidado ao interpretar"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Por que construir um parapeito no terraço, segundo Deuteronômio 22?",
    "options": [
     "Para evitar culpa de sangue sobre a casa por uma queda",
     "Para proteger a casa contra os ventos do deserto",
     "Para impedir que os vizinhos observassem a vida privada da família no terraço",
     "Para marcar o limite entre as casas da vizinhança"
    ],
    "explanation": "Deuteronômio 22:8 manda fazer parapeito para que a casa não tenha culpa de sangue.",
    "concept": "deut-neighbor-care"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que fazer ao encontrar um animal perdido do irmão?",
    "options": [
     "Devolvê-lo ou cuidar dele até que o dono o procure",
     "Vendê-lo para guardar o dinheiro até o dono aparecer",
     "Soltá-lo para que encontrasse sozinho o seu caminho",
     "Entregá-lo ao juiz da cidade sem se envolver mais"
    ],
    "explanation": "Deuteronômio 22:1-2 manda devolver o animal ou guardá-lo até o dono procurar.",
    "concept": "deut-neighbor-care"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Ao ver o animal do irmão caído no caminho, não devemos fingir que não",
    "after": ".",
    "options": [
     "vimos",
     "ouvimos",
     "sabemos",
     "tocamos"
    ],
    "explanation": "Deuteronômio 22:4 manda não esconder-se, mas levantar o animal.",
    "concept": "deut-neighbor-care"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que o dever de levantar o animal caído mostra sobre o amor ao próximo?",
    "options": [
     "Que ele se expressa em atos concretos, mesmo sem convite",
     "Que ele depende da amizade e da simpatia do outro",
     "Que ele se limita aos parentes mais próximos da casa e aos amigos da família",
     "Que ele é um sentimento sem necessidade de ação"
    ],
    "explanation": "Deuteronômio 22:4 manda ajudar a levantar o animal, e não passar adiante.",
    "concept": "deut-neighbor-care-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a lei do parapeito ensina sobre a responsabilidade moral?",
    "options": [
     "Que quem cria um risco previsível deve preveni-lo para proteger os outros",
     "Que acidentes sempre são castigo de Deus por pecados escondidos das famílias da cidade",
     "Que a segurança é assunto do governo e não da casa",
     "Que os cuidados com a casa são só questão de estética"
    ],
    "explanation": "Deuteronômio 22:8 exige cuidado preventivo para não trazer culpa de sangue.",
    "concept": "deut-neighbor-care-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u05-l02": {
  "learn": [
   {
    "title": "Quem entra na assembleia",
    "body": "O capítulo 23 começa com regras sobre quem pode ou não entrar na assembleia do Senhor, incluindo algumas restrições a amonitas e moabitas por terem recusado ajuda a Israel e contratado Balaão. Em contraste, edomitas e egípcios não deviam ser desprezados, pois Israel já fora estrangeiro entre eles. Isaías 56 mostra que a porta se alarga nos tempos de Deus.",
    "points": [
     "A assembleia tinha regras de pertencimento",
     "A porta se alarga em Isaías 56"
    ]
   },
   {
    "title": "Um acampamento santo",
    "body": "Quando o exército saísse, devia manter o acampamento limpo, e cuidar até dos dejetos, pois o Senhor andava no meio do acampamento. A santidade alcançava aspectos práticos e higiênicos. Deus não habita num lugar descuidado: sua presença tornava ordem e limpeza questões de respeito, e não apenas de saúde.",
    "points": [
     "O acampamento devia ser limpo pela presença de Deus",
     "A santidade alcança o cotidiano"
    ]
   },
   {
    "title": "O escravo que fugiu",
    "body": "O escravo que fugisse de seu senhor e buscasse refúgio em Israel não devia ser devolvido. Habitaria entre eles, no lugar que escolhesse, e não seria oprimido. É uma lei notável no mundo antigo, em que fugitivos eram devolvidos. Mostra a compaixão de Deus, que libertou escravos, e proíbe prostituição sagrada e ganhos indignos no templo.",
    "points": [
     "O escravo fugitivo não devia ser devolvido",
     "Deus liberta escravos e protege os fugitivos"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Israel devia tratar o escravo que fugiu para o seu meio?",
    "options": [
     "Permitindo que habitasse livre e sem opressão",
     "Devolvendo-o ao senhor para evitar guerra com o vizinho",
     "Entregando-o aos juízes para decidir o seu destino",
     "Empregando-o como servo nas casas das famílias levitas"
    ],
    "explanation": "Deuteronômio 23:15-16 manda não devolver o escravo e não o oprimir.",
    "concept": "deut-camp-dignity"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que o acampamento devia ser mantido limpo?",
    "options": [
     "Porque o Senhor andava no meio do acampamento",
     "Porque os inimigos poderiam sentir o cheiro do exército",
     "Porque os sacerdotes inspecionariam cada tenda",
     "Porque a limpeza ajudaria a ganhar a guerra"
    ],
    "explanation": "Deuteronômio 23:14 liga a limpeza à presença de Deus no meio do povo.",
    "concept": "deut-camp-dignity"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Israel não devia desprezar o edomita, porque ele era seu",
    "after": ".",
    "options": [
     "irmão",
     "vizinho",
     "parente",
     "aliado"
    ],
    "explanation": "Deuteronômio 23:7 chama o edomita de irmão.",
    "concept": "deut-camp-dignity"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Que razão é dada para não detestar o egípcio?",
    "options": [
     "Israel foi estrangeiro na terra do Egito",
     "Os egípcios haviam sido aliados de Israel na guerra",
     "O faraó havia pedido perdão ao povo de Israel",
     "Os egípcios adoravam o mesmo Deus que Israel"
    ],
    "explanation": "Deuteronômio 23:7 diz que foram estrangeiros na terra do Egito.",
    "concept": "deut-camp-dignity-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a lei sobre o escravo fugitivo mostra sobre a justiça de Deus?",
    "options": [
     "Que o Deus que libertou escravos protege os vulneráveis que buscam refúgio",
     "Que a lei de Israel era igual à de todas as outras nações",
     "Que a propriedade do senhor sempre vale mais que a liberdade de quem serve a ele",
     "Que os fugitivos devem ser punidos como exemplo ao povo"
    ],
    "explanation": "Deuteronômio 23:15-16 protege o escravo que fugiu para Israel.",
    "concept": "deut-camp-dignity-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u05-l03": {
  "learn": [
   {
    "title": "Penhores e dignidade",
    "body": "O capítulo 24 regula empréstimos: o credor não podia entrar na casa do devedor para escolher o penhor, mas esperaria lá fora. Se o devedor fosse pobre e desse como penhor o manto, devia devolvê-lo antes do pôr do sol, para que o pobre dormisse nele e abençoasse o credor. A dignidade do pobre limita o direito do credor.",
    "points": [
     "O credor não podia invadir a casa do devedor",
     "O manto penhorado voltava ao anoitecer"
    ]
   },
   {
    "title": "Salário no mesmo dia",
    "body": "O trabalhador pobre e necessitado, fosse israelita ou estrangeiro, devia receber o seu salário no mesmo dia, antes do pôr do sol, pois vivia disso. Se fosse retido, ele clamaria ao Senhor, e a culpa recairia sobre quem o prejudicou. Tiago 5 retoma essa lógica contra os que retêm o salário dos trabalhadores. Justiça econômica faz parte da fé.",
    "points": [
     "O salário do pobre devia ser pago no mesmo dia",
     "Reter salário é pecado, e Deus ouve o clamor"
    ]
   },
   {
    "title": "Respigas e limite de castigos",
    "body": "Ao colher, o dono do campo devia deixar feixes esquecidos, azeitonas e uvas para o estrangeiro, o órfão e a viúva. O capítulo 25 limita os castigos físicos a quarenta golpes, para que o irmão não fosse aviltado, e proíbe amordaçar o boi que debulha o trigo. Paulo cita essa lei para defender o sustento de quem trabalha no evangelho.",
    "points": [
     "As sobras da colheita eram deixadas aos frágeis",
     "O limite do castigo preserva a dignidade"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quando o trabalhador pobre devia receber o seu salário?",
    "options": [
     "No mesmo dia, antes do pôr do sol",
     "No fim da semana, depois do sábado de descanso",
     "No fim do mês, ao encerrar a colheita do campo",
     "No fim do ano, após a festa dos Tabernáculos"
    ],
    "explanation": "Deuteronômio 24:15 manda pagar no mesmo dia, antes do pôr do sol.",
    "concept": "deut-worker-justice"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que o credor devia fazer com o manto do pobre dado em penhor?",
    "options": [
     "Devolvê-lo ao anoitecer para que o pobre dormisse nele",
     "Guardá-lo até que a dívida fosse totalmente paga",
     "Vendê-lo ao primeiro comprador que aparecesse",
     "Usá-lo na própria casa durante o inverno rigoroso, como compensação do atraso"
    ],
    "explanation": "Deuteronômio 24:12-13 manda devolver o manto ao pôr do sol.",
    "concept": "deut-worker-justice"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Ao colher, devia-se deixar o que sobrasse para o estrangeiro, o órfão e a",
    "after": ".",
    "options": [
     "viúva",
     "serva",
     "criança",
     "levita"
    ],
    "explanation": "Deuteronômio 24:19 manda deixar o esquecido para o estrangeiro, o órfão e a viúva.",
    "concept": "deut-worker-justice"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Qual era o limite dos golpes no castigo físico, segundo Deuteronômio 25?",
    "options": [
     "Quarenta golpes, para não aviltar o irmão",
     "Dez golpes, para que o castigo fosse apenas simbólico",
     "Cem golpes, para que o castigo fosse exemplar",
     "Sem limite, a critério do juiz que decidisse o caso"
    ],
    "explanation": "Deuteronômio 25:3 limita o castigo a quarenta golpes.",
    "concept": "deut-worker-justice-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a lei do salário no mesmo dia mostra sobre a visão bíblica do trabalho?",
    "options": [
     "Que o trabalhador pobre depende do pagamento diário e Deus ouve o seu clamor",
     "Que o salário é um favor que o patrão pode atrasar",
     "Que o trabalho dos estrangeiros vale menos que o dos israelitas e pode esperar mais",
     "Que a justiça econômica não importa para a fé"
    ],
    "explanation": "Deuteronômio 24:14-15 protege o pobre que depende do pagamento e liga a injustiça ao clamor a Deus.",
    "concept": "deut-worker-justice-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u05-l04": {
  "learn": [
   {
    "title": "Primícias na entrada da terra",
    "body": "Ao entrar na terra, o israelita devia tomar as primícias de todos os frutos, pô-las num cesto e levá-las ao lugar escolhido, entregando-as ao sacerdote. A primeira colheita era oferecida antes de qualquer uso próprio, reconhecendo que a terra e o fruto eram dádiva. A fé começa por devolver o primeiro, e não as sobras.",
    "points": [
     "As primícias eram o primeiro fruto da colheita",
     "A oferta reconhece a terra como dádiva"
    ]
   },
   {
    "title": "Meu pai era um arameu errante",
    "body": "A confissão começa assim: Meu pai era um arameu prestes a perecer, desceu ao Egito, ali viveu como estrangeiro, e ali se tornou nação grande. Depois recorda a opressão, o clamor e o livramento com mão forte. O israelita narra a história inteira como a sua, e não só a dos antepassados. Reconhecer a origem humilde protege contra o orgulho.",
    "points": [
     "A confissão resume a história da salvação",
     "O adorador se inclui na história do povo"
    ]
   },
   {
    "title": "Partilha e compromisso",
    "body": "Depois de oferecer as primícias, a pessoa se alegrava com a família, o levita e o estrangeiro. A cada três anos, declarava diante de Deus que entregara o dízimo aos frágeis e pedia que Deus abençoasse o povo e a terra. O capítulo 26 termina com um compromisso mútuo: o povo promete obedecer, e o Senhor o declara seu povo próprio, santo e elevado.",
    "points": [
     "A alegria incluía levitas e estrangeiros",
     "A aliança é um compromisso de ambos os lados"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual fato da história de Israel o adorador recita ao oferecer as primícias?",
    "options": [
     "A libertação do Egito pela mão forte do Senhor",
     "A construção do tabernáculo no deserto do Sinai",
     "A conquista da primeira cidade de Canaã pelo exército",
     "A entrega das tábuas da lei a Moisés no monte"
    ],
    "explanation": "Deuteronômio 26:6-8 narra a opressão e o livramento do Egito.",
    "concept": "deut-firstfruits-confession"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que o israelita fazia com as primícias da colheita?",
    "options": [
     "Colocava-as num cesto e as entregava ao sacerdote no lugar escolhido",
     "Guardava-as em casa para a festa de fim de ano",
     "Dividia-as entre os vizinhos mais pobres da cidade, sem levar nada ao santuário",
     "Enterrava-as no campo como oferta à terra fértil"
    ],
    "explanation": "Deuteronômio 26:2-4 manda levar as primícias num cesto ao sacerdote.",
    "concept": "deut-firstfruits-confession"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A confissão começa dizendo: Meu pai era um arameu prestes a",
    "after": ".",
    "options": [
     "perecer",
     "emigrar",
     "voltar",
     "casar"
    ],
    "explanation": "Deuteronômio 26:5 diz que o pai era um arameu prestes a perecer.",
    "concept": "deut-firstfruits-confession"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Com quem o adorador se alegrava depois de entregar as primícias?",
    "options": [
     "Com a família, o levita e o estrangeiro",
     "Com os sacerdotes e os juízes da cidade",
     "Com os soldados e os oficiais do exército",
     "Com os reis e os príncipes de Israel"
    ],
    "explanation": "Deuteronômio 26:11 manda alegrar-se com o levita e o estrangeiro.",
    "concept": "deut-firstfruits-confession-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Por que a confissão das primícias conta a história do povo na primeira pessoa?",
    "options": [
     "Para que cada geração viva a salvação como sua, e não apenas como história dos pais",
     "Para que os sacerdotes pudessem decorar a história do povo e ensiná-la nas festas anuais",
     "Para que o povo esquecesse a escravidão no Egito antigo",
     "Para que apenas os mais velhos tivessem direito à oferta"
    ],
    "explanation": "Deuteronômio 26:5-10 usa a primeira pessoa para que o povo se reconheça como parte do livramento.",
    "concept": "deut-firstfruits-confession-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u06-l01": {
  "learn": [
   {
    "title": "Pedras, altar e Ebal",
    "body": "O capítulo 27 manda que, ao passar o Jordão, Israel erga pedras com a lei escrita e um altar no monte Ebal. Seis tribos ficariam no Gerizim para abençoar e seis no Ebal para amaldiçoar, e os levitas proclamariam doze maldições, às quais o povo respondia amém. A aliança é pública e solene, e cada pessoa se compromete.",
    "points": [
     "A lei seria escrita em pedras na entrada da terra",
     "O povo responde amém às maldições"
    ]
   },
   {
    "title": "Bênçãos para quem ouve",
    "body": "O capítulo 28 abre com as bênçãos: se Israel ouvir a voz do Senhor, será abençoado na cidade e no campo, nos filhos, nas colheitas e nos rebanhos. A bênção inclui vitória sobre inimigos e chuva em seu tempo. A promessa é abundante e ligada à obediência de aliança, e não a um mecanismo automático, pois nasce da graça de quem os escolheu.",
    "points": [
     "As bênçãos alcançam toda a vida",
     "A bênção nasce da aliança e da graça"
    ]
   },
   {
    "title": "Maldições que revertem o Êxodo",
    "body": "As maldições ocupam a maior parte do capítulo, e culminam em doenças, derrota, exílio e fome. A imagem final é a de voltar ao Egito em navios, e ali ser oferecidos como escravos sem que haja comprador. A salvação do Êxodo seria revertida. A advertência é grave, mas serve para despertar o povo antes que o caminho termine no desastre.",
    "points": [
     "As maldições revertem o Êxodo",
     "O aviso visa despertar antes do desastre"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Qual imagem encerra a longa seção de maldições do capítulo 28?",
    "options": [
     "O retorno ao Egito como escravos sem comprador",
     "A destruição do templo e a queda de Jerusalém naquele contexto",
     "A morte dos primogênitos em todas as casas",
     "A seca que durou três anos e meio na terra"
    ],
    "explanation": "Deuteronômio 28:68 fala do retorno ao Egito em navios, para serem vendidos como escravos.",
    "concept": "deut-blessings-curses"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que as tribos faziam nos montes Gerizim e Ebal?",
    "options": [
     "Proclamavam bênçãos e maldições da aliança diante do povo",
     "Ofereciam sacrifícios de ação de graças pela vitória sobre os inimigos de Israel",
     "Escolhiam o novo rei de Israel por votação",
     "Dividiam as terras entre as famílias de cada tribo"
    ],
    "explanation": "Deuteronômio 27:12-13 coloca seis tribos para abençoar e seis para amaldiçoar.",
    "concept": "deut-blessings-curses"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Depois de cada maldição proclamada pelos levitas, o povo respondia:",
    "after": ".",
    "options": [
     "amém",
     "assim",
     "seja",
     "ouvimos"
    ],
    "explanation": "Deuteronômio 27:15 manda o povo responder amém.",
    "concept": "deut-blessings-curses"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que significa reverter o Êxodo na última maldição?",
    "options": [
     "Voltar à escravidão da qual Deus os havia libertado",
     "Voltar às terras dadas aos antepassados em Canaã e reconstruir as cidades antigas",
     "Voltar ao monte Sinai para receber a lei de novo",
     "Voltar ao deserto para recomeçar a caminhada"
    ],
    "explanation": "Deuteronômio 28:68 descreve o retorno ao Egito em escravidão.",
    "concept": "deut-blessings-curses-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Como entender a relação entre bênção, maldição e obediência em Deuteronômio 28?",
    "options": [
     "Como o contexto de uma aliança em que a resposta do povo tem consequências reais",
     "Como uma regra mecânica na qual o sofrimento de alguém sempre prova culpa pessoal",
     "Como uma lista de ameaças que Deus nunca pretendia cumprir",
     "Como um código aplicado só aos reis e não ao povo"
    ],
    "explanation": "Deuteronômio 28 liga as consequências à fidelidade da aliança, sem apagar a graça que a sustenta.",
    "concept": "deut-blessings-curses-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u06-l02": {
  "learn": [
   {
    "title": "Aliança em Moabe",
    "body": "O capítulo 29 apresenta uma aliança feita em Moabe, além da feita no Horebe, em que todo o povo, do chefe ao lenhador, está diante do Senhor, e também as futuras gerações. Moisés adverte contra o coração que se afasta em segredo e diz que as coisas ocultas pertencem a Deus, mas as reveladas são nossas e dos nossos filhos, para que cumpramos a lei.",
    "points": [
     "A aliança alcança toda a comunidade e as futuras gerações",
     "Coisas reveladas pedem obediência"
    ]
   },
   {
    "title": "Retorno e restauração",
    "body": "O capítulo 30 prevê que, depois da bênção e da maldição, o povo, disperso entre as nações, se lembraria, voltaria ao Senhor com todo o coração e seria recolhido. Deus circuncidaria o seu coração para amá-lo. A restauração é obra de Deus e resposta humana. Paulo cita esta passagem em Romanos 10 ao falar da palavra de fé perto de nós.",
    "points": [
     "Deus promete restaurar o povo disperso",
     "Paulo cita o texto em Romanos 10"
    ]
   },
   {
    "title": "A palavra está perto",
    "body": "Moisés diz que este mandamento não é difícil demais nem está longe: não está no céu nem além do mar, mas muito perto, na boca e no coração. Em seguida, coloca diante do povo a vida e a morte, a bênção e a maldição, e conclui: escolhe, pois, a vida. A obediência é possível porque Deus se fez próximo por sua palavra.",
    "points": [
     "A palavra está perto, na boca e no coração",
     "Escolher a vida é amar e obedecer a Deus"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Onde Moisés diz que a palavra de Deus está, em Deuteronômio 30?",
    "options": [
     "Muito perto, na boca e no coração do povo",
     "Longe, no céu, onde só Deus pode alcançá-la",
     "Além do mar, em terras distantes de Israel",
     "Guardada no tabernáculo, só ao alcance dos sacerdotes"
    ],
    "explanation": "Deuteronômio 30:14 diz que a palavra está muito perto, na boca e no coração.",
    "concept": "deut-choose-life"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Deus promete fazer com o coração do povo na restauração?",
    "options": [
     "Circuncidá-lo para que o ame de todo o coração",
     "Substituí-lo por um novo, sem lembranças do passado",
     "Enrijecê-lo para que resista aos inimigos de fora",
     "Cobri-lo com uma lei escrita em tábuas de pedra"
    ],
    "explanation": "Deuteronômio 30:6 promete que o Senhor circuncidará o coração do povo.",
    "concept": "deut-choose-life"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés disse ao povo: Escolhe, pois, a",
    "after": ".",
    "options": [
     "vida",
     "paz",
     "lei",
     "terra"
    ],
    "explanation": "Deuteronômio 30:19 conclui com a ordem: escolhe, pois, a vida.",
    "concept": "deut-choose-life"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Moisés diz sobre as coisas ocultas e as reveladas?",
    "options": [
     "As ocultas pertencem a Deus, e as reveladas são nossas para cumprir",
     "As ocultas devem ser investigadas e as reveladas ignoradas",
     "Ambas pertencem aos sacerdotes, que devem interpretá-las",
     "Ambas devem ser mantidas em segredo diante dos estrangeiros e de outros povos"
    ],
    "explanation": "Deuteronômio 29:29 diz que as coisas reveladas pertencem a nós e aos nossos filhos.",
    "concept": "deut-choose-life-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a afirmação de que a palavra está perto significa para a obediência?",
    "options": [
     "Que a obediência é possível porque Deus se fez próximo em sua palavra",
     "Que a obediência depende da inteligência de cada pessoa",
     "Que a obediência é um mérito que se conquista apenas com muito esforço pessoal",
     "Que a obediência só é exigida dos mais capacitados"
    ],
    "explanation": "Deuteronômio 30:11-14 diz que o mandamento não está longe, mas perto, para ser cumprido.",
    "concept": "deut-choose-life-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u06-l03": {
  "learn": [
   {
    "title": "Moisés entrega a liderança",
    "body": "No capítulo 31, Moisés, com cento e vinte anos, diz que não pode mais sair e entrar, e que o Senhor mesmo atravessará adiante deles. Chama Josué diante de todo Israel e o exorta: Sê forte e corajoso, pois o Senhor teu Deus é o que vai contigo, não te deixará nem te desamparará. A transição é feita na presença do povo e firmada na promessa da presença de Deus.",
    "points": [
     "Moisés exorta Josué diante do povo",
     "A força de Josué vem da presença de Deus"
    ]
   },
   {
    "title": "A leitura pública da lei",
    "body": "Moisés escreve a lei e a entrega aos sacerdotes e anciãos, mandando lê-la ao povo a cada sete anos, na festa dos Tabernáculos, diante de todo o povo: homens, mulheres, crianças e estrangeiros. Todos, inclusive os mais novos, deviam ouvir, aprender e temer o Senhor. A fé é transmitida em assembleia, sem exclusões de idade, sexo ou origem.",
    "points": [
     "A lei era lida a cada sete anos ao povo todo",
     "Crianças e estrangeiros também ouviam"
    ]
   },
   {
    "title": "A canção como testemunho",
    "body": "Deus manda Moisés escrever um cântico e ensiná-lo ao povo, como testemunha contra Israel, pois sabia que o povo se desviaria. O cântico do capítulo 32 louva a Rocha, de obras perfeitas, e narra a infidelidade do povo e a compaixão final de Deus. Uma canção é fácil de memorizar, e guarda a lembrança da fidelidade de Deus por gerações.",
    "points": [
     "O cântico servia de testemunho e memória",
     "A Rocha é fiel, mesmo quando o povo falha"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem devia ouvir a leitura pública da lei a cada sete anos?",
    "options": [
     "Homens, mulheres, crianças e estrangeiros",
     "Apenas os homens adultos de cada tribo de Israel",
     "Somente os sacerdotes e os anciãos do povo",
     "Os reis e os juízes que governavam o povo"
    ],
    "explanation": "Deuteronômio 31:12 reúne homens, mulheres, crianças e estrangeiros.",
    "concept": "deut-joshua-song"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Em que festa a lei era lida diante de todo o povo?",
    "options": [
     "Na festa dos Tabernáculos, no ano da remissão",
     "Na festa da Páscoa, no primeiro mês do ano",
     "No Dia da Expiação, com jejum e arrependimento",
     "Na festa das Trombetas, no início do sétimo mês"
    ],
    "explanation": "Deuteronômio 31:10-11 situa a leitura na festa dos Tabernáculos.",
    "concept": "deut-joshua-song"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A Josué, Moisés disse: Sê forte e",
    "after": ", pois o Senhor vai contigo.",
    "options": [
     "corajoso",
     "fiel",
     "perseverante",
     "justo"
    ],
    "explanation": "Deuteronômio 31:6 manda ser forte e corajoso.",
    "concept": "deut-joshua-song"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Para que servia o cântico que Moisés ensinou ao povo?",
    "options": [
     "Para ser testemunha contra Israel e guardar a memória da fidelidade de Deus",
     "Para ser cantado apenas na dedicação do futuro templo",
     "Para substituir a leitura da lei nas festas do ano",
     "Para ser usado pelos sacerdotes durante os sacrifícios no altar do santuário"
    ],
    "explanation": "Deuteronômio 31:19 chama o cântico de testemunha contra Israel.",
    "concept": "deut-joshua-song-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a promessa de que Deus irá com Josué ensina sobre a transição de liderança?",
    "options": [
     "Que a missão não depende de um líder, mas da presença de Deus com o povo",
     "Que a missão depende do preparo militar do novo líder e do tamanho do exército",
     "Que a missão termina quando o líder anterior morre",
     "Que a missão só prossegue com a aprovação de Moisés"
    ],
    "explanation": "Deuteronômio 31:6-8 liga a coragem de Josué à presença do Senhor.",
    "concept": "deut-joshua-song-2",
    "difficulty": "hard"
   }
  ]
 },
 "deuteronomy-u06-l04": {
  "learn": [
   {
    "title": "A bênção das tribos",
    "body": "No capítulo 33, Moisés abençoa as tribos antes de morrer, como Jacó fizera em Gênesis 49. A bênção começa recordando a vinda do Senhor do Sinai e a lei dada ao povo. Cada tribo recebe uma palavra: Judá, ajuda contra inimigos; Levi, o ensino da lei; Benjamim, o abrigo do Senhor; José, a abundância da terra. A despedida é feita em forma de bênção.",
    "points": [
     "Moisés abençoa as tribos como Jacó fizera",
     "Cada tribo recebe uma palavra própria"
    ]
   },
   {
    "title": "O Deus eterno é refúgio",
    "body": "A bênção termina com louvor: Não há ninguém como o Deus de Jesurum, que cavalga pelos céus para te socorrer. O eterno Deus é o teu refúgio, e embaixo estão os braços eternos. Israel é feliz, povo salvo pelo Senhor. A despedida de Moisés não termina com ele, mas com o louvor a Deus, que sustenta o povo com os seus braços.",
    "points": [
     "Deus é refúgio com braços eternos",
     "A despedida termina em louvor ao Senhor"
    ]
   },
   {
    "title": "A morte de Moisés no Nebo",
    "body": "Moisés sobe ao monte Nebo e vê toda a terra prometida. Ali morre, aos cento e vinte anos, com a vista intacta e o vigor preservado, e o Senhor o sepulta num vale em Moabe, sem que se conheça o túmulo. O povo chora trinta dias. O texto elogia Moisés como profeta com quem o Senhor falava face a face, e Josué, cheio do espírito de sabedoria, assume.",
    "points": [
     "Moisés vê a terra e morre no monte Nebo",
     "Josué assume cheio de sabedoria"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem sucedeu Moisés na liderança do povo?",
    "options": [
     "Josué, filho de Num, cheio do espírito de sabedoria",
     "Calebe, filho de Jefoné, da tribo de Judá",
     "Eleazar, filho de Arão, sumo sacerdote de Israel",
     "Finéias, neto de Arão, que agira com zelo em Peor"
    ],
    "explanation": "Deuteronômio 34:9 diz que Josué, filho de Num, ficou cheio do espírito de sabedoria.",
    "concept": "deut-moses-finale"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "De onde Moisés viu a terra prometida antes de morrer?",
    "options": [
     "Do monte Nebo, no cume do Pisga",
     "Da margem do rio Jordão, perto de Jericó",
     "Do monte Sinai, onde recebeu a lei de Deus",
     "Da montanha de Hebrom, onde estavam os patriarcas"
    ],
    "explanation": "Deuteronômio 34:1 diz que Moisés subiu ao monte Nebo, ao cume do Pisga.",
    "concept": "deut-moses-finale"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O povo chorou por Moisés durante",
    "after": "dias.",
    "options": [
     "trinta",
     "sete",
     "quarenta",
     "setenta"
    ],
    "explanation": "Deuteronômio 34:8 diz que o povo chorou trinta dias.",
    "concept": "deut-moses-finale"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como Deuteronômio 34 descreve a relação de Moisés com Deus?",
    "options": [
     "Como um profeta com quem o Senhor falava face a face",
     "Como um sacerdote que oferecia sacrifícios no santuário",
     "Como um rei que governava o povo com autoridade",
     "Como um juiz que julgava as causas do povo de Israel"
    ],
    "explanation": "Deuteronômio 34:10 diz que o Senhor conhecia Moisés face a face.",
    "concept": "deut-moses-finale-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o fim de Deuteronômio mostra ao deixar a promessa ainda por cumprir?",
    "options": [
     "Que a promessa de Deus continua além da vida de seus servos",
     "Que a promessa foi cancelada pela morte de Moisés antes da entrada na terra",
     "Que a promessa dependia da força do líder do povo",
     "Que a promessa seria cumprida só em outra geração"
    ],
    "explanation": "Deuteronômio 34:1-9 mostra Moisés vendo a terra de longe, e Josué assumindo para entrar nela.",
    "concept": "deut-moses-finale-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u01-l01": {
  "learn": [
   {
    "title": "Um livro sem o nome de Deus",
    "body": "Ester se passa na Pérsia, no reinado de Assuero, identificado em geral com Xerxes I, no século V a.C. O livro conta a vida dos judeus que ficaram na diáspora depois do exílio. O nome de Deus não aparece em nenhum versículo, e isso convida o leitor a perceber a providência silenciosa que conduz os acontecimentos, sem milagres espetaculares.",
    "points": [
     "A história se passa na diáspora persa",
     "Deus age de modo discreto e silencioso"
    ]
   },
   {
    "title": "Vasti e o poder do império",
    "body": "O livro abre com um banquete de cento e oitenta dias que exibe a riqueza do rei. Vasti recusa-se a comparecer quando chamada e é deposta, por conselho dos oficiais, que temiam o exemplo para as demais mulheres. O texto mostra um império de poder vistoso, mas frágil: o orgulho de um rei decide destinos com facilidade, e as leis persas eram irrevogáveis.",
    "points": [
     "O banquete mostra o orgulho do império",
     "Vasti é deposta depois de recusar o rei"
    ]
   },
   {
    "title": "Ester, a órfã que se torna rainha",
    "body": "Mardoqueu, judeu da tribo de Benjamim, cria a prima órfã Hadassa, também chamada Ester. Ela é levada ao palácio entre as jovens do concurso, ganha o favor de Hegai e do rei e se torna rainha, sem revelar o seu povo, por orientação de Mardoqueu. Este ainda descobre uma conspiração contra o rei e o fato é registrado nas crônicas, detalhe que voltará.",
    "points": [
     "Mardoqueu orienta Ester a não revelar o seu povo",
     "A denúncia da conspiração fica registrada"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Em que contexto histórico se passa a narrativa de Ester?",
    "options": [
     "Na diáspora, sob o domínio do império persa",
     "Na terra de Israel, durante o reinado de Davi",
     "No Egito, antes da saída do povo para o deserto",
     "Na Babilônia, logo depois da queda de Jerusalém"
    ],
    "explanation": "Ester 1:1 situa a história no reinado de Assuero, que governava da Índia à Etiópia.",
    "concept": "esther-c01"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que Vasti foi deposta do posto de rainha?",
    "options": [
     "Porque se recusou a comparecer quando o rei a chamou",
     "Porque tentou conspirar contra o rei e seus oficiais",
     "Porque se casou em segredo com um dos conselheiros",
     "Porque adorou deuses de outros povos no palácio real"
    ],
    "explanation": "Ester 1:12,19 diz que Vasti não quis vir e foi afastada da presença do rei.",
    "concept": "esther-c01"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Mardoqueu criou Ester, sua prima",
    "after": ", como se fosse sua filha.",
    "options": [
     "órfã",
     "irmã",
     "viúva",
     "sobrinha"
    ],
    "explanation": "Ester 2:7 diz que ele criava Hadassa, a Ester, porque ela era órfã.",
    "concept": "esther-c01"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Mardoqueu pediu a Ester a respeito de sua origem?",
    "options": [
     "Que não revelasse o seu povo nem a sua família",
     "Que contasse a todos que era judia e orgulhosa disso",
     "Que escondesse também o nome de Mardoqueu do rei",
     "Que mudasse de cidade e vivesse longe do palácio"
    ],
    "explanation": "Ester 2:10 diz que Mardoqueu lhe ordenou que não declarasse o seu povo.",
    "concept": "esther-c01-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a ausência do nome de Deus em Ester sugere ao leitor?",
    "options": [
     "Que Deus conduz a história por meio de eventos aparentemente comuns",
     "Que Deus havia abandonado o seu povo na terra da Pérsia por causa do exílio",
     "Que o autor do livro não acreditava em um Deus pessoal",
     "Que os fatos narrados aconteceram sem nenhum propósito"
    ],
    "explanation": "Ester 1–2 mostra uma cadeia de acontecimentos que prepara a libertação, sem milagres explícitos.",
    "concept": "esther-c01-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u01-l02": {
  "learn": [
   {
    "title": "Mardoqueu não se curva",
    "body": "Assuero promove Hamã, o agagita, acima de todos os oficiais, e manda que todos se curvem diante dele. Mardoqueu se recusa. O texto não explica o motivo com clareza; pode ter sido por razões religiosas ou pela antiga inimizade entre Israel e os amalequitas, ligados a Agague. Hamã, ferido no orgulho, quer destruir não só Mardoqueu, mas todo o povo dele.",
    "points": [
     "Hamã reage à recusa com ódio de todo o povo",
     "O motivo de Mardoqueu é discutido"
    ]
   },
   {
    "title": "Um decreto e um sorteio",
    "body": "Hamã lança o pur, a sorte, para escolher o dia da destruição, e persuade o rei, com dinheiro e acusações vagas, a assinar um decreto contra um povo cujas leis eram diferentes. As cartas partem para todas as províncias, ordenando a morte de judeus no dia treze do mês de Adar. Enquanto isso, o rei e Hamã se sentam para beber, indiferentes à cidade perturbada.",
    "points": [
     "O pur marca a data da matança",
     "O rei autoriza o decreto sem refletir"
    ]
   },
   {
    "title": "Para um tempo como este",
    "body": "Mardoqueu, em sacos e cinzas, envia a Ester uma cópia do decreto e pede que ela fale ao rei. Ester teme, pois quem entrava sem ser chamado podia morrer. Mardoqueu responde que o livramento viria de outro lugar, mas que ela e a casa do pai pereceriam: Quem sabe se para um tempo como este chegaste ao reino? Ester decide ir, jejuando por três dias.",
    "points": [
     "Mardoqueu a lembra do seu lugar no reino",
     "Ester decide arriscar-se depois do jejum"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Hamã decidiu fazer ao ver que Mardoqueu não se curvava?",
    "options": [
     "Destruir todos os judeus do império, e não só Mardoqueu",
     "Pedir ao rei que expulsasse Mardoqueu do palácio",
     "Oferecer a Mardoqueu um cargo alto no palácio para comprá-lo",
     "Esperar que o rei o punisse por conta própria"
    ],
    "explanation": "Ester 3:6 diz que Hamã quis destruir todo o povo de Mardoqueu.",
    "concept": "esther-c02"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Como foi escolhido o dia do extermínio dos judeus?",
    "options": [
     "Por um sorteio chamado pur, lançado diante de Hamã",
     "Por uma consulta ao rei que fixou o mês da festa",
     "Por uma ordem de Mardoqueu transmitida às províncias",
     "Por um acordo entre os oficiais do palácio real"
    ],
    "explanation": "Ester 3:7 diz que lançaram o pur, isto é, a sorte, diante de Hamã.",
    "concept": "esther-c02"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Mardoqueu perguntou: Quem sabe se para um tempo como este chegaste ao",
    "after": "?",
    "options": [
     "reino",
     "palácio",
     "trono",
     "povo"
    ],
    "explanation": "Ester 4:14 traz a pergunta sobre o reino.",
    "concept": "esther-c02"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Por que Ester hesitou em procurar o rei?",
    "options": [
     "Porque entrar sem ser chamado podia custar a vida",
     "Porque não queria revelar o seu nome ao rei",
     "Porque estava doente e não podia sair do palácio naquele contexto",
     "Porque o rei já não a recebia havia anos"
    ],
    "explanation": "Ester 4:11 explica que quem entrasse sem ser chamado seria morto, salvo se o rei estendesse o cetro.",
    "concept": "esther-c02-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a resposta de Mardoqueu sugere sobre a ação de Deus e a responsabilidade humana?",
    "options": [
     "Que Deus tem recursos, mas convida as pessoas a agirem na hora certa",
     "Que Deus age sozinho e não precisa de ninguém para agir",
     "Que a responsabilidade humana não importa para o plano divino de salvação",
     "Que Deus age apenas por meio dos reis e dos poderosos"
    ],
    "explanation": "Ester 4:14 diz que o livramento viria de outro lugar, mas Ester é chamada a agir.",
    "concept": "esther-c02-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u01-l03": {
  "learn": [
   {
    "title": "Banquetes estratégicos",
    "body": "Ester põe vestes reais e entra no pátio. O rei estende o cetro de ouro e promete até metade do reino. Ela, em vez de pedir de imediato, convida o rei e Hamã para um banquete, e depois para um segundo. A espera pode parecer estranha, mas permite preparar o terreno com paciência e sabedoria, e coloca Hamã onde ele se sente honrado, enquanto a queda se aproxima.",
    "points": [
     "O cetro de ouro mostra o favor do rei",
     "Ester adia o pedido com sabedoria"
    ]
   },
   {
    "title": "Uma noite sem sono",
    "body": "Hamã manda erguer uma forca de cinquenta côvados para Mardoqueu. Naquela noite, o rei não consegue dormir e manda ler as crônicas, onde descobre que Mardoqueu o salvara de uma conspiração sem receber honra alguma. Quando Hamã chega, o rei pergunta o que fazer a quem ele quer honrar. Hamã, pensando em si, sugere honras enormes, e acaba obrigado a honrar Mardoqueu.",
    "points": [
     "A insônia do rei desencadeia a reviravolta",
     "Hamã propõe honras que acabam sendo de Mardoqueu"
    ]
   },
   {
    "title": "A queda de Hamã",
    "body": "No segundo banquete, Ester pede a vida para si e para o seu povo, e denuncia Hamã como o inimigo. O rei, irado, sai ao jardim, e Hamã, ao implorar a Ester, parece se atirar sobre o leito dela. O rei volta, e Hamã é enforcado na própria forca que preparara. A inversão é completa: o armador da armadilha cai nela.",
    "points": [
     "Ester revela a trama de Hamã ao rei",
     "Hamã morre na forca que fez para Mardoqueu"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Ester fez no segundo banquete diante do rei e de Hamã?",
    "options": [
     "Pediu a própria vida e a do seu povo e denunciou Hamã",
     "Pediu metade do reino para dividir com Mardoqueu",
     "Pediu que o rei deixasse o palácio e viajasse com ela",
     "Pediu que Hamã fosse exilado para uma ilha distante"
    ],
    "explanation": "Ester 7:3-6 registra o pedido de vida e a denúncia de Hamã como adversário.",
    "concept": "esther-c03"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que levou o rei a lembrar do serviço de Mardoqueu?",
    "options": [
     "Uma noite de insônia em que mandou ler as crônicas",
     "Um sonho em que viu Mardoqueu salvar o seu trono",
     "Um pedido de Ester feito durante o primeiro banquete",
     "Uma carta de Mardoqueu enviada de fora do palácio"
    ],
    "explanation": "Ester 6:1-2 conta que o rei, sem sono, mandou trazer as crônicas.",
    "concept": "esther-c03"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Hamã foi enforcado na",
    "after": "que havia preparado para Mardoqueu.",
    "options": [
     "forca",
     "praça",
     "torre",
     "cruz"
    ],
    "explanation": "Ester 7:10 diz que Hamã foi enforcado na forca que preparara a Mardoqueu.",
    "concept": "esther-c03"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como Hamã reagiu quando o rei perguntou como honrar alguém?",
    "options": [
     "Pensou que o rei falava dele e sugeriu honras enormes",
     "Sugeriu uma recompensa simples em prata ao homem honrado",
     "Pediu que a honra fosse dada a Mardoqueu desde o começo",
     "Disse que o rei devia se calar em honra aos deuses"
    ],
    "explanation": "Ester 6:6-9 mostra Hamã crendo que a honra seria para ele.",
    "concept": "esther-c03-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que as reviravoltas de Ester 5–7 sugerem sobre o orgulho e a justiça?",
    "options": [
     "Que o orgulho pode cavar a própria queda, e a justiça tarda mas chega",
     "Que o orgulho sempre leva ao sucesso e à glória nos palácios dos reis",
     "Que a justiça depende somente da sorte e do acaso",
     "Que a maldade nunca recebe consequência nesta vida"
    ],
    "explanation": "Ester 7:10 mostra Hamã caindo na armadilha que ele mesmo preparou.",
    "concept": "esther-c03-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u01-l04": {
  "learn": [
   {
    "title": "Um decreto que não se desfaz",
    "body": "As leis persas não podiam ser revogadas, de modo que o decreto de Hamã continuava de pé. A solução do rei foi permitir que Mardoqueu e Ester escrevessem outro decreto, que autorizava os judeus a se defender em todas as províncias. Assim, o povo não ficou sem recursos: em vez de anular a lei, deu-se aos judeus o direito de resistir no dia marcado.",
    "points": [
     "O decreto antigo não podia ser anulado",
     "Um novo decreto autorizou a defesa"
    ]
   },
   {
    "title": "Reversão e defesa",
    "body": "No dia treze de Adar, os judeus se reuniram nas cidades e se defenderam dos que buscavam seu mal. O texto repete que não tocaram nos despojos, para mostrar que o objetivo era a defesa e não o lucro. O medo dos judeus caiu sobre os povos, e muitos se declararam judeus. O dia da ameaça se tornou dia de livramento.",
    "points": [
     "O povo se defendeu e não tomou despojos",
     "O dia de luto virou dia de festa"
    ]
   },
   {
    "title": "O dia de Purim",
    "body": "Mardoqueu escreveu a todos os judeus que guardassem os dias catorze e quinze de Adar como dias de banquetes, alegria, envio de porções e presentes aos pobres. O nome Purim vem do pur, a sorte de Hamã. A festa ensina a lembrar o livramento, a partilhar a alegria e a cuidar dos necessitados. O livro termina com a grandeza de Mardoqueu a serviço do bem de seu povo.",
    "points": [
     "Purim recorda o livramento com alegria e partilha",
     "Os pobres recebiam presentes na festa"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Purim comemora?",
    "options": [
     "O livramento dos judeus da ameaça de Hamã",
     "A entrega da lei no monte Sinai por Moisés",
     "A dedicação do segundo templo em Jerusalém",
     "A chegada do povo à terra prometida de Canaã"
    ],
    "explanation": "Ester 9:26-28 liga Purim ao livramento narrado no livro.",
    "concept": "esther-c04"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que o rei permitiu um novo decreto, em vez de revogar o antigo?",
    "options": [
     "Porque as leis persas não podiam ser revogadas depois de seladas",
     "Porque Hamã ainda tinha muitos aliados no palácio real",
     "Porque Ester preferiu que a lei antiga continuasse valendo para todos",
     "Porque Mardoqueu não aceitou a revogação da lei"
    ],
    "explanation": "Ester 8:8 diz que o que se escreve em nome do rei e se sela com o anel não se pode revogar.",
    "concept": "esther-c04"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O nome Purim vem do",
    "after": ", a sorte lançada por Hamã.",
    "options": [
     "pur",
     "dia",
     "rei",
     "mês"
    ],
    "explanation": "Ester 9:24,26 liga o nome Purim ao pur lançado por Hamã.",
    "concept": "esther-c04"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que os judeus não fizeram com os despojos dos inimigos?",
    "options": [
     "Não tocaram neles, pois buscavam defesa e não lucro",
     "Dividiram-nos entre os pobres durante a festa",
     "Entregaram-nos ao rei como sinal de lealdade",
     "Levaram-nos a Jerusalém para o tesouro do templo restaurado"
    ],
    "explanation": "Ester 9:10,15-16 repete que não puseram a mão nos despojos.",
    "concept": "esther-c04-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a prática de Purim ensina sobre como lembrar o livramento de Deus?",
    "options": [
     "Que se lembra com alegria, partilha de comida e cuidado dos pobres",
     "Que se lembra com jejum e silêncio por todo o ano",
     "Que se lembra só nos templos, sem a participação das famílias e dos pobres",
     "Que se lembra apenas pelos ritos que os sacerdotes fazem"
    ],
    "explanation": "Ester 9:22 une banquetes, alegria, envio de porções e presentes aos pobres.",
    "concept": "esther-c04-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u02-l01": {
  "learn": [
   {
    "title": "O império e as suas regras",
    "body": "O livro apresenta Assuero como um rei de poder imenso, que governa cento e vinte e sete províncias da Índia à Etiópia. As festas de Susã exibem o luxo do reino e mostram que as decisões políticas se misturam com vaidade e bebida. Quando Vasti se recusa, o rei age pela opinião de seus conselheiros, e a lei sela o destino dela.",
    "points": [
     "O rei governa cento e vinte e sete províncias",
     "As decisões se misturam com vaidade"
    ]
   },
   {
    "title": "O concurso e as escolhas",
    "body": "Depois da deposição de Vasti, jovens são reunidas no palácio para um tempo de preparação, e o rei escolhe a que lhe agradar. Esse relato mostra a situação vulnerável das mulheres no sistema real, e a dificuldade moral de Ester, que se vê num contexto não escolhido por ela. Os leitores discutem como avaliar suas escolhas, mas o texto destaca o favor que ela encontra.",
    "points": [
     "Ester vive num contexto que não escolheu",
     "O texto destaca o favor que ela encontra"
    ]
   },
   {
    "title": "Mardoqueu à porta do rei",
    "body": "Mardoqueu fica sentado à porta do rei, posição ligada a funções de serviço. Ali descobre que dois eunucos tramam matar o rei, e avisa Ester, que informa o rei em nome de Mardoqueu. Os culpados são enforcados, e o fato é escrito no livro das crônicas. O gesto de lealdade fica sem recompensa, e aguarda o momento certo para ser lembrado.",
    "points": [
     "Mardoqueu revela uma conspiração por meio de Ester",
     "O serviço é registrado, mas ainda não recompensado"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Quem Ester era antes de se tornar rainha?",
    "options": [
     "Uma judia órfã criada por seu primo Mardoqueu",
     "Uma princesa persa filha de um conselheiro do rei",
     "Uma serva da rainha Vasti, treinada para o palácio",
     "Uma nobre da Babilônia exilada pela guerra"
    ],
    "explanation": "Ester 2:7 apresenta Ester como órfã, criada por Mardoqueu.",
    "concept": "esther-u02-c01"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Que descoberta Mardoqueu fez à porta do rei?",
    "options": [
     "Um plano de dois eunucos para matar o rei",
     "Um plano de Hamã para tomar o trono do império",
     "Uma carta secreta enviada aos inimigos de Susã",
     "Um erro nas contas dos tesouros do palácio real"
    ],
    "explanation": "Ester 2:21-22 conta que Mardoqueu soube da conspiração e avisou Ester.",
    "concept": "esther-u02-c01"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O império de Assuero ia da Índia até a",
    "after": ".",
    "options": [
     "Etiópia",
     "Babilônia",
     "Grécia",
     "Arábia"
    ],
    "explanation": "Ester 1:1 diz que Assuero reinava da Índia até a Etiópia.",
    "concept": "esther-u02-c01"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que aconteceu com a denúncia de Mardoqueu depois que os conspiradores foram punidos?",
    "options": [
     "Foi registrada no livro das crônicas do rei",
     "Foi esquecida e nunca mais mencionada no palácio",
     "Foi recompensada logo com um cargo de governador",
     "Foi enviada em carta a todas as províncias"
    ],
    "explanation": "Ester 2:23 diz que o fato foi escrito no livro das crônicas diante do rei.",
    "concept": "esther-u02-c01-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "Por que Ester 1–2 apresenta o pano de fundo do poder persa antes do conflito?",
    "options": [
     "Para mostrar o contexto em que a providência prepara o futuro livramento",
     "Para provar que o império persa era o mais justo do mundo",
     "Para ensinar que os judeus deviam adotar os costumes persas",
     "Para mostrar que o rei era amigo de Mardoqueu e dos judeus desde o início"
    ],
    "explanation": "Ester 1–2 monta o cenário em que Ester e Mardoqueu estarão posicionados quando vier a crise.",
    "concept": "esther-u02-c01-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u02-l02": {
  "learn": [
   {
    "title": "Hamã sobe ao poder",
    "body": "No começo do capítulo 3, o rei engrandece Hamã, filho de Hamedata, o agagita, e coloca o seu assento acima dos demais príncipes. A menção de Agague lembra o rei amalequita de 1 Samuel 15, e sugere que a tensão com Mardoqueu, um benjamita como Saul, tem raízes antigas. O texto faz o leitor perceber que o conflito é maior do que um desentendimento pessoal.",
    "points": [
     "Hamã é descrito como agagita, ligado aos amalequitas",
     "A tensão tem raízes antigas na história de Israel"
    ]
   },
   {
    "title": "O argumento de Hamã",
    "body": "Hamã diz ao rei que há um povo disperso e à parte, com leis diferentes, que não cumpre as leis do rei. Não nomeia os judeus e oferece dez mil talentos de prata. O argumento mistura verdade e mentira: o povo é de fato diferente, mas não é desleal. É um padrão conhecido de preconceito: generalizar a diferença para justificar a violência.",
    "points": [
     "Hamã usa a diferença do povo como pretexto",
     "Ele oferece prata para comprar a decisão do rei"
    ]
   },
   {
    "title": "A cidade perturbada",
    "body": "O decreto é selado com o anel do rei e enviado aos correios, e o texto diz que o rei e Hamã se sentaram para beber enquanto a cidade de Susã ficava perplexa. O contraste mostra a frieza do poder e a angústia do povo comum. A narrativa convida o leitor a olhar com compaixão para quem sofre as consequências de decisões tomadas sem consciência.",
    "points": [
     "O decreto é selado com o anel real",
     "O contraste mostra a frieza do poder"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Hamã convenceu o rei a assinar o decreto?",
    "options": [
     "Descreveu um povo diferente que não cumpria as leis do rei",
     "Mostrou provas de que os judeus conspiravam contra o rei",
     "Pediu a ajuda de Ester para convencer o rei a agir",
     "Citou uma profecia de que o império cairia sem esse decreto"
    ],
    "explanation": "Ester 3:8 apresenta a acusação de um povo disperso, com leis diferentes.",
    "concept": "esther-u02-c02"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Hamã ofereceu ao rei para a execução do plano?",
    "options": [
     "Dez mil talentos de prata para o tesouro real",
     "Cem cavalos de guerra para o exército do rei naquele contexto",
     "Uma parte das terras que viesse a conquistar",
     "Um novo palácio construído na cidade de Susã"
    ],
    "explanation": "Ester 3:9 diz que Hamã prometeu dez mil talentos de prata.",
    "concept": "esther-u02-c02"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O decreto foi selado com o",
    "after": "do rei.",
    "options": [
     "anel",
     "cetro",
     "selo",
     "trono"
    ],
    "explanation": "Ester 3:10,12 diz que o decreto foi selado com o anel do rei.",
    "concept": "esther-u02-c02"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que o contraste do rei e Hamã bebendo diante da cidade perturbada revela?",
    "options": [
     "A frieza de quem decide sem se importar com o sofrimento do povo",
     "A alegria do povo de Susã ao receber a notícia do decreto novo do rei",
     "O medo dos oficiais diante da ira do rei Assuero",
     "A pressa do rei em fazer as celebrações do império"
    ],
    "explanation": "Ester 3:15 diz que o rei e Hamã se assentaram a beber, enquanto Susã estava perturbada.",
    "concept": "esther-u02-c02-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a argumentação de Hamã mostra sobre a origem de perseguições a minorias?",
    "options": [
     "Que se transforma a diferença em ameaça para justificar a violência",
     "Que as minorias sempre provocam as perseguições que sofrem por seus costumes",
     "Que a perseguição vem sempre da lei e nunca dos indivíduos",
     "Que o preconceito desaparece quando há dinheiro suficiente"
    ],
    "explanation": "Ester 3:8 usa a diferença de leis como pretexto para a destruição do povo.",
    "concept": "esther-u02-c02-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u02-l03": {
  "learn": [
   {
    "title": "Luto e clamor",
    "body": "Quando Mardoqueu soube do decreto, rasgou as vestes, vestiu-se de saco e cinzas e clamou em alta voz pela cidade. Em cada província, os judeus jejuaram, choraram e lamentaram, e muitos se deitaram em saco e cinzas. A reação mostra o desamparo diante do poder, mas também uma comunidade que se reconhece como um só corpo em tempo de crise.",
    "points": [
     "Mardoqueu e os judeus responderam com luto e jejum",
     "A crise une a comunidade como um só corpo"
    ]
   },
   {
    "title": "As mensagens entre Ester e Mardoqueu",
    "body": "Ester, ao saber, manda roupas para Mardoqueu e depois o eunuco Hatá para saber o que se passava. Mardoqueu envia a cópia do decreto e pede que ela interceda. Ester lembra que não fora chamada havia trinta dias, e a lei de quem se aproxima sem convite é a morte. Mardoqueu responde com firmeza, e o diálogo mostra como as decisões difíceis se dão em conversas honestas.",
    "points": [
     "Mensageiros levam as palavras entre os dois",
     "A lei do palácio torna o pedido perigoso"
    ]
   },
   {
    "title": "Se perecer, pereci",
    "body": "Ester pede a Mardoqueu que reúna os judeus de Susã e jejuem por ela por três dias, e promete: Entrarei ao rei, ainda que não seja segundo a lei; se perecer, pereci. A coragem dela não nega o medo, mas o supera pelo compromisso com o povo. O jejum, no texto, é ato de dependência, mesmo sem a menção explícita de oração.",
    "points": [
     "Ester pede jejum antes de agir",
     "A coragem convive com o medo"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Mardoqueu reagiu ao saber do decreto?",
    "options": [
     "Rasgou as vestes, vestiu-se de saco e cinzas e clamou pela cidade",
     "Fugiu de Susã e procurou refúgio em outra província",
     "Escreveu uma carta ao rei oferecendo a sua própria vida em lugar do povo",
     "Organizou um exército para defender os judeus"
    ],
    "explanation": "Ester 4:1 descreve o luto de Mardoqueu.",
    "concept": "esther-u02-c03"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que Ester pediu aos judeus de Susã antes de se apresentar ao rei?",
    "options": [
     "Que jejuassem por ela durante três dias e três noites",
     "Que escondessem as famílias nas casas de vizinhos persas",
     "Que juntassem prata para oferecer ao rei de presente",
     "Que saíssem da cidade antes que o decreto fosse cumprido"
    ],
    "explanation": "Ester 4:16 pede um jejum de três dias.",
    "concept": "esther-u02-c03"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Ester disse: Se perecer,",
    "after": ".",
    "options": [
     "pereci",
     "falei",
     "orei",
     "voltei"
    ],
    "explanation": "Ester 4:16 registra: Se perecer, pereci.",
    "concept": "esther-u02-c03"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Por que o convite do rei era um problema para Ester?",
    "options": [
     "Porque não era chamada pelo rei havia trinta dias",
     "Porque o rei já a havia deposto do posto de rainha",
     "Porque Hamã a vigiava dia e noite no palácio",
     "Porque o rei estava viajando longe de Susã"
    ],
    "explanation": "Ester 4:11 diz que já fazia trinta dias que não era chamada.",
    "concept": "esther-u02-c03-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a decisão de Ester revela sobre a relação entre medo e coragem?",
    "options": [
     "Que a coragem age apesar do medo, apoiada em compromisso e em comunidade",
     "Que a coragem nasce apenas de quem nunca sente medo",
     "Que o medo deve ser eliminado antes de qualquer ação",
     "Que a coragem é uma virtude exclusiva dos reis, das rainhas e dos seus oficiais"
    ],
    "explanation": "Ester 4:16 mostra Ester decidindo agir com o apoio do jejum comunitário, mesmo diante do risco.",
    "concept": "esther-u02-c03-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u02-l04": {
  "learn": [
   {
    "title": "O cetro estendido",
    "body": "Ao terceiro dia, Ester veste trajes reais e se coloca no pátio interior. O rei a vê, e o texto diz que ela achou graça diante dele. Ele estende o cetro de ouro, e ela toca a ponta dele. A cena prende o leitor: a vida dela estava em jogo. A narrativa mostra o favor do rei como porta que se abre, sem que isso seja descrito como milagre.",
    "points": [
     "O cetro estendido salva Ester de uma morte possível",
     "O favor do rei é a porta que se abre"
    ]
   },
   {
    "title": "O convite para o banquete",
    "body": "O rei pergunta o que ela deseja, mesmo até a metade do reino. Ester só pede que ele e Hamã venham ao banquete preparado. No banquete, o rei repete a pergunta, e ela convida de novo para o dia seguinte. A demora pode ter sido tática: Hamã se enche de confiança, e o rei fica mais curioso. A paciência é parte da sabedoria da rainha.",
    "points": [
     "Ester convida o rei e Hamã para um banquete",
     "A demora aumenta a curiosidade do rei"
    ]
   },
   {
    "title": "A alegria de Hamã e a forca",
    "body": "Hamã sai alegre, mas ao ver Mardoqueu, que não se levanta nem treme diante dele, enche-se de ira. Em casa, gaba-se das riquezas e da honra, e confessa que nada vale enquanto Mardoqueu estiver vivo. Sua mulher e amigos sugerem uma forca de cinquenta côvados. A cena revela como o orgulho ferido transforma o sucesso em obsessão e prepara a própria queda.",
    "points": [
     "A ira de Hamã cresce diante de Mardoqueu",
     "Uma forca é preparada, mas para quem?"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que o rei fez quando viu Ester no pátio interior?",
    "options": [
     "Estendeu o cetro de ouro em sinal de favor",
     "Mandou que os guardas a levassem para fora",
     "Perguntou por que ela trazia Mardoqueu consigo",
     "Pediu que Hamã decidisse o que fazer com ela"
    ],
    "explanation": "Ester 5:2 diz que o rei estendeu o cetro de ouro.",
    "concept": "esther-u02-c04"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "A quem Ester convidou para o primeiro banquete?",
    "options": [
     "Ao rei e a Hamã",
     "Ao rei e a Mardoqueu",
     "Aos oficiais e aos conselheiros do rei",
     "A todos os judeus de Susã e ao rei"
    ],
    "explanation": "Ester 5:4 convida o rei e Hamã ao banquete.",
    "concept": "esther-u02-c04"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Hamã mandou erguer uma",
    "after": "de cinquenta côvados para Mardoqueu.",
    "options": [
     "forca",
     "torre",
     "tenda",
     "coluna"
    ],
    "explanation": "Ester 5:14 menciona a forca de cinquenta côvados.",
    "concept": "esther-u02-c04"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Por que Hamã ficou com raiva ao sair do banquete?",
    "options": [
     "Porque Mardoqueu não se levantou nem se curvou diante dele",
     "Porque o rei não lhe deu a atenção que esperava",
     "Porque Ester recusou o presente que ele ofereceu",
     "Porque os oficiais zombaram do seu cargo no palácio diante dela"
    ],
    "explanation": "Ester 5:9 diz que Hamã viu Mardoqueu que não se levantava nem tremia.",
    "concept": "esther-u02-c04-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que o contraste entre a riqueza de Hamã e a sua inquietação mostra?",
    "options": [
     "Que o orgulho ferido pode tornar vazio o que se tem de sobra",
     "Que a riqueza sempre traz paz de espírito a quem a possui em abundância",
     "Que o poder resolve todos os conflitos pessoais",
     "Que a inveja só atinge os pobres e os humildes"
    ],
    "explanation": "Ester 5:11-13 mostra Hamã confessando que nada lhe valia enquanto Mardoqueu vivesse.",
    "concept": "esther-u02-c04-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u03-l01": {
  "learn": [
   {
    "title": "Quando o rei não conseguiu dormir",
    "body": "Ester 6 começa de forma discreta: naquela noite, o rei não conseguiu dormir. O texto não atribui a insônia a Deus, e é exatamente essa discrição que faz a cena marcante. O rei manda ler as crônicas, e a leitura chega ao ponto em que Mardoqueu havia denunciado os conspiradores. Um acaso aparente muda o rumo da história.",
    "points": [
     "A insônia parece acaso, mas muda tudo",
     "A leitura chega ao registro de Mardoqueu"
    ]
   },
   {
    "title": "A pergunta do rei",
    "body": "O rei pergunta que honra se deu a Mardoqueu, e os servos respondem que nenhuma. Hamã, que acabara de entrar no pátio para pedir a forca, é chamado, e o rei pergunta o que deve ser feito ao homem que o rei quer honrar. Hamã, pensando que fala de si, descreve vestes reais, cavalo do rei e um passeio pela praça, com um príncipe proclamando a honra.",
    "points": [
     "O rei descobre que Mardoqueu não foi honrado",
     "Hamã imagina que a honra será para ele"
    ]
   },
   {
    "title": "A honra inesperada",
    "body": "O rei manda Hamã fazer tudo o que dissera, mas para Mardoqueu, o judeu. Hamã conduz o cavalo e proclama: Assim se faz ao homem a quem o rei deseja honrar. Mardoqueu, depois, volta à porta do rei, sem se vangloriar. Hamã corre para casa, cobre a cabeça de tristeza, e os conselheiros dizem que, se Mardoqueu é judeu, ele não prevalecerá.",
    "points": [
     "Hamã é obrigado a honrar Mardoqueu",
     "Os conselheiros veem sinais da sua queda"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que o rei fez na noite em que não conseguiu dormir?",
    "options": [
     "Mandou ler o livro das crônicas diante dele",
     "Chamou Hamã para conversar sobre o império",
     "Foi ao pátio observar a construção da forca",
     "Pediu a Ester que contasse uma história"
    ],
    "explanation": "Ester 6:1 diz que o rei mandou trazer o livro das crônicas.",
    "concept": "esther-u03-c01"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "O que o rei descobriu ao ouvir as crônicas?",
    "options": [
     "Que Mardoqueu salvara o rei e nunca fora honrado",
     "Que Hamã desviava dinheiro do tesouro do império",
     "Que Ester era judia e escondera o seu povo",
     "Que o seu reino corria perigo de uma invasão"
    ],
    "explanation": "Ester 6:2-3 mostra que Mardoqueu denunciara os eunucos e nada recebera.",
    "concept": "esther-u03-c01"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Hamã foi obrigado a conduzir Mardoqueu a cavalo pela",
    "after": ".",
    "options": [
     "praça",
     "ponte",
     "muralha",
     "estrada"
    ],
    "explanation": "Ester 6:11 diz que Hamã o conduziu a cavalo pela praça da cidade.",
    "concept": "esther-u03-c01"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Hamã pensou ao ser perguntado como honrar alguém?",
    "options": [
     "Que o rei falava dele e sugeriu honras enormes",
     "Que o rei falava de Ester e pediu moderação",
     "Que o rei queria punir Mardoqueu e propôs a forca",
     "Que o rei queria testar a lealdade dos príncipes"
    ],
    "explanation": "Ester 6:6 diz que Hamã pensou: A quem o rei desejaria honrar, senão a mim?",
    "concept": "esther-u03-c01-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que Ester 6 mostra sobre o modo como Deus pode conduzir a história?",
    "options": [
     "Por meio de fatos comuns e inesperados que se encaixam no momento certo",
     "Por meio de milagres que todos podem ver e comprovar",
     "Por meio de profetas que anunciam de antemão cada passo da história humana",
     "Por meio de escolhas feitas somente pelos reis"
    ],
    "explanation": "Ester 6:1-11 encadeia a insônia, a leitura e a ordem do rei sem menção explícita a Deus.",
    "concept": "esther-u03-c01-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u03-l02": {
  "learn": [
   {
    "title": "O pedido de Ester",
    "body": "No segundo banquete, o rei promete novamente metade do reino. Ester responde com humildade: Se achei graça diante de ti, ó rei, dá-me a minha vida e a do meu povo, pois fomos vendidos para ser destruídos. Ela se identifica com o seu povo, rompendo o silêncio guardado até então. A fala dela é breve, cuidadosa e firme, e põe o rei diante das consequências do decreto.",
    "points": [
     "Ester revela finalmente a sua identidade",
     "Ela se identifica com o povo ameaçado"
    ]
   },
   {
    "title": "Quem é o inimigo?",
    "body": "O rei pergunta quem se atreveu a tal coisa, e Ester aponta: O adversário e inimigo é este mau Hamã. Hamã fica aterrorizado. O rei, enfurecido, levanta-se e sai para o jardim do palácio. Dentro, Hamã suplica a Ester pela vida. O texto mostra como aquele que parecia poderoso fica exposto e sem defesa diante da verdade revelada.",
    "points": [
     "Ester aponta Hamã como inimigo do povo",
     "O poderoso fica exposto e sem defesa"
    ]
   },
   {
    "title": "A forca virada",
    "body": "O rei volta e vê Hamã sobre o leito de Ester, e entende a cena como mais uma ofensa. A cobertura do rosto de Hamã sinaliza sua condenação. Harbona, um eunuco, lembra a forca de cinquenta côvados feita por Hamã para Mardoqueu. O rei manda enforcá-lo ali, e a ira do rei se aplaca. A forca preparada contra o inocente cai sobre o perseguidor.",
    "points": [
     "Hamã é enforcado na forca que preparou",
     "A ira do rei se aplaca depois da execução"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Ester descreveu a ameaça ao rei no banquete?",
    "options": [
     "Disse que ela e o seu povo foram vendidos para a destruição",
     "Disse que o império estava ameaçado por uma conspiração dos oficiais",
     "Disse que Hamã havia roubado o tesouro do rei Assuero",
     "Disse que os judeus queriam se rebelar contra o rei"
    ],
    "explanation": "Ester 7:4 usa a expressão vendidos para ser destruídos, mortos e aniquilados.",
    "concept": "esther-u03-c02"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem foi apontado como adversário e inimigo do povo de Ester?",
    "options": [
     "Hamã, o agagita, que estava sentado à mesa",
     "Os oficiais do rei, que haviam sugerido o decreto",
     "O eunuco Hegai, que cuidava das mulheres do palácio",
     "Os conselheiros persas que haviam aconselhado Vasti"
    ],
    "explanation": "Ester 7:6 aponta Hamã como o adversário e inimigo.",
    "concept": "esther-u03-c02"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Hamã foi enforcado na forca que preparou para",
    "after": ".",
    "options": [
     "Mardoqueu",
     "Ester",
     "conselheiro",
     "Harbona"
    ],
    "explanation": "Ester 7:9-10 diz que Hamã foi enforcado na forca que preparara a Mardoqueu.",
    "concept": "esther-u03-c02"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "O que Ester precisou revelar, pela primeira vez, ao rei?",
    "options": [
     "Que era judia e que o decreto atingia o seu povo e ela mesma",
     "Que Mardoqueu era seu pai e não seu primo",
     "Que ela havia sido enviada ao palácio por um conselheiro do rei",
     "Que o rei fora enganado pelos eunucos do palácio"
    ],
    "explanation": "Ester 7:3-4 mostra que ela se identifica com o povo condenado.",
    "concept": "esther-u03-c02-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a cena do banquete mostra sobre o uso da posição para defender os outros?",
    "options": [
     "Que quem tem influência pode usá-la, com risco, para proteger os vulneráveis",
     "Que a influência deve ser guardada para o benefício próprio e da sua família",
     "Que o silêncio é sempre a melhor escolha diante do poder",
     "Que os vulneráveis devem se defender sozinhos"
    ],
    "explanation": "Ester 7:3-6 mostra Ester usando o seu favor para pedir a vida do povo.",
    "concept": "esther-u03-c02-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u03-l03": {
  "learn": [
   {
    "title": "Os bens de Hamã e o anel",
    "body": "Depois da queda de Hamã, o rei dá a Ester a casa dele, e dá o anel a Mardoqueu, que agora ocupa o lugar de Hamã. Ester pede de novo ao rei, caindo aos seus pés e chorando, que desfaça o plano de Hamã. A vitória sobre o inimigo não bastava: o decreto continuava válido e ameaçava todas as províncias, e a rainha insiste com lágrimas.",
    "points": [
     "Mardoqueu recebe o anel do rei",
     "Ester pede que o decreto seja desfeito"
    ]
   },
   {
    "title": "O segundo decreto",
    "body": "Como a lei não podia ser revogada, Mardoqueu escreve outro decreto, em nome do rei e selado com o anel, permitindo que os judeus se reunissem, se defendessem e destruíssem quem os atacasse. Correios cavalgaram em cavalos rápidos para entregar o documento. Os judeus se alegraram, e muitos de outros povos se tornaram judeus por medo.",
    "points": [
     "O novo decreto autoriza a defesa",
     "Muitos se declararam judeus por medo"
    ]
   },
   {
    "title": "O dia treze e a defesa",
    "body": "No dia treze de Adar, os judeus se reuniram nas cidades e se defenderam; ninguém pôde resistir a eles, pois o medo de Mardoqueu e dos judeus caíra sobre todos. Em Susã, os dez filhos de Hamã foram mortos, e Ester pediu um segundo dia. O texto insiste que não tomaram despojos. Leitores debatem a dureza do relato, mas ele destaca a reversão: o dia de ameaça virou dia de defesa.",
    "points": [
     "Os dez filhos de Hamã foram mortos em Susã",
     "A reversão é a ênfase do texto"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que Mardoqueu recebeu do rei depois da queda de Hamã?",
    "options": [
     "O anel do rei e o cargo que antes era de Hamã",
     "A casa de Hamã e todo o seu tesouro",
     "O comando do exército da Pérsia inteira",
     "O direito de governar a cidade de Susã sozinho"
    ],
    "explanation": "Ester 8:2 diz que o rei deu o anel a Mardoqueu.",
    "concept": "esther-u03-c03"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Por que foi necessário escrever um segundo decreto?",
    "options": [
     "Porque as leis seladas pelo rei não podiam ser revogadas",
     "Porque o primeiro decreto havia sido perdido no caminho",
     "Porque Hamã havia fraudado o anel do rei Assuero",
     "Porque os governadores se recusaram a obedecer ao rei"
    ],
    "explanation": "Ester 8:8 explica que um decreto selado com o anel não se podia revogar.",
    "concept": "esther-u03-c03"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os judeus não tocaram nos",
    "after": "dos seus inimigos.",
    "options": [
     "despojos",
     "bens",
     "plantações",
     "filhos"
    ],
    "explanation": "Ester 9:10,15-16 repete que não tocaram nos despojos.",
    "concept": "esther-u03-c03"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como o novo decreto permitiu aos judeus enfrentarem o dia treze de Adar?",
    "options": [
     "Autorizando-os a se reunirem e a se defenderem dos agressores",
     "Dispensando-os de qualquer perigo por ordem expressa do rei e dos oficiais",
     "Mudando a data do ataque para o mês seguinte",
     "Mandando que os soldados persas os escoltassem"
    ],
    "explanation": "Ester 8:11 concede aos judeus o direito de se reunir e se defender.",
    "concept": "esther-u03-c03-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a insistência em não tomar despojos mostra sobre o propósito da defesa dos judeus?",
    "options": [
     "Que o objetivo era sobreviver, e não enriquecer com a derrota dos outros",
     "Que os despojos não tinham valor algum para os persas nem para os judeus",
     "Que os judeus não precisavam de nenhum bem material",
     "Que a defesa era uma festa organizada pelo rei"
    ],
    "explanation": "Ester 9:10 reforça que não puseram as mãos nos despojos.",
    "concept": "esther-u03-c03-2",
    "difficulty": "hard"
   }
  ]
 },
 "esther-u03-l04": {
  "learn": [
   {
    "title": "Um livro de memória",
    "body": "Em Ester 9:20-32, Mardoqueu escreve os acontecimentos e envia cartas a todos os judeus, para que guardassem anualmente os dias catorze e quinze de Adar como dias de festa. Ester também escreve para confirmar. A memória é transformada em prática: um povo que quase desapareceu escolhe lembrar, ano após ano, de modo que o livramento seja passado às próximas gerações.",
    "points": [
     "Mardoqueu e Ester confirmam a festa por carta",
     "A memória vira prática anual"
    ]
   },
   {
    "title": "Banquetes, porções e presentes",
    "body": "O texto indica que os dias seriam de banquetes e alegria, com envio de porções uns aos outros e presentes aos pobres. A festa não é só de alegria própria, mas de partilha com amigos e necessitados. O luto tornou-se alegria, e a tristeza se transformou em festa. Purim une celebração e justiça social, e ensina que a gratidão se mostra na generosidade.",
    "points": [
     "A festa inclui presentes aos pobres",
     "Gratidão se expressa em generosidade"
    ]
   },
   {
    "title": "Mardoqueu, grande por servir",
    "body": "O livro termina com o rei impondo tributos ao império e registrando a grandeza de Mardoqueu, segundo na posição depois do rei, estimado por seus irmãos, que procurava o bem do seu povo e falava de paz a toda a sua descendência. O poder dele é descrito em função do serviço. Assim, a história de crise se fecha com liderança que busca o bem coletivo.",
    "points": [
     "Mardoqueu é segundo depois do rei",
     "Seu poder serve ao bem do povo"
    ]
   }
  ],
  "questions": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Como Mardoqueu fez com que o livramento fosse lembrado?",
    "options": [
     "Estabelecendo Purim como festa anual de alegria e partilha",
     "Mandando erguer um monumento em cada cidade persa",
     "Pedindo ao rei que declarasse feriado em todo o império persa",
     "Escrevendo um poema que os sacerdotes cantariam"
    ],
    "explanation": "Ester 9:20-22 manda guardar os dias como dias de festa e alegria.",
    "concept": "esther-u03-c04"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Quem recebia presentes durante a festa de Purim?",
    "options": [
     "Os pobres, além de amigos que trocavam porções",
     "Os sacerdotes, em honra ao templo de Jerusalém",
     "Os soldados, em agradecimento pela defesa do povo",
     "Os oficiais do rei, em sinal de lealdade"
    ],
    "explanation": "Ester 9:22 menciona porções uns aos outros e presentes aos pobres.",
    "concept": "esther-u03-c04"
   },
   {
    "id": "e3",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Purim se tornou uma festa de banquetes, de alegria e de presentes aos",
    "after": ".",
    "options": [
     "pobres",
     "sábios",
     "reis",
     "levitas"
    ],
    "explanation": "Ester 9:22 manda enviar presentes aos pobres.",
    "concept": "esther-u03-c04"
   },
   {
    "id": "e4",
    "kind": "choice",
    "prompt": "Como o livro descreve a posição de Mardoqueu no final?",
    "options": [
     "Como o segundo depois do rei, que buscava o bem do seu povo",
     "Como o rei supremo que governou sozinho o império",
     "Como um sacerdote que serviu no templo em ruínas de Jerusalém",
     "Como um profeta que predisse os dias do futuro"
    ],
    "explanation": "Ester 10:3 diz que Mardoqueu foi o segundo depois do rei e buscava o bem do seu povo.",
    "concept": "esther-u03-c04-2"
   },
   {
    "id": "e5",
    "kind": "choice",
    "prompt": "O que a instituição de Purim ensina sobre o papel da memória na fé?",
    "options": [
     "Que lembrar o livramento com prática e partilha mantém viva a gratidão",
     "Que a memória do passado perde importância com o passar do tempo e das gerações",
     "Que as festas servem apenas para distração do povo",
     "Que a gratidão dispensa qualquer gesto concreto"
    ],
    "explanation": "Ester 9:28 diz que esses dias seriam lembrados e celebrados em cada geração.",
    "concept": "esther-u03-c04-2",
    "difficulty": "hard"
   }
  ]
 }
};

export const wave3bUnits: Record<string, UnitEnrichment> = {
 "numbers-u01": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une o censo, o acampamento ordenado e as tarefas dos levitas nestes capítulos?",
    "options": [
     "Deus organiza um povo para viver diante de sua presença",
     "Deus prepara o povo para vencer qualquer exército inimigo",
     "Deus exige que cada tribo trabalhe de forma independente",
     "Deus trata as normas como meras formalidades humanas"
    ],
    "explanation": "A unidade mostra um povo contado e ordenado em torno da presença de Deus.",
    "concept": "num-first-census"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Uma igreja cresceu e quer organizar seus ministérios. O que Números 1–4 sugere a ela?",
    "options": [
     "Dar a cada grupo um serviço claro, sempre em torno de Deus",
     "Concentrar todas as tarefas em poucos líderes experientes em geral",
     "Deixar tudo informal para não perder a espontaneidade",
     "Medir o valor de cada ministério pelo número de membros"
    ],
    "explanation": "Números 1–4 organiza tarefas e posições em torno do tabernáculo.",
    "concept": "num-camp-order"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce o que Números ensina sobre a organização do acampamento?",
    "options": [
     "Que o cuidado com a ordem tira o valor da presença de Deus",
     "Que a presença santa pede reverência, ordem e limites claros",
     "Que o tabernáculo no centro mostra o lugar de Deus",
     "Que os levitas ficavam entre o santuário e o povo"
    ],
    "explanation": "Números 1:53 e 2:2 ligam a ordem à proteção e à presença de Deus.",
    "concept": "num-camp-order-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A bênção sacerdotal termina com o dom do shalom, que significa",
    "after": "completa.",
    "options": [
     "paz",
     "força",
     "glória",
     "riqueza"
    ],
    "explanation": "Números 6:26 termina a bênção com a paz.",
    "concept": "num-holiness-blessing"
   }
  ]
 },
 "numbers-u02": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga as ofertas dos chefes, a luz do candelabro, a Páscoa e as trombetas nesta unidade?",
    "options": [
     "A preparação do povo para marchar em torno da presença de Deus",
     "A busca por riquezas e tesouros que o povo levaria para Canaã consigo",
     "O desejo de cada tribo de ter um lugar de maior honra",
     "A necessidade de substituir Moisés por um líder mais jovem"
    ],
    "explanation": "Números 7–10 prepara o povo, em culto e ordem, para partir sob a direção de Deus.",
    "concept": "num-altar-dedication"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Um grupo de voluntários quer servir na igreja, mas não sabe como ser coordenado. O que Números 8 e 10 sugerem?",
    "options": [
     "Organizar o serviço com sinais claros, sob a direção de quem lidera",
     "Deixar que cada pessoa faça o que preferir em qualquer horário e lugar",
     "Esperar que um só voluntário assuma e decida por todos",
     "Evitar sinais e regras para não parecer rígido demais"
    ],
    "explanation": "Números 8 e 10 mostram o serviço ordenado por purificação, tarefas e sinais das trombetas.",
    "concept": "num-trumpets-departure"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce o ensino de Números 9 sobre a nuvem?",
    "options": [
     "Que o povo decidia por si quando partir, sem olhar para a nuvem",
     "Que o povo partia ou parava conforme a nuvem se erguia ou pousava",
     "Que a nuvem podia ficar parada por dias, meses ou até um ano",
     "Que a nuvem cobria o tabernáculo durante o dia e à noite"
    ],
    "explanation": "Números 9:15-23 mostra o povo seguindo a direção da nuvem, e não a própria vontade.",
    "concept": "num-passover-cloud-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Os levitas foram separados no lugar dos primogênitos para servir na tenda do",
    "after": ".",
    "options": [
     "encontro",
     "tesouro",
     "descanso",
     "exército"
    ],
    "explanation": "Números 8:15 diz que os levitas entraram para servir na tenda do encontro.",
    "concept": "num-levites-dedicated"
   }
  ]
 },
 "numbers-u03": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "O que une o desabafo de Moisés, a crítica de Miriã e a recusa em Cades nesta unidade?",
    "options": [
     "A dificuldade de confiar em Deus e nos líderes que ele colocou",
     "A falta de comida e água em todo o território do deserto",
     "A força militar dos inimigos que Israel encontrou no caminho",
     "A decisão de Moisés de deixar a liderança do povo hebreu"
    ],
    "explanation": "Números 11–14 mostra queixas e incredulidade que testam a confiança do povo em Deus.",
    "concept": "num-elders-burden"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Uma equipe recebe um relatório com fatos corretos, mas se divide entre medo e confiança. O que Números 13 ensina?",
    "options": [
     "Fatos iguais podem ser lidos com medo ou à luz da promessa de Deus",
     "Quem vê mais obstáculos é sempre quem entende melhor a situação em geral",
     "Os fatos devem ser escondidos para não desanimar o grupo todo",
     "A maioria sempre acerta, e a minoria deve apenas se calar"
    ],
    "explanation": "Números 13:27-33 mostra que os mesmos fatos geraram medo ou fé conforme a leitura.",
    "concept": "num-spies-2"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Que ligação Números 13 e 14 fazem entre o relatório dos espias e o futuro da geração?",
    "options": [
     "A incredulidade do povo levou à sentença de quarenta anos de deserto",
     "A coragem de Calebe levou o povo inteiro a entrar na terra naquele mesmo ano",
     "A morte de Miriã levou os espias a mudarem o seu relato",
     "A queixa de Arão levou Deus a retirar o maná do povo"
    ],
    "explanation": "Números 14:28-34 liga a rejeição da terra à sentença de quarenta anos.",
    "concept": "num-wilderness-judgment"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés reagiu à crítica de Miriã e Arão orando pela",
    "after": "de sua irmã.",
    "options": [
     "cura",
     "volta",
     "pena",
     "paz"
    ],
    "explanation": "Números 12:13 mostra Moisés pedindo a cura de Miriã.",
    "concept": "num-miriam-aaron-2"
   }
  ]
 },
 "numbers-u04": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une as franjas, a rebelião de Corá, o cajado de Arão e Meribá nesta unidade?",
    "options": [
     "A santidade de Deus pede memória, humildade e obediência ao que ele ordenou",
     "O poder dos líderes de Israel para resolver qualquer disputa interna",
     "A importância das regras para conseguir evitar sempre todas as mortes no povo",
     "O direito das tribos de escolher o seu próprio líder sacerdotal"
    ],
    "explanation": "Números 15–20 mostra a santidade de Deus em meio a lembretes, rebeliões e falhas dos líderes.",
    "concept": "num-tassels-memory"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Um membro de igreja critica o líder por ambição disfarçada de igualdade. Qual exemplo de Números ajuda?",
    "options": [
     "Corá, que alegou igualdade, mas cobiçava o lugar de Moisés e Arão",
     "Calebe, que animou o povo diante dos gigantes de Canaã e da muralha",
     "Miriã, que se curou da lepra depois de sete dias fora",
     "Finéias, que parou a praga com uma lança em Sitim"
    ],
    "explanation": "Números 16:3,10 mostra Corá usando o discurso da santidade de todos para cobiçar o sacerdócio.",
    "concept": "num-korah-2"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce a lição do cajado de Arão?",
    "options": [
     "Que o sacerdócio era conquistado por quem mais lutasse por ele",
     "Que o chamado dos sacerdotes vinha do próprio Senhor, por sinal",
     "Que o cajado foi guardado diante da arca como lembrete",
     "Que o cajado floresceu em uma noite diante dos olhos de todos"
    ],
    "explanation": "Números 17:5-10 mostra Deus escolhendo por sinal, e não por disputa.",
    "concept": "num-aaron-staff-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés não entraria na terra porque não santificou a Deus diante do",
    "after": ".",
    "options": [
     "povo",
     "altar",
     "monte",
     "faraó"
    ],
    "explanation": "Números 20:12 diz que não santificou a Deus aos olhos de Israel.",
    "concept": "num-transition-meribah"
   }
  ]
 },
 "numbers-u05": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga a serpente de bronze, Balaão, Peor e as filhas de Zelofeade nesta unidade?",
    "options": [
     "Deus cuida do povo, cura e abençoa, mesmo em meio a perigos e falhas",
     "Deus esquece o povo quando este cai em pecado e em rebelião",
     "Deus dispensa o povo de qualquer obediência depois de perdoá-lo uma vez",
     "Deus deixa o povo entregue às ameaças dos reis das nações"
    ],
    "explanation": "Números 21–27 mostra Deus curando, protegendo da maldição e dando herança.",
    "concept": "num-bronze-serpent"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Alguém acha que sua fé só vale se ele encontrar uma solução própria para o problema. O que Números 21 diz?",
    "options": [
     "Que Deus indica o caminho, e a fé olha e confia no que ele provê",
     "Que quem tem fé deve criar o próprio remédio contra o mal que o ameaça",
     "Que a fé pode ser trocada por outras formas de ajuda",
     "Que a cura depende do tamanho da fé de cada pessoa"
    ],
    "explanation": "Números 21:8-9 mostra a cura vinda por olhar para a haste indicada por Deus.",
    "concept": "num-bronze-serpent-2"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual leitura distorce o episódio de Peor?",
    "options": [
     "Que o pecado do povo foi sem importância e não teve consequência",
     "Que a idolatria e a imoralidade trouxeram juízo sobre Israel",
     "Que Balaão, falhando na maldição, buscou outro meio de ferir",
     "Que o Novo Testamento usa Peor como advertência para a igreja"
    ],
    "explanation": "Números 25:1-9 e 1 Coríntios 10:8 tratam Peor como falha grave diante de Deus.",
    "concept": "num-peor-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "As filhas de Zelofeade pediram uma",
    "after": "entre os irmãos de seu pai.",
    "options": [
     "herança",
     "audiência",
     "sentença",
     "bênção"
    ],
    "explanation": "Números 27:4 registra o pedido de uma possessão entre os irmãos do pai.",
    "concept": "num-inheritance-succession"
   }
  ]
 },
 "numbers-u06": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une o calendário de ofertas, os votos, a guerra, a partilha e as cidades de refúgio?",
    "options": [
     "A vida na terra seria regida pela adoração, pela palavra fiel e pela justiça",
     "A necessidade de conquistar a terra de Canaã o mais rápido que o povo puder na prática",
     "A superioridade de Israel sobre os povos vizinhos de Canaã",
     "O fim das exigências da lei depois da entrada em Canaã"
    ],
    "explanation": "Números 28–36 prepara o povo para viver na terra com culto, palavra fiel e justiça.",
    "concept": "num-offering-calendar"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Alguém faz uma promessa solene, mas depois percebe que lhe custa caro. O que Números 30 sugere?",
    "options": [
     "Cumprir o que disse, pois a palavra empenhada obriga diante de Deus",
     "Esquecer a promessa, porque ninguém mais se lembrará dela depois de um tempo",
     "Trocá-la por outra mais fácil de ser feita e cumprida",
     "Pedir que alguém de fora decida por ele o que fazer"
    ],
    "explanation": "Números 30:2 manda não violar a palavra dada ao Senhor.",
    "concept": "num-vows-2"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce o acordo com Rúben e Gade?",
    "options": [
     "Que podiam se estabelecer e deixar as outras tribos lutarem sozinhas",
     "Que prometeram lutar com as outras tribos antes de se estabelecer na prática",
     "Que Moisés lembrou do episódio dos espias ao ouvir o pedido",
     "Que o pedido uniu interesse próprio e solidariedade fraterna"
    ],
    "explanation": "Números 32:20-22 condiciona a permanência a leste à luta junto aos irmãos.",
    "concept": "num-war-east-tribes-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "As cidades de refúgio protegiam quem matara sem",
    "after": "até ser julgado.",
    "options": [
     "intenção",
     "negligência",
     "defesa",
     "culpa"
    ],
    "explanation": "Números 35:11 fala de quem feriu alguém sem intenção.",
    "concept": "num-land-justice"
   }
  ]
 },
 "deuteronomy-u01": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga o medo em Cades, as terras de Edom, a transição para Josué e o chamado a guardar a lei?",
    "options": [
     "Lembrar o que Deus fez para avançar em obediência e confiança",
     "Esquecer o passado do deserto para começar uma vida totalmente nova na terra",
     "Conquistar as terras de todos os povos do caminho",
     "Depender dos líderes humanos para cumprir a lei"
    ],
    "explanation": "Deuteronômio 1–4 usa a memória da história como base para avançar com Deus.",
    "concept": "deut-kadesh-memory"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Uma comunidade se compara com outras e quer tomar o que é delas. O que Deuteronômio 2 sugere?",
    "options": [
     "Reconhecer que Deus conduz também os outros e respeitar os limites que ele dá",
     "Aproveitar a fraqueza dos vizinhos para ampliar o território o máximo possível",
     "Evitar qualquer contato com as comunidades da região",
     "Esperar que os vizinhos cedam por conta própria"
    ],
    "explanation": "Deuteronômio 2:5,9,19 manda não tomar terras que Deus deu a outros povos.",
    "concept": "deut-nations-boundaries"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual leitura distorce o que Deuteronômio 3 diz sobre o fim de Moisés?",
    "options": [
     "Que Moisés se amargurou e deixou Josué sem apoio",
     "Que Moisés aceitou o não de Deus e preparou Josué",
     "Que Moisés viu a terra do cume do Pisga de longe",
     "Que Deus mandou encorajar e fortalecer o sucessor"
    ],
    "explanation": "Deuteronômio 3:26-28 mostra Moisés aceitando o não e fortalecendo Josué.",
    "concept": "deut-moses-transition-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "As nações reconheceriam que Israel era um povo sábio e",
    "after": ".",
    "options": [
     "inteligente",
     "poderoso",
     "numeroso",
     "extraordinário"
    ],
    "explanation": "Deuteronômio 4:6 diz: gente sábia e inteligente.",
    "concept": "deut-torah-witness"
   }
  ]
 },
 "deuteronomy-u02": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga o Decálogo, o Shemá, a eleição por graça e a circuncisão do coração?",
    "options": [
     "O amor a Deus responde à graça que libertou, e envolve a pessoa toda",
     "O esforço humano que merece o favor de Deus pelas obras e pelos sacrifícios",
     "A superioridade de Israel sobre todos os povos da terra",
     "A necessidade de rituais exatos para agradar a Deus"
    ],
    "explanation": "Deuteronômio 5–11 une libertação, amor total e coração transformado.",
    "concept": "deut-shema"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Alguém cresceu na prosperidade e acha que tudo veio da sua competência. O que Deuteronômio 8–9 diz?",
    "options": [
     "Lembrar que nem só de pão vive o homem e que a graça sustentou até aqui",
     "Reconhecer que o esforço dele é suficiente para garantir tudo o que possui hoje",
     "Afastar-se das riquezas e viver na pobreza voluntária",
     "Esperar que a prosperidade venha como pagamento de Deus"
    ],
    "explanation": "Deuteronômio 8:17-18 adverte contra atribuir a riqueza à própria força.",
    "concept": "deut-gracious-election-2"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce a lição do sábado em Deuteronômio 5?",
    "options": [
     "Que o descanso é privilégio dos livres e não alcança os servos",
     "Que o descanso lembra apenas a criação do mundo e não a libertação do Egito",
     "Que o descanso alcança servos, estrangeiros e animais",
     "Que o descanso é uma prática de justiça e de graça"
    ],
    "explanation": "Deuteronômio 5:14-15 estende o descanso aos servos e liga-o ao livramento.",
    "concept": "deut-ten-words-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Moisés manda circuncidar o",
    "after": "e não endurecer mais a cerviz.",
    "options": [
     "coração",
     "espírito",
     "ouvido",
     "caminho"
    ],
    "explanation": "Deuteronômio 10:16 manda circuncidar o prepúcio do coração.",
    "concept": "deut-heart-covenant"
   }
  ]
 },
 "deuteronomy-u03": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une o lugar único de culto, a lealdade exclusiva, o dízimo trienal e as festas?",
    "options": [
     "A adoração leal a Deus inclui alegria, justiça e cuidado dos frágeis",
     "A obrigação do povo de pagar tributos fixos ao santuário central de Israel",
     "A separação entre a vida religiosa e a vida do povo",
     "A necessidade de afastar-se de qualquer estrangeiro"
    ],
    "explanation": "Deuteronômio 12–16 une culto, lealdade, generosidade e justiça.",
    "concept": "deut-central-worship"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Uma igreja tem uma pessoa em dificuldade, mas o prazo de ajuda está acabando. O que Deuteronômio 15 sugere?",
    "options": [
     "Abrir a mão com generosidade, sem calcular para evitar a ajuda",
     "Esperar o próximo ano para decidir sobre o auxílio",
     "Pedir que a pessoa devolva tudo o que deve antes de receber qualquer ajuda nova",
     "Deixar que outros resolvam o problema por conta própria"
    ],
    "explanation": "Deuteronômio 15:9-11 condena o cálculo que nega ajuda e manda abrir a mão.",
    "concept": "deut-open-hand"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Como a lição sobre profetas enganadores se liga à sobre o dízimo trienal?",
    "options": [
     "Ambas pedem lealdade de coração: fidelidade a Deus e cuidado dos frágeis",
     "Ambas tratam do pagamento de impostos ao rei de Israel e aos seus oficiais",
     "Ambas dizem que a fé se mede por sinais e milagres",
     "Ambas proíbem o povo de comer carne e beber vinho"
    ],
    "explanation": "Deuteronômio 13–14 une teste de lealdade a Deus e cuidado dos frágeis.",
    "concept": "deut-discernment-generosity-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A frase que resume a tarefa dos juízes é: a justiça, somente a",
    "after": "seguirás.",
    "options": [
     "justiça",
     "verdade",
     "lei",
     "paz"
    ],
    "explanation": "Deuteronômio 16:20 repete a palavra justiça.",
    "concept": "deut-festivals-justice"
   }
  ]
 },
 "deuteronomy-u04": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une a lei do rei, dos profetas, das testemunhas e da guerra nestes capítulos?",
    "options": [
     "Todo poder fica sob a Palavra de Deus e a serviço da justiça",
     "O rei de Israel tem poder absoluto sobre o povo",
     "O povo deve temer mais os líderes do que a Deus",
     "A guerra é o caminho mais rápido para resolver todo conflito entre as nações"
    ],
    "explanation": "Deuteronômio 17–21 limita o poder sob a lei de Deus.",
    "concept": "deut-king-under-law"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Um acusado é julgado apenas pela palavra de uma pessoa. O que Deuteronômio 19 diria?",
    "options": [
     "Isso não basta: são necessárias duas ou três testemunhas para condenar",
     "A palavra de um só homem justo é suficiente para a condenação de qualquer acusado",
     "A palavra do acusador vale mais que a do acusado",
     "A decisão deve ser tomada rapidamente para evitar disputas"
    ],
    "explanation": "Deuteronômio 19:15 exige duas ou três testemunhas.",
    "concept": "deut-refuge-witnesses"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce a lição sobre profetas em Deuteronômio 18?",
    "options": [
     "Que qualquer profeta que impressione o povo deve ser seguido",
     "Que a palavra que não se cumpre não vem do Senhor",
     "Que Deus promete levantar um profeta como Moisés",
     "Que a adivinhação e a feitiçaria são abomináveis a Deus e proibidas ao povo"
    ],
    "explanation": "Deuteronômio 18:15,22 exige fidelidade e cumprimento, e não só impressão.",
    "concept": "deut-prophet-priest-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Num cerco, não se deviam destruir as árvores",
    "after": ".",
    "options": [
     "frutíferas",
     "silvestres",
     "velhas",
     "secas"
    ],
    "explanation": "Deuteronômio 20:19 manda poupar as árvores frutíferas.",
    "concept": "deut-war-dignity"
   }
  ]
 },
 "deuteronomy-u05": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga a lei do parapeito, a do escravo fugitivo, a do salário e a das primícias?",
    "options": [
     "A santidade se mostra em atos concretos de justiça e gratidão no cotidiano",
     "A importância de seguir ritos com exatidão diante de Deus e dos sacerdotes do santuário",
     "A separação rígida entre israelitas e estrangeiros",
     "A necessidade de evitar qualquer contato com os pobres"
    ],
    "explanation": "Deuteronômio 22–26 une santidade, justiça concreta e gratidão a Deus.",
    "concept": "deut-neighbor-care"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Uma empresa atrasa o pagamento de seus trabalhadores mais pobres. O que Deuteronômio 24 diria?",
    "options": [
     "Isso é injusto: o pobre depende do pagamento e Deus ouve o seu clamor",
     "É aceitável, desde que o pagamento chegue por inteiro no fim do ano de trabalho",
     "É um assunto particular entre empresa e empregado",
     "É uma boa forma de ensinar paciência ao trabalhador"
    ],
    "explanation": "Deuteronômio 24:14-15 manda pagar o pobre no mesmo dia.",
    "concept": "deut-worker-justice"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce o que Deuteronômio 23 diz sobre o escravo fugitivo?",
    "options": [
     "Que o escravo devia ser devolvido ao senhor pela segurança",
     "Que o escravo podia habitar onde escolhesse",
     "Que o escravo não devia ser oprimido em Israel",
     "Que a lei protegia o vulnerável que buscava refúgio em meio ao povo de Israel"
    ],
    "explanation": "Deuteronômio 23:15-16 proíbe devolver o escravo e oprimi-lo.",
    "concept": "deut-camp-dignity-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Ao oferecer as primícias, o adorador confessava: Meu pai era um arameu prestes a",
    "after": ".",
    "options": [
     "perecer",
     "sofrer",
     "adorar",
     "emigrar"
    ],
    "explanation": "Deuteronômio 26:5 diz que o pai era um arameu prestes a perecer.",
    "concept": "deut-firstfruits-confession"
   }
  ]
 },
 "deuteronomy-u06": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une as bênçãos e maldições, o chamado à escolha, a transição para Josué e a morte de Moisés?",
    "options": [
     "A aliança pede escolha pela vida, e a promessa de Deus continua além dos líderes",
     "A aliança depende só do esforço de Moisés e de seus discípulos mais próximos de Deus",
     "A aliança é abandonada quando o povo desobedece",
     "A aliança só vale para a geração que a ouviu em Moabe"
    ],
    "explanation": "Deuteronômio 27–34 une escolha, aliança e continuidade da promessa.",
    "concept": "deut-blessings-curses"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Alguém acha que obedecer a Deus é difícil demais e impossível para ele. O que Deuteronômio 30 responde?",
    "options": [
     "A palavra está perto, na boca e no coração, para ser cumprida",
     "A obediência depende de ser mais forte que os demais",
     "A obediência só é possível a quem tem estudo, preparo e muito tempo livre para a lei",
     "A obediência é impossível e deve ser trocada por ritos"
    ],
    "explanation": "Deuteronômio 30:11-14 diz que o mandamento não é difícil demais nem está longe.",
    "concept": "deut-choose-life"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual leitura distorce o capítulo das bênçãos e maldições?",
    "options": [
     "Que Deus age como um mecanismo cego que pune sem aliança",
     "Que as consequências estão ligadas à fidelidade da aliança",
     "Que a imagem final reverte o Êxodo em escravidão",
     "Que o aviso visa despertar o povo antes do desastre"
    ],
    "explanation": "Deuteronômio 28 situa bênção e maldição na relação de aliança, não num mecanismo cego.",
    "concept": "deut-blessings-curses-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Depois de Moisés, o povo foi liderado por",
    "after": ", filho de Num.",
    "options": [
     "Josué",
     "Calebe",
     "Samuel",
     "Gideão"
    ],
    "explanation": "Deuteronômio 34:9 diz que Josué, filho de Num, assumiu a liderança.",
    "concept": "deut-moses-finale"
   }
  ]
 },
 "esther-u01": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga a escolha de Ester, a ameaça de Hamã, os banquetes e Purim?",
    "options": [
     "A providência de Deus conduz a história por caminhos discretos para salvar o povo",
     "A força do exército persa que protege os judeus do império",
     "A sabedoria exclusiva dos reis que governam a Pérsia inteira, sem ajuda do alto",
     "A sorte que decide por acaso o destino de cada pessoa"
    ],
    "explanation": "Ester 1–10 mostra um livramento conduzido por circunstâncias aparentemente comuns.",
    "concept": "esther-c01"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Alguém vê uma injustiça e pensa que nada pode fazer por causa do risco. O que Ester 4 sugere?",
    "options": [
     "Avaliar o chamado do momento e agir com coragem apoiada na comunidade",
     "Esperar que outra pessoa mais importante resolva o problema",
     "Ignorar o risco e agir sozinho sem pedir apoio de ninguém",
     "Esquecer a situação por completo para não colocar a própria vida em perigo"
    ],
    "explanation": "Ester 4:14-16 une chamado, risco e apoio do jejum comunitário.",
    "concept": "esther-c02"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual afirmação distorce o que Ester narra sobre Hamã?",
    "options": [
     "Que a perseguição de Hamã prosperou até o fim sem ser interrompida",
     "Que Hamã caiu na forca que preparou para Mardoqueu",
     "Que o orgulho ferido o levou a planejar a destruição de um povo em termos gerais",
     "Que a insônia do rei mudou o rumo dos acontecimentos"
    ],
    "explanation": "Ester 6–7 mostra a queda de Hamã na própria armadilha.",
    "concept": "esther-c03-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "A festa que recorda o livramento do povo chama-se",
    "after": ".",
    "options": [
     "Purim",
     "Páscoa",
     "Pentecostes",
     "Tabernáculos"
    ],
    "explanation": "Ester 9:26 explica o nome Purim e a lembrança do livramento.",
    "concept": "esther-c04"
   }
  ]
 },
 "esther-u02": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que ideia une Vasti, Ester, Mardoqueu e Hamã nesta parte do livro?",
    "options": [
     "Poder e vaidade criam um contexto em que a providência prepara a crise e o livramento",
     "A confiança de que o império persa sempre agia com justiça",
     "O desejo dos judeus de voltar para a terra de Israel",
     "A necessidade de obedecer a todas as ordens do rei persa sem nenhum exame ou crítica naquele contexto"
    ],
    "explanation": "Ester 1–5 mostra o cenário de orgulho e ameaça em que Ester é posicionada.",
    "concept": "esther-u02-c01"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Alguém tenta justificar violência contra um grupo dizendo que ele é diferente. Que ligação com Ester 3 se pode fazer?",
    "options": [
     "É o mesmo argumento de Hamã, que usou a diferença como pretexto",
     "É o argumento de Mardoqueu, que defendia as leis do seu povo na Pérsia",
     "É o argumento de Ester, que quis proteger a sua família",
     "É o argumento do rei, que buscava a paz com os povos"
    ],
    "explanation": "Ester 3:8 mostra Hamã generalizando a diferença para justificar a destruição.",
    "concept": "esther-u02-c02-2"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual leitura distorce a resposta de Mardoqueu a Ester em Ester 4?",
    "options": [
     "Que Deus não poderia salvar o povo sem a ajuda direta de Ester",
     "Que o livramento viria de outro lugar, caso ela se calasse diante do rei",
     "Que Ester tinha sido posicionada para um tempo como este",
     "Que o silêncio dela não a protegeria dentro do palácio"
    ],
    "explanation": "Ester 4:13-14 afirma que o livramento viria de outro lugar, mas chama Ester a agir.",
    "concept": "esther-u02-c03"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "O primeiro banquete foi oferecido ao rei e a",
    "after": ".",
    "options": [
     "Hamã",
     "Vasti",
     "Hatá",
     "Hegai"
    ],
    "explanation": "Ester 5:4 convida o rei e Hamã ao banquete.",
    "concept": "esther-u02-c04"
   }
  ]
 },
 "esther-u03": {
  "checkpoint": [
   {
    "id": "e1",
    "kind": "choice",
    "prompt": "Que fio liga a insônia do rei, a denúncia de Ester, o novo decreto e Purim?",
    "options": [
     "A reversão: o que ameaçava destruir o povo se torna ocasião de livramento e festa",
     "A vitória militar dos judeus sobre todos os exércitos e povos do império persa naquele contexto",
     "A derrota definitiva de todos os povos que viviam na Pérsia",
     "A mudança de religião do rei e dos seus oficiais do palácio"
    ],
    "explanation": "Ester 6–10 mostra a reversão da ameaça em livramento e celebração.",
    "concept": "esther-u03-c01"
   },
   {
    "id": "e2",
    "kind": "choice",
    "prompt": "Uma pessoa com influência vê um grupo ser ameaçado. O que Ester 7 sugere?",
    "options": [
     "Usar o seu favor, mesmo com risco, para defender os vulneráveis",
     "Guardar a influência para proteger os seus próprios interesses",
     "Esperar a ameaça passar sem tomar nenhuma atitude",
     "Pedir aos próprios ameaçados que resolvam o problema"
    ],
    "explanation": "Ester 7:3-4 mostra Ester usando o seu lugar para pedir a vida do povo.",
    "concept": "esther-u03-c02"
   },
   {
    "id": "e3",
    "kind": "choice",
    "prompt": "Qual leitura distorce o relato da defesa dos judeus em Ester 8–9?",
    "options": [
     "Que os judeus atacaram para enriquecer com os despojos dos vencidos",
     "Que o novo decreto autorizava a defesa no dia marcado",
     "Que o texto insiste em dizer que os despojos não foram tomados pelos judeus",
     "Que o medo caiu sobre os povos e muitos se declararam judeus"
    ],
    "explanation": "Ester 9:10,15-16 repete que não tocaram nos despojos.",
    "concept": "esther-u03-c03-2"
   },
   {
    "id": "e4",
    "kind": "fill",
    "prompt": "Complete a frase.",
    "before": "Purim une alegria, memória e",
    "after": "aos pobres.",
    "options": [
     "presentes",
     "tributos",
     "sacrifícios",
     "juramentos"
    ],
    "explanation": "Ester 9:22 manda enviar presentes aos pobres.",
    "concept": "esther-u03-c04"
   }
  ]
 }
};
