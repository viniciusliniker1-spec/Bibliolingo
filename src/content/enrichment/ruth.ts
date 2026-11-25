import type { LessonEnrichment, UnitEnrichment } from "./types";

/**
 * Rute: estudo novo e perguntas distintas para as oito lições e os dois checkpoints.
 * A primeira alternativa de cada pergunta é a correta; o app embaralha a posição.
 */
export const ruthLessons: Record<string, LessonEnrichment> = {
  "ruth-u01-l01": {
    learn: [
      {
        title: "O pano de fundo: os dias dos juízes",
        body: "O livro começa situando a história no tempo em que os juízes governavam Israel, época que o livro de Juízes resume assim: cada um fazia o que parecia certo aos seus próprios olhos. Enquanto Juízes mostra violência e desordem, Rute mostra gente comum vivendo fidelidade em silêncio. Por isso muitos leitores veem Rute como o contraponto esperançoso do período: Deus continua agindo, não por grandes batalhas, mas por escolhas pequenas de lealdade e generosidade.",
        points: ["Rute se passa no tempo dos juízes", "Fidelidade discreta contra a desordem do período"]
      },
      {
        title: "Belém, a casa do pão sem pão",
        body: "Belém significa casa do pão, e é justamente ali que falta pão. O narrador não explica a causa da fome nem julga a decisão da família de buscar sustento em outra terra; apenas registra a ironia e a dor. Migrar por causa da fome é uma experiência conhecida na Bíblia, como a de Abraão e a de Jacó com seus filhos. A história lembra que a fé também precisa enfrentar necessidade concreta.",
        points: ["Belém quer dizer casa do pão", "O texto registra a dor sem julgar a migração"]
      },
      {
        title: "Moabe: terra de estrangeiros",
        body: "Moabe ficava a leste do mar Morto, e os moabitas descendiam de Ló. A lei restringia a entrada deles na assembleia do Senhor, e a relação entre os dois povos teve tensões. Por isso é forte que a heroína da história seja uma moabita: Rute chega a Israel como estrangeira, viúva e pobre, três vulnerabilidades de uma vez. Os nomes dos filhos de Noemi, Malom e Quiliom, costumam ser entendidos como fraqueza e extinção, e sugerem a fragilidade dessa família.",
        points: ["Moabe e a origem dos moabitas", "Rute é estrangeira, viúva e pobre"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "Em que época se passa a história de Rute?", options: ["No tempo em que os juízes governavam", "No tempo do rei Davi, no auge do reino", "Durante o exílio do povo na Babilônia", "Logo depois da travessia do mar Vermelho"], explanation: "Rute 1:1 situa a história nos dias em que os juízes governavam Israel.", concept: "ruth-setting" },
      { id: "e2", kind: "choice", prompt: "O que significa o nome Belém?", options: ["Casa do pão", "Casa de Deus", "Fonte do rei", "Monte santo"], explanation: "Belém quer dizer casa do pão, o que torna a fome ali ainda mais marcante. Casa de Deus é o sentido de Betel.", concept: "ruth-bethlehem" },
      { id: "e3", kind: "choice", prompt: "Quem eram Orfa e Rute?", options: ["Moabitas casadas com os filhos de Noemi", "As filhas de Elimeleque e irmãs de Noemi", "Servas compradas por Noemi em Belém", "Cunhadas de Boaz, viúvas de Belém"], explanation: "Orfa e Rute eram moabitas que se casaram com Malom e Quiliom, filhos de Noemi.", concept: "ruth-loss" },
      { id: "e4", kind: "fill", prompt: "Complete a frase.", before: "Os filhos de Noemi se casaram com mulheres", after: ".", options: ["moabitas", "egípcias", "filisteias", "midianitas"], explanation: "As noras de Noemi, Orfa e Rute, eram moabitas.", concept: "ruth-loss" },
      { id: "e5", kind: "choice", prompt: "Quanto tempo a família viveu em Moabe, segundo Rute 1:4?", options: ["Cerca de dez anos", "Quase trinta anos", "Menos de um ano", "Mais de cem anos"], explanation: "O texto diz que moraram ali cerca de dez anos, tempo em que os filhos se casaram e morreram.", concept: "ruth-loss" }
    ]
  },
  "ruth-u01-l02": {
    learn: [
      {
        title: "O Senhor visitou o seu povo",
        body: "O que move Noemi a voltar é uma notícia: o Senhor visitou o seu povo e lhe deu pão. A palavra visitar aparece na Bíblia para falar de Deus cuidando de quem estava em necessidade. A mesma Noemi que se sente abandonada reconhece, em silêncio, que Deus não deixou Judá. A fé do livro é assim: discreta, sem milagres espetaculares, atenta ao cuidado de Deus no cotidiano.",
        points: ["Deus deu pão ao seu povo", "A fé do livro é discreta e cotidiana"]
      },
      {
        title: "Hesed: amor leal em ação",
        body: "Hesed é a palavra hebraica para o amor leal, que vai além da obrigação e se mostra em ações concretas. Noemi pede que o Senhor use de bondade, hesed, com as noras, e a história inteira mostra esse amor em gestos humanos: de Rute para Noemi, de Boaz para Rute, de Noemi para o futuro de Rute. O livro ensina que a lealdade pode ser, ao mesmo tempo, decisão pessoal e resposta ao cuidado de Deus.",
        points: ["Hesed é amor leal, além do dever", "Aparece em gestos de várias pessoas"]
      },
      {
        title: "Orfa e Rute: duas decisões",
        body: "Orfa não é vilã: ela faz o que Noemi pediu e é razoável pensar no próprio futuro. A surpresa é Rute, que se apega a Noemi. O verbo usado é o mesmo que Gênesis 2:24 aplica à união do homem com a sua mulher. Rute ainda promete o povo, o Deus e o lugar de sepultamento de Noemi, e sela o juramento chamando o Senhor pelo nome, o Deus de Israel, não os deuses de Moabe.",
        points: ["Orfa tomou uma decisão compreensível", "Rute escolheu o povo e o Deus de Noemi"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "O que levou Noemi a decidir voltar para Judá?", options: ["A notícia de que o Senhor dera pão ao seu povo", "O convite de Boaz para que ela voltasse a Belém", "Uma ordem do rei de Moabe para que partisse", "A morte de Orfa e o fim dos seus recursos"], explanation: "Rute 1:6 diz que Noemi ouviu que o Senhor visitara o seu povo, dando-lhe pão.", concept: "ruth-loyalty" },
      { id: "e2", kind: "fill", prompt: "Complete a frase.", before: "O amor leal e fiel que atravessa o livro é chamado em hebraico de", after: ".", options: ["hesed", "shalom", "berit", "torá"], explanation: "Hesed descreve a lealdade que vai além do dever. Shalom é paz, berit é aliança e torá é instrução.", concept: "ruth-loyalty" },
      { id: "e3", kind: "choice", prompt: "Qual foi a decisão de Orfa?", options: ["Beijou Noemi e voltou para o seu povo", "Acompanhou Noemi e Rute até Belém", "Casou-se com Boaz logo em Belém", "Ficou em Moabe cuidando de uma herança"], explanation: "Orfa se despediu com um beijo e voltou. O texto não a condena; destaca a escolha diferente de Rute.", concept: "ruth-loyalty" },
      { id: "e4", kind: "choice", prompt: "Com que palavras Rute assume o povo e o Deus de Noemi?", options: ["O teu povo será o meu povo, e o teu Deus, o meu Deus", "Voltarei ao meu povo, e os meus deuses me guardarão", "O teu caminho será o meu, e o meu rei será o teu", "Onde fores, mandarei servos, e o meu Deus te guardará"], explanation: "Rute 1:16 reúne a promessa de ir com Noemi, de ter o povo dela e de adotar o Deus dela.", concept: "ruth-loyalty" },
      { id: "e5", kind: "choice", prompt: "A expressão Rute se apegou a ela usa o mesmo verbo de qual passagem?", options: ["A união do homem com a sua mulher em Gênesis 2:24", "A fuga de Jacó para Harã em Gênesis 28:10", "A aliança de Deus com Abraão, em Gênesis 15:18-21", "A entrega das tábuas da Lei no monte Sinai"], explanation: "O verbo apegar-se é o mesmo de Gênesis 2:24, o que dá peso de compromisso à escolha de Rute.", concept: "ruth-loyalty", difficulty: "hard" }
    ]
  },
  "ruth-u01-l03": {
    learn: [
      {
        title: "Uma cidade inteira se comove",
        body: "Quando as duas mulheres chegam a Belém, a cidade toda se agita. As mulheres perguntam se aquela é Noemi, sinal de quanto ela mudou em dez anos. A pergunta mostra uma comunidade que reconhece o rosto de quem partiu, mas ainda não sabe como acolher quem volta ferida. Esse é o primeiro passo de uma história em que a comunidade de Belém vai, aos poucos, se tornar lugar de cuidado.",
        points: ["Belém se agita com a chegada", "A comunidade ainda precisa aprender a acolher"]
      },
      {
        title: "Noemi e Mara: o lamento honesto",
        body: "Noemi quer ser chamada de Mara, que significa amarga, porque o Todo-Poderoso lhe tratou com amargura. Ela atribui a dor a Deus sem rodeios, e o livro não a repreende por isso. Esse lamento tem a mesma franqueza de muitos salmos: reclama, mas continua falando com Deus. Também há uma ironia silenciosa: Noemi diz que voltou vazia enquanto Rute, a nora que a ama, está ao seu lado.",
        points: ["Mara quer dizer amarga", "Lamentar diante de Deus faz parte da fé"]
      },
      {
        title: "O detalhe que muda o tom: a colheita da cevada",
        body: "A cena termina com uma informação aparentemente simples: elas chegaram a Belém no começo da colheita da cevada. É como se o narrador sussurrasse ao leitor que o pão está voltando, mesmo que Noemi ainda não perceba. O livro costuma dar esperança por meio de detalhes assim, pequenos e quase escondidos, antes de a ajuda aparecer com nome e rosto.",
        points: ["A cevada indica que o pão voltava", "O narrador sinaliza esperança sem anunciá-la"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "O que significa o nome Mara, que Noemi pede para ser usado?", options: ["Amarga", "Abençoada", "Estrangeira", "Esperança"], explanation: "Mara quer dizer amarga; Noemi usa o nome para expressar a dor que sente.", concept: "ruth-lament" },
      { id: "e2", kind: "choice", prompt: "Como Noemi descreve a própria volta a Belém?", options: ["Saí cheia, e o Senhor me fez voltar vazia", "Saí pobre, e o Senhor me devolveu a herança", "Saí sozinha, e o Senhor me trouxe com honra", "Saí com fome, e o Senhor me deu fartura"], explanation: "Em Rute 1:21, Noemi diz que saiu cheia e voltou vazia, atribuindo a dor a Deus.", concept: "ruth-lament" },
      { id: "e3", kind: "choice", prompt: "Com que título Noemi chama Deus ao lamentar?", options: ["Todo-Poderoso", "Rei dos reis", "Senhor dos Exércitos", "Pastor de Israel"], explanation: "Em Rute 1:20-21, Noemi diz que o Todo-Poderoso a tratou com amargura.", concept: "ruth-lament" },
      { id: "e4", kind: "fill", prompt: "Complete a frase.", before: "Noemi e Rute chegaram a Belém no começo da colheita da", after: ".", options: ["cevada", "azeitona", "videira", "tamareira"], explanation: "Rute 1:22 informa que chegaram no começo da colheita da cevada, sinal de que havia pão de novo.", concept: "ruth-lament" },
      { id: "e5", kind: "choice", prompt: "O que o detalhe da colheita sugere ao leitor?", options: ["Que o pão está voltando, mesmo que Noemi ainda não perceba", "Que Noemi chegou tarde demais para receber ajuda", "Que a fome continuava igual em toda a terra de Judá e Benjamim", "Que Rute seria expulsa da cidade por ser moabita"], explanation: "A menção à colheita mostra que a provisão voltava a Belém, um sinal discreto de esperança.", concept: "ruth-lament", difficulty: "hard" }
    ]
  },
  "ruth-u01-l04": {
    learn: [
      {
        title: "A lei que protegia os pobres: a respiga",
        body: "A lei de Moisés mandava deixar nos campos as espigas caídas e os cantos da plantação para os pobres, os estrangeiros, os órfãos e as viúvas. Respigar era um direito, não uma esmola. Por isso Rute, estrangeira e viúva, pode ir ao campo, mas precisa de permissão para entrar no trabalho dos ceifeiros. A justiça de Deus aparece em leis práticas que protegiam quem não tinha terra.",
        points: ["Respigar era um direito dos vulneráveis", "A lei garantia sustento a pobres e estrangeiros"]
      },
      {
        title: "Por acaso? O narrador e a providência",
        body: "O texto diz que Rute foi parar, por acaso, na parte do campo que pertencia a Boaz. Para o leitor, não há acaso: o narrador mostra que Deus conduz os passos de Rute sem aparecer como personagem. Em Rute, Deus age por meio de pessoas, costumes e circunstâncias comuns, e a fé aprende a reconhecer o cuidado nesses detalhes sem dispensar o esforço humano.",
        points: ["O por acaso é leitura do narrador", "Deus age por meio de pessoas e circunstâncias"]
      },
      {
        title: "Boaz: generosidade além da lei",
        body: "Boaz cumpre a lei, mas vai além: manda que Rute fique perto de suas servas, tenha água, coma com os ceifeiros e que lhe deixem espigas de propósito. Ele reconhece a lealdade dela a Noemi e abençoa Rute pedindo que o Senhor a recompense, pois ela veio buscar refúgio debaixo das asas de Deus. Ao voltar, Noemi percebe que Boaz é parente e um dos resgatadores da família, termo que ganhará peso nos próximos capítulos.",
        points: ["Boaz protege e honra Rute", "Resgatador: parente com responsabilidade pela família"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "O que era a respiga, prevista na lei de Moisés?", options: ["O direito de pobres e estrangeiros recolherem o que sobrava da colheita", "Um imposto cobrado do dono de cada campo para ajudar na manutenção do templo", "A parte da colheita que os sacerdotes recebiam como oferta", "O trabalho obrigatório dos escravos durante a colheita"], explanation: "A lei mandava deixar espigas e cantos do campo para os pobres, os estrangeiros, os órfãos e as viúvas.", concept: "ruth-gleaning" },
      { id: "e2", kind: "choice", prompt: "O que a expressão por acaso, em Rute 2:3, sugere ao leitor?", options: ["Deus conduzindo os passos de Rute sem aparecer", "Que Rute errou o caminho e foi punida por isso", "Que Boaz planejou tudo desde o começo do livro", "Que a sorte decide o futuro das pessoas pobres"], explanation: "O narrador mostra que Deus age por trás das circunstâncias, sem aparecer como personagem.", concept: "ruth-gleaning" },
      { id: "e3", kind: "fill", prompt: "Complete a frase.", before: "Boaz era parente de Elimeleque e um dos", after: "da família.", options: ["resgatadores", "comerciantes", "mensageiros", "sacerdotes"], explanation: "Em Rute 2:20, Noemi diz que Boaz é um dos nossos resgatadores, parente com responsabilidade pela família.", concept: "ruth-gleaning" },
      { id: "e4", kind: "choice", prompt: "Como Boaz tratou Rute no campo?", options: ["Garantiu proteção, comida e espigas extras", "Mandou expulsá-la por ser moabita e pobre naquele contexto", "Ignorou-a até o fim da colheita da cevada", "Cobrou dela um pagamento pela respiga"], explanation: "Boaz pediu que Rute ficasse perto de suas servas, bebesse, comesse com os ceifeiros e tivesse espigas deixadas para ela.", concept: "ruth-gleaning" },
      { id: "e5", kind: "choice", prompt: "O que Boaz diz que Rute buscou ao vir para Israel?", options: ["Refúgio debaixo das asas do Deus de Israel", "Segurança sob a proteção dos juízes de Belém", "Um marido rico que a livrasse da pobreza", "Uma herança no campo de Elimeleque"], explanation: "Em Rute 2:12, Boaz abençoa Rute porque ela veio buscar refúgio debaixo das asas do Senhor.", concept: "ruth-gleaning", difficulty: "hard" }
    ]
  },
  "ruth-u02-l01": {
    learn: [
      {
        title: "Descanso e segurança",
        body: "Noemi diz que buscará descanso para Rute, para que lhe vá bem. A palavra descanso, em hebraico, descreve segurança e um lar estável. Depois do lamento do primeiro capítulo, Noemi passa a agir, e o que a move é o cuidado com o futuro de Rute, não apenas o seu. O livro mostra uma fé que não fica parada: ora, espera e também toma iniciativas responsáveis.",
        points: ["Descanso quer dizer segurança e lar", "Noemi sai do lamento para a ação"]
      },
      {
        title: "A eira à noite",
        body: "A eira era um espaço aberto onde os grãos eram debulhados e joeirados ao vento. Esse trabalho costumava ser feito no fim do dia, aproveitando a brisa, e depois havia refeição e descanso ali mesmo. Boaz ficaria dormindo perto do monte de cevada, e Rute iria quando todos estivessem em silêncio. A cena acontece num ambiente de festa e de colheita farta, mas também de risco para uma mulher sozinha.",
        points: ["Na eira se debulhava e joeirava a cevada", "O trabalho era feito à noite, com a brisa"]
      },
      {
        title: "Um plano arriscado dentro dos costumes",
        body: "O plano de Noemi usa um costume da época para pedir proteção a um resgatador da família. O texto cuida de mostrar integridade: Boaz protege a reputação de Rute, e ninguém duvida de sua honra. Por isso é importante ler a cena dentro do seu contexto cultural, sem transformá-la em modelo para hoje. O ensino do texto é a responsabilidade de quem pode proteger os vulneráveis e a decência na forma de pedir ajuda.",
        points: ["O costume pertence à época", "O texto destaca honra e responsabilidade"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "O que Noemi busca para Rute ao propor o plano?", options: ["Descanso, isto é, um lar seguro e estável", "Vingança contra os parentes de Elimeleque", "Um cargo de honra na casa dos juízes", "Um tempo de silêncio para o luto"], explanation: "Em Rute 3:1, Noemi quer buscar descanso para Rute, ou seja, segurança e um lar.", concept: "ruth-plan" },
      { id: "e2", kind: "choice", prompt: "Onde Rute deveria encontrar Boaz, segundo o plano?", options: ["Na eira, onde a cevada era debulhada", "Na casa dele, no centro de Belém", "No portão da cidade, diante dos anciãos", "No campo onde respigava de manhã"], explanation: "Noemi mandou Rute descer à eira, onde Boaz passaria a noite.", concept: "ruth-plan" },
      { id: "e3", kind: "choice", prompt: "Por que a eira era um lugar de movimento à noite?", options: ["Porque o trabalho de joeirar usava a brisa do fim do dia", "Porque os pastores levavam os rebanhos para ali", "Porque os sacerdotes ofereciam sacrifícios ao pôr do sol", "Porque a eira era o mercado da cidade à noite"], explanation: "Os grãos eram joeirados ao vento, e o trabalho acontecia no fim do dia, com a brisa.", concept: "ruth-plan" },
      { id: "e4", kind: "fill", prompt: "Complete a frase.", before: "No capítulo 3, Noemi passa do lamento para a", after: ".", options: ["iniciativa", "resignação", "vingança", "separação"], explanation: "Depois do lamento, Noemi age para garantir o futuro de Rute.", concept: "ruth-plan" },
      { id: "e5", kind: "choice", prompt: "Por que o plano de Noemi precisa ser lido no seu contexto cultural?", options: ["Porque descreve costumes da época, sem virar regra para hoje", "Porque o texto não revela o que aconteceu naquela noite na eira", "Porque a lei de Moisés proibia qualquer pedido de ajuda", "Porque o livro foi escrito séculos depois dos fatos"], explanation: "O texto relata um costume antigo e destaca integridade e responsabilidade; não propõe o plano como modelo para hoje.", concept: "ruth-plan", difficulty: "hard" }
    ]
  },
  "ruth-u02-l02": {
    learn: [
      {
        title: "Asas e capa: a mesma palavra",
        body: "Quando Rute pede que Boaz estenda a sua capa, a palavra hebraica é a mesma que aparece como asas em Rute 2:12, quando Boaz pede que o Senhor a proteja debaixo de suas asas. Rute pede que Boaz seja a resposta de sua própria bênção. O livro mostra que a proteção de Deus muitas vezes chega por meio de pessoas dispostas a assumir responsabilidade.",
        points: ["Capa e asas são a mesma palavra no hebraico", "Boaz pode ser a resposta à sua bênção"]
      },
      {
        title: "Uma bondade maior que a primeira",
        body: "Boaz diz que a última bondade de Rute é maior que a primeira. A primeira foi seguir Noemi; a segunda, assumir a causa da família em vez de procurar um jovem rico. A lealdade de Rute continua ligada ao compromisso com Noemi e com o nome da família de Elimeleque. Boaz a chama de mulher virtuosa, expressão que Provérbios usa para quem tem caráter e força.",
        points: ["A bondade final de Rute pensa na família", "Boaz a reconhece como mulher virtuosa"]
      },
      {
        title: "Integridade, reputação e seis medidas",
        body: "Boaz protege a reputação de Rute: pede que fique até amanhecer, que ninguém saiba que uma mulher veio à eira e a manda embora cedo. Ele também revela que existe um parente mais próximo com direito de resgatar, e promete resolver a situação de forma justa. Antes de ela partir, ela leva seis medidas de cevada, sinal de generosidade e de cuidado com Noemi. Noemi entende que Boaz não vai descansar enquanto o assunto não for resolvido.",
        points: ["Boaz protege a honra de Rute", "Há um parente mais próximo que precisa decidir"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "O que Rute pede ao dizer: estende a tua capa?", options: ["Que Boaz assuma o papel de resgatador da família", "Que Boaz lhe dê um campo para cultivar junto com os ceifeiros", "Que Boaz a leve de volta para Moabe", "Que Boaz peça perdão a Noemi"], explanation: "Estender a capa é um pedido de proteção e de casamento, assumindo o papel de resgatador.", concept: "ruth-redeemer-request" },
      { id: "e2", kind: "choice", prompt: "Que dificuldade Boaz revela a Rute na eira?", options: ["Havia um parente mais próximo com direito de resgatar", "Os juízes proibiam o casamento com uma moabita", "A herança de Elimeleque já pertencia a outra família", "Noemi tinha vendido o campo sem consultar ninguém"], explanation: "Boaz diz que, embora seja resgatador, há um parente ainda mais próximo.", concept: "ruth-redeemer-request" },
      { id: "e3", kind: "fill", prompt: "Complete a frase.", before: "Em Rute 3:11, Boaz chama Rute de mulher", after: ".", options: ["virtuosa", "estrangeira", "orgulhosa", "silenciosa"], explanation: "Boaz diz que toda a cidade sabe que Rute é mulher virtuosa, expressão de caráter e força.", concept: "ruth-redeemer-request" },
      { id: "e4", kind: "choice", prompt: "Por que Boaz diz que a última bondade de Rute é maior que a primeira?", options: ["Ela não procurou jovens, mas assumiu a causa da família", "Ela trouxe mais cevada do que o esperado da colheita", "Ela aceitou casar com qualquer parente que aparecesse ao pé da letra", "Ela deixou Noemi e passou a viver na casa de Boaz"], explanation: "A primeira bondade foi acompanhar Noemi; a última foi pensar no nome e na herança da família de Elimeleque.", concept: "ruth-redeemer-request", difficulty: "hard" },
      { id: "e5", kind: "fill", prompt: "Complete a frase.", before: "Boaz deu a Rute seis medidas de", after: "para levar a Noemi.", options: ["cevada", "azeite", "farinha", "vinho"], explanation: "Rute 3:15 relata que Boaz deu a Rute seis medidas de cevada.", concept: "ruth-redeemer-request" }
    ]
  },
  "ruth-u02-l03": {
    learn: [
      {
        title: "O portão da cidade: onde a justiça acontece",
        body: "O portão era a entrada da cidade, onde os anciãos se sentavam para julgar, registrar negócios e resolver disputas. Por isso Boaz vai ao portão e reúne dez anciãos como testemunhas. A decisão é pública, e não dependeu de pressão ou acordos escondidos. A justiça bíblica insiste em processos transparentes que protegem os vulneráveis, e o livro mostra Boaz agindo com paciência e clareza.",
        points: ["O portão era o tribunal da cidade", "Dez anciãos servem de testemunhas"]
      },
      {
        title: "O resgatador: terra, família e nome",
        body: "O resgatador era um parente próximo com a responsabilidade de proteger a família: comprar de volta a terra vendida por necessidade e cuidar para que o nome de quem morreu não desaparecesse. No livro, essas duas ideias se juntam: a terra de Elimeleque e o futuro de Rute. A situação lembra práticas descritas na lei, mas o texto não mostra todos os detalhes; seu foco é a fidelidade e a preservação da família.",
        points: ["O resgatador protege terra e nome da família", "A cena une a terra de Elimeleque e Rute"]
      },
      {
        title: "O parente sem nome e o gesto da sandália",
        body: "O parente mais próximo aparece sem nome. Ele aceita comprar a terra, mas desiste ao saber que isso incluiria Rute, alegando que prejudicaria a sua própria herança. Em Israel, a entrega da sandália confirmava publicamente um negócio. Há uma ironia: quem não quis preservar o nome de outro tem o próprio nome esquecido pelo narrador, enquanto Boaz e Rute entram na história de Israel.",
        points: ["O parente desistiu para não prejudicar sua herança", "A sandália confirmava o negócio diante de testemunhas"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "Quantos anciãos Boaz reuniu como testemunhas no portão?", options: ["Dez anciãos", "Doze anciãos", "Sete anciãos", "Setenta anciãos"], explanation: "Rute 4:2 diz que Boaz reuniu dez dos anciãos da cidade.", concept: "ruth-gate" },
      { id: "e2", kind: "choice", prompt: "Por que o parente mais próximo desistiu de resgatar?", options: ["Temia prejudicar a própria herança", "Foi impedido por ordem dos anciãos", "Não se interessava pela terra de Elimeleque", "Queria que Boaz pagasse um preço maior"], explanation: "Em Rute 4:6, o parente diz que não pode resgatar para não prejudicar a sua própria herança.", concept: "ruth-gate" },
      { id: "e3", kind: "choice", prompt: "O que significava tirar e entregar a sandália?", options: ["A validação pública do negócio diante de testemunhas", "Um sinal de luto pela morte de Elimeleque", "Um pedido de desculpas ao parente que desistiu do resgate", "O pagamento de uma multa aos anciãos"], explanation: "Rute 4:7 explica que o gesto confirmava os negócios em Israel.", concept: "ruth-gate" },
      { id: "e4", kind: "fill", prompt: "Complete a frase.", before: "Boaz comprou a herança de Elimeleque e assumiu casar-se com", after: ", a moabita.", options: ["Rute", "Orfa", "Mara", "Noemi"], explanation: "Boaz declara que também toma Rute, a moabita, para preservar o nome do falecido sobre a sua herança.", concept: "ruth-gate" },
      { id: "e5", kind: "choice", prompt: "Que casa de Judá os anciãos citam na bênção para a casa de Boaz?", options: ["A casa de Perez, filho de Tamar", "A casa de Ló, pai dos moabitas", "A casa de Ismael, filho de Hagar", "A casa de Esaú, irmão de Jacó"], explanation: "Rute 4:12 pede que a casa de Boaz seja como a de Perez, que Tamar deu a Judá.", concept: "ruth-gate", difficulty: "hard" }
    ]
  },
  "ruth-u02-l04": {
    learn: [
      {
        title: "As mulheres de Belém e a bênção",
        body: "Depois do nascimento do filho de Rute e Boaz, as mulheres de Belém, as mesmas que se espantaram com a chegada de Noemi, bendizem o Senhor porque ela não ficou sem resgatador. O menino é chamado restaurador da vida e sustentador na velhice. A comunidade que antes via uma mulher amarga agora a vê cercada de vida. O livro termina com festa e esperança concreta.",
        points: ["As mulheres bendizem o Senhor", "O menino restaura a vida e sustenta a velhice"]
      },
      {
        title: "Rute vale mais que sete filhos",
        body: "As mulheres dizem que Rute, a nora que ama Noemi, vale mais que sete filhos. Em uma sociedade em que filhos homens eram muito valorizados, e o número sete indicava plenitude, a frase é um elogio enorme. A estrangeira e viúva, antes sem direitos, é reconhecida como fonte de bênção para a família e para a comunidade.",
        points: ["Sete indica plenitude", "Rute é honrada mais que sete filhos"]
      },
      {
        title: "Da estrangeira a Davi e a Jesus",
        body: "O livro termina com uma genealogia: Obede, filho de Rute e Boaz, é pai de Jessé, que é pai de Davi. Rute, uma moabita, entra na linhagem do maior rei de Israel e aparece também na genealogia de Jesus em Mateus 1, ao lado de outras mulheres como Tamar e Raabe. A história mostra que Deus acolhe quem era visto como estrangeiro, e que ele conduz a história por meio de gente simples.",
        points: ["Obede, Jessé e Davi", "Rute aparece na genealogia de Jesus"]
      }
    ],
    questions: [
      { id: "e1", kind: "choice", prompt: "Como as mulheres de Belém descrevem Rute a Noemi?", options: ["Melhor para ela do que sete filhos", "Uma estrangeira que enriqueceu a família", "A mais jovem das viúvas de Belém", "Uma serva fiel que merece um campo"], explanation: "Rute 4:15 diz que Rute, que ama Noemi, vale mais do que sete filhos.", concept: "ruth-restoration" },
      { id: "e2", kind: "choice", prompt: "Que nome recebeu o filho de Rute e Boaz?", options: ["Obede", "Perez", "Jessé", "Quiliom"], explanation: "O menino se chamou Obede, pai de Jessé e avô de Davi.", concept: "ruth-restoration" },
      { id: "e3", kind: "choice", prompt: "Como o livro de Rute se liga à história de Jesus?", options: ["Rute aparece na genealogia de Jesus em Mateus 1", "Rute é citada nas profecias de Isaías sobre o Messias", "Boaz é o pai de José, esposo de Maria", "Obede nasceu na mesma cidade que Jesus"], explanation: "Mateus 1:5 inclui Rute entre os antepassados de Jesus.", concept: "ruth-restoration" },
      { id: "e4", kind: "fill", prompt: "Complete a frase.", before: "O livro termina com a genealogia que leva de Perez até", after: ".", options: ["Davi", "Saul", "Samuel", "Salomão"], explanation: "Rute 4:18-22 liga Perez a Davi, passando por Boaz, Obede e Jessé.", concept: "ruth-restoration" },
      { id: "e5", kind: "choice", prompt: "O que o título restaurador da vida sugere sobre o menino?", options: ["Ele daria vida e futuro à família de Noemi", "Ele seria sacerdote no templo de Jerusalém", "Ele governaria a cidade de Belém como juiz", "Ele curaria os doentes de toda a região"], explanation: "As mulheres veem no menino a restauração de Noemi, que antes se sentia vazia.", concept: "ruth-restoration", difficulty: "hard" }
    ]
  }
};

export const ruthUnits: Record<string, UnitEnrichment> = {
  "ruth-u01": {
    checkpoint: [
      { id: "e1", kind: "choice", prompt: "Qual é a ideia que une o pano de fundo dos juízes, o lamento de Noemi, a decisão de Rute e a respiga?", options: ["Deus age de modo discreto por meio da fidelidade de pessoas comuns", "Deus age só por meio de grandes milagres e de líderes poderosos em termos gerais", "Deus age quando as pessoas resolvem tudo sozinhas", "Deus age só em favor de quem pertence ao povo de Israel"], explanation: "Rute mostra a providência em gestos cotidianos de lealdade.", concept: "ruth-loyalty" },
      { id: "e2", kind: "choice", prompt: "Em um tempo de desordem, uma pessoa decide cuidar de alguém sem ser obrigada. Que conceito do livro isso ilustra?", options: ["Hesed: amor leal que vai além do dever", "Respiga: direito dos pobres de colher o que sobra", "Resgate: dever do parente mais próximo", "Descanso: segurança e lar encontrados em Deus"], explanation: "Hesed aparece em Rute, Noemi e Boaz.", concept: "ruth-loyalty" },
      { id: "e3", kind: "choice", prompt: "O que o lamento honesto de Noemi (me chamem Mara) ensina sobre a fé?", options: ["Que lamentar diante de Deus faz parte de uma fé real", "Que a fé exige esconder a amargura dos outros", "Que a dor é sinal de que Deus abandonou a pessoa em geral", "Que a fé deve falar só de coisas positivas"], explanation: "Noemi diz a sua dor a Deus, sem esconder.", concept: "ruth-lament", difficulty: "hard" },
      { id: "e4", kind: "choice", prompt: "Como a lei da respiga e a generosidade de Boaz se relacionam?", options: ["A lei garantia o mínimo; Boaz foi além, protegendo e honrando Rute", "A lei obrigava Boaz a casar-se com Rute no primeiro dia em geral naquele contexto", "A lei proibia Boaz de ajudar uma estrangeira", "A lei dispensava Boaz de qualquer cuidado com os pobres"], explanation: "Boaz vai além do que a lei exigia.", concept: "ruth-gleaning" },
      { id: "e5", kind: "choice", prompt: "O que a expressão por acaso diz sobre o modo de Deus agir no livro?", options: ["Que a providência de Deus age por trás de circunstâncias que parecem ordinárias", "Que os eventos do livro são realmente acidentais", "Que Deus interfere só quando as pessoas pedem", "Que o narrador não sabe o que aconteceu de verdade em todos os casos em cada situação"], explanation: "O narrador sinaliza que Deus conduz por meio do cotidiano.", concept: "ruth-gleaning" },
      { id: "e6", kind: "fill", prompt: "Complete a ideia da unidade.", before: "A fé do livro de Rute é discreta e se mostra em gestos de", after: ".", options: ["lealdade", "espetáculo", "disputa", "fama"], explanation: "A unidade mostra fidelidade nos gestos do dia a dia.", concept: "ruth-loyalty" }
    ]
  },
  "ruth-u02": {
    checkpoint: [
      { id: "e1", kind: "choice", prompt: "O que une o plano da eira, a bênção de Boaz, o portão da cidade e a genealogia final?", options: ["O resgate une lealdade, honra e justiça, e leva a uma esperança maior", "O resgate depende da esperteza de quem planeja", "O resgate é um costume antigo, sem relação com Deus em todos os casos", "O resgate beneficia só quem tem mais recursos"], explanation: "Rute mostra o resgate como expressão de fidelidade e justiça.", concept: "ruth-redeemer-request" },
      { id: "e2", kind: "choice", prompt: "Por que Rute pede a Boaz que estenda a capa sobre ela?", options: ["Para pedir proteção e resgate, em um gesto que lembra a bênção de Boaz", "Para pedir ajuda econômica por causa da pobreza", "Para exigir o cumprimento de uma promessa de casamento em todos os casos", "Para pedir permissão de voltar a Moabe"], explanation: "Capa e asas são a mesma palavra em hebraico.", concept: "ruth-redeemer-request", difficulty: "hard" },
      { id: "e3", kind: "choice", prompt: "O que o portão da cidade representa no capítulo 4?", options: ["O lugar da justiça pública, com testemunhas e decisões", "O lugar do mercado e do comércio da cidade em todos os casos", "O lugar da defesa militar de Belém", "O lugar do culto e dos sacrifícios do povo"], explanation: "Rute 4 usa o portão como tribunal.", concept: "ruth-gate" },
      { id: "e4", kind: "choice", prompt: "Qual é a função do resgatador, segundo a história?", options: ["Proteger a família, a terra e o nome de quem ficou sem herdeiro", "Cobrar as dívidas de quem não consegue pagar em todos os casos naquele contexto", "Escolher quem se casa com quem nas famílias", "Julgar quem descumpre as leis da cidade"], explanation: "O resgatador protege terra, família e nome.", concept: "ruth-redeemer-request" },
      { id: "e5", kind: "choice", prompt: "O que o final com Davi e Jesus acrescenta à história de Rute?", options: ["Que a fidelidade de uma estrangeira entra no plano maior de Deus", "Que a história de Rute é só uma biografia de família em geral", "Que os descendentes de Rute governaram sobre Moabe", "Que a genealogia importa mais que as pessoas"], explanation: "Rute aparece na linhagem de Davi e de Jesus.", concept: "ruth-restoration" },
      { id: "e6", kind: "fill", prompt: "Complete a ideia da unidade.", before: "Deus transforma a perda de Noemi em", after: ", por meio de Rute e de Boaz.", options: ["restauração", "castigo", "esquecimento", "silêncio"], explanation: "O livro termina com o menino que restaura a vida de Noemi.", concept: "ruth-restoration" }
    ]
  }
};
