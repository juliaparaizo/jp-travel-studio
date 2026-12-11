export type ForWhom = {
  title: string;
  description: string;
};

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Trip = {
  slug: string;
  title: string;
  destination: string;
  cardImage: string;
  heroImage: string;
  heroImages?: string[];
  dates: string;
  dateForSort: string;
  /** ISO end date ("YYYY-MM-DD") — the trip's actual last day, used by the availability date filter. */
  dateForSortEnd: string;
  duration: string;
  priceDisplay: string;
  priceValue: number;
  national: boolean;
  priceInstallments: string;
  agency: string;
  tagline: string;
  description: string;
  urgentBadge?: string;
  whatsappMessage: string;
  paymentMethods: string[];
  included: string[];
  notIncluded: string[];
  itinerary: ItineraryDay[];
  accommodation: string;
  accommodationImages?: string[];
  forWhom: ForWhom[];
  travelRequirements?: string;
  faqs: Faq[];
  pending?: boolean;
  isPlaceholderImage?: boolean;
  soldOut?: boolean;
  hidden?: boolean;
  /** Path to the trip's PDF material in /public (e.g. "/material/jalapao-3.pdf"). Served via /material/[slug]. */
  materialPdf?: string;
  holiday?: boolean;
};

export const whatsappNumber = "16022065421";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const trips: Trip[] = [
  {
    slug: "lencois-maranhenses",
    hidden: true,
    title: "Lençóis Maranhenses",
    destination: "Lençóis Maranhenses, Maranhão",
    cardImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-2.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-3.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-4.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-5.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-6.jpg",
    ],
    dates: "04 a 07 de setembro de 2026",
    dateForSort: "2026-09-04",
    dateForSortEnd: "2026-09-07",
    duration: "4 dias",
    priceDisplay: "R$ 2.500",
    priceValue: 2500,
    national: true,
    priceInstallments:
      "entrada de R$ 1.250 para reservar — restante em até 4x sem juros ou 6x com juros",
    agency: "Trilha Ecoaventura",
    tagline:
      "travessia de 3 dias pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas",
    description:
      "4 dias nos lençóis maranhenses com a trilha ecoaventura. chegada em barreirinhas no dia 4 para descansar, já que a busca para a travessia é às 4h da manhã do dia 5. são 3 dias de trekking pelo parque nacional dos lençóis maranhenses, com pernoite em rede na casa de famílias nativas nos oásis baixa grande e queimada dos britos, travessia de rios, banho de lagoa e a imensidão das dunas ao amanhecer. bônus: a viagem cai numa sexta a segunda que já emenda com o feriado de 7 de setembro — dá pra aproveitar o feriado prolongado sem gastar dia de férias. weekendmaxxing nível máximo.",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem aos Lençóis Maranhenses (4 a 7 de setembro de 2026) e quero garantir minha vaga :)",
    paymentMethods: [
      "dinheiro",
      "pix",
      "transferência bancária",
      "cartão de crédito à vista ou em até 3x",
    ],
    included: [
      "transfer São Luís ↔ Barreirinhas",
      "tour em lancha voadeira com visita à APA Pequenos Lençóis Maranhenses, com paradas em Vassouras e Mandacaru",
      "almoço na praia de Caburé",
      "transporte privado do porto de Atins até a foz do Rio Negro em 4x4",
      "jantar e hospedagem em redário no Oásis Baixa Grande (café da manhã incluso)",
      "almoço, jantar e hospedagem em redário no Oásis Queimada dos Britos (café da manhã incluso)",
      "transporte privado no trecho Betânia/Santo Amaro",
      "transfer Santo Amaro ↔ São Luís",
      "condutor ecológico local, credenciado no ICMBio",
      "seguro viagem individual Porto Seguro",
    ],
    notIncluded: [
      "bebidas",
      "refeições extras nos pontos de apoio (a alimentação inclusa é simples: arroz, feijão, macarrão e proteína animal conforme disponibilidade da família no dia)",
      "pagamento de bebidas às famílias, feito em dinheiro",
      "carregador de bagagem pessoal (1 mochila até 12kg) — R$ 250 a diária",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 5 — barreirinhas → oásis baixa grande",
        description:
          "saída de Barreirinhas às 8h30 em tour de barco voadeira, com visita à APA Pequenos Lençóis Maranhenses e passagem pelos povoados de Vassouras e Mandacaru. parada para almoço na praia de Caburé. às 13h40 o barco segue para Atins, chegando às 14h. de lá, transporte 4x4 até a foz do Rio Negro (cerca de 1h), seguido de caminhada de 7 a 8km (2 a 3h) até o Oásis Baixa Grande, onde pernoitamos em rede na casa de uma família nativa.",
      },
      {
        day: 2,
        title: "dia 6 — oásis baixa grande → oásis queimada dos britos (10km)",
        description:
          "caminhada com início às 5h30 (café servido às 5h), cerca de 10km em 3 a 4 horas, com o nascer do sol e a travessia do Rio Negro. passagem pela Ponta do Peadouro, região de dunas altas. chegada prevista para 10h30 no povoado, onde ficamos na casa de uma família nativa. das 11h às 15h30, almoço e descanso; às 16h, banho de lagoa e pôr do sol; às 19h, jantar e noite livre.",
      },
      {
        day: 3,
        title: "dia 7 — oásis queimada dos britos → lagoa do junco (14km)",
        description:
          "saída às 3h da manhã (café servido às 2h30), com caminhada de 6 a 9 horas entre trechos a pé e banhos, passando pela lagoa das Cabras e pela lagoa do Junco. chegada prevista para as 10h, seguindo às 10h30 de 4x4 até Santo Amaro. às 13h, retorno para Barreirinhas ou São Luís.",
      },
    ],
    accommodation: `hospedagem em redário na casa de famílias nativas, nos oásis Baixa Grande e Queimada dos Britos — sem luxo, mas com muita hospitalidade. café da manhã incluso nas duas noites.

o Oásis Baixa Grande reúne 6 famílias, com fartura de caju entre agosto e outubro e a tradição da tiquira (aguardente de mandioca) da região. o Oásis Queimada dos Britos é maior, com cerca de 20 famílias e uma pequena escola local.

nos oásis há eletricidade por placas solares. é recomendado pagar as famílias antes de dormir e deixar o material organizado, o que ajuda na agilidade da saída pela madrugada — leve dinheiro trocado.`,
    forWhom: [
      {
        title: "quem quer se desconectar de verdade",
        description:
          "3 dias de trekking pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas, sem pressa e sem luxo.",
      },
      {
        title: "quem gosta de caminhada de verdade",
        description:
          "trechos de 8km, 10km e 14km entre dunas, rios e lagoas, com saídas de madrugada para acompanhar o nascer do sol.",
      },
      {
        title: "quem quer conhecer as comunidades locais",
        description:
          "hospedagem e refeições nas casas de famílias dos oásis Baixa Grande e Queimada dos Britos, com guias locais credenciados no ICMBio.",
      },
    ],
    faqs: [
      {
        question: "o que preciso levar?",
        answer: `lanterna de cabeça, roupas com proteção UV, boné, óculos de sol, protetor solar, capa de chuva, mochila de 30, 40 ou 60L, bastão de caminhada, garrafa de água de 1,5L ou mochila de hidratação, roupa de banho, barra de cereal/castanhas/frutas para lanche na trilha, câmera fotográfica, sandálias ou chinelos, meias, toalha de praia, produtos de higiene pessoal e medicamentos pessoais.

evite itens pesados: livros, agendas, eletrônicos pesados e excesso de roupa. o ideal é carregar cerca de 4kg de mochila — menos é mais.`,
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "a reserva é confirmada com uma entrada de R$ 1.250, via pix ou transferência bancária. o restante pode ser parcelado em até 4x sem juros ou em até 6x com juros no cartão. também aceitamos dinheiro.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "cancelamento com reembolso total até 15 dias antes do início do tour. após esse prazo, o valor antecipado é convertido em crédito válido por 12 meses a partir da data do cancelamento. em caso de desistência durante o tour, não há reembolso de nenhum valor pago.",
      },
      {
        question: "tem opção vegetariana ou vegana?",
        answer:
          "sim, mas é preciso informar no ato da reserva para que a família responsável pela refeição possa se organizar.",
      },
      {
        question: "por que a saída é de madrugada?",
        answer:
          "o trekking segue sempre no sentido Barreirinhas → Santo Amaro, o que evita caminhar com o sol e o vento de frente, além de facilitar a subida nas dunas. por isso a chegada em Barreirinhas é recomendada no dia 4, um dia antes da busca às 4h da manhã do dia 5.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "lencois-maranhenses-2",
    title: "Lençóis Maranhenses",
    destination: "Lençóis Maranhenses, Maranhão",
    cardImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-2.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-3.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-4.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-5.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-6.jpg",
    ],
    dates: "4 a 7 de junho de 2027",
    dateForSort: "2027-06-04",
    dateForSortEnd: "2027-06-07",
    duration: "4 dias",
    priceDisplay: "R$ 2.700",
    priceValue: 2700,
    national: true,
    priceInstallments:
      "1º lote (3 primeiras vagas): R$ 2.700 · 2º lote (demais vagas): R$ 3.000 — entrada de R$ 300 para reservar (não reembolsável), restante em até 4x sem juros ou até 6x com juros",
    agency: "Trilha Ecoaventura",
    tagline:
      "travessia de 3 dias pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas",
    description:
      "4 dias nos lençóis maranhenses com a Giovana Gentil. chegada em são luís/barreirinhas no dia 4 para descansar, já que a busca para a travessia é de madrugada no dia 5. são 3 dias de trekking pelo parque nacional dos lençóis maranhenses (entre 30 e 40km no total), com pernoite em rede na casa de famílias nativas nos oásis baixa grande e queimada dos britos, travessia do rio negro, banho de lagoa e a imensidão das dunas ao amanhecer. um grupo de até 12 meninas, numa das paisagens mais únicas e exóticas do mundo — sem hotel, sem luxo: comida caseira, banho de lagoa e o silêncio que só o deserto tem.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem aos Lençóis Maranhenses (4 a 7 de junho de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "transfer São Luís ↔ Barreirinhas",
      "todo o transporte da travessia (4x4, barco ou lancha, conforme o roteiro)",
      "café da manhã, almoço e jantar nos dias de caminhada",
      "hospedagem em rede na casa de famílias nativas (2 noites)",
      "condutor ecológico local, credenciado no ICMBio",
      "seguro viagem individual",
      "transfer de volta Santo Amaro ↔ São Luís",
    ],
    notIncluded: [
      "passagem aérea",
      "hotel em Barreirinhas",
      "traslados aeroporto ↔ hotel e vice-versa",
      "bebidas (pagas direto às famílias, em dinheiro — cerca de R$ 30 por dia)",
      'tudo o que não estiver listado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 5 — barreirinhas → oásis baixa grande",
        description:
          "saída de São Luís para Barreirinhas às 4h, de van. às 8h30, saída de barco de Barreirinhas, com visita à APA Pequenos Lençóis Maranhenses, passando pelos povoados de Vassouras e Mandacaru, com almoço na praia de Caburé. à tarde, seguimos de barco até Atins e de lá, de 4x4, até a foz do Rio Negro, onde começa a caminhada de cerca de 8km até o Oásis Baixa Grande — onde 6 famílias vivem cercadas por restinga, no meio do deserto. pernoite em rede na casa de uma família nativa, com jantar caseiro. almoço e jantar inclusos.",
      },
      {
        day: 2,
        title: "dia 6 — oásis baixa grande → oásis queimada dos britos (10km)",
        description:
          "saída às 5h30 para acompanhar o nascer do sol e cruzar o Rio Negro. são 10km de caminhada até o Oásis Queimada dos Britos, passando pela Ponta do Peadouro, região de dunas altas com vista incrível sobre o deserto. chegada por volta das 10h30/11h, com almoço e tarde livre pra descansar. às 16h saímos para observar o pôr do sol, seguindo para o pernoite em rede numa vila de cerca de 20 famílias, com jantar. café da manhã, almoço e jantar inclusos.",
      },
      {
        day: 3,
        title: "dia 7 — oásis queimada dos britos → lagoa do junco (14km)",
        description:
          "saída de madrugada, por volta das 3h, para a caminhada final de 14km até a Lagoa do Junco, com banhos ao longo do caminho em outras lagoas da região. chegada prevista para as 10h, seguindo de 4x4 até Santo Amaro e de lá o transfer de volta a Barreirinhas ou São Luís. café da manhã incluso.",
      },
    ],
    accommodation: `hospedagem em redários construídos pelos moradores, nos oásis Baixa Grande e Queimada dos Britos — dormimos todas lado a lado nas redes, com lençóis fornecidos pelas famílias. os redários costumam ter tomadas para recarregar o celular e wi-fi (com horários restritos para economizar energia dos geradores) — um carregador portátil pode ajudar. os banheiros são comunitários, então sempre tem fila para o banho, que deve ser rapidinho.

o Oásis Baixa Grande reúne 6 famílias; o Oásis Queimada dos Britos é maior, com cerca de 20 famílias. estadia e alimentação nos redários já estão inclusas no pacote — leve dinheiro trocado para as bebidas, pagas direto às famílias (cerca de R$ 30 por dia).`,
    forWhom: [
      {
        title: "quem quer se desconectar de verdade",
        description:
          "3 dias de trekking pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas, sem pressa e sem luxo.",
      },
      {
        title: "quem gosta de caminhada de verdade",
        description:
          "trechos de até 8km, 10km e 14km entre dunas, rios e lagoas — ao todo, entre 30 e 40km em 3 dias. é um itinerário físico de verdade, então vale ter certeza de que está apta pra aventura.",
      },
      {
        title: "quem quer conhecer as comunidades locais",
        description:
          "hospedagem e refeições nas casas de famílias dos oásis Baixa Grande e Queimada dos Britos, com guias locais credenciados no ICMBio.",
      },
    ],
    faqs: [
      {
        question: "o que preciso levar?",
        answer: `lanterna de cabeça, roupas com proteção UV, boné, óculos de sol, protetor solar, capa de chuva, mochila de 30, 40 ou 60L, bastão de caminhada, garrafa de água de 1,5L ou mochila de hidratação, roupa de banho, barra de cereal/castanhas/frutas para lanche na trilha, câmera fotográfica, sandálias ou chinelos, meias, toalha de praia, produtos de higiene pessoal e medicamentos pessoais.

evite itens pesados: livros, agendas, eletrônicos pesados e excesso de roupa. o ideal é carregar cerca de 4kg de mochila — menos é mais.`,
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "o pacote tem 2 lotes de preço: 1º lote (3 primeiras vagas) — R$ 2.700; 2º lote (demais vagas) — R$ 3.000. para confirmar a vaga, a entrada é de R$ 300 (depósito não reembolsável). o restante pode ser parcelado em até 4x sem juros ou até 6x com juros, via pix, boleto ou cartão.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado até 15 dias antes do início dos serviços contratados; após esse prazo, será cobrada uma taxa de 50% do valor contratado. devoluções são feitas com desconto das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados.",
      },
      {
        question: "tem opção vegetariana ou vegana?",
        answer:
          "sim, mas é preciso informar no ato da reserva para que a família responsável pela refeição possa se organizar.",
      },
      {
        question: "por que a saída é de madrugada?",
        answer:
          "o trekking segue sempre no sentido Barreirinhas → Santo Amaro, o que evita caminhar com o sol e o vento de frente, além de facilitar a subida nas dunas. por isso a chegada em São Luís/Barreirinhas é recomendada no dia 4 — procure voos que pousem até o início da tarde, pra ter folga no trajeto até Barreirinhas. no dia 5, a busca é de madrugada, no aeroporto ou no hotel. na volta, recomendamos voos a partir das 18h do dia 7, pra dar margem para imprevistos.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. a Gio tem 24 anos, é de São Paulo, e já passou 5 meses mochilando sozinha pelo mundo — hoje organiza viagens em grupo pra mulheres com o propósito de ajudar quem quer viajar, mas não sabe como. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "lencois-maranhenses-4",
    holiday: true,
    title: "Lençóis Maranhenses",
    destination: "Lençóis Maranhenses, Maranhão",
    cardImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-2.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-3.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-4.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-5.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-6.jpg",
    ],
    dates: "4 a 7 de setembro de 2027",
    dateForSort: "2027-09-04",
    dateForSortEnd: "2027-09-07",
    duration: "4 dias",
    priceDisplay: "R$ 2.700",
    priceValue: 2700,
    national: true,
    priceInstallments:
      "1º lote (3 primeiras vagas): R$ 2.700 · 2º lote (demais vagas): R$ 3.000 — entrada de R$ 300 para reservar (não reembolsável), restante em até 4x sem juros ou até 6x com juros",
    agency: "Trilha Ecoaventura",
    urgentBadge: "feriado 7 de setembro",
    tagline:
      "travessia de 3 dias pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas",
    description:
      "4 dias nos lençóis maranhenses com a Julia. chegada em são luís/barreirinhas no dia 4 para descansar, já que a busca para a travessia é de madrugada no dia 5. são 3 dias de trekking pelo parque nacional dos lençóis maranhenses (entre 30 e 40km no total), com pernoite em rede na casa de famílias nativas nos oásis baixa grande e queimada dos britos, travessia do rio negro, banho de lagoa e a imensidão das dunas ao amanhecer. bônus: a viagem cai no feriado de 7 de setembro (terça) — de sábado a terça, dá pra aproveitar com só 1 dia útil de folga (segunda, 6/9). feriadão com travessia no deserto! um grupo de até 12 meninas, numa das paisagens mais únicas e exóticas do mundo — sem hotel, sem luxo: comida caseira, banho de lagoa e o silêncio que só o deserto tem.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem aos Lençóis Maranhenses (4 a 7 de setembro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "transfer São Luís ↔ Barreirinhas",
      "todo o transporte da travessia (4x4, barco ou lancha, conforme o roteiro)",
      "café da manhã, almoço e jantar nos dias de caminhada",
      "hospedagem em rede na casa de famílias nativas (2 noites)",
      "condutor ecológico local, credenciado no ICMBio",
      "seguro viagem individual",
      "transfer de volta Santo Amaro ↔ São Luís",
    ],
    notIncluded: [
      "passagem aérea",
      "hotel em Barreirinhas",
      "traslados aeroporto ↔ hotel e vice-versa",
      "bebidas (pagas direto às famílias, em dinheiro — cerca de R$ 30 por dia)",
      'tudo o que não estiver listado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 5 — barreirinhas → oásis baixa grande",
        description:
          "saída de São Luís para Barreirinhas às 4h, de van. às 8h30, saída de barco de Barreirinhas, com visita à APA Pequenos Lençóis Maranhenses, passando pelos povoados de Vassouras e Mandacaru, com almoço na praia de Caburé. à tarde, seguimos de barco até Atins e de lá, de 4x4, até a foz do Rio Negro, onde começa a caminhada de cerca de 8km até o Oásis Baixa Grande — onde 6 famílias vivem cercadas por restinga, no meio do deserto. pernoite em rede na casa de uma família nativa, com jantar caseiro. almoço e jantar inclusos.",
      },
      {
        day: 2,
        title: "dia 6 — oásis baixa grande → oásis queimada dos britos (10km)",
        description:
          "saída às 5h30 para acompanhar o nascer do sol e cruzar o Rio Negro. são 10km de caminhada até o Oásis Queimada dos Britos, passando pela Ponta do Peadouro, região de dunas altas com vista incrível sobre o deserto. chegada por volta das 10h30/11h, com almoço e tarde livre pra descansar. às 16h saímos para observar o pôr do sol, seguindo para o pernoite em rede numa vila de cerca de 20 famílias, com jantar. café da manhã, almoço e jantar inclusos.",
      },
      {
        day: 3,
        title: "dia 7 — oásis queimada dos britos → lagoa do junco (14km)",
        description:
          "saída de madrugada, por volta das 3h, para a caminhada final de 14km até a Lagoa do Junco, com banhos ao longo do caminho em outras lagoas da região. chegada prevista para as 10h, seguindo de 4x4 até Santo Amaro e de lá o transfer de volta a Barreirinhas ou São Luís. café da manhã incluso.",
      },
    ],
    accommodation: `hospedagem em redários construídos pelos moradores, nos oásis Baixa Grande e Queimada dos Britos — dormimos todas lado a lado nas redes, com lençóis fornecidos pelas famílias. os redários costumam ter tomadas para recarregar o celular e wi-fi (com horários restritos para economizar energia dos geradores) — um carregador portátil pode ajudar. os banheiros são comunitários, então sempre tem fila para o banho, que deve ser rapidinho.

o Oásis Baixa Grande reúne 6 famílias; o Oásis Queimada dos Britos é maior, com cerca de 20 famílias. estadia e alimentação nos redários já estão inclusas no pacote — leve dinheiro trocado para as bebidas, pagas direto às famílias (cerca de R$ 30 por dia).`,
    forWhom: [
      {
        title: "quem quer se desconectar de verdade",
        description:
          "3 dias de trekking pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas, sem pressa e sem luxo.",
      },
      {
        title: "quem gosta de caminhada de verdade",
        description:
          "trechos de até 8km, 10km e 14km entre dunas, rios e lagoas — ao todo, entre 30 e 40km em 3 dias. é um itinerário físico de verdade, então vale ter certeza de que está apta pra aventura.",
      },
      {
        title: "quem quer conhecer as comunidades locais",
        description:
          "hospedagem e refeições nas casas de famílias dos oásis Baixa Grande e Queimada dos Britos, com guias locais credenciados no ICMBio.",
      },
    ],
    faqs: [
      {
        question: "o que preciso levar?",
        answer: `lanterna de cabeça, roupas com proteção UV, boné, óculos de sol, protetor solar, capa de chuva, mochila de 30, 40 ou 60L, bastão de caminhada, garrafa de água de 1,5L ou mochila de hidratação, roupa de banho, barra de cereal/castanhas/frutas para lanche na trilha, câmera fotográfica, sandálias ou chinelos, meias, toalha de praia, produtos de higiene pessoal e medicamentos pessoais.

evite itens pesados: livros, agendas, eletrônicos pesados e excesso de roupa. o ideal é carregar cerca de 4kg de mochila — menos é mais.`,
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "o pacote tem 2 lotes de preço: 1º lote (3 primeiras vagas) — R$ 2.700; 2º lote (demais vagas) — R$ 3.000. para confirmar a vaga, a entrada é de R$ 300 (depósito não reembolsável). o restante pode ser parcelado em até 4x sem juros ou até 6x com juros, via pix, boleto ou cartão.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado até 15 dias antes do início dos serviços contratados; após esse prazo, será cobrada uma taxa de 50% do valor contratado. devoluções são feitas com desconto das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados.",
      },
      {
        question: "tem opção vegetariana ou vegana?",
        answer:
          "sim, mas é preciso informar no ato da reserva para que a família responsável pela refeição possa se organizar.",
      },
      {
        question: "por que a saída é de madrugada?",
        answer:
          "o trekking segue sempre no sentido Barreirinhas → Santo Amaro, o que evita caminhar com o sol e o vento de frente, além de facilitar a subida nas dunas. por isso a chegada em São Luís/Barreirinhas é recomendada no dia 4 — procure voos que pousem até o início da tarde, pra ter folga no trajeto até Barreirinhas. no dia 5, a busca é de madrugada, no aeroporto ou no hotel. na volta, recomendamos voos a partir das 18h do dia 7, pra dar margem para imprevistos.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "sim! eu acompanho o grupo do começo ao fim, em todas as etapas da travessia — tirando o tempo livre, claro :) e estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
    ],
  },
  {
    slug: "jalapao",
    hidden: true,
    title: "Jalapão",
    destination: "Jalapão, Tocantins",
    cardImage: "/images/trips/jalapao/jalapao-2.jpeg",
    heroImage: "/images/trips/jalapao/jalapao-1.jpeg",
    heroImages: [
      "/images/trips/jalapao/hero/hero-1.jpg",
      "/images/trips/jalapao/hero/hero-2.jpg",
      "/images/trips/jalapao/hero/hero-3.jpg",
      "/images/trips/jalapao/hero/hero-4.jpg",
      "/images/trips/jalapao/hero/hero-5.jpg",
      "/images/trips/jalapao/hero/hero-6.jpg",
    ],
    dates: "09 a 12 de outubro de 2026",
    dateForSort: "2026-10-09",
    dateForSortEnd: "2026-10-12",
    duration: "4 dias",
    priceDisplay: "R$ 3.500",
    priceValue: 3500,
    national: true,
    priceInstallments:
      "por pessoa — hospedagem, alimentação completa, translados e entradas inclusos",
    agency: "Tour Jalapão x Giovana Gentil",
    tagline:
      "fervedouros, dunas douradas, cânions e o cerrado mais selvagem do brasil",
    description:
      "4 dias de expedição no Jalapão tocantinense com a Gio — fervedouros de água cristalina que borbulha do chão, dunas douradas de capim doirado, cânions impressionantes e cachoeiras escondidas no coração do cerrado. tudo incluso: hospedagem, 3 refeições completas por dia, translado, transporte 4x4, guia ambiental credenciado e entradas em todos os atrativos. chegue em palmas no dia 8, a expedição começa cedo no dia 9. vagas esgotadas!",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a expedição ao Jalapão (9 a 12 de outubro de 2026) e quero garantir minha vaga :)",
    paymentMethods: [
      "pix à vista",
      "transferência bancária",
      "boleto",
      "cartão de crédito em até 10x",
    ],
    included: [
      "translado Palmas ↔ Jalapão (ida e volta)",
      "transporte em veículo 4x4 durante toda a expedição",
      "condutor ambiental credenciado pelo órgão competente",
      "hospedagem nas pousadas do Jalapão",
      "alimentação completa — café da manhã, almoço e jantar em todos os dias",
      "água mineral a bordo durante todo o trajeto",
      "taxa de visitação de todos os atrativos do roteiro",
      "seguro de acidente",
    ],
    notIncluded: [
      "passagem aérea",
      "taxa ambiental — R$ 30 por pessoa (pago na entrada do parque)",
      "hotel em Palmas na noite do dia 8 de outubro",
      "traslado aeroporto ↔ hotel em Palmas",
      "bebidas durante as refeições",
      "atividades opcionais",
      "despesas pessoais",
    ],
    itinerary: [
      {
        day: 1,
        title: "1º dia de expedição — lagoa do japonês + pedra furada",
        description:
          "saída de Palmas às 8h. primeiro destino: Lagoa do Japonês, um dos cartões-postais do Jalapão. almoço em rota. à tarde, Pedra Furada — uma formação rochosa única no meio do cerrado. jantar às 19h e check-in na pousada.",
      },
      {
        day: 2,
        title: "2º dia — cânion do sussuapara + dunas do jalapão",
        description:
          "café da manhã às 7h. cânion do Sussuapara — paredes de rocha de tirar o fôlego. almoço na comunidade quilombola do Rio Novo. tarde na Prainha do Rio Novo. parada fotográfica no Morro do Saca Trapo. Lagoa do Jacaré e Paredão da Serra do Espírito Santo. Dunas do Jalapão ao entardecer. jantar às 19:30h e check-in na pousada.",
      },
      {
        day: 3,
        title: "3º dia — fervedouros + cachoeira do formiga",
        description:
          "café da manhã às 7h. Fervedouro dos Buritis. Cachoeira do Formiga — águas esmeraldas e transparência surreal. almoço. visita à cabana de artesanato de capim dourado da Jane. Fervedouro Beija Flor. Fervedouro Por Enquanto. jantar às 19h e check-in na pousada.",
      },
      {
        day: 4,
        title: "4º dia — fervedouro bela vista + retorno a palmas",
        description:
          "café da manhã às 7h. Fervedouro Bela Vista. parada fotográfica na Serra da Catedral. Cachoeira do Poço Encantado. almoço. saída rumo a Palmas — chegada prevista às 18h. voos de retorno a partir das 18h do dia 12.",
      },
    ],
    accommodation: `hospedagem em pousadas confortáveis no interior do Jalapão, selecionadas pela Tour Jalapão. todas as refeições são incluídas: café da manhã, almoço e jantar, com comida regional, simples, farta e feita com muito amor.

- atenção: o sinal de internet nas pousadas é fraco. wi-fi disponível somente pela manhã, antes da saída, e no final do dia ao retornar. é a desconexão que o Jalapão pede — e que a gente abraça!
- dieta especial (vegana, vegetariana, etc.): possível mediante aviso prévio — o cardápio precisa estar dentro das possibilidades da região.`,
    forWhom: [
      {
        title: "quem quer aventura no coração do brasil",
        description:
          "o Jalapão é um dos destinos mais incríveis e menos conhecidos do Brasil — ideal para quem quer sair do óbvio e descobrir paisagens de outro mundo.",
      },
      {
        title: "quem ama natureza intocada",
        description:
          "fervedouros, dunas, cânions e o cerrado preservado — tudo longe de multidões e conectado de verdade com a natureza.",
      },
      {
        title: "quem quer tudo resolvido",
        description:
          "com hospedagem, alimentação completa, transporte, guia e entradas incluídos, é só chegar em Palmas no dia 8 e embarcar na aventura.",
      },
    ],
    faqs: [
      {
        question: "quando preciso chegar em palmas?",
        answer:
          "recomendamos chegar em Palmas na noite do dia 8 de outubro (voo noturno) ou muito cedo no dia 9, antes das 7h da manhã. a expedição sai de Palmas às 8h do dia 9 — a Tour Jalapão busca nos hotéis entre 6h30 e 7h20.",
      },
      {
        question: "quando posso comprar voos de volta?",
        answer:
          "a expedição retorna a Palmas com chegada prevista às 18h do dia 12 de outubro. recomendamos voos de volta a partir das 20h para ter uma margem tranquila.",
      },
      {
        question: "o hotel em palmas está incluso?",
        answer:
          "não, o hotel na noite do dia 8 em Palmas não está incluso. mas a Gio pode indicar opções econômicas e centrais — é só chamar no WhatsApp!",
      },
      {
        question: "o que é um fervedouro?",
        answer:
          "fervedouros são nascentes naturais onde a água brota do chão com tanta pressão que cria um 'fervimento' — mesmo que a água seja gelada! a transparência e a cor turquesa são de outro mundo. uma das experiências mais únicas do Brasil.",
      },
      {
        question: "posso usar protetor solar nos fervedouros?",
        answer:
          "não! é proibido entrar nos atrativos com repelente, protetor solar, bronzeador ou similares no corpo. isso é obrigatório para preservar as nascentes. leve roupas de proteção UV se preferir.",
      },
      {
        question: "qual a franquia de bagagem?",
        answer:
          "a bagagem permitida a bordo do veículo 4x4 é de no máximo 20 litros (equivalente a uma mochila pequena de 10 kg). é importante respeitar isso para garantir espaço para todas.",
      },
      {
        question: "tem internet e celular no jalapão?",
        answer:
          "o sinal de internet e celular nas pousadas é fraco. wi-fi disponível somente pela manhã e ao final do dia. é a desconexão total que o Jalapão oferece — e que a gente abraça de coração!",
      },
      {
        question: "tem atividades opcionais?",
        answer: `sim! há várias opções pagas:
- rapel na Cachoeira da Roncadeira (70m) — R$ 120/pessoa
- tirolesa em Taquaruçu (1.000m de descida) — R$ 120/pessoa
- tirolesa na Lagoa do Japonês — R$ 40/pessoa
- trekking na Serra do Jacurutu (nascer do sol) — R$ 160/pessoa
- rafting no Rio Sono (~2h de descida) — R$ 200/pessoa

recomendamos levar dinheiro em espécie, pois alguns locais não aceitam cartão.`,
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "a taxa ambiental está inclusa?",
        answer:
          "não, a taxa ambiental do Parque Estadual do Jalapão é de R$ 30 por pessoa e é paga diretamente na entrada do parque. não esqueça de levar em espécie!",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "jalapao-2",
    hidden: true,
    title: "Jalapão",
    destination: "Jalapão, Tocantins",
    cardImage: "/images/trips/jalapao/jalapao-2.jpeg",
    heroImage: "/images/trips/jalapao/jalapao-1.jpeg",
    heroImages: [
      "/images/trips/jalapao/hero/hero-1.jpg",
      "/images/trips/jalapao/hero/hero-2.jpg",
      "/images/trips/jalapao/hero/hero-3.jpg",
      "/images/trips/jalapao/hero/hero-4.jpg",
      "/images/trips/jalapao/hero/hero-5.jpg",
      "/images/trips/jalapao/hero/hero-6.jpg",
    ],
    dates: "14 a 17 de outubro de 2026",
    dateForSort: "2026-10-14",
    dateForSortEnd: "2026-10-17",
    duration: "4 dias",
    priceDisplay: "R$ 3.800",
    priceValue: 3800,
    national: true,
    priceInstallments:
      "por pessoa — hospedagem, alimentação completa, translados e entradas inclusos",
    agency: "Tour Jalapão x Giovana Gentil",
    tagline:
      "fervedouros, dunas douradas, cânions e o cerrado mais selvagem do brasil",
    description:
      "4 dias de expedição no Jalapão tocantinense com a Gio — fervedouros de água cristalina que borbulha do chão, dunas douradas de capim doirado, cânions impressionantes e cachoeiras escondidas no coração do cerrado. tudo incluso: hospedagem, 3 refeições completas por dia, translado, transporte 4x4, guia ambiental credenciado e entradas em todos os atrativos. chegue em palmas no dia 13, a expedição começa cedo no dia 14.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a expedição ao Jalapão (14 a 17 de outubro de 2026) e quero garantir minha vaga :)",
    paymentMethods: [
      "pix à vista",
      "transferência bancária",
      "boleto",
      "cartão de crédito em até 10x",
    ],
    included: [
      "translado Palmas ↔ Jalapão (ida e volta)",
      "transporte em veículo 4x4 durante toda a expedição",
      "condutor ambiental credenciado pelo órgão competente",
      "hospedagem nas pousadas do Jalapão",
      "alimentação completa — café da manhã, almoço e jantar em todos os dias",
      "água mineral a bordo durante todo o trajeto",
      "taxa de visitação de todos os atrativos do roteiro",
      "seguro de acidente",
    ],
    notIncluded: [
      "passagem aérea",
      "taxa ambiental — R$ 30 por pessoa (pago na entrada do parque)",
      "hotel em Palmas na noite do dia 13 de outubro",
      "traslado aeroporto ↔ hotel em Palmas",
      "bebidas durante as refeições",
      "atividades opcionais",
      "despesas pessoais",
    ],
    itinerary: [
      {
        day: 1,
        title: "1º dia de expedição — lagoa do japonês + pedra furada",
        description:
          "saída de Palmas às 8h. primeiro destino: Lagoa do Japonês, um dos cartões-postais do Jalapão. almoço em rota. à tarde, Pedra Furada — uma formação rochosa única no meio do cerrado. jantar às 19h e check-in na pousada.",
      },
      {
        day: 2,
        title: "2º dia — cânion do sussuapara + dunas do jalapão",
        description:
          "café da manhã às 7h. cânion do Sussuapara — paredes de rocha de tirar o fôlego. almoço na comunidade quilombola do Rio Novo. tarde na Prainha do Rio Novo. parada fotográfica no Morro do Saca Trapo. Lagoa do Jacaré e Paredão da Serra do Espírito Santo. Dunas do Jalapão ao entardecer. jantar às 19:30h e check-in na pousada.",
      },
      {
        day: 3,
        title: "3º dia — fervedouros + cachoeira do formiga",
        description:
          "café da manhã às 7h. Fervedouro dos Buritis. Cachoeira do Formiga — águas esmeraldas e transparência surreal. almoço. visita à cabana de artesanato de capim dourado da Jane. Fervedouro Beija Flor. Fervedouro Por Enquanto. jantar às 19h e check-in na pousada.",
      },
      {
        day: 4,
        title: "4º dia — fervedouro bela vista + retorno a palmas",
        description:
          "café da manhã às 7h. Fervedouro Bela Vista. parada fotográfica na Serra da Catedral. Cachoeira do Poço Encantado. almoço. saída rumo a Palmas — chegada prevista às 18h. voos de retorno a partir das 18h do dia 17.",
      },
    ],
    accommodation: `hospedagem em pousadas confortáveis no interior do Jalapão, selecionadas pela Tour Jalapão. todas as refeições são incluídas: café da manhã, almoço e jantar, com comida regional, simples, farta e feita com muito amor.

- atenção: o sinal de internet nas pousadas é fraco. wi-fi disponível somente pela manhã, antes da saída, e no final do dia ao retornar. é a desconexão que o Jalapão pede — e que a gente abraça!
- dieta especial (vegana, vegetariana, etc.): possível mediante aviso prévio — o cardápio precisa estar dentro das possibilidades da região.`,
    forWhom: [
      {
        title: "quem quer aventura no coração do brasil",
        description:
          "o Jalapão é um dos destinos mais incríveis e menos conhecidos do Brasil — ideal para quem quer sair do óbvio e descobrir paisagens de outro mundo.",
      },
      {
        title: "quem ama natureza intocada",
        description:
          "fervedouros, dunas, cânions e o cerrado preservado — tudo longe de multidões e conectado de verdade com a natureza.",
      },
      {
        title: "quem quer tudo resolvido",
        description:
          "com hospedagem, alimentação completa, transporte, guia e entradas incluídos, é só chegar em Palmas no dia 13 e embarcar na aventura.",
      },
    ],
    faqs: [
      {
        question: "quando preciso chegar em palmas?",
        answer:
          "recomendamos chegar em Palmas na noite do dia 13 de outubro (voo noturno) ou muito cedo no dia 14, antes das 7h da manhã. a expedição sai de Palmas às 8h do dia 14 — a Tour Jalapão busca nos hotéis entre 6h30 e 7h20.",
      },
      {
        question: "quando posso comprar voos de volta?",
        answer:
          "a expedição retorna a Palmas com chegada prevista às 18h do dia 17 de outubro. recomendamos voos de volta a partir das 20h para ter uma margem tranquila.",
      },
      {
        question: "o hotel em palmas está incluso?",
        answer:
          "não, o hotel na noite do dia 13 em Palmas não está incluso. mas a Gio pode indicar opções econômicas e centrais — é só chamar no WhatsApp!",
      },
      {
        question: "o que é um fervedouro?",
        answer:
          "fervedouros são nascentes naturais onde a água brota do chão com tanta pressão que cria um 'fervimento' — mesmo que a água seja gelada! a transparência e a cor turquesa são de outro mundo. uma das experiências mais únicas do Brasil.",
      },
      {
        question: "posso usar protetor solar nos fervedouros?",
        answer:
          "não! é proibido entrar nos atrativos com repelente, protetor solar, bronzeador ou similares no corpo. isso é obrigatório para preservar as nascentes. leve roupas de proteção UV se preferir.",
      },
      {
        question: "qual a franquia de bagagem?",
        answer:
          "a bagagem permitida a bordo do veículo 4x4 é de no máximo 20 litros (equivalente a uma mochila pequena de 10 kg). é importante respeitar isso para garantir espaço para todas.",
      },
      {
        question: "tem internet e celular no jalapão?",
        answer:
          "o sinal de internet e celular nas pousadas é fraco. wi-fi disponível somente pela manhã e ao final do dia. é a desconexão total que o Jalapão oferece — e que a gente abraça de coração!",
      },
      {
        question: "tem atividades opcionais?",
        answer: `sim! há várias opções pagas:
- rapel na Cachoeira da Roncadeira (70m) — R$ 120/pessoa
- tirolesa em Taquaruçu (1.000m de descida) — R$ 120/pessoa
- tirolesa na Lagoa do Japonês — R$ 40/pessoa
- trekking na Serra do Jacurutu (nascer do sol) — R$ 160/pessoa
- rafting no Rio Sono (~2h de descida) — R$ 200/pessoa

recomendamos levar dinheiro em espécie, pois alguns locais não aceitam cartão.`,
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "a taxa ambiental está inclusa?",
        answer:
          "não, a taxa ambiental do Parque Estadual do Jalapão é de R$ 30 por pessoa e é paga diretamente na entrada do parque. não esqueça de levar em espécie!",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "jalapao-3",
    title: "Jalapão",
    destination: "Jalapão, Tocantins",
    cardImage: "/images/trips/jalapao/jalapao-2.jpeg",
    heroImage: "/images/trips/jalapao/jalapao-1.jpeg",
    heroImages: [
      "/images/trips/jalapao/hero/hero-1.jpg",
      "/images/trips/jalapao/hero/hero-2.jpg",
      "/images/trips/jalapao/hero/hero-3.jpg",
      "/images/trips/jalapao/hero/hero-4.jpg",
      "/images/trips/jalapao/hero/hero-5.jpg",
      "/images/trips/jalapao/hero/hero-6.jpg",
    ],
    dates: "14 a 17 de maio de 2027",
    dateForSort: "2027-05-14",
    dateForSortEnd: "2027-05-17",
    duration: "4 dias",
    priceDisplay: "R$ 3.800",
    priceValue: 3800,
    national: true,
    priceInstallments:
      "por pessoa — hospedagem, alimentação completa, translados e entradas inclusos",
    agency: "Tour Jalapão",
    tagline:
      "fervedouros, dunas douradas, cânions e o cerrado mais selvagem do brasil",
    description:
      "4 dias de expedição no Jalapão tocantinense com a Julia — fervedouros de água cristalina que borbulha do chão, dunas douradas de capim doirado, cânions impressionantes e cachoeiras escondidas no coração do cerrado. tudo incluso: hospedagem, 3 refeições completas por dia, translado, transporte 4x4, guia ambiental credenciado e entradas em todos os atrativos. chegue em palmas no dia 13, a expedição começa cedo no dia 14.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a expedição ao Jalapão (14 a 17 de maio de 2027) e quero garantir minha vaga :)",
    paymentMethods: [
      "pix à vista",
      "transferência bancária",
      "boleto",
      "cartão de crédito em até 10x",
    ],
    included: [
      "translado Palmas ↔ Jalapão (ida e volta)",
      "transporte em veículo 4x4 durante toda a expedição",
      "condutor ambiental credenciado pelo órgão competente",
      "hospedagem nas pousadas do Jalapão",
      "alimentação completa — café da manhã, almoço e jantar em todos os dias",
      "água mineral a bordo durante todo o trajeto",
      "taxa de visitação de todos os atrativos do roteiro",
      "seguro de acidente",
    ],
    notIncluded: [
      "passagem aérea",
      "taxa ambiental — R$ 30 por pessoa (pago na entrada do parque)",
      "hotel em Palmas na noite do dia 13 de maio",
      "traslado aeroporto ↔ hotel em Palmas",
      "bebidas durante as refeições",
      "atividades opcionais",
      "despesas pessoais",
    ],
    itinerary: [
      {
        day: 1,
        title: "1º dia de expedição — lagoa do japonês + pedra furada",
        description:
          "saída de Palmas às 8h. primeiro destino: Lagoa do Japonês, um dos cartões-postais do Jalapão. almoço em rota. à tarde, Pedra Furada — uma formação rochosa única no meio do cerrado. jantar às 19h e check-in na pousada.",
      },
      {
        day: 2,
        title: "2º dia — cânion do sussuapara + dunas do jalapão",
        description:
          "café da manhã às 7h. cânion do Sussuapara — paredes de rocha de tirar o fôlego. almoço na comunidade quilombola do Rio Novo. tarde na Prainha do Rio Novo. parada fotográfica no Morro do Saca Trapo. Lagoa do Jacaré e Paredão da Serra do Espírito Santo. Dunas do Jalapão ao entardecer. jantar às 19:30h e check-in na pousada.",
      },
      {
        day: 3,
        title: "3º dia — fervedouros + cachoeira do formiga",
        description:
          "café da manhã às 7h. Fervedouro dos Buritis. Cachoeira do Formiga — águas esmeraldas e transparência surreal. almoço. visita à cabana de artesanato de capim dourado da Jane. Fervedouro Beija Flor. Fervedouro Por Enquanto. jantar às 19h e check-in na pousada.",
      },
      {
        day: 4,
        title: "4º dia — fervedouro bela vista + retorno a palmas",
        description:
          "café da manhã às 7h. Fervedouro Bela Vista. parada fotográfica na Serra da Catedral. Cachoeira do Poço Encantado. almoço. saída rumo a Palmas — chegada prevista às 18h. voos de retorno a partir das 18h do dia 17.",
      },
    ],
    accommodation: `hospedagem em pousadas confortáveis no interior do Jalapão, selecionadas pela Tour Jalapão. todas as refeições são incluídas: café da manhã, almoço e jantar, com comida regional, simples, farta e feita com muito amor.

- atenção: o sinal de internet nas pousadas é fraco. wi-fi disponível somente pela manhã, antes da saída, e no final do dia ao retornar. é a desconexão que o Jalapão pede — e que a gente abraça!
- dieta especial (vegana, vegetariana, etc.): possível mediante aviso prévio — o cardápio precisa estar dentro das possibilidades da região.`,
    forWhom: [
      {
        title: "quem quer aventura no coração do brasil",
        description:
          "o Jalapão é um dos destinos mais incríveis e menos conhecidos do Brasil — ideal para quem quer sair do óbvio e descobrir paisagens de outro mundo.",
      },
      {
        title: "quem ama natureza intocada",
        description:
          "fervedouros, dunas, cânions e o cerrado preservado — tudo longe de multidões e conectado de verdade com a natureza.",
      },
      {
        title: "quem quer tudo resolvido",
        description:
          "com hospedagem, alimentação completa, transporte, guia e entradas incluídos, é só chegar em Palmas no dia 13 e embarcar na aventura.",
      },
    ],
    faqs: [
      {
        question: "quando preciso chegar em palmas?",
        answer:
          "recomendamos chegar em Palmas na noite do dia 13 de maio (voo noturno) ou muito cedo no dia 14, antes das 7h da manhã. a expedição sai de Palmas às 8h do dia 14 — a Tour Jalapão busca nos hotéis entre 6h30 e 7h20.",
      },
      {
        question: "quando posso comprar voos de volta?",
        answer:
          "a expedição retorna a Palmas com chegada prevista às 18h do dia 17 de maio. recomendamos voos de volta a partir das 20h para ter uma margem tranquila.",
      },
      {
        question: "o hotel em palmas está incluso?",
        answer:
          "não, o hotel na noite do dia 13 em Palmas não está incluso. mas eu posso indicar opções econômicas e centrais — é só chamar no WhatsApp!",
      },
      {
        question: "o que é um fervedouro?",
        answer:
          "fervedouros são nascentes naturais onde a água brota do chão com tanta pressão que cria um 'fervimento' — mesmo que a água seja gelada! a transparência e a cor turquesa são de outro mundo. uma das experiências mais únicas do Brasil.",
      },
      {
        question: "posso usar protetor solar nos fervedouros?",
        answer:
          "não! é proibido entrar nos atrativos com repelente, protetor solar, bronzeador ou similares no corpo. isso é obrigatório para preservar as nascentes. leve roupas de proteção UV se preferir.",
      },
      {
        question: "qual a franquia de bagagem?",
        answer:
          "a bagagem permitida a bordo do veículo 4x4 é de no máximo 20 litros (equivalente a uma mochila pequena de 10 kg). é importante respeitar isso para garantir espaço para todas.",
      },
      {
        question: "tem internet e celular no jalapão?",
        answer:
          "o sinal de internet e celular nas pousadas é fraco. wi-fi disponível somente pela manhã e ao final do dia. é a desconexão total que o Jalapão oferece — e que a gente abraça de coração!",
      },
      {
        question: "tem atividades opcionais?",
        answer: `sim! há várias opções pagas:
- rapel na Cachoeira da Roncadeira (70m) — R$ 120/pessoa
- tirolesa em Taquaruçu (1.000m de descida) — R$ 120/pessoa
- tirolesa na Lagoa do Japonês — R$ 40/pessoa
- trekking na Serra do Jacurutu (nascer do sol) — R$ 160/pessoa
- rafting no Rio Sono (~2h de descida) — R$ 200/pessoa

recomendamos levar dinheiro em espécie, pois alguns locais não aceitam cartão.`,
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "a taxa ambiental está inclusa?",
        answer:
          "não, a taxa ambiental do Parque Estadual do Jalapão é de R$ 30 por pessoa e é paga diretamente na entrada do parque. não esqueça de levar em espécie!",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "sim! eu acompanho o grupo do começo ao fim, em todas as etapas da expedição — tirando o tempo livre, claro :) e estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
    ],
  },
  {
    slug: "laponia",
    title: "Lapônia",
    destination: "Lapônia, Finlândia",
    cardImage: "/images/trips/laponia/laponia-1.jpeg",
    heroImage: "/images/trips/laponia/laponia-1.jpeg",
    heroImages: [
      "/images/trips/laponia/hero/hero-1.jpg",
      "/images/trips/laponia/hero/hero-3.jpg",
      "/images/trips/laponia/hero/hero-4.jpg",
      "/images/trips/laponia/hero/hero-5.jpg",
      "/images/trips/laponia/hero/hero-6.jpg",
    ],
    dates: "13 a 19 de dezembro de 2026",
    dateForSort: "2026-12-13",
    dateForSortEnd: "2026-12-19",
    duration: "7 dias",
    priceDisplay: "€ 1.500",
    priceValue: 9000,
    national: false,
    priceInstallments: "entrada de € 100 · restante até 13/11/2026",
    agency: "",
    tagline: "aurora boreal, vila do papai noel e o oceano ártico em 7 dias",
    description:
      "7 dias, 12 meninas, o norte da Finlândia em dezembro. uma trip criada em parceria com a Giovana Gentil e a agência TimeTravels: caça à aurora boreal, trenó com huskies, visita à Vila do Papai Noel, travessia até a Noruega e sauna após mergulho no Oceano Ártico. 2026 é o melhor ano de todos para ver a aurora — e nós vamos estar lá.",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a Lapland Girls Trip (13 a 19 de dezembro de 2026) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "4 noites em chalés compartilhados com cozinha, banheiro e sauna (4–8 pessoas por chalé)",
      "roupa de cama e toalhas",
      "transporte terrestre (ônibus Helsinki → Saariselkä → Helsinki, com paradas em postos equipados)",
      "visita à Vila do Papai Noel em Rovaniemi",
      "guia turístico especializado",
      "visita à fazenda de huskies + passeio de trenó",
      "patinação no único lago natural gelado da Lapônia",
      "caça à aurora boreal",
      "caminhada com raquetes de neve (snowshoe) com guia",
      "noite de fogueira",
      "passeio até o Oceano Ártico (Bugøynes, Noruega) com almoço e sauna",
    ],
    notIncluded: [
      "voos (ida e volta para Helsinki — sugestão: Finnair, Ryanair, TAP)",
      "transfers aeroporto ↔ estação de ônibus",
      "limpeza final dos chalés (€ 250 por chalé — dividida entre o grupo)",
      "refeições (estimativa € 100 total — cozinhamos juntas nos chalés, ~€ 15/dia)",
      "gorjetas",
      "atividades opcionais: pesca no gelo + fogueira (€ 39), esqui (€ 44), fazenda de renas (€ 49), esqui cross-country (€ 39)",
    ],
    itinerary: [
      {
        day: 1,
        title: "chegada em helsinque + saída do ônibus",
        description:
          "chegada em Helsinki ao longo do dia. à noite, às 21h, embarcamos no ônibus noturno rumo à Lapônia. o ônibus faz paradas a cada 4–5 horas em postos bem equipados com banheiros, lojas de conveniência e cafés.",
      },
      {
        day: 2,
        title: "vila do papai noel + chegada em saariselkä",
        description:
          "às 11h, chegamos a Rovaniemi para visitar a Vila do Papai Noel — o endereço oficial do Papai Noel no Círculo Polar Ártico. às 14h30, seguimos os 260km restantes. às 17h, chegamos em Saariselkä e fazemos check-in nos chalés. aqui estaremos em um ponto privilegiado para avistar a aurora boreal!",
      },
      {
        day: 3,
        title: "trilha na neve com raquetes (snowshoe)",
        description:
          "dia inteiro de trilha de snowshoe em meio à natureza intocada do Ártico. guias especializados garantem segurança em qualquer terreno. se tivermos sorte, é possível ver a aurora boreal durante o percurso. não esqueça de trazer roupas adequadas para neve!",
      },
      {
        day: 4,
        title: "oceano ártico + bugøynes, noruega + sauna",
        description:
          "do amanhecer ao anoitecer, exploramos o melhor da Lapônia em direção aos fiordes até o charmoso vilarejo de Bugøynes, no norte da Noruega — um lugar no fim do mundo. mergulho no Oceano Ártico (opcional), caminhada nas praias de areia e paisagens de tirar o fôlego. à noite, sauna quentinha para recuperar as energias e jantar com sopa tradicional em restaurante local.",
      },
      {
        day: 5,
        title: "huskies + patinação em lago congelado + esqui",
        description:
          "manhã na fazenda de huskies: introdução à vida na fazenda e passeio de trenó — os huskies são fortes, animados e amam puxar! depois, patinação na única pista de gelo natural de toda a Lapônia. para quem quiser, esqui para iniciantes com guia e aluguel de equipamento incluso (€ 44, opcional).",
      },
      {
        day: 6,
        title: "saída dos chalés + pesca no gelo ou dia livre",
        description:
          "às 10h, check-out dos chalés. a tarde é livre: pesca no gelo + fogueira (€ 39, opcional) — aprenda a acender fogo sem fósforos e pratique pesca no gelo, habilidades de sobrevivência no Ártico. ou então: compras, restaurantes, trenó ou esqui alpino no seu ritmo. à noite, ônibus de volta para Helsinki.",
      },
      {
        day: 7,
        title: "chegada em helsinque + voo de volta",
        description:
          "às 8h30, chegamos em Helsinki. tempo livre para café, compras de última hora ou lounge no aeroporto antes do voo de volta. fim de uma das viagens mais inesquecíveis da vida.",
      },
    ],
    accommodation: `saariselkä — chalés compartilhados: 4 noites em chalés para 4–8 pessoas, localizados perto de mercados, restaurantes e todas as atividades do roteiro.

cada chalé conta com:
• sala com TV
• cozinha equipada
• banheiro
• sauna
• roupa de cama e toalhas incluídas

alimentação: os chalés têm cozinha equipada, então vamos dividir as compras e cozinhar em grupo — uma ótima forma de entrosar! estimativa de € 15/dia por pessoa (€ 100 no total).

trânsito: 2 noites no ônibus noturno (Helsinki → Saariselkä na ida, Saariselkä → Helsinki na volta) — com paradas em postos equipados a cada 4–5 horas.

nessa viagem fazemos parte de um grupo maior de 45–55 pessoas da agência parceira.`,
    forWhom: [
      {
        title: "quem sonha em ver a aurora boreal",
        description:
          "2026 é o pico do ciclo solar de 11 anos — a Olivia, especialista da agência local, confirmou: com 5 noites no período certo, nossas chances chegam a 99%. a Lapônia em dezembro é o momento.",
      },
      {
        title: "quem quer o natal mais mágico da vida",
        description:
          "neve de verdade, floresta nevada, trenó com huskies, sauna no frio ártico e a Vila do Papai Noel de verdade em Rovaniemi. dezembro na Lapônia é exatamente o que você imagina — e mais.",
      },
      {
        title: "quem quer sair completamente da rotina",
        description:
          "dias de 4 horas de luz, temperaturas abaixo de zero, silêncio absoluto, floresta ártica e o Oceano Ártico congelado. uma experiência que muda o que você entende como extremo.",
      },
    ],
    faqs: [
      {
        question: "vou conseguir ver a aurora boreal?",
        answer: `2026 é o pico do ciclo solar de 11 anos — o melhor momento em mais de uma década para ver a aurora. a Olivia, especialista da agência local parceira, confirmou: com 5 noites no período certo, nossas chances chegam a 99%.

a aurora boreal é um fenômeno natural e não pode ser 100% garantida — dependemos das condições climáticas. mas dezembro em Saariselkä é o lugar e a hora certa.`,
      },
      {
        question: "como funciona o pagamento?",
        answer: `o valor total é € 1.500 por pessoa, pago à vista em euros.

• entrada de € 100 para garantir sua reserva
• restante (€ 1.400) pode ser pago até 13/11/2026

pode usar cartão de crédito pelo link direto da agência parceira (conversão automática pelo banco) ou Wise/Nomad. teremos contrato regulamentando a prestação do serviço.`,
      },
      {
        question: "qual é a política de cancelamento?",
        answer: `o cancelamento deve ser solicitado por escrito (WhatsApp ou e-mail).

• até 31 de outubro de 2026: reembolso integral (€ 40 de taxa de serviço não reembolsável)
• a partir de 1º de novembro de 2026: sem devolução

você pode indicar outra pessoa para ocupar sua vaga sem custo adicional.`,
      },
      {
        question: "a alimentação está inclusa?",
        answer: `não, a alimentação não está inclusa nessa viagem. mas os chalés têm cozinha equipada — a proposta é dividir as compras e cozinhar juntas, o que é uma experiência por si só!

estimativa: € 15/dia por pessoa, ou seja, cerca de € 100 para os 7 dias.`,
      },
      {
        question: "como é a acomodação?",
        answer: `ficamos em chalés compartilhados para 4–8 pessoas em Saariselkä, perto de mercados, restaurantes e atividades. cada chalé tem sala com TV, cozinha, banheiro e sauna. roupa de cama e toalhas estão incluídas.

nota: há uma taxa de limpeza final de € 250 por chalé, dividida entre o grupo.`,
      },
      {
        question: "como funciona o transporte?",
        answer: `o transporte terrestre entre Helsinki e Saariselkä é feito de ônibus noturno — são 2 noites de ônibus (ida e volta). o ônibus para a cada 4–5 horas em postos bem equipados com banheiros, lojas e cafés.

os transfers entre aeroporto e a estação de ônibus não estão inclusos — você faz esse trecho por conta.`,
      },
      {
        question: "preciso de visto para a Finlândia e a Noruega?",
        answer:
          "não! brasileiras não precisam de visto para estadias turísticas de até 90 dias no espaço Schengen, que inclui a Finlândia e a Noruega — só passaporte válido por pelo menos 3 meses após a data de retorno. fique de olho no ETIAS, a nova autorização eletrônica de viagem para o espaço Schengen, que deve passar a ser exigida em breve — recomendamos verificar a exigência mais perto da data da viagem.",
      },
      {
        question: "que roupas levar?",
        answer:
          "a Lapônia em dezembro pode chegar a -20°C. essencial: base térmica (lã merino ou sintético), camadas intermediárias quentes, jaqueta impermeável, calça de neve, luvas duplas, bota impermeável com isolamento, gorro e balaclava. a Gio envia um guia completo de packing após a inscrição.",
      },
      {
        question: "a Ju acompanha essa viagem?",
        answer:
          "sim! essa trip é organizada em parceria com a Giovana Gentil e as duas estarão presentes em todos os momentos da viagem — com exceção do tempo livre, é claro :)",
      },
    ],
  },
  {
    slug: "surfcamp-saquarema",
    title: "Saquarema Surf Trip",
    destination: "Saquarema, Rio de Janeiro",
    cardImage: "/images/trips/surfcamp-saquarema/cover.jpg",
    heroImage: "/images/trips/surfcamp-saquarema/cover.jpg",
    heroImages: [
      "/images/trips/surfcamp-saquarema/hero/hero-1.jpg",
      "/images/trips/surfcamp-saquarema/hero/hero-2.jpg",
      "/images/trips/surfcamp-saquarema/hero/hero-3.jpg",
      "/images/trips/surfcamp-saquarema/hero/hero-4.jpg",
      "/images/trips/surfcamp-saquarema/hero/hero-5.jpg",
      "/images/trips/surfcamp-saquarema/hero/hero-6.jpg",
    ],
    dates: "07 a 10 de janeiro de 2027",
    dateForSort: "2027-01-07",
    dateForSortEnd: "2027-01-10",
    duration: "4 dias · 3 noites",
    priceDisplay: "R$ 2.500",
    priceValue: 2500,
    national: true,
    priceInstallments:
      "sinal de R$ 200 via Pix para reservar — entrada de R$ 1.150 até 31/10 e restante de R$ 1.150 até 15/12",
    agency: "Green House Saqua",
    urgentBadge: "5 vagas",
    tagline:
      "4 dias de surf, canoa havaiana, yoga e sol em saquarema, só entre meninas",
    description:
      "quatro dias na capital brasileira do surf, num grupo fechado de 6 — 5 vagas abertas + eu como host. você chega, a gente cuida de tudo: aulas de surf, canoa havaiana, yoga na praia, passeios de buggy, noites temáticas e muito tempo pra relaxar e fazer amizades novas. é só chegar no rio no ponto de encontro — do resto cuidamos nós. ideal pra quem tá pegando a primeira onda ou já surfa em qualquer nível: teremos guias pra te acompanhar e eu registrando tudo em foto e vídeo pra você levar de recordação.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre o Surfcamp Saquarema (7 a 10 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Pix"],
    included: [
      "3 noites de hospedagem (quarto feminino compartilhado)",
      "café da manhã incluso todos os dias",
      "transfer Rio ↔ Saquarema (ida e volta)",
      "aulas de surf",
      "canoa havaiana",
      "sessão de yoga",
      "passeios de buggy",
      "almoço premium",
      "Noite do Sushi (jantar de sábado)",
      "recepção de boas-vindas",
    ],
    notIncluded: [
      "transporte até o ponto de encontro no Rio",
      "jantar de quinta",
      "jantar de sexta",
      "refeições fora as citadas (cafés, bebidas, outros almoços)",
      "aulas extras opcionais de domingo",
      "despesas pessoais e gorjetas",
      "seguro viagem",
    ],
    itinerary: [
      {
        day: 1,
        title: "quinta, 7/jan — chegada, rumo a Saquarema",
        description:
          "saída do Rio por volta das 12h, em transfer exclusivo do grupo. chegada no fim da tarde e recepção de boas-vindas da galera. check-in na hospedagem e jantar livre — a gente escolhe um lugar em Saquarema pra ir junto e se conhecer.",
      },
      {
        day: 2,
        title: "sexta, 8/jan — água & aventura: canoa havaiana + surf + buggy",
        description:
          "café da manhã incluso. manhã de canoa havaiana no mar, seguida de aula de surf com instrutores. passeio de buggy pela orla e lagoa à tarde. jantar livre (por conta) — aproveita pra conhecer os restaurantes de Saquarema.",
      },
      {
        day: 3,
        title: "sábado, 9/jan — equilíbrio: surf + yoga + sushi",
        description:
          "café da manhã incluso. mais uma sessão de surf pela manhã, seguida de sessão de yoga pra alongar e relaxar. passeio de buggy à tarde e Noite do Sushi — jantar especial do grupo.",
      },
      {
        day: 4,
        title: "domingo, 10/jan — livre & volta",
        description:
          "café da manhã incluso. manhã ou dia livre pra conhecer a cidade no seu ritmo, com aulas extras de surf opcionais pra quem quiser mais mar. transfer de volta ao Rio depois do pôr do sol (~16h).",
      },
    ],
    accommodation:
      "3 noites em quarto feminino compartilhado, em parceria com a Green House Saqua — pousada e escola de surf local que cuida de toda a estrutura da viagem em Saquarema.",
    accommodationImages: [
      "/images/trips/surfcamp-saquarema/acomodacao/1.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/2.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/3.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/4.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/5.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/6.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/7.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/8.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/9.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/10.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/11.jpg",
      "/images/trips/surfcamp-saquarema/acomodacao/12.jpg",
    ],
    forWhom: [
      {
        title: "meninas de todos os níveis",
        description:
          "de quem nunca pegou uma onda até quem já surfa e quer evoluir — temos guias acompanhando de perto e eu registrando tudo em foto e vídeo pra você levar de recordação.",
      },
    ],
    faqs: [
      {
        question: "preciso saber surfar pra participar?",
        answer:
          "não! o camp é pra meninas de todos os níveis, iniciante ou não — temos guias pra te acompanhar de perto e eu registrando tudo em foto e vídeo pra você levar de recordação.",
      },
      {
        question: "quem organiza os passeios em Saquarema?",
        answer:
          "essa trip é em parceria com a Green House Saqua, pousada e escola de surf local que cuida de toda a estrutura em Saquarema.",
      },
      {
        question: "e se o mar tiver grande ou pequeno, ainda vou conseguir surfar?",
        answer:
          "sempre! a gente escolhe uma maré ideal no Canal — o canal da lagoa que tem acesso direto ao mar. seja qual for o tamanho do mar, ali sempre vai ter onda, e é onde todo mundo consegue aprender a surfar: pegar sua primeira onda e tirar a foto pra provar.",
      },
      {
        question: "onde exatamente vamos surfar?",
        answer:
          "na Barrinha — uma ondinha suave que bate na cintura, ótima pra treinar. o point é cheio de tartarugas e ainda tem a igreja no fundo, um dos cenários mais bonitos e clássicos de Saquarema.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "forma de pagamento: Pix, não aceito cartão de crédito.\n\nvalor por pessoa: R$ 2.500, dividido em 3 etapas:\n\n1) sinal — R$ 200 → pra garantir sua vaga (só 5 vagas, confirmo por ordem de pagamento)\n2) entrada — R$ 1.150 → até 31/10\n\nessas duas são fixas.\n\n3) restante — R$ 1.150 → é só quitar até 15/12\n\nessa última parte fica do seu jeito: se quiser pagar tudo de uma vez, pode. se preferir ir quebrando em pedacinhos ao longo de nov/dez, também pode. o que importa é estar quitado até 15/12.\n\nchave Pix: (79) 98858-8863. manda o comprovante aqui que eu vou marcando.\n\no sinal e a entrada não são reembolsáveis.",
      },
    ],
    pending: false,
    isPlaceholderImage: false,
  },
  {
    slug: "surfcamp-ubatuba",
    hidden: true,
    title: "Ubatuba Surf Trip",
    destination: "Ubatuba, São Paulo",
    cardImage: "/images/trips/surfcamp-ubatuba/cover.jpg",
    heroImage: "/images/trips/surfcamp-ubatuba/cover.jpg",
    heroImages: [
      "/images/trips/surfcamp-ubatuba/hero/hero-1.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-2.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-3.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-4.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-5.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-6.jpg",
    ],
    dates: "14 a 18 de janeiro de 2027",
    dateForSort: "2027-01-14",
    dateForSortEnd: "2027-01-18",
    duration: "5 dias · 4 noites",
    priceDisplay: "R$ 3.000",
    priceValue: 3000,
    national: true,
    priceInstallments: "",
    agency: "",
    tagline: "4 dias de surf, natureza e boas energias entre mulheres",
    description:
      "um refúgio pra você desacelerar, se conectar com o mar e viver dias de surf de verdade — do nascer do sol ao pôr do sol — em uma das praias mais lindas do litoral norte de São Paulo. se você sempre quis aprender a surfar (ou aprofundar o que já sabe) em um ambiente acolhedor, só entre meninas, com estrutura completa e sem se preocupar com nada, esse camp é pra você.",
    urgentBadge: "15 vagas",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre o Surfcamp Ubatuba (14 a 18 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "hospedagem completa em casa exclusiva do grupo, com camas individuais e localização escolhida a dedo",
      "todas as refeições preparadas por chef de cozinha — é só sentar e aproveitar",
      "aulas de surf com instrutor para cada 2 alunas (acompanhamento de perto)",
      "vídeo análise pra você ver sua evolução e corrigir os detalhes",
      "yoga ao nascer do sol pra preparar o corpo antes de cair na água",
      "sessão de recovery e recuperação muscular pós-surf",
      "pranchas e equipamentos inclusos",
      "fotos e vídeos profissionais de surf pra você levar de recordação",
      "transporte completo: van executiva São Paulo ↔ Ubatuba e transfers locais entre as praias",
      "trilha leve e experiências pela cidade",
    ],
    notIncluded: [],
    itinerary: [
      {
        day: 1,
        title: "quinta — chegada",
        description:
          "chegada em Ubatuba, acomodação na casa e primeiro jantar juntas na cidade, num barzinho gostoso pra dar o start no camp.",
      },
      {
        day: 2,
        title: "sexta — aquecendo os motores",
        description:
          "trilha leve pela natureza (nada que canse pros dias de surf), tarde de praia e uma noite tranquila: jantar em casa e um passeio pelo centrinho pra conhecer a cidade.",
      },
      {
        day: 3,
        title: "sábado — dia completo de surf",
        description:
          "6h, yoga do nascer do sol pra preparar o corpo. volta pra casa, café da manhã e se arrumar. 8h, aula de surf. depois, vídeo análise e sessão de recovery / recuperação muscular.",
      },
      {
        day: 4,
        title: "domingo — mais surf",
        description:
          "novo dia de surf pra fixar tudo que você aprendeu e curtir o mar.",
      },
      {
        day: 5,
        title: "segunda — despedida",
        description:
          "café da manhã, bagagens e volta pra casa com o coração cheio (e talvez uns roxinhos de surfista).",
      },
    ],
    accommodation: "",
    forWhom: [
      {
        title: "mulheres de todos os níveis",
        description:
          "desde quem nunca pegou uma onda até quem já surfa e quer aperfeiçoar. o ambiente é 100% feminino, acolhedor e sem pressão: aqui cada uma evolui no seu tempo.",
      },
    ],
    faqs: [],
    pending: false,
  },
  {
    slug: "amazonia",
    title: "Amazônia",
    destination: "Amazônia, Brasil",
    cardImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImages: [
      "/images/trips/amazonia/hero/hero-1.jpg",
      "/images/trips/amazonia/hero/hero-2.jpg",
      "/images/trips/amazonia/hero/hero-3.jpg",
      "/images/trips/amazonia/hero/hero-4.jpg",
      "/images/trips/amazonia/hero/hero-5.jpg",
      "/images/trips/amazonia/hero/hero-6.jpg",
    ],
    dates: "19 a 23 de março de 2027",
    dateForSort: "2027-03-19",
    dateForSortEnd: "2027-03-23",
    duration: "5 dias · 4 noites",
    priceDisplay: "R$ 4.500",
    priceValue: 4500,
    national: true,
    priceInstallments: "",
    agency: "Amazônia Jungle Hotel",
    urgentBadge: "3 vagas",
    tagline:
      "encontro das águas, botos cor-de-rosa e uma noite inteira dormindo na selva",
    description:
      "5 dias e 4 noites no Amazônia Jungle Hotel, às margens do Rio Negro. pacote uirapuru: focagem de jacarés, caminhada na selva, nado com botos cor-de-rosa, visita a comunidades indígenas e ribeirinhas, e uma noite de pernoite acampada na floresta com redes suspensas e fogueira. o pulmão do mundo, ao vivo.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Amazônia (19 a 23 de março de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "traslado ida e volta (buscamos você no local desejado em Manaus e levamos de volta ao final do pacote)",
      "pensão completa: café da manhã, almoço e jantar em todos os dias",
      "pernoites em suítes com ar-condicionado, chuveiro elétrico e frigobar (exceto na noite de acampamento na selva)",
      "passeios de selva: focagem de jacarés à noite, nado com botos cor-de-rosa, pescaria de piranha e de pirarucu",
      "visita a comunidade indígena, a uma casa de caboclos ribeirinhos e à comunidade flutuante do Catalão",
      "1 noite de pernoite acampada na selva com redes suspensas, fogueira e jantar de peixe assado na brasa",
      "plantio de uma muda de árvore amazônica",
      "toda a infraestrutura do Amazônia Jungle Hotel (piscina, restaurante, áreas de convivência)",
    ],
    notIncluded: [
      "passagem aérea até Manaus",
      "bebidas alcoólicas e itens de consumo pessoal",
      "gorjetas e atividades opcionais não listadas no roteiro",
    ],
    itinerary: [
      {
        day: 1,
        title: "chegada + focagem de jacarés",
        description:
          'saída de Manaus (buscamos no aeroporto ou em qualquer hotel do perímetro urbano) rumo ao Amazônia Jungle Hotel — cerca de 45 minutos de carro pela ponte sobre o Rio Negro e mais 5 minutos de travessia em canoa motorizada com colete salva-vidas. check-in com suco regional de boas-vindas e reconhecimento do hotel e suas árvores frutíferas. almoço com culinária regional e internacional. à tarde, passeio de reconhecimento da fauna e flora: igarapés, igapós e visita à exuberante Sumaúma, chamada pelos indígenas de "a mãe" das árvores, além das ruínas do antigo Ariaú Towers, que já foi o maior hotel de selva do mundo (Guinness Book). antes do jantar, saída para focagem de jacarés no rio Ariaú — o guia foca a lanterna nas margens e os olhos do jacaré brilham vermelhos, revelando sua localização. jantar com culinária regional e internacional.',
      },
      {
        day: 2,
        title: "caminhada na selva + pescaria de piranha",
        description:
          "café da manhã com frutas típicas da região. caminhada na selva por trilhas pouco exploradas — o guia ensina noções de sobrevivência na floresta e mostra plantas comestíveis e medicinais (recomendado usar calça, manga comprida e sapato fechado; o hotel vende repelente se precisar). almoço com culinária regional e internacional. à tarde, pescaria recreativa de piranha e outros peixes da região amazônica — se quiser, o chef prepara sua pesca para o jantar. jantar com culinária regional e internacional.",
      },
      {
        day: 3,
        title: "botos cor-de-rosa + comunidade indígena",
        description:
          "café da manhã com frutas típicas. passeio até uma estrutura flutuante para interação com os botos cor-de-rosa — sempre acompanhada por um instrutor, com direito a nadar no maior rio do mundo com segurança total e fotos garantidas. em seguida, visita à tribo indígena Kubeua, uma comunidade receptiva onde você observa modos de vida, cultura, rituais e tradições. almoço com culinária regional e internacional. à tarde, visita a uma casa de caboclos ribeirinhos, que compartilham como vivem em harmonia com a natureza — incluindo a colheita do açaí e a produção da farinha de mandioca. jantar com culinária regional e internacional.",
      },
      {
        day: 4,
        title: "nascer do sol + pernoite acampada na selva",
        description:
          "o dia começa cedo (05h) com passeio de observação do nascer do sol, com chance de ver pássaros, botos e animais silvestres. café da manhã e almoço com culinária regional e internacional. à tarde, saída para a experiência mais imersiva do pacote: pernoite acampada na floresta amazônica, guiada apenas por lanterna, com noções práticas de sobrevivência. os guias montam um acampamento com redes suspensas (protegidas dos animais noturnos) e fazem uma fogueira para assar o peixe do jantar e acompanhamentos típicos. a noite é regada a histórias e lendas do folclore amazônico contadas pelos guias.",
      },
      {
        day: 5,
        title: "plantio + encontro das águas + retorno a manaus",
        description:
          "a floresta acorda com o canto dos pássaros. desativação do acampamento e retorno ao hotel para café da manhã com frutas típicas. em seguida, você planta uma muda de árvore amazônica, simbolizando o compromisso com a preservação da floresta. almoço com culinária regional e internacional. à tarde, retorno a Manaus para visitar o Encontro das Águas — o ponto onde o Rio Negro e o Rio Solimões correm lado a lado sem se misturar por até 8 km — com pescaria recreativa de pirarucu (peixe de água doce que chega a 150 kg) e visita à comunidade flutuante do Catalão, com igrejas, mercados e escola sobre a água. às 17h, retorno e traslado para o aeroporto ou hotel em Manaus.",
      },
    ],
    accommodation: `Amazônia Jungle Hotel — às margens do Rio Negro, a cerca de 45 minutos de Manaus de carro mais uma travessia de canoa.

suítes com ar-condicionado, chuveiro elétrico e frigobar. o hotel conta com piscina, restaurante com culinária regional e internacional, e toda a infraestrutura de selva.

na noite do 4º dia, a hospedagem é substituída pela experiência de pernoite acampada na floresta, em redes suspensas montadas pelos guias — a vivência mais imersiva do pacote.

importante: os passeios e o cronograma estão sujeitos a alterações de acordo com a época do rio — cheia (fevereiro a julho) ou seca (agosto a janeiro).`,
    accommodationImages: [
      "/images/trips/amazonia/acomodacao/1.jpeg",
      "/images/trips/amazonia/acomodacao/2.jpeg",
      "/images/trips/amazonia/acomodacao/3.jpeg",
      "/images/trips/amazonia/acomodacao/4.jpeg",
      "/images/trips/amazonia/acomodacao/5.jpeg",
      "/images/trips/amazonia/acomodacao/6.jpeg",
      "/images/trips/amazonia/acomodacao/7.jpeg",
      "/images/trips/amazonia/acomodacao/8.jpeg",
    ],
    forWhom: [
      {
        title: "quem quer viver a floresta de verdade",
        description:
          "noites na floresta amazônica, pesca de piranha, nado com boto cor-de-rosa, focagem de jacarés e o encontro das águas do Rio Negro com o Solimões. a Amazônia é transformadora.",
      },
      {
        title: "quem quer ver o brasil de um ângulo diferente",
        description:
          "a floresta mais biodiversa do planeta fica aqui no Brasil — e a maioria das brasileiras nunca foi. essa trip muda a relação com o próprio país.",
      },
      {
        title: "quem quer desconectar de verdade",
        description:
          "uma noite inteira acampada na selva, guiada só pela lanterna e pela experiência dos guias locais. sem sinal, sem pressa, sem rotina — só a floresta, o rio e a turma.",
      },
    ],
    faqs: [
      {
        question: "como chegamos até o hotel?",
        answer:
          "saímos de Manaus (buscamos no aeroporto internacional ou em qualquer hotel do perímetro urbano). o trajeto de carro dura cerca de 45 minutos, pela ponte sobre o Rio Negro, mais 5 minutos de travessia em canoa motorizada com colete salva-vidas até o Amazônia Jungle Hotel.",
      },
      {
        question: "a alimentação está inclusa?",
        answer:
          "sim! o pacote inclui pensão completa — café da manhã, almoço e jantar com culinária regional e internacional em todos os dias, inclusive durante a noite de acampamento na selva.",
      },
      {
        question: "como funciona a noite dormindo na selva?",
        answer:
          "no 4º dia, saímos para uma experiência totalmente imersiva na floresta amazônica, guiadas apenas por lanterna. os guias montam um acampamento com redes suspensas (para evitar animais noturnos) e fazem uma fogueira para assar o jantar. é uma vivência de sobrevivência guiada, segura e inesquecível.",
      },
      {
        question: "vou conseguir nadar com os botos cor-de-rosa?",
        answer:
          "sim! no 3º dia visitamos uma estrutura flutuante onde um instrutor alimenta os botos e estimula que eles se aproximem, permitindo nadar com eles no rio com total segurança e ótimas fotos.",
      },
      {
        question: "o roteiro pode mudar?",
        answer:
          "os passeios e o cronograma podem sofrer alterações conforme a época do rio: cheia (fevereiro a julho) ou seca (agosto a janeiro). isso pode alterar levemente os pontos visitados, mas a estrutura geral do pacote se mantém.",
      },
      {
        question: "o que não posso esquecer de levar?",
        answer:
          'roupas leves e de manga comprida, calça (para a caminhada na selva), sapato fechado, protetor solar, repelente (também vendido no hotel) e uma câmera.',
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, como sempre — experiências exclusivas para mulheres.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "amazonia-2",
    holiday: true,
    title: "Amazônia",
    destination: "Amazônia, Brasil",
    cardImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImages: [
      "/images/trips/amazonia/hero/hero-1.jpg",
      "/images/trips/amazonia/hero/hero-2.jpg",
      "/images/trips/amazonia/hero/hero-3.jpg",
      "/images/trips/amazonia/hero/hero-4.jpg",
      "/images/trips/amazonia/hero/hero-5.jpg",
      "/images/trips/amazonia/hero/hero-6.jpg",
    ],
    dates: "24 a 28 de março de 2027",
    dateForSort: "2027-03-24",
    dateForSortEnd: "2027-03-28",
    duration: "5 dias · 4 noites",
    priceDisplay: "R$ 4.500",
    priceValue: 4500,
    national: true,
    priceInstallments: "",
    agency: "Amazônia Jungle Hotel",
    urgentBadge: "esgotado",
    soldOut: true,
    tagline:
      "encontro das águas, botos cor-de-rosa e uma noite inteira dormindo na selva",
    description:
      "5 dias e 4 noites no Amazônia Jungle Hotel, às margens do Rio Negro. pacote uirapuru: focagem de jacarés, caminhada na selva, nado com botos cor-de-rosa, visita a comunidades indígenas e ribeirinhas, e uma noite de pernoite acampada na floresta com redes suspensas e fogueira. o pulmão do mundo, ao vivo.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Amazônia (24 a 28 de março de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "traslado ida e volta (buscamos você no local desejado em Manaus e levamos de volta ao final do pacote)",
      "pensão completa: café da manhã, almoço e jantar em todos os dias",
      "pernoites em suítes com ar-condicionado, chuveiro elétrico e frigobar (exceto na noite de acampamento na selva)",
      "passeios de selva: focagem de jacarés à noite, nado com botos cor-de-rosa, pescaria de piranha e de pirarucu",
      "visita a comunidade indígena, a uma casa de caboclos ribeirinhos e à comunidade flutuante do Catalão",
      "1 noite de pernoite acampada na selva com redes suspensas, fogueira e jantar de peixe assado na brasa",
      "plantio de uma muda de árvore amazônica",
      "toda a infraestrutura do Amazônia Jungle Hotel (piscina, restaurante, áreas de convivência)",
    ],
    notIncluded: [
      "passagem aérea até Manaus",
      "bebidas alcoólicas e itens de consumo pessoal",
      "gorjetas e atividades opcionais não listadas no roteiro",
    ],
    itinerary: [
      {
        day: 1,
        title: "chegada + focagem de jacarés",
        description:
          'saída de Manaus (buscamos no aeroporto ou em qualquer hotel do perímetro urbano) rumo ao Amazônia Jungle Hotel — cerca de 45 minutos de carro pela ponte sobre o Rio Negro e mais 5 minutos de travessia em canoa motorizada com colete salva-vidas. check-in com suco regional de boas-vindas e reconhecimento do hotel e suas árvores frutíferas. almoço com culinária regional e internacional. à tarde, passeio de reconhecimento da fauna e flora: igarapés, igapós e visita à exuberante Sumaúma, chamada pelos indígenas de "a mãe" das árvores, além das ruínas do antigo Ariaú Towers, que já foi o maior hotel de selva do mundo (Guinness Book). antes do jantar, saída para focagem de jacarés no rio Ariaú — o guia foca a lanterna nas margens e os olhos do jacaré brilham vermelhos, revelando sua localização. jantar com culinária regional e internacional.',
      },
      {
        day: 2,
        title: "caminhada na selva + pescaria de piranha",
        description:
          "café da manhã com frutas típicas da região. caminhada na selva por trilhas pouco exploradas — o guia ensina noções de sobrevivência na floresta e mostra plantas comestíveis e medicinais (recomendado usar calça, manga comprida e sapato fechado; o hotel vende repelente se precisar). almoço com culinária regional e internacional. à tarde, pescaria recreativa de piranha e outros peixes da região amazônica — se quiser, o chef prepara sua pesca para o jantar. jantar com culinária regional e internacional.",
      },
      {
        day: 3,
        title: "botos cor-de-rosa + comunidade indígena",
        description:
          "café da manhã com frutas típicas. passeio até uma estrutura flutuante para interação com os botos cor-de-rosa — sempre acompanhada por um instrutor, com direito a nadar no maior rio do mundo com segurança total e fotos garantidas. em seguida, visita à tribo indígena Kubeua, uma comunidade receptiva onde você observa modos de vida, cultura, rituais e tradições. almoço com culinária regional e internacional. à tarde, visita a uma casa de caboclos ribeirinhos, que compartilham como vivem em harmonia com a natureza — incluindo a colheita do açaí e a produção da farinha de mandioca. jantar com culinária regional e internacional.",
      },
      {
        day: 4,
        title: "nascer do sol + pernoite acampada na selva",
        description:
          "o dia começa cedo (05h) com passeio de observação do nascer do sol, com chance de ver pássaros, botos e animais silvestres. café da manhã e almoço com culinária regional e internacional. à tarde, saída para a experiência mais imersiva do pacote: pernoite acampada na floresta amazônica, guiada apenas por lanterna, com noções práticas de sobrevivência. os guias montam um acampamento com redes suspensas (protegidas dos animais noturnos) e fazem uma fogueira para assar o peixe do jantar e acompanhamentos típicos. a noite é regada a histórias e lendas do folclore amazônico contadas pelos guias.",
      },
      {
        day: 5,
        title: "plantio + encontro das águas + retorno a manaus",
        description:
          "a floresta acorda com o canto dos pássaros. desativação do acampamento e retorno ao hotel para café da manhã com frutas típicas. em seguida, você planta uma muda de árvore amazônica, simbolizando o compromisso com a preservação da floresta. almoço com culinária regional e internacional. à tarde, retorno a Manaus para visitar o Encontro das Águas — o ponto onde o Rio Negro e o Rio Solimões correm lado a lado sem se misturar por até 8 km — com pescaria recreativa de pirarucu (peixe de água doce que chega a 150 kg) e visita à comunidade flutuante do Catalão, com igrejas, mercados e escola sobre a água. às 17h, retorno e traslado para o aeroporto ou hotel em Manaus.",
      },
    ],
    accommodation: `Amazônia Jungle Hotel — às margens do Rio Negro, a cerca de 45 minutos de Manaus de carro mais uma travessia de canoa.

suítes com ar-condicionado, chuveiro elétrico e frigobar. o hotel conta com piscina, restaurante com culinária regional e internacional, e toda a infraestrutura de selva.

na noite do 4º dia, a hospedagem é substituída pela experiência de pernoite acampada na floresta, em redes suspensas montadas pelos guias — a vivência mais imersiva do pacote.

importante: os passeios e o cronograma estão sujeitos a alterações de acordo com a época do rio — cheia (fevereiro a julho) ou seca (agosto a janeiro).`,
    accommodationImages: [
      "/images/trips/amazonia/acomodacao/1.jpeg",
      "/images/trips/amazonia/acomodacao/2.jpeg",
      "/images/trips/amazonia/acomodacao/3.jpeg",
      "/images/trips/amazonia/acomodacao/4.jpeg",
      "/images/trips/amazonia/acomodacao/5.jpeg",
      "/images/trips/amazonia/acomodacao/6.jpeg",
      "/images/trips/amazonia/acomodacao/7.jpeg",
      "/images/trips/amazonia/acomodacao/8.jpeg",
    ],
    forWhom: [
      {
        title: "quem quer viver a floresta de verdade",
        description:
          "noites na floresta amazônica, pesca de piranha, nado com boto cor-de-rosa, focagem de jacarés e o encontro das águas do Rio Negro com o Solimões. a Amazônia é transformadora.",
      },
      {
        title: "quem quer ver o brasil de um ângulo diferente",
        description:
          "a floresta mais biodiversa do planeta fica aqui no Brasil — e a maioria das brasileiras nunca foi. essa trip muda a relação com o próprio país.",
      },
      {
        title: "quem quer desconectar de verdade",
        description:
          "uma noite inteira acampada na selva, guiada só pela lanterna e pela experiência dos guias locais. sem sinal, sem pressa, sem rotina — só a floresta, o rio e a turma.",
      },
    ],
    faqs: [
      {
        question: "como chegamos até o hotel?",
        answer:
          "saímos de Manaus (buscamos no aeroporto internacional ou em qualquer hotel do perímetro urbano). o trajeto de carro dura cerca de 45 minutos, pela ponte sobre o Rio Negro, mais 5 minutos de travessia em canoa motorizada com colete salva-vidas até o Amazônia Jungle Hotel.",
      },
      {
        question: "a alimentação está inclusa?",
        answer:
          "sim! o pacote inclui pensão completa — café da manhã, almoço e jantar com culinária regional e internacional em todos os dias, inclusive durante a noite de acampamento na selva.",
      },
      {
        question: "como funciona a noite dormindo na selva?",
        answer:
          "no 4º dia, saímos para uma experiência totalmente imersiva na floresta amazônica, guiadas apenas por lanterna. os guias montam um acampamento com redes suspensas (para evitar animais noturnos) e fazem uma fogueira para assar o jantar. é uma vivência de sobrevivência guiada, segura e inesquecível.",
      },
      {
        question: "vou conseguir nadar com os botos cor-de-rosa?",
        answer:
          "sim! no 3º dia visitamos uma estrutura flutuante onde um instrutor alimenta os botos e estimula que eles se aproximem, permitindo nadar com eles no rio com total segurança e ótimas fotos.",
      },
      {
        question: "o roteiro pode mudar?",
        answer:
          "os passeios e o cronograma podem sofrer alterações conforme a época do rio: cheia (fevereiro a julho) ou seca (agosto a janeiro). isso pode alterar levemente os pontos visitados, mas a estrutura geral do pacote se mantém.",
      },
      {
        question: "o que não posso esquecer de levar?",
        answer:
          'roupas leves e de manga comprida, calça (para a caminhada na selva), sapato fechado, protetor solar, repelente (também vendido no hotel) e uma câmera.',
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, como sempre — experiências exclusivas para mulheres.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "amazonia-3",
    title: "Amazônia",
    destination: "Amazônia, Brasil",
    cardImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImages: [
      "/images/trips/amazonia/hero/hero-1.jpg",
      "/images/trips/amazonia/hero/hero-2.jpg",
      "/images/trips/amazonia/hero/hero-3.jpg",
      "/images/trips/amazonia/hero/hero-4.jpg",
      "/images/trips/amazonia/hero/hero-5.jpg",
      "/images/trips/amazonia/hero/hero-6.jpg",
    ],
    dates: "29 de março a 2 de abril de 2027",
    dateForSort: "2027-03-29",
    dateForSortEnd: "2027-04-02",
    duration: "5 dias · 4 noites",
    priceDisplay: "R$ 5.000",
    priceValue: 5000,
    national: true,
    priceInstallments: "",
    agency: "Amazônia Jungle Hotel",
    tagline:
      "encontro das águas, botos cor-de-rosa e uma noite inteira dormindo na selva",
    description:
      "5 dias e 4 noites no Amazônia Jungle Hotel, às margens do Rio Negro. pacote uirapuru: focagem de jacarés, caminhada na selva, nado com botos cor-de-rosa, visita a comunidades indígenas e ribeirinhas, e uma noite de pernoite acampada na floresta com redes suspensas e fogueira. o pulmão do mundo, ao vivo.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Amazônia (29 de março a 2 de abril de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "traslado ida e volta (buscamos você no local desejado em Manaus e levamos de volta ao final do pacote)",
      "pensão completa: café da manhã, almoço e jantar em todos os dias",
      "pernoites em suítes com ar-condicionado, chuveiro elétrico e frigobar (exceto na noite de acampamento na selva)",
      "passeios de selva: focagem de jacarés à noite, nado com botos cor-de-rosa, pescaria de piranha e de pirarucu",
      "visita a comunidade indígena, a uma casa de caboclos ribeirinhos e à comunidade flutuante do Catalão",
      "1 noite de pernoite acampada na selva com redes suspensas, fogueira e jantar de peixe assado na brasa",
      "plantio de uma muda de árvore amazônica",
      "toda a infraestrutura do Amazônia Jungle Hotel (piscina, restaurante, áreas de convivência)",
    ],
    notIncluded: [
      "passagem aérea até Manaus",
      "bebidas alcoólicas e itens de consumo pessoal",
      "gorjetas e atividades opcionais não listadas no roteiro",
    ],
    itinerary: [
      {
        day: 1,
        title: "chegada + focagem de jacarés",
        description:
          'saída de Manaus (buscamos no aeroporto ou em qualquer hotel do perímetro urbano) rumo ao Amazônia Jungle Hotel — cerca de 45 minutos de carro pela ponte sobre o Rio Negro e mais 5 minutos de travessia em canoa motorizada com colete salva-vidas. check-in com suco regional de boas-vindas e reconhecimento do hotel e suas árvores frutíferas. almoço com culinária regional e internacional. à tarde, passeio de reconhecimento da fauna e flora: igarapés, igapós e visita à exuberante Sumaúma, chamada pelos indígenas de "a mãe" das árvores, além das ruínas do antigo Ariaú Towers, que já foi o maior hotel de selva do mundo (Guinness Book). antes do jantar, saída para focagem de jacarés no rio Ariaú — o guia foca a lanterna nas margens e os olhos do jacaré brilham vermelhos, revelando sua localização. jantar com culinária regional e internacional.',
      },
      {
        day: 2,
        title: "caminhada na selva + pescaria de piranha",
        description:
          "café da manhã com frutas típicas da região. caminhada na selva por trilhas pouco exploradas — o guia ensina noções de sobrevivência na floresta e mostra plantas comestíveis e medicinais (recomendado usar calça, manga comprida e sapato fechado; o hotel vende repelente se precisar). almoço com culinária regional e internacional. à tarde, pescaria recreativa de piranha e outros peixes da região amazônica — se quiser, o chef prepara sua pesca para o jantar. jantar com culinária regional e internacional.",
      },
      {
        day: 3,
        title: "botos cor-de-rosa + comunidade indígena",
        description:
          "café da manhã com frutas típicas. passeio até uma estrutura flutuante para interação com os botos cor-de-rosa — sempre acompanhada por um instrutor, com direito a nadar no maior rio do mundo com segurança total e fotos garantidas. em seguida, visita à tribo indígena Kubeua, uma comunidade receptiva onde você observa modos de vida, cultura, rituais e tradições. almoço com culinária regional e internacional. à tarde, visita a uma casa de caboclos ribeirinhos, que compartilham como vivem em harmonia com a natureza — incluindo a colheita do açaí e a produção da farinha de mandioca. jantar com culinária regional e internacional.",
      },
      {
        day: 4,
        title: "nascer do sol + pernoite acampada na selva",
        description:
          "o dia começa cedo (05h) com passeio de observação do nascer do sol, com chance de ver pássaros, botos e animais silvestres. café da manhã e almoço com culinária regional e internacional. à tarde, saída para a experiência mais imersiva do pacote: pernoite acampada na floresta amazônica, guiada apenas por lanterna, com noções práticas de sobrevivência. os guias montam um acampamento com redes suspensas (protegidas dos animais noturnos) e fazem uma fogueira para assar o peixe do jantar e acompanhamentos típicos. a noite é regada a histórias e lendas do folclore amazônico contadas pelos guias.",
      },
      {
        day: 5,
        title: "plantio + encontro das águas + retorno a manaus",
        description:
          "a floresta acorda com o canto dos pássaros. desativação do acampamento e retorno ao hotel para café da manhã com frutas típicas. em seguida, você planta uma muda de árvore amazônica, simbolizando o compromisso com a preservação da floresta. almoço com culinária regional e internacional. à tarde, retorno a Manaus para visitar o Encontro das Águas — o ponto onde o Rio Negro e o Rio Solimões correm lado a lado sem se misturar por até 8 km — com pescaria recreativa de pirarucu (peixe de água doce que chega a 150 kg) e visita à comunidade flutuante do Catalão, com igrejas, mercados e escola sobre a água. às 17h, retorno e traslado para o aeroporto ou hotel em Manaus.",
      },
    ],
    accommodation: `Amazônia Jungle Hotel — às margens do Rio Negro, a cerca de 45 minutos de Manaus de carro mais uma travessia de canoa.

suítes com ar-condicionado, chuveiro elétrico e frigobar. o hotel conta com piscina, restaurante com culinária regional e internacional, e toda a infraestrutura de selva.

na noite do 4º dia, a hospedagem é substituída pela experiência de pernoite acampada na floresta, em redes suspensas montadas pelos guias — a vivência mais imersiva do pacote.

importante: os passeios e o cronograma estão sujeitos a alterações de acordo com a época do rio — cheia (fevereiro a julho) ou seca (agosto a janeiro).`,
    accommodationImages: [
      "/images/trips/amazonia/acomodacao/1.jpeg",
      "/images/trips/amazonia/acomodacao/2.jpeg",
      "/images/trips/amazonia/acomodacao/3.jpeg",
      "/images/trips/amazonia/acomodacao/4.jpeg",
      "/images/trips/amazonia/acomodacao/5.jpeg",
      "/images/trips/amazonia/acomodacao/6.jpeg",
      "/images/trips/amazonia/acomodacao/7.jpeg",
      "/images/trips/amazonia/acomodacao/8.jpeg",
    ],
    forWhom: [
      {
        title: "quem quer viver a floresta de verdade",
        description:
          "noites na floresta amazônica, pesca de piranha, nado com boto cor-de-rosa, focagem de jacarés e o encontro das águas do Rio Negro com o Solimões. a Amazônia é transformadora.",
      },
      {
        title: "quem quer ver o brasil de um ângulo diferente",
        description:
          "a floresta mais biodiversa do planeta fica aqui no Brasil — e a maioria das brasileiras nunca foi. essa trip muda a relação com o próprio país.",
      },
      {
        title: "quem quer desconectar de verdade",
        description:
          "uma noite inteira acampada na selva, guiada só pela lanterna e pela experiência dos guias locais. sem sinal, sem pressa, sem rotina — só a floresta, o rio e a turma.",
      },
    ],
    faqs: [
      {
        question: "como chegamos até o hotel?",
        answer:
          "saímos de Manaus (buscamos no aeroporto internacional ou em qualquer hotel do perímetro urbano). o trajeto de carro dura cerca de 45 minutos, pela ponte sobre o Rio Negro, mais 5 minutos de travessia em canoa motorizada com colete salva-vidas até o Amazônia Jungle Hotel.",
      },
      {
        question: "a alimentação está inclusa?",
        answer:
          "sim! o pacote inclui pensão completa — café da manhã, almoço e jantar com culinária regional e internacional em todos os dias, inclusive durante a noite de acampamento na selva.",
      },
      {
        question: "como funciona a noite dormindo na selva?",
        answer:
          "no 4º dia, saímos para uma experiência totalmente imersiva na floresta amazônica, guiadas apenas por lanterna. os guias montam um acampamento com redes suspensas (para evitar animais noturnos) e fazem uma fogueira para assar o jantar. é uma vivência de sobrevivência guiada, segura e inesquecível.",
      },
      {
        question: "vou conseguir nadar com os botos cor-de-rosa?",
        answer:
          "sim! no 3º dia visitamos uma estrutura flutuante onde um instrutor alimenta os botos e estimula que eles se aproximem, permitindo nadar com eles no rio com total segurança e ótimas fotos.",
      },
      {
        question: "o roteiro pode mudar?",
        answer:
          "os passeios e o cronograma podem sofrer alterações conforme a época do rio: cheia (fevereiro a julho) ou seca (agosto a janeiro). isso pode alterar levemente os pontos visitados, mas a estrutura geral do pacote se mantém.",
      },
      {
        question: "o que não posso esquecer de levar?",
        answer:
          'roupas leves e de manga comprida, calça (para a caminhada na selva), sapato fechado, protetor solar, repelente (também vendido no hotel) e uma câmera.',
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, como sempre — experiências exclusivas para mulheres.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "amazonia-4",
    title: "Amazônia",
    destination: "Amazônia, Brasil",
    cardImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImages: [
      "/images/trips/amazonia/hero/hero-1.jpg",
      "/images/trips/amazonia/hero/hero-2.jpg",
      "/images/trips/amazonia/hero/hero-3.jpg",
      "/images/trips/amazonia/hero/hero-4.jpg",
      "/images/trips/amazonia/hero/hero-5.jpg",
      "/images/trips/amazonia/hero/hero-6.jpg",
    ],
    dates: "31 de maio a 4 de junho de 2027",
    dateForSort: "2027-05-31",
    dateForSortEnd: "2027-06-04",
    duration: "5 dias · 4 noites",
    priceDisplay: "R$ 4.500",
    priceValue: 4500,
    national: true,
    priceInstallments: "",
    agency: "Amazônia Jungle Hotel",
    tagline:
      "encontro das águas, botos cor-de-rosa e uma noite inteira dormindo na selva",
    description:
      "5 dias e 4 noites no Amazônia Jungle Hotel, às margens do Rio Negro. pacote uirapuru: focagem de jacarés, caminhada na selva, nado com botos cor-de-rosa, visita a comunidades indígenas e ribeirinhas, e uma noite de pernoite acampada na floresta com redes suspensas e fogueira. o pulmão do mundo, ao vivo.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Amazônia (31 de maio a 4 de junho de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "traslado ida e volta (buscamos você no local desejado em Manaus e levamos de volta ao final do pacote)",
      "pensão completa: café da manhã, almoço e jantar em todos os dias",
      "pernoites em suítes com ar-condicionado, chuveiro elétrico e frigobar (exceto na noite de acampamento na selva)",
      "passeios de selva: focagem de jacarés à noite, nado com botos cor-de-rosa, pescaria de piranha e de pirarucu",
      "visita a comunidade indígena, a uma casa de caboclos ribeirinhos e à comunidade flutuante do Catalão",
      "1 noite de pernoite acampada na selva com redes suspensas, fogueira e jantar de peixe assado na brasa",
      "plantio de uma muda de árvore amazônica",
      "toda a infraestrutura do Amazônia Jungle Hotel (piscina, restaurante, áreas de convivência)",
    ],
    notIncluded: [
      "passagem aérea até Manaus",
      "bebidas alcoólicas e itens de consumo pessoal",
      "gorjetas e atividades opcionais não listadas no roteiro",
    ],
    itinerary: [
      {
        day: 1,
        title: "chegada + focagem de jacarés",
        description:
          'saída de Manaus (buscamos no aeroporto ou em qualquer hotel do perímetro urbano) rumo ao Amazônia Jungle Hotel — cerca de 45 minutos de carro pela ponte sobre o Rio Negro e mais 5 minutos de travessia em canoa motorizada com colete salva-vidas. check-in com suco regional de boas-vindas e reconhecimento do hotel e suas árvores frutíferas. almoço com culinária regional e internacional. à tarde, passeio de reconhecimento da fauna e flora: igarapés, igapós e visita à exuberante Sumaúma, chamada pelos indígenas de "a mãe" das árvores, além das ruínas do antigo Ariaú Towers, que já foi o maior hotel de selva do mundo (Guinness Book). antes do jantar, saída para focagem de jacarés no rio Ariaú — o guia foca a lanterna nas margens e os olhos do jacaré brilham vermelhos, revelando sua localização. jantar com culinária regional e internacional.',
      },
      {
        day: 2,
        title: "caminhada na selva + pescaria de piranha",
        description:
          "café da manhã com frutas típicas da região. caminhada na selva por trilhas pouco exploradas — o guia ensina noções de sobrevivência na floresta e mostra plantas comestíveis e medicinais (recomendado usar calça, manga comprida e sapato fechado; o hotel vende repelente se precisar). almoço com culinária regional e internacional. à tarde, pescaria recreativa de piranha e outros peixes da região amazônica — se quiser, o chef prepara sua pesca para o jantar. jantar com culinária regional e internacional.",
      },
      {
        day: 3,
        title: "botos cor-de-rosa + comunidade indígena",
        description:
          "café da manhã com frutas típicas. passeio até uma estrutura flutuante para interação com os botos cor-de-rosa — sempre acompanhada por um instrutor, com direito a nadar no maior rio do mundo com segurança total e fotos garantidas. em seguida, visita à tribo indígena Kubeua, uma comunidade receptiva onde você observa modos de vida, cultura, rituais e tradições. almoço com culinária regional e internacional. à tarde, visita a uma casa de caboclos ribeirinhos, que compartilham como vivem em harmonia com a natureza — incluindo a colheita do açaí e a produção da farinha de mandioca. jantar com culinária regional e internacional.",
      },
      {
        day: 4,
        title: "nascer do sol + pernoite acampada na selva",
        description:
          "o dia começa cedo (05h) com passeio de observação do nascer do sol, com chance de ver pássaros, botos e animais silvestres. café da manhã e almoço com culinária regional e internacional. à tarde, saída para a experiência mais imersiva do pacote: pernoite acampada na floresta amazônica, guiada apenas por lanterna, com noções práticas de sobrevivência. os guias montam um acampamento com redes suspensas (protegidas dos animais noturnos) e fazem uma fogueira para assar o peixe do jantar e acompanhamentos típicos. a noite é regada a histórias e lendas do folclore amazônico contadas pelos guias.",
      },
      {
        day: 5,
        title: "plantio + encontro das águas + retorno a manaus",
        description:
          "a floresta acorda com o canto dos pássaros. desativação do acampamento e retorno ao hotel para café da manhã com frutas típicas. em seguida, você planta uma muda de árvore amazônica, simbolizando o compromisso com a preservação da floresta. almoço com culinária regional e internacional. à tarde, retorno a Manaus para visitar o Encontro das Águas — o ponto onde o Rio Negro e o Rio Solimões correm lado a lado sem se misturar por até 8 km — com pescaria recreativa de pirarucu (peixe de água doce que chega a 150 kg) e visita à comunidade flutuante do Catalão, com igrejas, mercados e escola sobre a água. às 17h, retorno e traslado para o aeroporto ou hotel em Manaus.",
      },
    ],
    accommodation: `Amazônia Jungle Hotel — às margens do Rio Negro, a cerca de 45 minutos de Manaus de carro mais uma travessia de canoa.

suítes com ar-condicionado, chuveiro elétrico e frigobar. o hotel conta com piscina, restaurante com culinária regional e internacional, e toda a infraestrutura de selva.

na noite do 4º dia, a hospedagem é substituída pela experiência de pernoite acampada na floresta, em redes suspensas montadas pelos guias — a vivência mais imersiva do pacote.

importante: os passeios e o cronograma estão sujeitos a alterações de acordo com a época do rio — cheia (fevereiro a julho) ou seca (agosto a janeiro).`,
    accommodationImages: [
      "/images/trips/amazonia/acomodacao/1.jpeg",
      "/images/trips/amazonia/acomodacao/2.jpeg",
      "/images/trips/amazonia/acomodacao/3.jpeg",
      "/images/trips/amazonia/acomodacao/4.jpeg",
      "/images/trips/amazonia/acomodacao/5.jpeg",
      "/images/trips/amazonia/acomodacao/6.jpeg",
      "/images/trips/amazonia/acomodacao/7.jpeg",
      "/images/trips/amazonia/acomodacao/8.jpeg",
    ],
    forWhom: [
      {
        title: "quem quer viver a floresta de verdade",
        description:
          "noites na floresta amazônica, pesca de piranha, nado com boto cor-de-rosa, focagem de jacarés e o encontro das águas do Rio Negro com o Solimões. a Amazônia é transformadora.",
      },
      {
        title: "quem quer ver o brasil de um ângulo diferente",
        description:
          "a floresta mais biodiversa do planeta fica aqui no Brasil — e a maioria das brasileiras nunca foi. essa trip muda a relação com o próprio país.",
      },
      {
        title: "quem quer desconectar de verdade",
        description:
          "uma noite inteira acampada na selva, guiada só pela lanterna e pela experiência dos guias locais. sem sinal, sem pressa, sem rotina — só a floresta, o rio e a turma.",
      },
    ],
    faqs: [
      {
        question: "como chegamos até o hotel?",
        answer:
          "saímos de Manaus (buscamos no aeroporto internacional ou em qualquer hotel do perímetro urbano). o trajeto de carro dura cerca de 45 minutos, pela ponte sobre o Rio Negro, mais 5 minutos de travessia em canoa motorizada com colete salva-vidas até o Amazônia Jungle Hotel.",
      },
      {
        question: "a alimentação está inclusa?",
        answer:
          "sim! o pacote inclui pensão completa — café da manhã, almoço e jantar com culinária regional e internacional em todos os dias, inclusive durante a noite de acampamento na selva.",
      },
      {
        question: "como funciona a noite dormindo na selva?",
        answer:
          "no 4º dia, saímos para uma experiência totalmente imersiva na floresta amazônica, guiadas apenas por lanterna. os guias montam um acampamento com redes suspensas (para evitar animais noturnos) e fazem uma fogueira para assar o jantar. é uma vivência de sobrevivência guiada, segura e inesquecível.",
      },
      {
        question: "vou conseguir nadar com os botos cor-de-rosa?",
        answer:
          "sim! no 3º dia visitamos uma estrutura flutuante onde um instrutor alimenta os botos e estimula que eles se aproximem, permitindo nadar com eles no rio com total segurança e ótimas fotos.",
      },
      {
        question: "o roteiro pode mudar?",
        answer:
          "os passeios e o cronograma podem sofrer alterações conforme a época do rio: cheia (fevereiro a julho) ou seca (agosto a janeiro). isso pode alterar levemente os pontos visitados, mas a estrutura geral do pacote se mantém.",
      },
      {
        question: "o que não posso esquecer de levar?",
        answer:
          'roupas leves e de manga comprida, calça (para a caminhada na selva), sapato fechado, protetor solar, repelente (também vendido no hotel) e uma câmera.',
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, como sempre — experiências exclusivas para mulheres.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Mariana Scherer, minha sócia, acompanhará o grupo do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Mari, é só dar uma olhada no Instagram dela: @_whereis_mari 💛",
      },
    ],
  },
  {
    slug: "nicaragua",
    hidden: true,
    title: "Retiro na Nicarágua — Villa Laguna",
    destination: "Laguna de Apoyo, Nicarágua",
    cardImage: "/images/trips/nicaragua/nicaragua-card.jpg",
    heroImage: "/images/trips/nicaragua/nicaragua-hero.jpg",
    dates: "8 a 13 de março de 2027",
    dateForSort: "2027-03-08",
    dateForSortEnd: "2027-03-13",
    duration: "6 dias · 5 noites",
    priceDisplay: "US$ 1.500",
    priceValue: 8250,
    national: false,
    priceInstallments:
      "pagamento via Wise em 3 parcelas: US$ 100 até 12/12 · US$ 650 até 30/12 · US$ 750 até 30/01",
    agency: "Villa Laguna",
    urgentBadge: "7 vagas restantes",
    tagline:
      "retiro intimista à beira de uma laguna vulcânica, villa exclusiva pro grupo e tudo incluso",
    description:
      "um retiro intimista à beira de uma laguna vulcânica de águas quentes, dentro da reserva natural de Laguna de Apoyo, entre Granada e Masaya. uma villa só para o nosso grupo, cozinha 100% vegana, yoga com vista para a água e dias de passeio pela Nicarágua. é só chegar — cuidam de tudo: traslados, refeições, atividades e logística.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Nicarágua (8 a 13 de março de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Wise"],
    included: [
      "hospedagem por 5 noites em quarto compartilhado, com banheiro privativo e limpeza diária",
      "3 refeições veganas caseiras por dia, com bebida natural (jantar já no dia da chegada e café da manhã no dia da saída)",
      "traslados aeroporto ↔ villa (Manágua, MGA), individuais e disponíveis 24h",
      "presente de boas-vindas de artesãos locais",
      "água, café orgânico da fazenda e chás à vontade",
      "uso exclusivo da propriedade para o nosso grupo",
      "todas as atividades do roteiro: dia em Granada + Ilhotas, dia em San Juan del Sur + catamarã, visita noturna ao Vulcão Masaya, curso intro de freediving, 1 aula de yoga e massagens de 60 min (nos dias 2 e 4)",
      "coordenação e equipe local cuidando de tudo no dia a dia",
    ],
    notIncluded: [
      "voos até Manágua (MGA)",
      "seguro viagem (fortemente recomendado)",
      "refeições fora nos dias de passeio: almoço em Granada (~US$ 15) e almoço em San Juan del Sur (~US$ 15) — o jantar (pizza) em San Juan já está incluso",
      "bebidas alcoólicas extras (bar e petiscos do catamarã já estão inclusos)",
      "gorjetas (voluntárias) e compras pessoais / souvenirs",
    ],
    itinerary: [
      {
        day: 1,
        title: "seg, 08/mar — chegada",
        description:
          "traslados disponíveis a qualquer horário no dia da chegada (cerca de 1h do aeroporto). check-in a partir das 14h. encontro de boas-vindas, jantar e uma primeira noite para relaxar.",
      },
      {
        day: 2,
        title: "ter, 09/mar — yoga, massagem e vulcão",
        description:
          "yoga ao amanhecer (7h–8h15), café da manhã e almoço inclusos. massagem de 60 min ao longo da tarde, com tempo livre no restante. por volta das 16h saímos para a visita noturna ao Vulcão Masaya — dá pra espiar dentro de um vulcão ativo, com parada no mercado de artesanato de Masaya. retorno ~19h30 e jantar tardio.",
      },
      {
        day: 3,
        title: "qua, 10/mar — Granada + Ilhotas",
        description:
          "café da manhã e saída por volta das 9h30. dia na cidade colonial de Granada, com almoço por lá (por conta) e passeio de barco pelas Isletas à tarde. de volta à villa entre 16h e 17h para o jantar.",
      },
      {
        day: 4,
        title: "qui, 11/mar — freediving e descanso",
        description:
          "após o café, curso introdutório de freediving na própria laguna (teoria + prática em águas abertas). retorno à villa por volta das 14h para almoço em casa (não na escola de freediving). tarde de descanso, massagem full-body de 60 min e jantar na villa.",
      },
      {
        day: 5,
        title: "sex, 12/mar — dia de praia em San Juan del Sur",
        description:
          "café cedo e dia inteiro na praia: mirante do Cristo, tempo livre na cidade, almoço por lá (por conta) e, à tarde, passeio de catamarã (bar e petiscos inclusos) até o pôr do sol. jantar em San Juan (a pizza do jantar será inclusa).",
      },
      {
        day: 6,
        title: "sáb, 13/mar — despedida",
        description:
          "café da manhã e saída às 11h, com traslados de volta ao aeroporto.",
      },
    ],
    travelRequirements:
      "brasileiros não precisam de visto de turismo para estadias de até 90 dias na Nicarágua. basta apresentar um passaporte com validade mínima de seis meses, comprovante de voo de ida e volta, e pagar uma taxa de entrada de aproximadamente US$ 10 (tourist card) ao chegar ao país. além disso, o Certificado Internacional de Vacinação contra a Febre Amarela é obrigatório.",
    accommodation: `Villa Laguna, às margens da Laguna de Apoyo — uma cratera vulcânica de 20.000 anos entre Granada e Masaya, de águas mornas e mineral-ricas.

acomodação em 7 quartos (2 suítes vista lago com varanda, 2 quartos duplos com pátio de frente pra lagoa e 3 quartos duplos vista jardim), todos com banheiro privativo, limpeza diária e troca de toalhas a cada 3 dias.

espaços comuns: sala de estar e cozinha aberta com mesas grandes e redes; yoga shala de frente pro lago, equipada com tapetes, blocos e almofadas; rancho ao ar livre, usado para refeições, workshops e atividades, com vista estonteante para a lagoa.

uso exclusivo da propriedade durante toda a estadia — sem dividir espaço com outros hóspedes.`,
    forWhom: [
      {
        title: "quem quer desconectar de verdade",
        description:
          "retiro privativo com uso exclusivo da propriedade, dentro de uma cratera vulcânica cercada de floresta tropical — sem sinal, sem pressa, só a lagoa e a turma.",
      },
      {
        title: "quem quer aventura e paisagem",
        description:
          "vulcão ativo à noite, catamarã com bar em San Juan del Sur, passeio pelas Isletas em Granada e introdução ao freediving — tudo incluso no pacote.",
      },
      {
        title: "quem busca uma experiência íntima",
        description:
          "grupo fechado e vagas limitadas, hospedagem com uso exclusivo da villa e coordenação local personalizada do início ao fim.",
      },
    ],
    faqs: [
      {
        question: "como funciona o pagamento?",
        answer:
          "pagamento via Wise, em 3 parcelas:\n\n1ª parcela (reserva da vaga) — US$ 100 até 12/12\n2ª parcela — US$ 650 até 30/12\n3ª parcela (saldo final) — US$ 750 até 30/01\n\na vaga só é garantida após o pagamento da 1ª parcela. a parcela inicial faz parte do depósito de reserva e é não reembolsável. cada participante cobre a própria taxa do Wise, para que o valor chegue completo. vagas limitadas — o grupo é pequeno e fecha rápido.",
      },
      {
        question: "o que preciso saber antes de viajar?",
        answer:
          "passaporte válido é obrigatório — confira a validade com antecedência. a cozinha é 100% vegana, com opções sem glúten e outras restrições alimentares atendidas mediante aviso prévio. o clima é quente e tropical: leve roupas leves, traje de banho, protetor solar, repelente, chapéu e roupa de yoga. recomendamos contratar seguro viagem para toda a estadia. qualquer dúvida, é só chamar a Julia.",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, como sempre — experiências exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "itacare",
    title: "Itacaré",
    destination: "Itacaré, Bahia",
    cardImage: "/images/trips/itacare/hero/hero-1.jpg",
    heroImage: "/images/trips/itacare/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/itacare/hero/hero-1.jpg",
      "/images/trips/itacare/hero/hero-2.jpg",
      "/images/trips/itacare/hero/hero-3.jpg",
      "/images/trips/itacare/hero/hero-4.jpg",
    ],
    dates: "29 de junho a 03 de julho de 2027",
    dateForSort: "2027-06-29",
    dateForSortEnd: "2027-07-03",
    duration: "5 dias",
    priceDisplay: "R$ 2.500",
    priceValue: 2500,
    national: true,
    priceInstallments:
      "aceitamos pix, boleto ou cartão — parcelamento no cartão em até 6x com juros; no pix, os valores precisam estar quitados até o início da viagem",
    agency: "Giovana Gentil x Numaré Brand",
    tagline:
      "trilhas, praias selvagens e cachoeiras na Bahia, em parceria inédita com a Numaré Brand",
    description:
      "5 dias, 12 meninas, em um dos maiores cartões postais do Brasil. Itacaré não é só praia bonita e água cristalina: é mata atlântica, trilhas, rios, cachoeiras e comunidades locais, com praias que só são acessíveis depois de uma caminhada pela mata. em uma edição inédita, teremos como parceira a Numaré Brand — cada menina recebe um kit especial da marca pra usar na viagem (e levar pra casa depois). voo de ida e volta para Ilhéus (IOS).",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem a Itacaré (29 de junho a 3 de julho de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "transfer Ilhéus ↔ Itacaré",
      "kit completo Numaré Brand",
      "kit da marca Mahai",
      "hospedagem",
      "café da manhã",
      "aula de surf",
      "passeio na Praia da Engenhoca",
      "aula de altinha",
    ],
    notIncluded: [
      "passagem aérea",
      "refeições (almoços e jantares)",
      "bebidas e gastos pessoais (compras, souvenirs, snacks — estimativa de R$ 300 a R$ 500 ao longo dos 5 dias)",
      "deslocamentos internos em Itacaré (motoristas locais e estacionamentos)",
      'tudo não mencionado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada a Itacaré (Ilhéus → Itacaré)",
        description:
          "o primeiro dia é para chegar, respirar e começar a entrar no clima de Itacaré. depois do voo e do transfer até a hospedagem, aproveitamos a tarde na Praia da Concha, com mar calminho — cenário perfeito pra desacelerar depois da viagem. à noite, jantar especial no centro histórico, pra começar oficialmente essa experiência juntas.",
      },
      {
        day: 2,
        title: "dia 2 — Itacarezinho (praia de Itacarezinho → altinha → centrinho)",
        description:
          "dia inteiro para viver uma das praias mais bonitas de Itacaré: Itacarezinho (ou Prainha, dependendo das condições). a ideia é aproveitar o dia sem pressa, entre mar, areia, sol e muita conversa. pra deixar tudo ainda mais divertido, teremos uma aula de altinha em grupo — porque viagem boa também tem que ter movimento e risada. no fim da tarde, voltamos pra hospedagem pra descansar.",
      },
      {
        day: 3,
        title: "dia 3 — aula de surf e Engenhoca",
        description:
          "domingo é dia de colocar o pé na areia e se aventurar no surf! faremos uma trilha curta, pela manhã, até a Praia da Engenhoca, onde teremos uma aula de surf em grupo e aproveitaremos o restante do dia por lá, curtindo a praia, o mar e o clima de Itacaré sem pressa. um dia pra experimentar algo novo, se divertir juntas e, claro, pegar bastante sol.",
      },
      {
        day: 4,
        title: "dia 4 — Praia da Tiririca",
        description:
          "dia inteiro para viver uma das praias mais bonitas de Itacaré: Itacarezinho (ou Prainha, dependendo das condições). a ideia é aproveitar o dia sem pressa, entre mar, areia, sol e muita conversa. pra deixar tudo ainda mais divertido, teremos uma aula de altinha em grupo — porque viagem boa também tem que ter movimento e risada. no fim da tarde, voltamos pra hospedagem pra descansar.",
      },
      {
        day: 5,
        title: "dia 5 — a despedida",
        description:
          "antes de dizer adeus a Itacaré, uma manhã livre pra caminhar pelo centro histórico, conhecer lojinhas, comprar artesanatos e aproveitar os últimos momentos na cidade. fechamos com um café da manhã juntas, de despedida, antes de seguir pro aeroporto — os transfers são organizados de acordo com o horário do voo de cada uma, então se alguém tiver um voo mais cedo, é só avisar.",
      },
    ],
    accommodation: `casa triplex a 450m do centro histórico e a 250m da Praia da Concha — 12 hóspedes, 5 quartos, 10 camas e 5 banheiros.

suíte 1: 2 camas de solteiro · suíte 2: 2 camas de solteiro · suíte 3: 1 cama de solteiro e 1 de casal · suíte 4: 1 cama de solteiro e 1 de casal · suíte 5: 1 cama de casal.

a organização dos quartos é decidida coletivamente na chegada, de forma tranquila — a gente se ajeita!`,
    accommodationImages: [
      "/images/trips/itacare/acomodacao/1.jpg",
      "/images/trips/itacare/acomodacao/2.jpg",
      "/images/trips/itacare/acomodacao/3.jpg",
      "/images/trips/itacare/acomodacao/4.jpg",
    ],
    forWhom: [
      {
        title: "quem quer ir além do óbvio",
        description:
          "Itacaré é muito mais que praia: trilhas na mata atlântica, rios, cachoeiras e comunidades locais que não aparecem tanto nos roteiros tradicionais.",
      },
      {
        title: "quem quer se conectar e se mover",
        description:
          "aula de surf, aula de altinha, trilhas até praias preservadas e muito tempo pra desacelerar, comer bem e trocar histórias.",
      },
      {
        title: "quem gosta de moda e experiências novas",
        description:
          "em parceria com a Numaré Brand, cada menina recebe um kit especial de peças pra usar na viagem (e levar pra casa) e participa de fotos e vídeos da marca.",
      },
    ],
    faqs: [
      {
        question: "como funciona a expedição?",
        answer:
          "a ida até Ilhéus é por conta de cada uma. na chegada, você já tem um carro designado, saindo de Ilhéus rumo a Itacaré — a Gio passa o dia no aeroporto recebendo todo mundo e ajudando a encontrar o transfer certo. no dia 3 de julho, os transfers saem de Itacaré de volta ao Aeroporto de Ilhéus.",
      },
      {
        question: "preciso fazer todas as atividades?",
        answer:
          "não! como toda a programação já está inclusa no pacote, incentivamos que você aproveite ao máximo, mas não é obrigada a participar de nada.",
      },
      {
        question: "como será a configuração das camas?",
        answer:
          "a casa tem diferentes configurações — são 10 camas no total, em 5 quartos. a organização dos quartos é decidida coletivamente na chegada, de forma bem tranquila.",
      },
      {
        question: "vocês ajudam na compra do aéreo?",
        answer:
          "sim! temos uma agência parceira que ajuda vocês a encontrar passagens baratas e com bom custo-benefício — é só falar com a Gio e pedir ajuda.",
      },
      {
        question: "como a Numaré entra na viagem?",
        answer:
          "a Numaré é a patrocinadora dessa expedição. na chegada, cada uma recebe um kit com peças da marca pra usar durante a viagem — e claro, levar pra casa depois. ao longo dos dias, registramos fotos e vídeos para uso da Numaré; ao participar da viagem, você concede o direito de uso de imagem para publicação desse conteúdo nas redes sociais da marca. se tiver alguma objeção quanto a esse ponto, é essencial falar com a Gio antes da viagem.",
      },
      {
        question: "não quero participar da aula de surf, e agora?",
        answer:
          "sem problema! é só avisar a Gio ou a Malice com antecedência — enquanto o grupo estiver na aula, você pode curtir a praia à vontade.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "aceitamos pix, boleto ou cartão. no cartão, o parcelamento é em até 6x com juros; no pix, o valor total precisa estar quitado até o início da viagem.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado até 15 dias antes do início dos serviços contratados; após esse prazo, será cobrada uma taxa de 50% do valor contratado. devoluções são feitas com desconto das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo do início ao fim. a Gio tem 24 anos, é de São Paulo, e já passou 5 meses mochilando sozinha pelo mundo — hoje organiza viagens em grupo pra mulheres com o propósito de ajudar quem quer viajar, mas não sabe como. eu já fiz essa viagem pessoalmente e escolhi essa parceria a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "itacare-3",
    title: "Itacaré",
    destination: "Itacaré, Bahia",
    cardImage: "/images/trips/itacare/hero/hero-1.jpg",
    heroImage: "/images/trips/itacare/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/itacare/hero/hero-1.jpg",
      "/images/trips/itacare/hero/hero-2.jpg",
      "/images/trips/itacare/hero/hero-3.jpg",
      "/images/trips/itacare/hero/hero-4.jpg",
    ],
    dates: "15 a 19 de setembro de 2027",
    dateForSort: "2027-09-15",
    dateForSortEnd: "2027-09-19",
    duration: "5 dias",
    priceDisplay: "R$ 2.500",
    priceValue: 2500,
    national: true,
    priceInstallments:
      "aceitamos pix, boleto ou cartão — parcelamento no cartão em até 6x com juros; no pix, os valores precisam estar quitados até o início da viagem",
    agency: "Giovana Gentil",
    tagline:
      "trilhas, praias selvagens e cachoeiras na Bahia",
    description:
      "5 dias, 12 meninas, em um dos maiores cartões postais do Brasil. Itacaré não é só praia bonita e água cristalina: é mata atlântica, trilhas, rios, cachoeiras e comunidades locais, com praias que só são acessíveis depois de uma caminhada pela mata. voo de ida e volta para Ilhéus (IOS).",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem a Itacaré (15 a 19 de setembro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "transfer Ilhéus ↔ Itacaré",
      "hospedagem",
      "café da manhã",
      "aula de surf",
      "passeio na Praia da Engenhoca",
      "aula de altinha",
    ],
    notIncluded: [
      "passagem aérea",
      "refeições (almoços e jantares)",
      "bebidas e gastos pessoais (compras, souvenirs, snacks — estimativa de R$ 300 a R$ 500 ao longo dos 5 dias)",
      "deslocamentos internos em Itacaré (motoristas locais e estacionamentos)",
      'tudo não mencionado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada a Itacaré (Ilhéus → Itacaré)",
        description:
          "o primeiro dia é para chegar, respirar e começar a entrar no clima de Itacaré. depois do voo e do transfer até a hospedagem, aproveitamos a tarde na Praia da Concha, com mar calminho — cenário perfeito pra desacelerar depois da viagem. à noite, jantar especial no centro histórico, pra começar oficialmente essa experiência juntas.",
      },
      {
        day: 2,
        title: "dia 2 — Itacarezinho (praia de Itacarezinho → altinha → centrinho)",
        description:
          "dia inteiro para viver uma das praias mais bonitas de Itacaré: Itacarezinho (ou Prainha, dependendo das condições). a ideia é aproveitar o dia sem pressa, entre mar, areia, sol e muita conversa. pra deixar tudo ainda mais divertido, teremos uma aula de altinha em grupo — porque viagem boa também tem que ter movimento e risada. no fim da tarde, voltamos pra hospedagem pra descansar.",
      },
      {
        day: 3,
        title: "dia 3 — aula de surf e Engenhoca",
        description:
          "domingo é dia de colocar o pé na areia e se aventurar no surf! faremos uma trilha curta, pela manhã, até a Praia da Engenhoca, onde teremos uma aula de surf em grupo e aproveitaremos o restante do dia por lá, curtindo a praia, o mar e o clima de Itacaré sem pressa. um dia pra experimentar algo novo, se divertir juntas e, claro, pegar bastante sol.",
      },
      {
        day: 4,
        title: "dia 4 — Praia da Tiririca",
        description:
          "dia inteiro para viver uma das praias mais bonitas de Itacaré: Itacarezinho (ou Prainha, dependendo das condições). a ideia é aproveitar o dia sem pressa, entre mar, areia, sol e muita conversa. pra deixar tudo ainda mais divertido, teremos uma aula de altinha em grupo — porque viagem boa também tem que ter movimento e risada. no fim da tarde, voltamos pra hospedagem pra descansar.",
      },
      {
        day: 5,
        title: "dia 5 — a despedida",
        description:
          "antes de dizer adeus a Itacaré, uma manhã livre pra caminhar pelo centro histórico, conhecer lojinhas, comprar artesanatos e aproveitar os últimos momentos na cidade. fechamos com um café da manhã juntas, de despedida, antes de seguir pro aeroporto — os transfers são organizados de acordo com o horário do voo de cada uma, então se alguém tiver um voo mais cedo, é só avisar.",
      },
    ],
    accommodation: `casa triplex a 450m do centro histórico e a 250m da Praia da Concha — 12 hóspedes, 5 quartos, 10 camas e 5 banheiros.

suíte 1: 2 camas de solteiro · suíte 2: 2 camas de solteiro · suíte 3: 1 cama de solteiro e 1 de casal · suíte 4: 1 cama de solteiro e 1 de casal · suíte 5: 1 cama de casal.

a organização dos quartos é decidida coletivamente na chegada, de forma tranquila — a gente se ajeita!`,
    accommodationImages: [
      "/images/trips/itacare/acomodacao/1.jpg",
      "/images/trips/itacare/acomodacao/2.jpg",
      "/images/trips/itacare/acomodacao/3.jpg",
      "/images/trips/itacare/acomodacao/4.jpg",
    ],
    forWhom: [
      {
        title: "quem quer ir além do óbvio",
        description:
          "Itacaré é muito mais que praia: trilhas na mata atlântica, rios, cachoeiras e comunidades locais que não aparecem tanto nos roteiros tradicionais.",
      },
      {
        title: "quem quer se conectar e se mover",
        description:
          "aula de surf, aula de altinha, trilhas até praias preservadas e muito tempo pra desacelerar, comer bem e trocar histórias.",
      },
    ],
    faqs: [
      {
        question: "como funciona a expedição?",
        answer:
          "a ida até Ilhéus é por conta de cada uma. na chegada, você já tem um carro designado, saindo de Ilhéus rumo a Itacaré — a Gio passa o dia no aeroporto recebendo todo mundo e ajudando a encontrar o transfer certo. no dia 19 de setembro, os transfers saem de Itacaré de volta ao Aeroporto de Ilhéus.",
      },
      {
        question: "preciso fazer todas as atividades?",
        answer:
          "não! como toda a programação já está inclusa no pacote, incentivamos que você aproveite ao máximo, mas não é obrigada a participar de nada.",
      },
      {
        question: "como será a configuração das camas?",
        answer:
          "a casa tem diferentes configurações — são 10 camas no total, em 5 quartos. a organização dos quartos é decidida coletivamente na chegada, de forma bem tranquila.",
      },
      {
        question: "vocês ajudam na compra do aéreo?",
        answer:
          "sim! temos uma agência parceira que ajuda vocês a encontrar passagens baratas e com bom custo-benefício — é só falar com a Gio e pedir ajuda.",
      },
      {
        question: "não quero participar da aula de surf, e agora?",
        answer:
          "sem problema! é só avisar a Gio ou a Malice com antecedência — enquanto o grupo estiver na aula, você pode curtir a praia à vontade.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "aceitamos pix, boleto ou cartão. no cartão, o parcelamento é em até 6x com juros; no pix, o valor total precisa estar quitado até o início da viagem.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado até 15 dias antes do início dos serviços contratados; após esse prazo, será cobrada uma taxa de 50% do valor contratado. devoluções são feitas com desconto das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo do início ao fim. a Gio tem 24 anos, é de São Paulo, e já passou 5 meses mochilando sozinha pelo mundo — hoje organiza viagens em grupo pra mulheres com o propósito de ajudar quem quer viajar, mas não sabe como. eu já fiz essa viagem pessoalmente e escolhi essa parceria a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "itacare-2",
    holiday: true,
    title: "Itacaré",
    destination: "Itacaré, Bahia",
    cardImage: "/images/trips/itacare/hero/hero-1.jpg",
    heroImage: "/images/trips/itacare/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/itacare/hero/hero-1.jpg",
      "/images/trips/itacare/hero/hero-2.jpg",
      "/images/trips/itacare/hero/hero-3.jpg",
      "/images/trips/itacare/hero/hero-4.jpg",
    ],
    dates: "30 de outubro a 03 de novembro de 2026",
    dateForSort: "2026-10-30",
    dateForSortEnd: "2026-11-03",
    duration: "5 dias",
    priceDisplay: "R$ 2.500",
    priceValue: 2500,
    national: true,
    priceInstallments:
      "aceitamos pix, boleto ou cartão — parcelamento no cartão em até 6x com juros; no pix, os valores precisam estar quitados até o início da viagem",
    agency: "Giovana Gentil x Numaré Brand",
    tagline:
      "trilhas, praias selvagens e cachoeiras na Bahia, em parceria inédita com a Numaré Brand",
    description:
      "5 dias, 12 meninas, em um dos maiores cartões postais do Brasil. Itacaré não é só praia bonita e água cristalina: é mata atlântica, trilhas, rios, cachoeiras e comunidades locais, com praias que só são acessíveis depois de uma caminhada pela mata. em uma edição inédita, teremos como parceira a Numaré Brand — cada menina recebe um kit especial da marca pra usar na viagem (e levar pra casa depois). voo de ida e volta para Ilhéus (IOS).",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem a Itacaré (30 de outubro a 3 de novembro de 2026) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "transfer Ilhéus ↔ Itacaré",
      "kit completo Numaré Brand",
      "kit da marca Mahai",
      "hospedagem",
      "café da manhã",
      "aula de surf",
      "passeio na Praia da Engenhoca",
      "aula de altinha",
    ],
    notIncluded: [
      "passagem aérea",
      "refeições (almoços e jantares)",
      "bebidas e gastos pessoais (compras, souvenirs, snacks — estimativa de R$ 300 a R$ 500 ao longo dos 5 dias)",
      "deslocamentos internos em Itacaré (motoristas locais e estacionamentos)",
      'tudo não mencionado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada a Itacaré (Ilhéus → Itacaré)",
        description:
          "o primeiro dia é para chegar, respirar e começar a entrar no clima de Itacaré. depois do voo e do transfer até a hospedagem, aproveitamos a tarde na Praia da Concha, com mar calminho — cenário perfeito pra desacelerar depois da viagem. à noite, jantar especial no centro histórico, pra começar oficialmente essa experiência juntas.",
      },
      {
        day: 2,
        title: "dia 2 — Itacarezinho (praia de Itacarezinho → altinha → centrinho)",
        description:
          "dia inteiro para viver uma das praias mais bonitas de Itacaré: Itacarezinho (ou Prainha, dependendo das condições). a ideia é aproveitar o dia sem pressa, entre mar, areia, sol e muita conversa. pra deixar tudo ainda mais divertido, teremos uma aula de altinha em grupo — porque viagem boa também tem que ter movimento e risada. no fim da tarde, voltamos pra hospedagem pra descansar.",
      },
      {
        day: 3,
        title: "dia 3 — aula de surf e Engenhoca",
        description:
          "domingo é dia de colocar o pé na areia e se aventurar no surf! faremos uma trilha curta, pela manhã, até a Praia da Engenhoca, onde teremos uma aula de surf em grupo e aproveitaremos o restante do dia por lá, curtindo a praia, o mar e o clima de Itacaré sem pressa. um dia pra experimentar algo novo, se divertir juntas e, claro, pegar bastante sol.",
      },
      {
        day: 4,
        title: "dia 4 — Praia da Tiririca",
        description:
          "dia inteiro para viver uma das praias mais bonitas de Itacaré: Itacarezinho (ou Prainha, dependendo das condições). a ideia é aproveitar o dia sem pressa, entre mar, areia, sol e muita conversa. pra deixar tudo ainda mais divertido, teremos uma aula de altinha em grupo — porque viagem boa também tem que ter movimento e risada. no fim da tarde, voltamos pra hospedagem pra descansar.",
      },
      {
        day: 5,
        title: "dia 5 — a despedida",
        description:
          "antes de dizer adeus a Itacaré, uma manhã livre pra caminhar pelo centro histórico, conhecer lojinhas, comprar artesanatos e aproveitar os últimos momentos na cidade. fechamos com um café da manhã juntas, de despedida, antes de seguir pro aeroporto — os transfers são organizados de acordo com o horário do voo de cada uma, então se alguém tiver um voo mais cedo, é só avisar.",
      },
    ],
    accommodation: `casa triplex a 450m do centro histórico e a 250m da Praia da Concha — 12 hóspedes, 5 quartos, 10 camas e 5 banheiros.

suíte 1: 2 camas de solteiro · suíte 2: 2 camas de solteiro · suíte 3: 1 cama de solteiro e 1 de casal · suíte 4: 1 cama de solteiro e 1 de casal · suíte 5: 1 cama de casal.

a organização dos quartos é decidida coletivamente na chegada, de forma tranquila — a gente se ajeita!`,
    accommodationImages: [
      "/images/trips/itacare/acomodacao/1.jpg",
      "/images/trips/itacare/acomodacao/2.jpg",
      "/images/trips/itacare/acomodacao/3.jpg",
      "/images/trips/itacare/acomodacao/4.jpg",
    ],
    forWhom: [
      {
        title: "quem quer ir além do óbvio",
        description:
          "Itacaré é muito mais que praia: trilhas na mata atlântica, rios, cachoeiras e comunidades locais que não aparecem tanto nos roteiros tradicionais.",
      },
      {
        title: "quem quer se conectar e se mover",
        description:
          "aula de surf, aula de altinha, trilhas até praias preservadas e muito tempo pra desacelerar, comer bem e trocar histórias.",
      },
      {
        title: "quem gosta de moda e experiências novas",
        description:
          "em parceria com a Numaré Brand, cada menina recebe um kit especial de peças pra usar na viagem (e levar pra casa) e participa de fotos e vídeos da marca.",
      },
    ],
    faqs: [
      {
        question: "como funciona a expedição?",
        answer:
          "a ida até Ilhéus é por conta de cada uma. na chegada, você já tem um carro designado, saindo de Ilhéus rumo a Itacaré — a Gio passa o dia no aeroporto recebendo todo mundo e ajudando a encontrar o transfer certo. no dia 3 de novembro, os transfers saem de Itacaré de volta ao Aeroporto de Ilhéus.",
      },
      {
        question: "preciso fazer todas as atividades?",
        answer:
          "não! como toda a programação já está inclusa no pacote, incentivamos que você aproveite ao máximo, mas não é obrigada a participar de nada.",
      },
      {
        question: "como será a configuração das camas?",
        answer:
          "a casa tem diferentes configurações — são 10 camas no total, em 5 quartos. a organização dos quartos é decidida coletivamente na chegada, de forma bem tranquila.",
      },
      {
        question: "vocês ajudam na compra do aéreo?",
        answer:
          "sim! temos uma agência parceira que ajuda vocês a encontrar passagens baratas e com bom custo-benefício — é só falar com a Gio e pedir ajuda.",
      },
      {
        question: "como a Numaré entra na viagem?",
        answer:
          "a Numaré é a patrocinadora dessa expedição. na chegada, cada uma recebe um kit com peças da marca pra usar durante a viagem — e claro, levar pra casa depois. ao longo dos dias, registramos fotos e vídeos para uso da Numaré; ao participar da viagem, você concede o direito de uso de imagem para publicação desse conteúdo nas redes sociais da marca. se tiver alguma objeção quanto a esse ponto, é essencial falar com a Gio antes da viagem.",
      },
      {
        question: "não quero participar da aula de surf, e agora?",
        answer:
          "sem problema! é só avisar a Gio ou a Malice com antecedência — enquanto o grupo estiver na aula, você pode curtir a praia à vontade.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "aceitamos pix, boleto ou cartão. no cartão, o parcelamento é em até 6x com juros; no pix, o valor total precisa estar quitado até o início da viagem.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado até 15 dias antes do início dos serviços contratados; após esse prazo, será cobrada uma taxa de 50% do valor contratado. devoluções são feitas com desconto das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo do início ao fim. a Gio tem 24 anos, é de São Paulo, e já passou 5 meses mochilando sozinha pelo mundo — hoje organiza viagens em grupo pra mulheres com o propósito de ajudar quem quer viajar, mas não sabe como. eu já fiz essa viagem pessoalmente e escolhi essa parceria a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "lombok-bali-2027",
    title: "Lombok + Bali",
    destination: "Lombok e Bali, Indonésia",
    cardImage: "/images/trips/lombok-bali-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/lombok-bali-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/lombok-bali-2027/hero/hero-1.jpg"],
    dates: "06 a 17 de janeiro de 2027",
    dateForSort: "2027-01-06",
    dateForSortEnd: "2027-01-17",
    duration: "12 dias",
    priceDisplay: "USD 1.193",
    priceValue: 6562,
    national: false,
    priceInstallments:
      "pagamento feito diretamente com a Gio via WhatsApp — aceita Wise e transferência internacional",
    agency: "RootWave Travels",
    tagline:
      "Lombok, Gilis e Bali em 12 dias — cachoeiras, ilhas paradisíacas e cultura balinesa",
    description:
      "começamos em Lombok — com cachoeiras de tirar o fôlego, a aldeia Sasak e aula de surf. depois, as Gilis para island hopping e mergulho com tartarugas em águas cristalinas. e terminamos em Bali — de Ubud a Canggu — com aula de culinária balinesa, rafting, cerimônia de purificação nas águas sagradas e os pores do sol mais bonitos do sudeste asiático. 12 dias, 11 noites, uma turma de até 20 mulheres.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem Lombok + Bali (6 a 17 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Wise", "transferência internacional"],
    included: [
      "transfer do aeroporto na chegada (se chegar no dia de início da viagem ou em pré-noite reservada com a operadora)",
      "11 noites em hotéis 3 estrelas, quartos twin-share",
      "11 cafés da manhã",
      "1 jantar de confraternização + 1 churrasco local + 1 almoço",
      "visita à Aldeia Sasak e cachoeiras Benang Stokel e Benang Kelambu",
      "sessão de yoga",
      "aula de surf em Lombok",
      "travessia de fast boat para Gili Trawangan",
      "island hopping privativo: Gili Meno + mergulho com tartarugas e estátuas subaquáticas",
      "ciclo turístico ao redor de Gili Trawangan",
      "fast boat Gili → Bali (Canggu)",
      "aula de culinária balinesa em Ubud",
      "white water rafting em Bali",
      "cerimônia de purificação balinesa (Taman Beji Griya)",
      "visita aos terraços de arroz e templos de Bali",
      "translados privados em van durante toda a viagem",
      "tour leader dedicada durante os 12 dias",
    ],
    notIncluded: [
      "passagem aérea internacional",
      "seguro viagem (obrigatório)",
      "visto de entrada na Indonésia (VOA ~USD 35)",
      "taxis noturnos",
      "gorjeta para a tour leader",
      "drop no aeroporto ao final",
      "atividades opcionais não listadas",
      "gastos pessoais",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada em Lombok, bem-vinda à ilha!",
        description:
          "pouso em Lombok (LOP). transfer para a hospedagem e tempo para se instalar. à noite, jantar de boas-vindas com a turma — novos rostos, comida deliciosa e coquetéis sob as estrelas.",
      },
      {
        day: 2,
        title: "dia 2 — cultura e cachoeiras",
        description:
          "imersão na cultura Sasak: visita à aldeia tradicional, aprendendo costumes e artesanato local. em seguida, as deslumbrantes Cachoeiras Benang Stokel e Benang Kelambu. tarde de descanso com drinque e jantar no hotel.",
      },
      {
        day: 3,
        title: "dia 3 — yoga + surf + churrasco ao pôr do sol",
        description:
          "manhã com sessão de yoga, seguida de aula de surf em uma das melhores praias de Lombok. seja sua primeira onda ou uma evolução do que já sabe — o foco é se divertir no sol. à noite, churrasco tradicional com drinks e pôr do sol inesquecível.",
      },
      {
        day: 4,
        title: "dia 4 — Gili Trawangan, o paraíso sem carros",
        description:
          "fast boat para Gili Trawangan, a ilha free de automóveis. pedalar ao redor da ilha, relaxar na praia e curtir o ritmo da ilha. jantar com temática de ilha, música e, claro, karaokê — a noite promete!",
      },
      {
        day: 5,
        title: "dia 5 — island hopping privativo",
        description:
          "passeio de barco exclusivo por Gili Meno e Gili Trawangan. snorkel com tartarugas, exploração das estátuas subaquáticas e almoço em Gili Meno. à tarde, drinks nos melhores beach bars com vista pro pôr do sol.",
      },
      {
        day: 6,
        title: "dia 6 — pedal ao pôr do sol + mirante de Gili",
        description:
          "manhã tranquila e ciclo turístico ao pôr do sol ao redor de Gili Trawangan, com paradas em recantos escondidos e o melhor mirante da ilha. jantar de despedida das Gilis.",
      },
      {
        day: 7,
        title: "dia 7 — chegada em Bali, Ubud",
        description:
          "fast boat para Bali. chegada em Canggu e transfer para Ubud, o coração cultural da ilha. tarde livre para explorar o hotel, descansar ou passear pelo centro de Ubud.",
      },
      {
        day: 8,
        title: "dia 8 — aula de culinária + rafting",
        description:
          "manhã com aula de culinária balinesa — aprender a preparar pratos tradicionais com ingredientes frescos. à tarde, descida de rafting nas águas do rio de Bali. jantar de celebração para relembrar as aventuras.",
      },
      {
        day: 9,
        title: "dia 9 — cerimônia de purificação balinesa",
        description:
          "visita ao santuário sagrado de Taman Beji Griya para uma cerimônia de purificação conduzida por um sacerdote local — um ritual poderoso de reconexão com a essência de Bali. tarde livre para explorar Ubud: mercados, lojas de arte ou piscina.",
      },
      {
        day: 10,
        title: "dia 10 — terraços de arroz + partida para Canggu",
        description:
          "parada nos icônicos terraços de arroz de Bali para contemplar o verde infinito. depois, Canggu — conhecida pelo surf, bares na praia e restaurantes incríveis. mergulhe na cena agitada da ilha.",
      },
      {
        day: 11,
        title: "dia 11 — exploração cultural de Bali",
        description:
          "visita ao Templo Real de Taman Ayun, almoço casual na área de Tanah Lot e depois o próprio Templo de Tanah Lot — uma rocha no meio do oceano com pôr do sol de tirar o fôlego. noite livre em Canggu.",
      },
      {
        day: 12,
        title: "dia 12 — tchau Bali, até a próxima!",
        description:
          "café da manhã final em grupo. a tour leader auxilia no check-out e transfer para o aeroporto. não é um adeus — é o começo de muitas outras aventuras juntas.",
      },
    ],
    accommodation:
      "11 noites em hotéis 3 estrelas selecionados — quartos twin-share (cama de casal disponível mediante solicitação). hospedagens em Kuta Lombok, Gili Trawangan, Ubud e Canggu, todas com café da manhã incluso.",
    forWhom: [
      {
        title: "quem quer o equilíbrio perfeito",
        description:
          "cultura, aventura e descanso num só roteiro. Lombok selvagem com cachoeiras e Vila Sasak, Gilis com tartarugas e island hopping, cerimônia de purificação em Ubud e surf em Canggu. 12 dias que têm de tudo.",
      },
      {
        title: "quem quer viver a Indonésia de verdade",
        description:
          "não é só Bali. a gente começa em Lombok — praias intocadas, cachoeiras de tirar o fôlego, cultura local riquíssima — e passa pelas Gilis antes de mergulhar em Bali. o roteiro completo da Indonésia.",
      },
      {
        title: "quem quer uma trip sem estresse",
        description:
          "transfer do aeroporto incluso, van privativa, guia local durante toda a viagem e um grupo incrível de mulheres. você só precisa aparecer com a mochila.",
      },
    ],
    faqs: [
      {
        question: "preciso de visto para a Indonésia?",
        answer:
          "brasileiras podem obter o visto on arrival (VOA) na chegada ao aeroporto de Lombok (LOP) ou Denpasar (DPS), com validade de 30 dias e custo de aprox. USD 35.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "toda a compra é feita diretamente com a Gio via WhatsApp. ela te passa todas as opções de pagamento, incluindo Wise e transferência internacional.",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "seguro viagem é obrigatório?",
        answer:
          "sim, o seguro viagem é obrigatório e não está incluso. recomendamos cobertura para cancelamento e assistência médica no exterior.",
      },
      {
        question: "qual o número mínimo de participantes?",
        answer:
          "a viagem precisa de no mínimo 7 participantes para acontecer. se esse número não for atingido com 30 dias de antecedência, a viagem pode ser cancelada ou reagendada.",
      },
      {
        question: "posso comprar essa viagem em conjunto com as Filipinas?",
        answer:
          "sim! existe um pacote combo Lombok + Bali + Filipinas, que inclui o voo interno Bali → Filipinas. fala com a Gio para saber mais.",
      },
      {
        question: "o quarto é compartilhado?",
        answer:
          "sim, os quartos são twin-share (2 pessoas por quarto). quarto duplo pode ser solicitado com disponibilidade sujeita à confirmação.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "lombok-bali-filipinas-2027",
    hidden: true,
    title: "Lombok + Bali + Filipinas",
    destination: "Lombok, Bali e Filipinas",
    cardImage: "/images/trips/lombok-bali-filipinas-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/lombok-bali-filipinas-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/lombok-bali-filipinas-2027/hero/hero-1.jpg"],
    dates: "06 a 27 de janeiro de 2027",
    dateForSort: "2027-01-06",
    dateForSortEnd: "2027-01-27",
    duration: "22 dias",
    priceDisplay: "USD 3.051",
    priceValue: 16781,
    national: false,
    priceInstallments:
      "pagamento feito diretamente com a Gio via WhatsApp — aceita Wise e transferência internacional",
    agency: "RootWave Travels",
    tagline:
      "o combo completo do sudeste asiático — Lombok, Bali e Filipinas em 22 dias, com o voo interno já incluso",
    description:
      "para quem quer viver tudo. 12 dias em Lombok e Bali — Gilis, Ubud, Canggu — seguidos de 10 dias nas Filipinas, entre Cebu e Siargao. a passagem de avião de Bali para as Filipinas já vem inclusa no pacote combo. é a trip completa do sudeste asiático: mais de 3 semanas com a Gio e uma turma incrível de mulheres.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre o pacote completo Lombok + Bali + Filipinas (6 a 27 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Wise", "transferência internacional"],
    included: [
      "tudo incluso no pacote Lombok + Bali (6 a 17/jan)",
      "tudo incluso no pacote Filipinas — Cebu + Siargao (18 a 27/jan)",
      "voo doméstico Bali → Cebu, Filipinas (incluso exclusivamente no pacote combo)",
      "20 noites em hotéis 3 estrelas, quartos twin-share",
      "20 cafés da manhã + refeições conforme os roteiros individuais",
      "tour leader dedicada durante os 22 dias",
    ],
    notIncluded: [
      "passagem aérea internacional (chegada em Lombok, saída das Filipinas)",
      "seguro viagem obrigatório",
      "taxis noturnos",
      "gorjeta para a tour leader",
      "atividades opcionais",
      "gastos pessoais",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada em Lombok",
        description: "pouso em Lombok (LOP). jantar de boas-vindas com a turma.",
      },
      {
        day: 2,
        title: "dia 2 — cultura e cachoeiras em Lombok",
        description: "aldeia Sasak + cachoeiras Benang Stokel e Benang Kelambu.",
      },
      {
        day: 3,
        title: "dia 3 — yoga + surf + churrasco",
        description:
          "sessão de yoga, aula de surf em praia de Lombok e churrasco ao pôr do sol.",
      },
      {
        day: 4,
        title: "dia 4 — Gili Trawangan",
        description: "fast boat para Gili Trawangan. pedalar, praia, jantar e karaokê.",
      },
      {
        day: 5,
        title: "dia 5 — island hopping privativo",
        description:
          "Gili Meno: snorkel com tartarugas e estátuas subaquáticas. drinks e pôr do sol.",
      },
      {
        day: 6,
        title: "dia 6 — pedal ao pôr do sol em Gili",
        description:
          "ciclo turístico e melhor mirante da ilha. jantar de despedida das Gilis.",
      },
      {
        day: 7,
        title: "dia 7 — chegada em Ubud, Bali",
        description: "fast boat para Bali. transfer para Ubud, coração cultural da ilha.",
      },
      {
        day: 8,
        title: "dia 8 — culinária balinesa + rafting",
        description: "aula de culinária balinesa + white water rafting no rio de Bali.",
      },
      {
        day: 9,
        title: "dia 9 — cerimônia de purificação",
        description:
          "ritual de purificação no santuário sagrado de Taman Beji Griya. tarde livre em Ubud.",
      },
      {
        day: 10,
        title: "dia 10 — terraços de arroz + Canggu",
        description: "parada nos terraços de arroz de Tegalalang. chegada em Canggu.",
      },
      {
        day: 11,
        title: "dia 11 — templos de Bali",
        description: "Taman Ayun Temple + Tanah Lot com pôr do sol sobre o oceano.",
      },
      {
        day: 12,
        title: "dia 12 — últimos momentos em Bali + voo → Filipinas",
        description:
          "café da manhã em grupo. voo Bali (DPS) → Cebu (CEB), Filipinas. check-in no hotel em Cebu.",
      },
      {
        day: 13,
        title: "dia 13 — Moalboal, sardinha e tartarugas",
        description:
          "drive para Moalboal. snorkeling no lendário cardume de sardinha e avistamento de tartarugas marinhas.",
      },
      {
        day: 14,
        title: "dia 14 — canyoneering em Kawasan",
        description: "aventura pelas cânions e cachoeiras de Kawasan Falls.",
      },
      {
        day: 15,
        title: "dia 15 — tubarões-baleia em Oslob + Tumalog Falls",
        description: "nado com tubarões-baleia + cachoeiras de Tumalog. retorno a Cebu.",
      },
      {
        day: 16,
        title: "dia 16 — voo Cebu → Siargao + Cloud 9 ao entardecer",
        description:
          "voo doméstico (incluso). chegada em Siargao. pôr do sol no Cloud 9 Boardwalk.",
      },
      {
        day: 17,
        title: "dia 17 — aula de surf no Cloud 9",
        description:
          "aula de surf com instrutores locais no Cloud 9. tarde livre.",
      },
      {
        day: 18,
        title: "dia 18 — land tour por Siargao",
        description: "Magpupungko, Coconut Road, Rio Maasin e Lagoa de Sugba.",
      },
      {
        day: 19,
        title: "dia 19 — Sohoton Cove, lagoa das águas-vivas",
        description:
          "passeio de barco: cavernas, lagoas escondidas e o santuário das águas-vivas sem ferrão.",
      },
      {
        day: 20,
        title: "dia 20 — dia livre em Siargao",
        description:
          "descanso, surf opcional ou o Tri-Island Tour (Guyam, Daku e Naked Island).",
      },
      {
        day: 21,
        title: "dia 21 — últimas horas nas Filipinas",
        description:
          "último café da manhã em grupo. check-out e transfer para o aeroporto de Siargao (IAO).",
      },
      {
        day: 22,
        title: "dia 22 — partida",
        description: "voos de retorno ao longo do dia. 22 dias, 4 ilhas, memórias para a vida toda.",
      },
    ],
    accommodation:
      "20 noites em hotéis 3 estrelas selecionados em Lombok, Gili Trawangan, Ubud, Canggu, Cebu, Moalboal e Siargao. quartos twin-share com café da manhã incluso.",
    forWhom: [
      {
        title: "quem quer viver ao máximo",
        description:
          "cultura, aventura, mar e conexão em dois países incríveis. Lombok, Gilis, Ubud, Canggu, Cebu e Siargao — 22 dias, 15 meninas e o voo Bali → Filipinas já incluso no pacote.",
      },
      {
        title: "quem não quer escolher entre a Indonésia e as Filipinas",
        description:
          "por que ir embora quando você pode continuar? você termina Bali no dia 18 e a viagem para as Filipinas começa no mesmo dia. só embarcar e seguir a aventura.",
      },
      {
        title: "quem quer o melhor custo-benefício do sudeste asiático",
        description:
          "o combo sai mais barato do que as duas viagens separadas. e o voo doméstico Bali → Cebu — que vale muito — já está incluso. 22 dias pelo preço de menos.",
      },
    ],
    faqs: [
      {
        question: "o que está incluso no pacote combo que não está nas viagens separadas?",
        answer:
          "o único item exclusivo do combo é o voo de Bali para as Filipinas (Denpasar/DPS → Cebu/CEB). todo o resto é a soma dos dois roteiros: Lombok + Bali e Filipinas.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "toda a compra é feita diretamente com a Gio via WhatsApp. ela te passa todas as opções de pagamento, incluindo Wise e transferência internacional.",
      },
      {
        question: "qual o preço de cada viagem separada?",
        answer:
          "Lombok + Bali (6–17 jan): USD 1.193/pessoa. Filipinas (18–27 jan): USD 1.485/pessoa. Combo com voo interno incluso: USD 3.051/pessoa.",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "seguro viagem é obrigatório?",
        answer:
          "sim, o seguro viagem é obrigatório e não está incluso. recomendamos cobertura ampla: cancelamento, assistência médica, esportes aquáticos e cobertura multi-destino.",
      },
      {
        question: "preciso de visto?",
        answer:
          "para a Indonésia: visto on arrival (VOA) na chegada, ~USD 35. para as Filipinas: brasileiras entram sem visto por até 30 dias.",
      },
      {
        question: "qual o número mínimo de participantes?",
        answer:
          "mínimo 7 participantes para cada etapa da viagem. a Gio e a tour leader garantem a melhor experiência independentemente do tamanho do grupo.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "filipinas-2027",
    hidden: true,
    title: "Filipinas",
    destination: "Cebu e Siargao, Filipinas",
    cardImage: "/images/trips/filipinas-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/filipinas-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/filipinas-2027/hero/hero-1.jpg"],
    dates: "18 a 27 de janeiro de 2027",
    dateForSort: "2027-01-18",
    dateForSortEnd: "2027-01-27",
    duration: "10 dias",
    priceDisplay: "USD 1.485",
    priceValue: 8168,
    national: false,
    priceInstallments:
      "pagamento feito diretamente com a Gio via WhatsApp — aceita Wise e transferência internacional",
    agency: "RootWave Travels",
    tagline:
      "Cebu e Siargao em 10 dias — sardine run, canyoneering, tubarões-baleia e surf no Cloud 9",
    description:
      "10 dias pelos dois maiores tesouros das Filipinas com a Gio. começamos em Cebu — snorkeling no cardume de sardinha de Moalboal, canyoneering nas Cataratas de Kawasan e nado com tubarões-baleia em Oslob. depois voamos para Siargao, a ilha do surf: aula de surf no Cloud 9, land tour pela ilha, a incrível Sohoton Cove e a lagoa de águas-vivas que parece de outro mundo.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem para as Filipinas — Cebu + Siargao (18 a 27 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Wise", "transferência internacional"],
    included: [
      "transfer do aeroporto na chegada em Cebu (se chegar no dia de início ou em pré-noite com a operadora)",
      "9 noites em hotéis 3 estrelas, quartos twin-share",
      "9 cafés da manhã + 4 almoços + 1 jantar de boas-vindas",
      "snorkeling no cardume de sardinha de Moalboal e recifes de tartarugas",
      "canyoneering completo nas Cataratas de Kawasan (guia incluso)",
      "nado com tubarões-baleia em Oslob",
      "visita às Cataratas de Tumalog",
      "voo doméstico Cebu → Siargao (classe econômica)",
      "aula de surf com instrutor local no Cloud 9",
      "Siargao Land Tour (Magpupungko, Coconut Road, Rio Maasin, Lagoa de Sugba)",
      "passeio de barco em Sohoton Cove (cavernas, lagoas, santuário das águas-vivas)",
      "translados privados em van em todos os dias",
      "tour leader dedicada durante os 10 dias",
    ],
    notIncluded: [
      "passagem aérea internacional para/das Filipinas",
      "seguro viagem obrigatório",
      "taxis noturnos",
      "gorjeta para a tour leader",
      "tour opcional Tri-Island no dia 9 (Guyam, Daku e Naked Island)",
      "sessões de surf extras além da aula do dia 6",
      "aluguel de moto para exploração independente",
      "gastos pessoais, souvenirs e lanches",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada em Cebu + jantar de boas-vindas",
        description:
          "pouso no Aeroporto Internacional de Cebu (CEB). transfer privativo para o hotel na cidade. tarde livre para se instalar e explorar. à noite, jantar de boas-vindas com o grupo — conheça as companheiras de aventura, experimente a culinária filipina e prepare-se para o que vem pela frente.",
      },
      {
        day: 2,
        title: "dia 2 — Moalboal, cardume de sardinha e tartarugas marinhas",
        description:
          "drive panorâmico ao sul de Cebu (3-4h) até a charmosa cidade litorânea de Moalboal. check-in e mergulho no ritmo da ilha. ao entardecer, snorkeling pelo lendário cardume de sardinha — milhões de peixes em formações prateadas a poucos metros da costa. tartarugas marinhas avistadas com frequência nos recifes próximos.",
      },
      {
        day: 3,
        title: "dia 3 — canyoneering nas Cataratas de Kawasan",
        description:
          "aventura de dia inteiro nas selvas de Cebu — subindo rios, pulando em poços de águas turquesa, escorregando por cachoeiras de rocha lisa. o trajeto culmina nas icônicas Cataratas de Kawasan, em vários níveis. jantar em grupo para celebrar a adrenalina do dia.",
      },
      {
        day: 4,
        title: "dia 4 — Oslob, nado com tubarões-baleia + Cataratas de Tumalog",
        description:
          "acordar cedo para Oslob e nadar ao lado dos maiores peixes do oceano: os tubarões-baleia. uma experiência única e emocionante. depois, a curta caminhada até as etéreas Cataratas de Tumalog, onde névoa e cortinas de água criam um santuário na selva. retorno a Cebu à noite.",
      },
      {
        day: 5,
        title: "dia 5 — voo Cebu → Siargao + pôr do sol no Cloud 9",
        description:
          "café da manhã e transfer para o aeroporto para o voo doméstico até Siargao (incluso). check-in no hotel e mergulho no ritmo desacelerado da ilha. à tarde, passeio até o icônico Cloud 9 Boardwalk para assistir surfistas experientes nas ondas mais famosas de Siargao ao entardecer.",
      },
      {
        day: 6,
        title: "dia 6 — aula de surf no Cloud 9",
        description:
          "aula de surf para iniciantes com instrutores locais profissionais em um dos pontos de surf mais celebrados do mundo. após a sessão, tarde inteiramente livre — explorar cafés à beira-mar, alugar uma moto, relaxar no resort ou reservar uma sessão extra de surf.",
      },
      {
        day: 7,
        title: "dia 7 — land tour por Siargao",
        description:
          "exploração completa da ilha: piscinas de maré e formações de rocha em Magpupungko, drive pela Coconut Road ladeada de palmeiras, tirolesa e barcos de rio no Rio Maasin, e mergulho ou caiaque nas águas esmeralda da Lagoa de Sugba, rodeada de selva intocada.",
      },
      {
        day: 8,
        title: "dia 8 — Sohoton Cove, paraíso de pedra calcária",
        description:
          "travessia de barco até o paraíso de Sohoton Cove: Caverna de Hagukan, Caverna Magkukuob, lagoas escondidas com saltos de falésia e — o ponto alto — o Santuário das Águas-Vivas, onde águas-vivas sem ferrão flutuam em águas turquesas. uma experiência de outro mundo.",
      },
      {
        day: 9,
        title: "dia 9 — dia livre, Tri-Island opcional",
        description:
          "dia de descanso e exploração no seu ritmo. durma até tarde, surfe mais uma vez, alugue uma moto ou embarque no Tri-Island Tour opcional (Guyam Island, Daku Island e Naked Island) — três dos pontos mais icônicos de Siargao em uma só tarde.",
      },
      {
        day: 10,
        title: "dia 10 — partida, até a próxima aventura!",
        description:
          "último café da manhã em grupo. a tour leader auxilia no check-out e transfer para o aeroporto de Siargao (IAO). os voos partem ao longo do dia. a viagem termina aqui — mas as memórias, amizades e histórias das ilhas viajam com você para sempre.",
      },
    ],
    accommodation:
      "9 noites em hotéis 3 estrelas selecionados: em Cebu e Moalboal (Cebu) e na ilha de Siargao. quartos twin-share (quarto duplo disponível mediante solicitação). café da manhã incluso.",
    forWhom: [
      {
        title: "quem tem espírito aventureiro",
        description:
          "sardine run em Moalboal, canyoneering na Cachoeira Kawasan, nado com tubarão-baleia em Oslob, surf no Cloud 9 e santuário de águas-vivas em Sohoton Cove. 10 dias de adrenalina pura.",
      },
      {
        title: "quem ama natureza selvagem e oceano",
        description:
          "lagoas escondidas, cavernas de calcário, ilhas intocadas e uma biodiversidade marinha que pouquíssimas pessoas chegam a ver. as Filipinas são um dos segredos mais bem guardados da Ásia.",
      },
      {
        title: "quem quer sair do roteiro comum",
        description:
          "pouquíssimas brasileiras já foram às Filipinas. você vai voltar com histórias que ninguém vai acreditar e fotos que parecem photoshop. esse destino muda quem vai.",
      },
    ],
    faqs: [
      {
        question: "preciso de visto para as Filipinas?",
        answer:
          "brasileiras podem entrar nas Filipinas sem visto por até 30 dias. basta passaporte com validade mínima de 6 meses e passagem de retorno ou comprovante de continuação de viagem.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "toda a compra é feita diretamente com a Gio via WhatsApp. ela te passa todas as opções de pagamento, incluindo Wise e transferência internacional.",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "seguro viagem é obrigatório?",
        answer:
          "sim, o seguro viagem é obrigatório e não está incluso. recomendamos cobertura para cancelamento, assistência médica no exterior e esportes aquáticos.",
      },
      {
        question: "qual o número mínimo de participantes?",
        answer:
          "a viagem precisa de no mínimo 7 participantes para acontecer. se esse número não for atingido com 30 dias de antecedência, a viagem pode ser cancelada ou reagendada.",
      },
      {
        question: "posso combinar com a viagem Lombok + Bali?",
        answer:
          "sim! existe um pacote combo Lombok + Bali + Filipinas que começa em 6 de janeiro e vai até 27 de janeiro de 2027. o voo Bali → Filipinas já vem incluso no combo. fala com a Gio para saber mais.",
      },
      {
        question: "o quarto é compartilhado?",
        answer:
          "sim, os quartos são twin-share (2 pessoas por quarto). quarto duplo pode ser solicitado com disponibilidade sujeita à confirmação.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
    ],
  },
  {
    slug: "atacama-uyuni-2027",
    title: "Atacama + Salar de Uyuni",
    destination: "Atacama, Chile + Salar de Uyuni, Bolívia",
    cardImage: "/images/trips/atacama-uyuni-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/atacama-uyuni-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/atacama-uyuni-2027/hero/hero-1.jpg"],
    dates: "14 a 22 de fevereiro de 2027",
    dateForSort: "2027-02-14",
    dateForSortEnd: "2027-02-22",
    duration: "9 dias",
    priceDisplay: "R$ 7.350",
    priceValue: 7350,
    national: false,
    priceInstallments: "5% de desconto no pix · parcelamento em até 10x sem juros no crédito",
    agency: "Fronttur",
    tagline:
      "geisers ao amanhecer, vales da lua e o silêncio absoluto do Salar de Uyuni, em 9 dias",
    description:
      "9 dias entre o Chile e a Bolívia: geisers ao amanhecer, vales da lua com cores de outro planeta, lagunas com flamingos, hotel de sal em Colchani e o silêncio absoluto do Salar de Uyuni. uma das experiências mais surreais que você vai viver.",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem Atacama + Uyuni (14 a 22 de fevereiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "cartão de crédito"],
    included: [
      "traslado compartilhado Aeroporto Calama (CJC) → San Pedro de Atacama (dia 1)",
      "excursão privada Valle del Arco Iris com guia e ingressos (dia 2)",
      "excursão privada Valle de la Luna + pôr do sol com piquenique e ingressos (dia 2)",
      "excursão privada Salar do Atacama + Lagunas Miscanti, Miñiques e Piedras Rojas com guia, ingressos e almoço (dia 3)",
      "tour astronômico com telescópios e mitologia andina (dia 3)",
      "excursão privada Geysers del Tatio com guia, ingressos e café da manhã (dia 4)",
      "excursão Laguna Cejar, Ojos del Salar e Tebinquinche com ingressos (dia 4)",
      "tour de jipe 4D/3N pelo altiplano boliviano com guia local bilíngue e ingressos (dias 5–8)",
      "almoços e jantares incluídos durante o tour pelo altiplano",
      "todas as hospedagens + café da manhã",
      "traslados privados nas travessias de fronteira Chile–Bolívia",
      "traslado compartilhado San Pedro de Atacama → Aeroporto Calama (dia 9)",
    ],
    notIncluded: [
      "passagens aéreas (voo para Calama/CJC — sugestão: LATAM e Sky Airline)",
      "seguro viagem (obrigatório — cobertura para altitude elevada, cancelamento e assistência médica)",
      "refeições não especificadas no roteiro",
      "gastos pessoais, souvenirs e compras",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada em San Pedro de Atacama",
        description:
          "ao desembarcar em Calama, seu transporte privativo leva você a San Pedro de Atacama — 2.440m de altitude, um dos lugares mais secos do mundo. tarde livre para entrar no clima: caminha pelo centrinho, hidrate-se e sinta o deserto chamando para a aventura.",
      },
      {
        day: 2,
        title: "dia 2 — Valle del Arco Iris + Valle de la Luna ao pôr do sol",
        description:
          "após o café da manhã, partimos para Yerbas Buenas — petróglifos ancestrais revelam antigas rotas pelo deserto. no Valle del Arco Iris, caminhamos entre montanhas de cores intensas moldadas por minerais. à tarde, o Valle de la Luna: dunas, crateras e formações rochosas quase extraterrestres. o pôr do sol transforma tudo em tons dourados e rosados — leve um agasalho, a temperatura cai rápido ao anoitecer.",
      },
      {
        day: 3,
        title: "dia 3 — Salar do Atacama + tour astronômico",
        description:
          "partimos ao Salar do Atacama, o maior do Chile. visitamos as Lagunas Miscanti e Miñiques com vulcões imponentes ao fundo, e em Piedras Rojas o vermelho das formações impressiona. à noite, sob um dos céus mais limpos do planeta, observamos constelações e galáxias com telescópios enquanto conhecemos a mitologia andina.",
      },
      {
        day: 4,
        title: "dia 4 — Geysers del Tatio + Laguna Cejar + pôr do sol em Tebinquinche",
        description:
          "saída antes do amanhecer rumo aos Geysers del Tatio, a mais de 4.300m de altitude. no frio da madrugada, colunas de vapor se erguem ao nascer do sol. café da manhã entre montanhas e parada em Machuca. à tarde: Laguna Cejar (águas ultra salgadas), Ojos del Salar (poços de água doce no meio do deserto) e pôr do sol espetacular em Tebinquinche.",
      },
      {
        day: 5,
        title: "dia 5 — cruzando a fronteira: Laguna Verde + Laguna Colorada",
        description:
          "a aventura começa antes do nascer do sol. cruzamos a fronteira no Hito Cajones e embarcamos em jipes 4x4 privados com guia local bilíngue. Laguna Verde aos pés do Vulcão Licancabur, depois a Laguna Colorada — famosa pelos tons avermelhados e pelas três espécies de flamingos nas margens. pernoite no vilarejo de Villa Mar.",
      },
      {
        day: 6,
        title: "dia 6 — altiplano boliviano + hotel de sal + céu estrelado de Uyuni",
        description:
          "travessia pelo altiplano com Lagunas Qatal e Negra, parada em San Cristóbal e no Vale das Rochas — formações geológicas esculpidas pelo vento. à tarde, chegamos a Colchani, às margens do Salar de Uyuni, onde passamos a noite em um hotel de sal. ao anoitecer, voltamos ao salar para o passeio sob o céu estrelado — Via Láctea, silêncio absoluto e a câmera trabalhando bastante.",
      },
      {
        day: 7,
        title: "dia 7 — Salar de Uyuni, o maior deserto de sal do planeta",
        description:
          "após o café da manhã, o Cemitério de Trens — locomotivas e vagões enferrujados que guardaram a história ferroviária da região. depois entramos de fato no Salar de Uyuni: imensidão branca até o horizonte, fotos surreais, almoço no meio do salar. Ilha Incahuasi coberta de cactos gigantes com vista panorâmica. o pôr do sol pintando o horizonte é o encerramento perfeito.",
      },
      {
        day: 8,
        title: "dia 8 — retorno ao Chile, San Pedro de Atacama",
        description:
          "retorno ao Chile cruzando a fronteira. após os trâmites de imigração, tarde livre em San Pedro de Atacama para relaxar, comprar souvenirs ou fazer uma última caminhada pelo deserto.",
      },
      {
        day: 9,
        title: "dia 9 — partida, Aeroporto de Calama",
        description:
          "após o café da manhã, no horário combinado, seu motorista leva você em traslado compartilhado até o Aeroporto de Calama (CJC). encerramento dos serviços — e de uma das viagens mais inesquecíveis da sua vida.",
      },
    ],
    accommodation: `san pedro de atacama: hospedagem em San Pedro de Atacama por 4 noites (dias 1–4 e 8), com café da manhã incluso.

villa mar / south lipez: pernoite no vilarejo de Villa Mar (dia 5), no coração do altiplano boliviano, com jantar incluso.

uyuni / colchani: 2 noites no altiplano boliviano (dias 6 e 7), incluindo a famosa experiência de dormir em um hotel de sal às margens do Salar de Uyuni.

atenção: toda a rota envolve altitude entre 2.440m (San Pedro) e mais de 4.300m (Geysers del Tatio). a adaptação é gradual e orientada pela Gio, mas prepare-se com antecedência.`,
    forWhom: [
      {
        title: "quem sonha com paisagens de outro planeta",
        description:
          "vales da lua, geisers que fumegam ao amanhecer, laguna verde, laguna colorada com flamingos e o branco infinito do salar de Uyuni. o Atacama + Uyuni é diferente de qualquer coisa que você já viu.",
      },
      {
        title: "quem quer sair da zona de conforto",
        description:
          "altitude, silêncio absoluto, deserto árido e uma natureza que parece irreal. essa trip é para quem quer se sentir pequenininha diante do mundo — e crescer com isso.",
      },
      {
        title: "quem está montando a lista dos destinos mais surreais",
        description:
          "o norte do Chile e o altiplano boliviano são dois dos cenários mais impressionantes da América do Sul. juntos, num roteiro de 9 dias, eles formam uma das viagens mais únicas da vida.",
      },
    ],
    faqs: [
      {
        question: "preciso de visto para o Chile e a Bolívia?",
        answer:
          "não, brasileiras não precisam de visto para entrar nem no Chile nem na Bolívia. passaporte válido é suficiente — com validade mínima de 6 meses após a data de retorno.",
      },
      {
        question: "a altitude vai me afetar?",
        answer:
          "o roteiro passa por altitudes entre 2.440m (San Pedro de Atacama) e mais de 4.300m (Geysers del Tatio). a adaptação é gradual e a Gio orienta todas sobre como se preparar com antecedência. hidratação constante, evitar álcool nos primeiros dias e descanso são as principais dicas.",
      },
      {
        question: "seguro viagem é obrigatório?",
        answer:
          "sim. recomendamos cobertura para altitude elevada, cancelamento e assistência médica internacional.",
      },
      {
        question: "como funciona a travessia para a Bolívia?",
        answer:
          "no dia 5 cruzamos a fronteira no Hito Cajones. todo o suporte logístico (transporte, guia bilíngue) está incluso. você só precisa ter o passaporte em mãos para os trâmites de imigração.",
      },
      {
        question: "o que levar para a viagem?",
        answer:
          "roupas para camadas (o deserto é quente de dia e muito frio à noite), protetor solar alto fator, óculos de sol, remédio para altitude (opcional, consulte sua médica), documentos e seguro viagem. a Gio envia um guia completo após a inscrição.",
      },
      {
        question: "como funciona o pagamento?",
        answer: "5% de desconto no pix. parcelamento em até 10x sem juros no cartão de crédito.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "mas se o quarto é duplo, quem será minha dupla?",
        answer:
          "nossos grupos têm foco total na interação social — a Gio escolhe alguém que possivelmente vai ter uma boa troca com você. essa mágica costuma dar certo! mas se você tem uma amiga que também vai na viagem, é possível optar por ficar juntas.",
      },
    ],
  },
  {
    slug: "peru-2027",
    title: "Peru",
    destination: "Peru",
    cardImage: "/images/trips/peru-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/peru-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/peru-2027/hero/hero-1.jpg"],
    dates: "13 a 23 de junho de 2027",
    dateForSort: "2027-06-13",
    dateForSortEnd: "2027-06-23",
    duration: "11 dias",
    priceDisplay: "R$ 8.700",
    priceValue: 8700,
    national: false,
    priceInstallments: "",
    agency: "",
    tagline:
      "Machu Picchu, o Vale Sagrado dos Incas, Cusco e o Lago Titicaca em 11 dias",
    description:
      "o Peru é um dos destinos mais ricos do mundo — Machu Picchu, o Vale Sagrado dos Incas, Cusco, o Lago Titicaca e uma gastronomia reconhecida como a melhor da América Latina. de 13 a 23 de junho de 2027 com a Gio.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem ao Peru (13 a 23 de junho de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [],
    notIncluded: [],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — bem-vinda a Lima!",
        description:
          "13/06 · ao desembarcar em Lima, um motorista estará à sua espera para levá-la com conforto até o hotel em Miraflores, um dos bairros mais bem localizados da capital peruana. após o check-in, aproveite para descobrir por que Lima é referência mundial na gastronomia: ceviche fresco, causa peruana e lomo saltado fazem parte da identidade do país. no fim do dia, caminhe pelo Malecón de Miraflores, com vista para o Oceano Pacífico, passando pelos parques costeiros e pelo icônico Parque do Amor. pernoite em Lima.",
      },
      {
        day: 2,
        title: "dia 2 — visitando os principais tesouros da cidade de Lima",
        description:
          "14/06 · hoje Lima mostra duas faces em um só dia: histórica e moderna. city tour pela Plaza de Armas, com a Catedral e o Palácio do Governo; Catacumbas do Mosteiro de São Francisco; Huaca Pucllana, pirâmide pré-inca em Miraflores; e Larcomar, com vista aberta para o Oceano Pacífico. à noite, recomendamos uma visita opcional ao Parque das Águas, com show de luzes e fontes dançantes. pernoite em Lima.",
      },
      {
        day: 3,
        title: "dia 3 — chegamos a Cusco, antiga capital do Império Inca",
        description:
          "15/06 · após o café da manhã em Lima, embarque rumo a Cusco. no desembarque, um motorista estará à sua espera para levá-la ao hotel no centro histórico. o restante do dia é dedicado à aclimatação: hidrate-se, vá no seu ritmo e faça uma caminhada leve pelas ruas de pedra. nossa equipe se encontrará com você para tirar dúvidas, entregar documentos e alinhar as informações essenciais. pernoite em Cusco.",
      },
      {
        day: 4,
        title: "dia 4 — conhecendo Cusco e seus sítios arqueológicos",
        description:
          "16/06 · o dia combina arqueologia, paisagens e a genialidade prática dos incas. visita a Sacsayhuamán, com suas muralhas monumentais e vista panorâmica da cidade; Qoricancha, o Templo do Sol; Tambomachay, o Banho do Inca; e Puca Pucara, a Fortaleza Vermelha. o Boleto Turístico de Cusco está incluído. pernoite em Cusco.",
      },
      {
        day: 5,
        title: "dia 5 — Laguna Humantay, a trilha até as águas sagradas dos Andes",
        description:
          "17/06 · a Laguna Humantay é um dos cenários mais impactantes dos Andes. a trilha sobe entre vales e montanhas até revelar um lago de azul intenso aos pés de picos nevados. no topo, a pausa é para contemplar, fotografar e sentir a força da natureza andina, com retorno a Cusco e suporte profissional do início ao fim. a atividade exige bom preparo físico por causa da altitude de 4.200 metros; consulte opções mais leves, como acesso a cavalo. pernoite em Cusco.",
      },
      {
        day: 6,
        title:
          "dia 6 — Vale Sagrado: Maras, Moray, Chinchero, Ollantaytambo e trem para Águas Calientes",
        description:
          "18/06 · prepare-se para o Vale Sagrado, onde a engenharia inca e paisagens impressionantes caminham lado a lado. visita a Moray, com seus terraços circulares; Maras, com as piscinas de sal artesanais; Chinchero, tradição têxtil viva; e Ollantaytambo, uma das cidades incas mais preservadas, com almoço incluído. no fim da tarde, embarque no trem rumo a Machu Picchu Pueblo, também conhecido como Águas Calientes. pernoite em Águas Calientes.",
      },
      {
        day: 7,
        title: "dia 7 — Machu Picchu: sinta a potente energia deste lugar!",
        description:
          "19/06 · você entra em um dos cenários mais impressionantes do planeta com acompanhamento de guia. conheça o Templo do Sol, o Templo das Três Janelas, o Intihuatana, o Templo do Condor e a Praça Sagrada. os ingressos são limitados e esgotam rápido. experiências opcionais: visita a Huayna Picchu, almoço no Hotel Belmond, guia privado ou trem superior Vistadome. ao final, retorno de trem e traslado para Cusco. pernoite em Cusco.",
      },
      {
        day: 8,
        title: "dia 8 — Montanha Colorida: trilha clássica dos aventureiros",
        description:
          "20/06 · a Montanha Arco-Íris é para quem busca um desafio real nos Andes. a trilha acontece em alta altitude, com subidas exigentes e vistas abertas de montanhas nevadas e vales amplos. no topo, a pausa é para respirar fundo e ver de perto as cores naturais que tornaram este um dos cartões-postais mais impressionantes do Peru. exige bom preparo físico por causa da altitude de 5.000 metros; consulte opções mais leves, como acesso com quadriciclo ou a cavalo. pernoite em Cusco.",
      },
      {
        day: 9,
        title: "dia 9 — Rota do Sol: a travessia andina de Cusco a Puno",
        description:
          "21/06 · travessia de Cusco a Puno entre paisagens andinas e vilarejos, com paradas culturais e ingressos incluídos. visite Andahuaylillas, a Capela Sistina das Américas; Raqchi e o Templo de Wiracocha; Sicuani, com almoço em buffet; La Raya, no ponto mais alto a 4.335 metros; e Pukara, com seu museu e cultura pré-inca. chegada a Puno e traslado ao hotel no centro. pernoite em Puno.",
      },
      {
        day: 10,
        title: "dia 10 — Lago Titicaca: navegação pelo lago mais alto do mundo!",
        description:
          "22/06 · após o café da manhã, seguimos ao porto do Lago Titicaca. visite as Ilhas Flutuantes dos Uros, feitas de totora, com passeio em barco de totora; e a Ilha Taquile, famosa pela cultura acolhedora e pelos tecidos artesanais reconhecidos pela UNESCO. o dia inclui almoço na Ilha Taquile e termina com o retorno a Puno. pernoite em Puno.",
      },
      {
        day: 11,
        title: "dia 11 — fim do roteiro, mas ainda pode estender sua aventura!",
        description:
          "23/06 · após o café da manhã e no horário combinado, seu motorista estará à sua espera para levá-la em carro privado ao aeroporto de Juliaca, em um trajeto de aproximadamente 1h30. aqui encerramos nossos serviços. se quiser prolongar a viagem, fale com a gente para incluir experiências opcionais e outros destinos incríveis do Peru.",
      },
    ],
    accommodation:
      "informações sobre as hospedagens serão divulgadas junto com o lançamento oficial do roteiro.",
    forWhom: [
      {
        title: "quem quer viver uma das 7 maravilhas do mundo",
        description:
          "Machu Picchu ao amanhecer, com a neblina descendo sobre as ruínas — uma das imagens mais icônicas do mundo. e nada se compara a estar lá.",
      },
      {
        title: "quem ama cultura, história e gastronomia",
        description:
          "o Peru tem uma das gastronomias mais celebradas do mundo (ceviche, lomo saltado, causa) e uma história inca que é de tirar o fôlego. Cusco é mágico.",
      },
      {
        title: "quem quer aventura com conforto",
        description:
          "caminhada no Vale Sagrado, trem para Aguas Calientes, visitação a sítios arqueológicos e acomodações boutique. o Peru na medida certa.",
      },
    ],
    faqs: [
      {
        question: "preciso de visto para o Peru?",
        answer: "não, brasileiras não precisam de visto para entrar no Peru — apenas passaporte válido.",
      },
      {
        question: "a altitude de Cusco afeta?",
        answer:
          "Cusco fica a 3.400m de altitude e a adaptação é necessária. o roteiro é pensado com uma chegada gradual para minimizar os efeitos da altitude. a Gio orienta todas as participantes com antecedência.",
      },
      {
        question: "como faço para reservar minha vaga?",
        answer:
          "fale com a Gio pelo WhatsApp para confirmar os detalhes e receber os próximos passos da reserva.",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, como sempre — experiências exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "reveillon-caraiva-2026",
    holiday: true,
    title: "Réveillon em Caraíva",
    destination: "Caraíva, Bahia",
    cardImage: "/images/trips/reveillon-caraiva-2026/hero/hero-1.jpg",
    heroImage: "/images/trips/reveillon-caraiva-2026/hero/hero-1.jpg",
    heroImages: ["/images/trips/reveillon-caraiva-2026/hero/hero-1.jpg"],
    dates: "26 de dezembro de 2026 a 2 de janeiro de 2027",
    dateForSort: "2026-12-26",
    dateForSortEnd: "2027-01-02",
    duration: "8 dias",
    priceDisplay: "R$ 4.850",
    priceValue: 4850,
    national: true,
    priceInstallments: "em até 12x com juros",
    agency: "Tupinambá Pousada e Hostel Caraíva",
    tagline:
      "praia, rio e cultura Pataxó para receber 2027 em Caraíva, com a festa da virada por sua conta",
    description:
      "8 dias de Réveillon em Caraíva com a Gio e uma turma de até 12 mulheres. hospedagem exclusiva para o grupo no Tupinambá Pousada e Hostel, café da manhã, traslados de Porto Seguro, passeio de barco pelo Rio Caraíva e visita à Reserva Pataxó do Porto do Boi. a festa da virada não está inclusa, para que cada uma escolha como quer celebrar.",
    urgentBadge: "esgotado",
    soldOut: true,
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem de Réveillon em Caraíva (26 de dezembro de 2026 a 2 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["cartão de crédito"],
    included: [
      "hospedagem completa no Tupinambá Pousada e Hostel Caraíva",
      "2 quartos exclusivos para o grupo: um com 8 camas e outro com 4 camas",
      "café da manhã todos os dias",
      "traslado de ida e volta entre o aeroporto de Porto Seguro e Caraíva",
      "passeio de barco pelo Rio Caraíva",
      "passeio de buggy para a Reserva Pataxó do Porto do Boi",
    ],
    notIncluded: [
      "passagem aérea até Porto Seguro",
      "almoços e jantares",
      "seguro viagem",
      "festa da virada",
      "almoço típico na Reserva Pataxó",
      "gastos pessoais e tudo o que não estiver mencionado em inclusões",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada em Caraíva",
        description:
          "26/12 · traslado do aeroporto de Porto Seguro até Caraíva, travessia do rio e check-in na pousada. tarde livre para sentir a energia da vila e curtir o pôr do sol à beira do rio.",
      },
      {
        day: 2,
        title: "dia 2 — Praia do Satu",
        description:
          "27/12 · dia dedicado à Praia do Satu, com tempo para aproveitar o mar, caminhar pela areia e viver Caraíva sem pressa.",
      },
      {
        day: 3,
        title: "dia 3 — passeio de barco pelo Rio Caraíva",
        description:
          "28/12 · passeio de barco pelo Rio Caraíva e tarde livre para explorar a vila, descansar ou curtir a praia.",
      },
      {
        day: 4,
        title: "dia 4 — Reserva Pataxó do Porto do Boi",
        description:
          "29/12 · passeio de buggy até a Reserva Pataxó do Porto do Boi, com pintura corporal, ritual e contato com a cultura indígena. almoço típico disponível à parte.",
      },
      {
        day: 5,
        title: "dia 5 — dia livre de praia",
        description:
          "30/12 · um dia inteiro livre para escolher a praia, descansar e aproveitar o ritmo tranquilo da vila.",
      },
      {
        day: 6,
        title: "dia 6 — praia + noite da virada",
        description:
          "31/12 · dia de praia e noite de Réveillon. a festa não está inclusa no pacote; quem quiser poderá escolher entre opções como o Sal de Caraíva ou o forró, com cupom de desconto.",
      },
      {
        day: 7,
        title: "dia 7 — primeiro dia do ano em Caraíva",
        description:
          "01/01 · dia livre para descansar, conhecer o artesanato local e viver as últimas curtições na vila.",
      },
      {
        day: 8,
        title: "dia 8 — manhã livre + retorno",
        description:
          "02/01 · manhã livre em Caraíva e, no horário combinado, traslado de volta para o aeroporto de Porto Seguro.",
      },
    ],
    accommodation:
      "Tupinambá Pousada e Hostel Caraíva — uma pousada e um hostel lado a lado, do mesmo proprietário, com café da manhã compartilhado entre os dois espaços. o grupo terá dois quartos exclusivos, sem hóspedes de fora: um quarto com 8 camas e outro com 4 camas.",
    forWhom: [
      {
        title: "quem quer começar o ano com o pé na areia",
        description:
          "dias de praia, pôr do sol à beira do rio e a energia única da vila de Caraíva para receber 2027.",
      },
      {
        title: "quem quer liberdade para escolher a virada",
        description:
          "a festa não está inclusa no pacote: quem quiser pode curtir o Sal de Caraíva ou o forró com cupom de desconto, e quem preferir pode celebrar de outro jeito.",
      },
      {
        title: "quem ama cultura e natureza",
        description:
          "passeio de barco pelo Rio Caraíva e visita à Reserva Pataxó do Porto do Boi, com ritual, pintura corporal e vivência da cultura indígena.",
      },
    ],
    faqs: [
      {
        question: "a festa da virada está inclusa?",
        answer:
          "não. a festa ficou fora do pacote para manter o valor mais acessível para quem não curte balada. quem quiser participar terá opções como o Sal de Caraíva ou o forró, além de cupom de desconto.",
      },
      {
        question: "como chegamos até Caraíva?",
        answer:
          "o pacote inclui o traslado de ida e volta entre o aeroporto de Porto Seguro e Caraíva. a travessia final do rio também faz parte da chegada à vila.",
      },
      {
        question: "como será a hospedagem?",
        answer:
          "ficaremos no Tupinambá Pousada e Hostel Caraíva, com dois quartos exclusivos para o nosso grupo: um de 8 camas e outro de 4 camas. o café da manhã é compartilhado entre a pousada e o hostel.",
      },
      {
        question: "o seguro viagem está incluso?",
        answer: "não. temos uma agência parceira para ajudar quem precisar contratar o seguro.",
      },
      {
        question: "como faço para reservar minha vaga?",
        answer:
          "fale com a Gio pelo WhatsApp para confirmar os detalhes e receber as opções de pagamento em até 12x com juros.",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "lencois-maranhenses-3",
    title: "Lençóis Maranhenses",
    destination: "Lençóis Maranhenses, Maranhão",
    cardImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImage: "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/lencois-maranhenses/hero/hero-1.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-2.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-3.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-4.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-5.jpg",
      "/images/trips/lencois-maranhenses/hero/hero-6.jpg",
    ],
    dates: "23 a 26 de julho de 2027",
    dateForSort: "2027-07-23",
    dateForSortEnd: "2027-07-26",
    duration: "4 dias",
    priceDisplay: "R$ 2.700",
    priceValue: 2700,
    national: true,
    priceInstallments:
      "entrada de R$ 1.250 para reservar, restante em até 4x sem juros ou até 6x com juros no pix, boleto ou cartão",
    agency: "",
    tagline:
      "travessia de 3 dias pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas",
    description:
      "4 dias nos lençóis maranhenses. chegada em são luís no dia 23, véspera da travessia, para já estarmos em barreirinhas e descansados — a busca é de madrugada no dia 24. são 3 dias de trekking pelo parque nacional dos lençóis maranhenses (entre 30 e 38km no total), com pernoite em rede na casa de famílias nativas, travessia do rio negro, banho de lagoa e a imensidão das dunas ao amanhecer. um grupo misto de até 15 pessoas, numa das paisagens mais únicas e exóticas do mundo — sem hotel, sem luxo: comida caseira, banho de lagoa e o silêncio que só o deserto tem.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem aos Lençóis Maranhenses (23 a 26 de julho de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "transfer São Luís ↔ Barreirinhas",
      "todo o transporte da travessia (4x4, barco ou lancha, conforme o roteiro)",
      "café da manhã, almoço e jantar nos dias de caminhada",
      "hospedagem em rede na casa de famílias nativas (2 noites)",
      "condutor ecológico local, credenciado no ICMBio",
      "seguro viagem individual",
      "transfer de volta Santo Amaro ↔ São Luís",
    ],
    notIncluded: [
      "passagem aérea",
      "hotel em Barreirinhas",
      "traslados aeroporto ↔ hotel e vice-versa",
      "bebidas (pagas direto às famílias, em dinheiro)",
      'tudo o que não estiver listado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 23 — chegada em são luís",
        description:
          "procure voos que pousem até o início da tarde, para dar tempo de quem quiser pegar um hotel na cidade e descansar antes da expedição começar (recomendado, já que a van passa às 3h da manhã para buscar todas na porta do hotel ou no aeroporto, com destino final a Barreirinhas).",
      },
      {
        day: 2,
        title: "dia 24 — primeiro dia da expedição",
        description:
          "ainda não sabemos qual dos dois roteiros vamos seguir (isso depende de como as lagoas estarão em julho — o guia decide mais perto da data, mas os dois são igualmente lindos e seguem a mesma estrutura de 3 dias, 2 noites em rede). roteiro 1: saída de barco de Barreirinhas às 8h30, passando pela APA Pequenos Lençóis, Atins, e caminhada até o Oásis Baixa Grande. roteiro 2: saída de 4x4 às 3h da manhã até o Circuito da Lagoa Bonita, com café da manhã no caminho, seguido de caminhada de 12km até Mucambo, comunidade de 20 famílias.",
      },
      {
        day: 3,
        title: "dia 25 — segundo dia da expedição",
        description:
          "roteiro 1: saída às 5h30 para acompanhar o nascer do sol e cruzar o Rio Negro — 10km de caminhada até o Oásis Queimada dos Britos, passando pela Ponta do Peadouro. roteiro 2: caminhada de 15km dividida em duas partes, até o povoado de Buriti Grosso e depois até Rancharia, cruzando o Rio Negro e uma região de dunas altas. pernoite em rede na comunidade.",
      },
      {
        day: 4,
        title: "dia 26 — terceiro e último dia da expedição + volta",
        description:
          "roteiro 1: saída de madrugada, por volta das 3h, para a caminhada final de 14km até a Lagoa do Junco, com banhos ao longo do caminho. roteiro 2: saída bem cedo para a caminhada final de 11km até a Lagoa do Junco. nos dois casos, chegada prevista para as 10h, seguindo de 4x4 até Santo Amaro e de lá o transfer de volta a Barreirinhas ou São Luís — recomendamos voos a partir das 15h.",
      },
    ],
    accommodation: `hospedagem em redários construídos pelos moradores, ao longo do roteiro escolhido — dormimos todas lado a lado nas redes, com lençóis fornecidos pelas famílias. os redários costumam ter tomadas para recarregar o celular e wi-fi (com horários restritos para economizar energia dos geradores) — um carregador portátil pode ajudar. os banheiros são comunitários, então sempre tem fila para o banho, que deve ser rapidinho.

estadia e alimentação nos redários já estão inclusas no pacote — leve dinheiro trocado para as bebidas, pagas direto às famílias.`,
    forWhom: [
      {
        title: "quem quer se desconectar de verdade",
        description:
          "3 dias de trekking pelas dunas do parque nacional, dormindo em rede na casa de famílias nativas, sem pressa e sem luxo.",
      },
      {
        title: "quem gosta de caminhada de verdade",
        description:
          "trechos de 7 a 15km por dia, entre dunas, rios e lagoas — ao todo, entre 30 e 38km em 3 dias. é um itinerário físico de verdade, então vale ter certeza de que está apta pra aventura.",
      },
      {
        title: "quem quer conhecer as comunidades locais",
        description:
          "hospedagem e refeições nas casas de famílias nativas, com guia ecológico local credenciado no ICMBio e host fotógrafo pra registrar tudo.",
      },
    ],
    faqs: [
      {
        question: "o que preciso levar?",
        answer: `lanterna de cabeça, roupas com proteção UV, boné, óculos de sol, protetor solar, capa de chuva, mochila de 30, 40 ou 60L, bastão de caminhada, garrafa de água de 1,5L ou mochila de hidratação, roupa de banho, barra de cereal/castanhas/frutas para lanche na trilha, câmera fotográfica, sandálias ou chinelos, meias, toalha de praia, produtos de higiene pessoal e medicamentos pessoais.

evite itens pesados: livros, agendas, eletrônicos pesados e excesso de roupa. o ideal é carregar mochila leve — menos é mais.`,
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "o investimento é de R$ 2.700. para confirmar a vaga, a entrada é de R$ 1.250, e o restante pode ser parcelado em até 4x sem juros ou até 6x com juros, via pix, boleto ou cartão.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado até 15 dias antes do início dos serviços contratados; após esse prazo, será cobrada uma taxa de 50% do valor contratado. devoluções são feitas com desconto das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados.",
      },
      {
        question: "quais são os dois roteiros possíveis?",
        answer:
          "os dois roteiros são muito parecidos entre si — a diferença é qual comunidade e quais lagoas vamos visitar, dependendo de onde estiver mais cheio em julho. em ambos os casos, são 3 dias, 2 noites em rede na casa de famílias nativas, travessia do Rio Negro e chegada final na Lagoa do Junco. o guia avalia isso mais perto da data e avisa qual dos dois vamos seguir.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Marcella e o Salo acompanham o grupo do começo ao fim. eles têm 24 anos, são de Porto Alegre e vivem viajando juntos — já rodaram o Brasil de motorhome e passaram quase um mês no Panamá fazendo parcerias com hotéis. a Marcella também é fotógrafa, então vocês vão sair de lá com registros incríveis. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "não — essa é uma das experiências mistas da Julia Paraizo, e um casal estará hosting.",
      },
    ],
  },
  {
    slug: "atacama-2027",
    title: "Atacama",
    destination: "Deserto do Atacama, Chile",
    cardImage: "/images/trips/atacama-uyuni-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/atacama-uyuni-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/atacama-uyuni-2027/hero/hero-1.jpg"],
    dates: "30 de abril a 6 de maio de 2027",
    dateForSort: "2027-04-30",
    dateForSortEnd: "2027-05-06",
    duration: "6 noites",
    priceDisplay: "R$ 7.500",
    priceValue: 7500,
    national: false,
    priceInstallments: "",
    agency: "",
    tagline:
      "termas, vales coloridos, salares e um tour astronômico sob o céu mais limpo do mundo, em 6 noites",
    description:
      "6 noites no deserto do Atacama, hospedadas no CKOI Atacama Lodge, em San Pedro. um roteiro pensado pra conforto e segurança, com gastronomia impecável em todos os passeios: Termas de Puritama, Cordillera de la Sal, Valle del Arcoíris, Lagunas Altiplânicas, Piedras Rojas, Geisers del Tatio, Salar de Aguas Calientes e uma noite de tour astronômico sob um dos céus mais limpos do mundo. um grupo de 12 meninas, acompanhadas em todos os passeios por guia, ajudante e host.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem ao Atacama (30 de abril a 6 de maio de 2027) e quero garantir minha vaga :)",
    paymentMethods: [],
    included: [
      "6 noites de hospedagem em quarto duplo no CKOI Atacama Lodge",
      "café da manhã todos os dias no hotel",
      "transporte do Aeroporto de Calama (CJC) até San Pedro de Atacama",
      "todos os passeios (exceto ingresso de alguns parques, pago na entrada)",
      "alimentação e bebidas nos passeios",
    ],
    notIncluded: [
      "passagem aérea",
      "ingresso de parques (ideal pagar na hora — cerca de 90 mil pesos chilenos no total)",
      "seguro viagem",
      "refeições livres",
      'tudo o que não estiver listado em "o que está incluso"',
    ],
    itinerary: [
      {
        day: 1,
        title: "30/04 — chegada em Calama",
        description:
          "assim que você chegar no aeroporto de Calama, um motorista te busca e leva até o hotel, no centro de San Pedro de Atacama — não precisa esperar todo mundo chegar, cada uma vai indo ao hotel conforme pousa. dia e noite livres pra conhecer os arredores e o centrinho.",
      },
      {
        day: 2,
        title: "01/05 — Lagunas Escondidas de Baltinache + Cordillera de la Sal",
        description:
          "depois do café no hotel, seguimos para as Lagunas Escondidas, a cerca de 60km de San Pedro — tempo pra conhecer as 7 lagoas salgadas e flutuar em uma delas. almoço incluso. seguimos para a Cordillera de la Sal, setor do Valle de la Luna onde está o ônibus abandonado, com parada pra fotos e caminhada. jantar livre.",
      },
      {
        day: 3,
        title: "02/05 — Termas de Puritama + Valle del Arcoíris",
        description:
          "águas termais de Puritama, um complexo de 8 piscinas em meio à Cordilheira dos Andes, com temperaturas entre 27 e 30 graus. brunch incluso e, à tarde, visita à reserva arqueológica de Yerbas Buenas com aula sobre cultura ancestral atacamenha, seguindo para o tour no Valle del Arcoíris, com suas coloridas formações rochosas.",
      },
      {
        day: 4,
        title: "03/05 — Lagunas Altiplânicas + Piedras Rojas",
        description:
          "um dia inteiro rodeadas por vulcões, com pisos ecológicos distintos pra observar fauna, flora e geologia. caminhada por Piedras Rojas e pelas Lagunas Altiplânicas, com almoço regado a vinho no povoado de Socaire. noite livre.",
      },
      {
        day: 5,
        title: "04/05 — Geisers del Tatio + Geiser Blanco + Guatín",
        description:
          "manhã que começa bem cedo (e com muito frio) no campo geotermal El Tatio, a mais de 4 mil metros de altitude, com cerca de 80 gêiseres. café da manhã no Geiser Blanco e visita ao cânion Guatín, com seus cactos gigantes. resto do dia livre.",
      },
      {
        day: 6,
        title: "05/05 — Rota dos Salares + tour astronômico",
        description:
          "passeio até a fronteira entre Chile, Argentina e Bolívia, com paisagens vulcânicas, os Monjes de la Pacana e o bofedal de Quepiaco, finalizando com um belo almoço. à noite, às 19h45, tour astronômico guiado por um astrônomo, com observação a olho nu e por telescópio de constelações, nebulosas e planetas — foto para recordação inclusa.",
      },
    ],
    accommodation:
      "CKOI Atacama Lodge, no centro de San Pedro de Atacama, em quarto duplo. as refeições dos passeios são preparadas com cuidado, ingredientes frescos e opções para vegetarianas e veganas — vocês respondem um questionário sobre restrições alimentares antes da viagem.",
    forWhom: [
      {
        title: "quem procura conforto e segurança",
        description:
          "toda a equipe (host, guia e ajudante) tem curso de primeiros socorros em regiões remotas e montanhas, com veículos em manutenção regular.",
      },
      {
        title: "quem quer viver o Atacama sem os horários dos pacotes tradicionais",
        description:
          "os horários dos passeios só são divulgados um dia antes, pra fugir dos turistas das agências regulares — e a gastronomia em cada parada é caprichada de verdade.",
      },
      {
        title: "quem topa se aclimatar com calma",
        description:
          "o roteiro é programado pra uma aclimatação correta, prevenindo sintomas de mal de altitude — os passeios sobem gradualmente até os 4.800 msnm do tour astronômico.",
      },
    ],
    faqs: [
      {
        question: "o que preciso levar?",
        answer:
          "roupa de banho, chinelo, óculos de sol, protetor solar e corta-vento — as temperaturas variam bastante entre o dia e a noite no deserto.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "o valor do pacote é R$ 7.500. além disso, é preciso levar em dinheiro o valor estimado das entradas dos parques que não têm ingresso incluso, cerca de 90 mil pesos chilenos ao longo da viagem.",
      },
      {
        question: "o roteiro pode mudar?",
        answer:
          "sim — o clima no deserto muda de forma repentina, e chuvas, neve ou ventos fortes podem fechar acessos e parques. nesses casos, os passeios podem ter os dias alterados ou o roteiro modificado para outro lugar habilitado. a ordem dos passeios também pode mudar conforme a disponibilidade de entradas.",
      },
      {
        question: "e o mal de altitude?",
        answer:
          "o roteiro é programado pra uma aclimatação correta, subindo aos poucos até os pontos mais altos (o tour astronômico chega a 4.800 msnm). ainda assim, é importante se hidratar bem e ir com calma nos primeiros dias.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Marcella acompanha o grupo em todos os passeios, junto com um guia e um ajudante locais. a Marcella tem 24 anos, é de Porto Alegre, conheceu o Atacama e se apaixonou — e voltou com tudo organizado com muito carinho pra levar um grupo de mulheres. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer: "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "amazonia-casais-2026",
    title: "Amazônia — Trip de Casais",
    destination: "Amazônia, Brasil",
    cardImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImage: "/images/trips/amazonia/amazonia-1.jpeg",
    heroImages: [
      "/images/trips/amazonia/hero/hero-1.jpg",
      "/images/trips/amazonia/hero/hero-2.jpg",
      "/images/trips/amazonia/hero/hero-3.jpg",
      "/images/trips/amazonia/hero/hero-4.jpg",
      "/images/trips/amazonia/hero/hero-5.jpg",
      "/images/trips/amazonia/hero/hero-6.jpg",
    ],
    dates: "3 a 7 de abril de 2027",
    dateForSort: "2027-04-03",
    dateForSortEnd: "2027-04-07",
    duration: "5 dias",
    priceDisplay: "R$ 5.400",
    priceValue: 5400,
    national: true,
    priceInstallments:
      "pagamento via pix ou cartão em até 3x sem juros, direto pelo link com o hotel (com comprovante e contrato)",
    agency: "Amazônia Jungle Hotel",
    tagline:
      "nado com botos cor-de-rosa, jantar na selva e uma noite inteira acampados na floresta — em casal",
    description:
      "uma edição especial pensada para casais: 5 dias no Amazônia Jungle Hotel, às margens do Rio Negro, para viver a floresta a dois. focagem de jacarés, caminhada na selva, nado com botos cor-de-rosa, visita a uma comunidade indígena e a uma casa de caboclos, pescaria de piranha e de pirarucu, plantio de árvore e uma noite de pernoite acampados na selva, com redes suspensas e jantar à luz da fogueira. até 10 casais, com toda a infraestrutura do hotel à disposição.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a trip de casais na Amazônia (3 a 7 de abril de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "cartão de crédito"],
    included: [
      "traslado ida e volta (buscamos vocês no aeroporto ou em qualquer hotel do perímetro urbano de Manaus)",
      "pensão completa: café da manhã, almoço, jantar, sucos e sobremesas em todos os dias",
      "hospedagem com toda a infraestrutura do hotel: wi-fi, restaurante e bar, duas piscinas, redes, sala de tv/vídeo, salão de jogos, quadra de areia (vôlei, futebol e beach tennis), campo de futebol, trilha para caminhada, energia convencional + gerador e roupa de cama e banho já esterilizada",
      "passeios de selva: focagem de jacarés, caminhada guiada, nado com botos cor-de-rosa, pescaria de piranha e de pirarucu",
      "visita a comunidade indígena, a uma casa de caboclos ribeirinhos e à comunidade flutuante do Catalão",
      "1 noite de pernoite acampados na selva com redes suspensas e jantar na fogueira",
      "plantio de uma muda de árvore amazônica",
    ],
    notIncluded: [
      "passagem aérea até Manaus",
      "bebidas alcoólicas e itens de consumo pessoal",
      "gorjetas e atividades opcionais não listadas no roteiro",
    ],
    itinerary: [
      {
        day: 1,
        title: "chegada + reconhecimento + focagem de jacarés",
        description:
          "saída de Manaus rumo ao hotel (buscamos no aeroporto ou em qualquer hotel do perímetro urbano). check-in a partir das 10h, com welcome drink e tour de reconhecimento pelo hotel e suas árvores frutíferas — incluindo a Sumaúma e as ruínas do antigo Ariaú Towers. o primeiro passeio começa às 15h30, então vale chegar no aeroporto antes das 13h. à tarde, focagem de jacarés. jantar no hotel.",
      },
      {
        day: 2,
        title: "caminhada na selva + pescaria de piranhas",
        description:
          "café da manhã e caminhada na selva com guia nativo, por trilhas pouco exploradas. à tarde, pescaria recreativa de piranhas — se quiser, o chef prepara sua pesca pro jantar.",
      },
      {
        day: 3,
        title: "interação com botos + comunidade indígena + casa do caboclo",
        description:
          "manhã de interação com os botos cor-de-rosa, sempre acompanhados por um instrutor. visita à comunidade indígena e, à tarde, à casa de um caboclo ribeirinho. no fim do dia, encontro das águas, pescaria recreativa de pirarucu e visita à comunidade flutuante do Catalão.",
      },
      {
        day: 4,
        title: "nascer do sol com observação de pássaros + pernoite na selva",
        description:
          "o dia começa às 5h com passeio de observação do nascer do sol e dos pássaros. à noite, saída para a experiência mais imersiva do pacote: pernoite acampados na floresta, em redes suspensas, com jantar preparado na fogueira.",
      },
      {
        day: 5,
        title: "plantio de árvore + partida",
        description:
          "café da manhã e plantio de uma muda de árvore amazônica, simbolizando o compromisso com a preservação da floresta. checkout às 9h e transfer de volta para Manaus (aeroporto ou qualquer hotel do perímetro urbano) — voos a partir das 13h da tarde.",
      },
    ],
    accommodation: `toda a infraestrutura do hotel à disposição do casal: wi-fi, restaurante e bar, duas piscinas, redes, sala de tv/vídeo, salão de jogos, quadra de areia (vôlei, futebol e beach tennis), campo de futebol, trilha para caminhada na natureza, energia convencional + gerador, e toda a roupa de cama e banho já esterilizada.

na noite de pernoite na selva, a hospedagem é substituída pela experiência acampada, em redes suspensas montadas pelos guias.

importante: os passeios e o cronograma estão sujeitos a alterações de acordo com a época do rio — cheia ou seca — ou o mau tempo.`,
    accommodationImages: [
      "/images/trips/amazonia/acomodacao/1.jpeg",
      "/images/trips/amazonia/acomodacao/2.jpeg",
      "/images/trips/amazonia/acomodacao/3.jpeg",
      "/images/trips/amazonia/acomodacao/4.jpeg",
      "/images/trips/amazonia/acomodacao/5.jpeg",
      "/images/trips/amazonia/acomodacao/6.jpeg",
    ],
    forWhom: [
      {
        title: "casais que querem viver uma aventura a dois",
        description:
          "nado com botos cor-de-rosa, jantar na selva e uma noite inteira acampados na floresta amazônica — uma edição pensada especialmente para casais.",
      },
      {
        title: "quem quer sair da rotina em boa companhia",
        description:
          "cinco dias desconectados, entre trilhas, rios e comunidades ribeirinhas, com toda a infraestrutura do hotel pra relaxar depois de cada passeio.",
      },
      {
        title: "quem quer conhecer o Brasil por outro ângulo",
        description:
          "a floresta mais biodiversa do planeta fica aqui, e viver isso em casal muda completamente a relação com o próprio país.",
      },
    ],
    faqs: [
      {
        question: "como funciona o pagamento?",
        answer:
          "o investimento é de R$ 5.400 por pessoa. o pagamento pode ser feito via pix ou cartão em até 3x sem juros, direto pelo link com o hotel (com comprovante e contrato).",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "até 4 dias antes do check-in, devolução integral do valor investido em caso de desistência.",
      },
      {
        question: "a alimentação está inclusa?",
        answer:
          "sim! o pacote inclui pensão completa — café da manhã, almoço, jantar, sucos e sobremesas em todos os dias, inclusive na noite de acampamento na selva.",
      },
      {
        question: "essa viagem é só para mulheres?",
        answer:
          "não — essa é uma edição especial pensada para casais, com roteiro adaptado para viver a Amazônia a dois. as demais viagens da Julia Paraizo seguem exclusivas para mulheres.",
      },
      {
        question: "quem são os hosts?",
        answer:
          "a Marcella e o Salo acompanham o grupo do começo ao fim. eles têm 24 anos, são de Porto Alegre e vivem viajando juntos — já rodaram o Brasil de motorhome e passaram quase um mês no Panamá fazendo parcerias com hotéis. a Marcella também é fotógrafa, então o casal vai sair de lá com registros incríveis.",
      },
    ],
  },
  {
    slug: "cote-dazur-nice",
    hidden: true,
    title: "Côte d'Azur Girls Trip",
    destination: "Nice, Côte d'Azur — França",
    cardImage: "/images/trips/cote-dazur-nice/hero/hero-2.jpg",
    heroImage: "/images/trips/cote-dazur-nice/hero/hero-2.jpg",
    heroImages: [
      "/images/trips/cote-dazur-nice/hero/hero-2.jpg",
      "/images/trips/cote-dazur-nice/hero/hero-1.jpg",
      "/images/trips/cote-dazur-nice/hero/hero-3.jpg",
      "/images/trips/cote-dazur-nice/hero/hero-4.jpg",
      "/images/trips/cote-dazur-nice/hero/hero-5.jpg",
    ],
    dates: "25 a 31 de julho de 2027",
    dateForSort: "2027-07-25",
    dateForSortEnd: "2027-07-31",
    duration: "7 dias · 6 noites",
    priceDisplay: "€ 1.600",
    priceValue: 9600,
    national: false,
    priceInstallments:
      "sinal de € 500 não reembolsável para garantir a vaga — saldo de € 1.100 até 60 dias antes da viagem",
    agency: "@juliaparaizo.travel",
    urgentBadge: "6 vagas",
    tagline:
      "riviera francesa com base fixa em Nice — Monaco, Cannes, Èze e Saint-Tropez de barco, em 7 dias",
    description:
      "sete dias na riviera francesa com base fixa em Nice, num grupo fechado de 7 — 6 vagas + eu como host. a gente desfaz a mala uma vez só: nada de trocar de hotel, arrastar mala em estação de trem ou alugar carro. todo dia é um destino diferente (Monaco, Cannes, Èze, Villefranche, Saint-Tropez de barco) e toda noite a gente volta pra mesma casa em Nice. eu cuido de tudo — hospedagem, transporte, reservas, roteiro — e registro tudo em foto e vídeo pra você levar de recordação.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a Côte d'Azur Girls Trip (25 a 31 de julho de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["cartão de crédito", "Wise/Nomad"],
    included: [
      "6 noites em apartamento inteiro no centro de Nice (quartos compartilhados)",
      "café da manhã todos os dias",
      "pass de transporte regional de 7 dias (trem e ônibus ilimitados na riviera)",
      "tram aeroporto ↔ centro, ida e volta",
      "barco ida e volta Nice ↔ Saint-Tropez",
      "ferry pras Ilhas de Lérins",
      "entrada do Jardim Exótico de Èze",
      "entrada do Cassino de Monte-Carlo",
      "3 jantares em grupo (terça, sexta e sábado)",
      "taxa de turismo da cidade",
      "todas as reservas feitas com antecedência",
      "cobertura de foto e vídeo da viagem",
    ],
    notIncluded: [
      "passagem aérea internacional",
      "seguro viagem (obrigatório — comprovante exigido antes do saldo)",
      "almoços (~€ 12 a € 30 por dia)",
      "os 3 jantares livres (domingo, segunda e quinta)",
      "bebidas, cafés e apéros",
      "despesas pessoais, compras e gorjetas",
      "estimativa de gasto pessoal na semana: ~€ 450 por pessoa",
    ],
    itinerary: [
      {
        day: 1,
        title: "domingo, 25/jul — chegada em Nice",
        description:
          "tram direto do aeroporto até o centro. check-in no apê, primeira volta pelo Vieux Nice e pôr do sol na Colline du Château. jantar de boas-vindas no L'Écurie (por conta). dia zero de locomoção.",
      },
      {
        day: 2,
        title: "segunda, 26/jul — Villefranche-sur-Mer",
        description:
          "sete minutos de trem. praia, porto colorido e almoço de frente pro mar no Alma Goût Méditerranée (por conta). tarde livre. à noite, apéro e tábua de frios no apê — a gente cozinha junto.",
      },
      {
        day: 3,
        title: "terça, 27/jul — Nice inteira a pé",
        description:
          "mercado de flores do Cours Saleya de manhã, Promenade des Anglais, praia e Port Lympia no fim da tarde. jantar em grupo no Chez Acchiardo (incluso) — restaurante de família desde 1927, o clássico niçoise.",
      },
      {
        day: 4,
        title: "quarta, 28/jul — Monaco",
        description:
          "trem de vinte minutos. Monte-Carlo, Jardim Exótico (incluso), Port Hercule e o Casino de Monte-Carlo no fim da tarde (entrada inclusa). almoço de massa fresca no mercado da Condamine.",
      },
      {
        day: 5,
        title: "quinta, 29/jul — Èze Village",
        description:
          "o único destino sem trem: ônibus de montanha até a vila medieval pendurada a 427m do mar. Jardim Exótico com a melhor vista da riviera, almoço no terraço. tarde livre em Nice pra praia, compras ou spa. jantar em grupo opcional no Lu Fran Calin.",
      },
      {
        day: 6,
        title: "sexta, 30/jul — Cannes + Ilhas de Lérins",
        description:
          "trem de trinta minutos. La Croisette, mercado Forville, o casco antigo do Le Suquet e ferry pra Île Sainte-Marguerite (incluso) — a praia de verdade do roteiro. jantar em grupo no Le Rendez-Vous des Copains (incluso).",
      },
      {
        day: 7,
        title: "sábado, 31/jul — Saint-Tropez de barco",
        description:
          "barco saindo do porto de Nice às 9h, duas horas e meia costeando a riviera (incluso). dia inteiro em Saint-Tropez: mercado da Place des Lices, porto, praia. volta às 19h. jantar de despedida na La Maison de Marie (incluso).",
      },
    ],
    accommodation:
      "apartamento inteiro de 4 quartos no centro de Nice, entre o Vieux Nice e a estação — a pé de tudo e a 5 minutos do trem que liga a riviera inteira. quartos femininos compartilhados, cozinha equipada pros cafés da manhã e sala pros apéros do grupo. você desfaz a mala uma vez e pronto.",
    forWhom: [
      {
        title: "meninas que querem riviera sem stress",
        description:
          "pra quem quer a Côte d'Azur de verdade — vila medieval, Monte-Carlo, mercado francês, praia — sem dirigir na montanha, sem procurar estacionamento e sem refazer a mala cinco vezes. tudo em trem e a pé, num ritmo que alterna dia cheio e dia de respirar.",
      },
    ],
    faqs: [
      {
        question: "preciso falar francês ou inglês?",
        answer: "não, eu cuido de toda a comunicação, reservas e compra de bilhete.",
      },
      {
        question: "quanto de dinheiro eu preciso levar por fora?",
        answer:
          "em torno de € 450 pra almoços, os 3 jantares livres e bebidas. dá pra gastar menos comendo em mercado e praia.",
      },
      {
        question: "vamos precisar de carro?",
        answer:
          "não. o roteiro inteiro é de trem, ônibus, barco e a pé — por isso a base é fixa em Nice.",
      },
      {
        question: "e se eu não quiser ir em algum passeio?",
        answer:
          "sem problema, a base é a mesma todo dia. você pode ficar na praia enquanto o grupo vai pra Monaco.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "sinal de € 500 na inscrição (não reembolsável) e € 1.100 até 60 dias antes da viagem (26 de maio de 2027).",
      },
      {
        question: "e se eu desistir?",
        answer:
          "o sinal não é devolvido. o saldo é devolvido apenas se a vaga for revendida.",
      },
      {
        question: "e se a viagem não fechar o número mínimo?",
        answer:
          "se não fecharmos 4 meninas até 60 dias antes da viagem (26 de maio de 2027), eu cancelo e devolvo 100% do que foi pago, sinal incluso.",
      },
      {
        question: "a viagem é segura pra quem vai sozinha?",
        answer:
          "sim, grupo fechado de mulheres, casa única e eu junto os 7 dias.",
      },
    ],
  },
  {
    slug: "surfcamp-ubatuba-praiah",
    title: "Ubatuba Surfcamp × Praiah Surf",
    destination: "Ubatuba, São Paulo",
    cardImage: "/images/trips/surfcamp-ubatuba/hero/hero-1.jpg",
    heroImage: "/images/trips/surfcamp-ubatuba/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/surfcamp-ubatuba/hero/hero-1.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-2.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-3.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-4.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-5.jpg",
      "/images/trips/surfcamp-ubatuba/hero/hero-6.jpg",
    ],
    dates: "22 a 24 de janeiro de 2027",
    dateForSort: "2027-01-22",
    dateForSortEnd: "2027-01-24",
    duration: "3 dias · 2 noites",
    priceDisplay: "R$ 2.500",
    priceValue: 2500,
    national: true,
    priceInstallments:
      "R$ 2.500 no pix ou R$ 2.800 no cartão — parcelado em até 4x de R$ 700",
    agency: "Praiah Surf",
    tagline:
      "3 dias de surf em Ubatuba, com yoga, recovery e análise de imagem, em parceria com a Praiah Surf",
    description:
      "3 dias em Ubatuba, em colaboração com a Praiah Surf e a Mariana Scherer. hospedagem numa pousada na região mais nobre da cidade, perto dos melhores restaurantes e da Rua Guarani. aulas de surf voltadas pra todos os níveis — de quem nunca surfou a quem já surfa e quer evoluir — com sessão de yoga, recovery e análise de imagem de todas as sessões, pra você corrigir os movimentos e ver sua evolução. jantar de confraternização na primeira noite, muito surf e as fotos e vídeos da trip pra levar de recordação.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre o Surfcamp Ubatuba (22 a 24 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Pix", "cartão de crédito"],
    included: [
      "2 noites de hospedagem em pousada em Ubatuba, na região mais nobre da cidade",
      "café da manhã incluso",
      "jantar de confraternização na primeira noite",
      "aulas de surf com equipamentos inclusos (prancha, leash e lycra)",
      "sessão de yoga",
      "sessão de recovery",
      "análise de imagem de todas as sessões de surf",
      "fotos e vídeos da trip",
    ],
    notIncluded: [
      "transporte até Ubatuba",
      "refeições fora as citadas (almoços, outros jantares, bebidas)",
      "despesas pessoais e gorjetas",
      "seguro viagem",
    ],
    itinerary: [
      {
        day: 1,
        title: "sexta, 22/jan — chegada + confraternização",
        description:
          "check-in na pousada ao longo do dia. às 20h, jantar de apresentação e confraternização num dos melhores restaurantes de Ubatuba — um jeito gostoso de todo mundo se conhecer antes do surf começar.",
      },
      {
        day: 2,
        title: "sábado, 23/jan — yoga + surf + recovery",
        description:
          "6h: sessão de yoga de 1 hora. café da manhã na pousada às 7h30. aula de surf das 8h30 às 10h e das 10h30 às 11h30, com 30 minutos de descanso e hidratação entre elas. à tarde, análise de imagem das sessões e recovery (horário a definir).",
      },
      {
        day: 3,
        title: "domingo, 24/jan — surf + volta",
        description:
          "café da manhã na pousada às 7h30. aula de surf (praia a definir) das 8h30 às 10h e das 10h30 às 11h30, com 30 minutos de descanso e hidratação entre elas. fim das atividades do surfcamp.",
      },
    ],
    accommodation:
      "pousada na região mais nobre de Ubatuba, perto dos melhores restaurantes e da Rua Guarani, o point mais badalado da cidade. quartos com toda estrutura e conforto, com café da manhã incluso.",
    forWhom: [
      {
        title: "quem nunca surfou",
        description:
          "nossos professores são preparados pra ensinar desde os primeiros passos, sempre respeitando o tempo de cada uma.",
      },
      {
        title: "surfistas que buscam independência",
        description:
          "praias escolhidas com prioridade pra qualidade das ondas e segurança, num ritmo pensado pra você ganhar confiança sozinha na água.",
      },
      {
        title: "surfistas intermediárias que querem evoluir",
        description:
          "análise de imagem de todas as sessões, pra corrigir e ensinar os movimentos certos e você ver sua evolução de perto.",
      },
    ],
    faqs: [
      {
        question: "gostaria de aprender mas nunca tive nenhum contato com o surf. ainda posso participar?",
        answer:
          "claro! nosso surfcamp é perfeito pra iniciantes e quem quer aprender do zero. nossos professores são preparados pra ensinar a prática desde os primeiros passos, sempre respeitando o tempo de cada uma.",
      },
      {
        question: "não tenho prancha. vocês oferecem todos os equipamentos?",
        answer:
          "sim, a gente oferece todos os equipamentos necessários pra prática do surf, como pranchas, leash e lycras. temos pranchas pra todos os níveis.",
      },
      {
        question: "e se eu tiver minha própria prancha? posso levá-la?",
        answer:
          "pode sim. se você tiver seus próprios equipamentos é ainda melhor pra você evoluir na sua própria prancha. mas caso não dê certo, ainda temos nossas pranchas pra ajustar com seu nível.",
      },
      {
        question: "gostaria de ir com minhas amigas! vocês têm desconto pra grupos?",
        answer:
          "temos sim. o desconto varia de acordo com a quantidade de pessoas — é só entrar em contato com a gente pra mais informações.",
      },
      {
        question: "gostaria de levar meu parceiro(a), mas ele(a) não tem interesse nas atividades do surfcamp. posso levar um acompanhante?",
        answer:
          "pode sim. o valor pra acompanhantes fica R$ 500, com hospedagem (no mesmo quarto) e jantar de confraternização inclusos.",
      },
      {
        question: "o que acontece se a previsão do tempo (ou de onda) estiver muito ruim?",
        answer:
          "se a previsão estiver muito ruim, a gente remarca o surfcamp pra uma data em que todo mundo possa participar. caso não entremos num acordo, o valor integral é devolvido pra quem não estiver disponível na nova data.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "essa edição é em parceria com a Praiah Surf: a Mariana Scherer acompanha o grupo do início ao fim, junto com os professores da escola. eu cuido de toda a organização e comunicação, e estou sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "espanha-2027",
    title: "Espanha",
    destination: "Barcelona, Ibiza e Mallorca, Espanha",
    cardImage: "/images/trips/espanha-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/espanha-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/espanha-2027/hero/hero-1.jpg",
      "/images/trips/espanha-2027/hero/hero-2.jpg",
    ],
    dates: "01 a 12 de julho de 2027",
    dateForSort: "2027-07-01",
    dateForSortEnd: "2027-07-12",
    duration: "12 dias",
    priceDisplay: "€ 2.300",
    priceValue: 13800,
    national: false,
    priceInstallments:
      "€ 2.300 early bird (5 primeiras vagas) · € 2.500 depois — sinal de € 100, 30% até 01/03, 40% até 02/05 e o restante até 02/06/2027",
    agency: "Giovana Gentil",
    tagline:
      "eurosummer 2027: barcelona + ibiza + mallorca em 12 dias com meninas que viajam como você",
    urgentBadge: "esgotado",
    soldOut: true,
    description:
      "12 dias de verão europeu divididos em 3 destinos: Barcelona, Ibiza e Mallorca. Gaudí, tapas, mercados, calas, pôr do sol, beach clubs e noites de festa. o grupo é pequeno e só de mulheres: 8 viajantes e 2 anfitriãs.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Espanha (01 a 12 de julho de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["cartão de crédito", "Wise/Revolut"],
    included: [
      "hospedagem em Barcelona: 3 noites no Generator ou similar, em quarto privativo para 4 ou 6 pessoas",
      "hospedagem em Ibiza: 4 noites no Amistat ou similar, em quarto privativo, com café da manhã",
      "hospedagem em Mallorca: 3 noites no Nou Baleares ou similar, em quarto privativo",
      "ferry noturno Barcelona > Ibiza, em cabine de 4 camas (horários sujeitos à confirmação da companhia)",
      "ferry Ibiza > Palma (horários sujeitos à confirmação da companhia)",
      "ingressos em Barcelona: Casa Batlló, Casa Milà, Sagrada Família e Park Güell",
      "walking tour temático de Gaudí",
      "1 dia de beach club em Ibiza, com cama reservada (ou similar)",
      "ônibus de ida e volta para Cala d'Or, em Mallorca",
      "taxa turística das 3 cidades",
      "acompanhamento das anfitriãs durante toda a viagem",
    ],
    notIncluded: [
      "passagem aérea internacional",
      "transfers aeroporto > hotel e hotel > aeroporto (a gente explica certinho como chegar ao hotel e como se locomover)",
      "refeições",
      "seguro viagem (obrigatório) e eSIM (obrigatório)",
      "gastos pessoais",
      "opcionais pagos à parte: Ushuaïa, passeio de trem Sóller + Valldemossa, Razzmatazz e Moco Museum",
    ],
    itinerary: [
      {
        day: 1,
        title: "quinta, 01/07 — chegada em barcelona",
        description:
          "desembarque do voo internacional, ida até a hospedagem e check-in. à noite, jantar de boas-vindas leve, com tapas em El Born.",
      },
      {
        day: 2,
        title: "sexta, 02/07 — dia gaudí",
        description:
          "às 9h, entrada na Casa Batlló, no horário mais tranquilo. por volta das 10h30, Casa Milà (La Pedrera), a 5 minutos a pé. almoço no Passeig de Gràcia, free walking tour com o tema Gaudí e parada no mural do beijo. o tour termina na Sagrada Família, com entrada reservada logo em seguida. à noite, jantar e rooftop ou balada leve.",
      },
      {
        day: 3,
        title: "sábado, 03/07 — mercado, praia e MNAC",
        description:
          "de manhã, Mercat dels Encants. à tarde, praia da Barceloneta. no fim da tarde, MNAC em Montjuïc, grátis a partir das 15h. à noite, jantar de tapas e balada (Razzmatazz é opcional, pago à parte).",
      },
      {
        day: 4,
        title: "domingo, 04/07 — Park Güell e centro histórico",
        description:
          "Park Güell logo cedo, com a melhor luz e menos gente. depois, bairro gótico, catedral e mercado de La Boqueria. à tarde, Museu Picasso (grátis no primeiro domingo do mês) e, pra quem quiser, Moco Museum (opcional, pago à parte). fim de tarde no Parc de la Ciutadella e jantar tranquilo e embarque no ferry noturno pra Ibiza, em cabine de 4 camas.",
      },
      {
        day: 5,
        title: "segunda, 05/07 — chegada em ibiza",
        description:
          "de manhã, chegada do ferry noturno em Ibiza. à tarde, check-in e primeira praia: Talamanca ou Playa d'en Bossa. à noite, pôr do sol no Café del Mar ou Café Mambo e Las Dalias Night Market, que abre às segundas em julho.",
      },
      {
        day: 6,
        title: "terça, 06/07 — praias de ibiza",
        description:
          "dia livre pra curtir as praias e calas da ilha. à noite, jantar em Dalt Vila, o centro histórico murado e patrimônio da UNESCO.",
      },
      {
        day: 7,
        title: "quarta, 07/07 — mercado hippie e beach club",
        description:
          "de manhã, Punta Arabí Hippy Market, em Es Canar, que só abre às quartas. à tarde, Nikki Beach, em Santa Eulalia, pertinho dali. à noite, jantar e drinks na região.",
      },
      {
        day: 8,
        title: "quinta, 08/07 — beach club badalado",
        description:
          "dia livre de praia, ou Ushuaïa (opcional, pago à parte). última noite livre em Ibiza: Dalt Vila à noite ou descanso pro dia seguinte.",
      },
      {
        day: 9,
        title: "sexta, 09/07 — rumo a mallorca",
        description:
          "de manhã, ferry de Ibiza pra Palma (cerca de 2h15 no rápido). à tarde, check-in e praia de Illetas. à noite, jantar e bares em La Lonja ou rooftop em Santa Catalina.",
      },
      {
        day: 10,
        title: "sábado, 10/07 — cala d'or",
        description:
          "manhã e tarde conhecendo as calas: Petita, Esmeralda, Serena, Gran… retorno no fim da tarde. à noite, balada em Palma.",
      },
      {
        day: 11,
        title: "domingo, 11/07 — serra de tramuntana ou praia",
        description:
          "dia inteiro com duas opções: passeio de trem até Sóller e Valldemossa (opcional, pago à parte), ou dia de praia em Cala Mondragó ou Es Trenc. à noite, jantar de despedida do grupo em Palma.",
      },
      {
        day: 12,
        title: "segunda, 12/07 — até a próxima",
        description:
          "manhã livre, com café da manhã com calma. à tarde, ida ao aeroporto pro voo de volta.",
      },
    ],
    accommodation: `Barcelona: 3 noites no Generator, em quarto privativo para 4 ou 6 pessoas. Ibiza: 4 noites no Amistat, em quarto privativo, com café da manhã. Mallorca: 3 noites no Nou Baleares, em quarto privativo. a noite do dia 04/07 é no ferry noturno pra Ibiza, em cabine de 4 camas.

ou similar. hospedagens, beach clubs e demais serviços podem ser substituídos por opções de categoria equivalente, mantendo quarto privativo e localização central. itinerário e horários podem sofrer ajustes por clima, disponibilidade ou mudanças das operadoras.`,
    forWhom: [
      {
        title: "quem quer o verão europeu de verdade",
        description:
          "3 destinos em 12 dias: Gaudí e tapas em Barcelona, beach clubs e pôr do sol em Ibiza, calas e águas turquesa em Mallorca.",
      },
      {
        title: "quem quer viajar sozinha, mas acompanhada",
        description:
          "grupo pequeno e só de mulheres, com 2 anfitriãs do começo ao fim — sem depender da agenda das amigas.",
      },
      {
        title: "quem quer um roteiro resolvido",
        description:
          "hospedagem em quarto privativo, ferries, ingressos e roteiro dia a dia já organizados — é só chegar e aproveitar.",
      },
    ],
    faqs: [
      {
        question: "o que significa vaga early bird?",
        answer:
          "são as 5 primeiras vagas, por € 2.300 em vez de € 2.500. ela fica garantida pra quem pagar o sinal de € 100 primeiro, depois que o pagamento for confirmado.",
      },
      {
        question: "como garanto minha vaga?",
        answer:
          "1. pague o sinal de € 100 pra reservar; 2. a Gio confirma sua vaga; 3. pague 30% até 01/03/2027, 40% até 02/05/2027 e o restante até 02/06/2027.",
      },
      {
        question: "quais são as formas de pagamento?",
        answer:
          "cartão de crédito (via Stripe), transferência Wise ou Revolut. dá pra dividir como for melhor pra você, desde que siga o cronograma: sinal na reserva, 30% até 01/03, 40% até 02/05 e o restante até 02/06/2027.",
      },
      {
        question: "e se eu precisar cancelar? o sinal é devolvido?",
        answer:
          "até 15 dias após a compra, você recebe 100% de volta (CDC), sinal incluso. depois disso, o sinal de € 100 não é mais devolvido, e o reembolso segue a tabela: 70% do valor pago até 02/03/2027, 50% de 03/03 a 01/04, 25% de 02/04 a 01/06 e 0% a partir de 02/06, salvo se a vaga for revendida.",
      },
      {
        question: "os ferries estão inclusos?",
        answer:
          "sim! os dois entram no pacote: o ferry noturno de Barcelona pra Ibiza, em cabine de 4 camas, e o ferry de Ibiza pra Palma. os horários dependem da confirmação da companhia.",
      },
      {
        question: "preciso ter experiência de viagem?",
        answer:
          "não! as anfitriãs acompanham o grupo durante toda a viagem e ensinam o passo a passo do transporte público em cada cidade.",
      },
      {
        question: "posso ir sozinha?",
        answer:
          "pode, e é bem essa a ideia: o grupo é pequeno e só de mulheres, com 8 viajantes e 2 anfitriãs.",
      },
      {
        question: "como funcionam os quartos?",
        answer:
          "sempre em quarto privativo: Generator em Barcelona (quarto para 4 ou 6), Amistat em Ibiza, com café da manhã, e Nou Baleares em Mallorca, ou similares. a noite entre Barcelona e Ibiza é no ferry, em cabine de 4 camas.",
      },
      {
        question: "a Julia e a Gio acompanham essa viagem?",
        answer:
          "sim! a Gio e a Julia acompanham as meninas em cada etapa da viagem — tirando o tempo livre, porque até as anfitriãs sabem a hora de deixar cada uma curtir no próprio ritmo, né? quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "espanha-2027-2",
    title: "Espanha",
    destination: "Barcelona, Ibiza e Mallorca, Espanha",
    cardImage: "/images/trips/espanha-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/espanha-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/espanha-2027/hero/hero-1.jpg",
      "/images/trips/espanha-2027/hero/hero-2.jpg",
    ],
    dates: "15 a 26 de julho de 2027",
    dateForSort: "2027-07-15",
    dateForSortEnd: "2027-07-26",
    duration: "12 dias",
    priceDisplay: "€ 2.300",
    priceValue: 13800,
    national: false,
    priceInstallments:
      "€ 2.300 early bird (5 primeiras vagas) · € 2.500 depois — sinal de € 100, 30% até 15/03, 40% até 16/05 e o restante até 16/06/2027",
    agency: "Giovana Gentil",
    tagline:
      "eurosummer 2027: barcelona + ibiza + mallorca em 12 dias com meninas que viajam como você",
    urgentBadge: "7 vagas",
    description:
      "12 dias de verão europeu divididos em 3 destinos: Barcelona, Ibiza e Mallorca. Gaudí, tapas, mercados, calas, pôr do sol, beach clubs e noites de festa. o grupo é pequeno e só de mulheres: 8 viajantes e 2 anfitriãs.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Espanha (15 a 26 de julho de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["cartão de crédito", "Wise/Revolut"],
    included: [
      "hospedagem em Barcelona: 3 noites no Generator ou similar, em quarto privativo para 4 ou 6 pessoas",
      "hospedagem em Ibiza: 4 noites no Amistat ou similar, em quarto privativo, com café da manhã",
      "hospedagem em Mallorca: 3 noites no Nou Baleares ou similar, em quarto privativo",
      "ferry noturno Barcelona > Ibiza, em cabine de 4 camas (horários sujeitos à confirmação da companhia)",
      "ferry Ibiza > Palma (horários sujeitos à confirmação da companhia)",
      "ingressos em Barcelona: Casa Batlló, Casa Milà, Sagrada Família e Park Güell",
      "walking tour temático de Gaudí",
      "1 dia de beach club em Ibiza, com cama reservada (ou similar)",
      "ônibus de ida e volta para Cala d'Or, em Mallorca",
      "taxa turística das 3 cidades",
      "acompanhamento das anfitriãs durante toda a viagem",
    ],
    notIncluded: [
      "passagem aérea internacional",
      "transfers aeroporto > hotel e hotel > aeroporto (a gente explica certinho como chegar ao hotel e como se locomover)",
      "refeições",
      "seguro viagem (obrigatório) e eSIM (obrigatório)",
      "gastos pessoais",
      "opcionais pagos à parte: Ushuaïa, passeio de trem Sóller + Valldemossa, Razzmatazz e Moco Museum",
    ],
    itinerary: [
      {
        day: 1,
        title: "quinta, 15/07 — chegada em barcelona",
        description:
          "desembarque do voo internacional, ida até a hospedagem e check-in. à noite, jantar de boas-vindas leve, com tapas em El Born.",
      },
      {
        day: 2,
        title: "sexta, 16/07 — dia gaudí",
        description:
          "às 9h, entrada na Casa Batlló, no horário mais tranquilo. por volta das 10h30, Casa Milà (La Pedrera), a 5 minutos a pé. almoço no Passeig de Gràcia, free walking tour com o tema Gaudí e parada no mural do beijo. o tour termina na Sagrada Família, com entrada reservada logo em seguida. à noite, jantar e rooftop ou balada leve.",
      },
      {
        day: 3,
        title: "sábado, 17/07 — mercado, praia e MNAC",
        description:
          "de manhã, Mercat dels Encants. à tarde, praia da Barceloneta. no fim da tarde, MNAC em Montjuïc, grátis a partir das 15h. à noite, jantar de tapas e balada (Razzmatazz é opcional, pago à parte).",
      },
      {
        day: 4,
        title: "domingo, 18/07 — Park Güell e centro histórico",
        description:
          "Park Güell logo cedo, com a melhor luz e menos gente. depois, bairro gótico, catedral e mercado de La Boqueria. à tarde, Museu Picasso e, pra quem quiser, Moco Museum (opcional, pago à parte). fim de tarde no Parc de la Ciutadella e jantar tranquilo e embarque no ferry noturno pra Ibiza, em cabine de 4 camas.",
      },
      {
        day: 5,
        title: "segunda, 19/07 — chegada em ibiza",
        description:
          "de manhã, chegada do ferry noturno em Ibiza. à tarde, check-in e primeira praia: Talamanca ou Playa d'en Bossa. à noite, pôr do sol no Café del Mar ou Café Mambo e Las Dalias Night Market, que abre às segundas em julho.",
      },
      {
        day: 6,
        title: "terça, 20/07 — praias de ibiza",
        description:
          "dia livre pra curtir as praias e calas da ilha. à noite, jantar em Dalt Vila, o centro histórico murado e patrimônio da UNESCO.",
      },
      {
        day: 7,
        title: "quarta, 21/07 — mercado hippie e beach club",
        description:
          "de manhã, Punta Arabí Hippy Market, em Es Canar, que só abre às quartas. à tarde, Nikki Beach, em Santa Eulalia, pertinho dali. à noite, jantar e drinks na região.",
      },
      {
        day: 8,
        title: "quinta, 22/07 — beach club badalado",
        description:
          "dia livre de praia, ou Ushuaïa (opcional, pago à parte). última noite livre em Ibiza: Dalt Vila à noite ou descanso pro dia seguinte.",
      },
      {
        day: 9,
        title: "sexta, 23/07 — rumo a mallorca",
        description:
          "de manhã, ferry de Ibiza pra Palma (cerca de 2h15 no rápido). à tarde, check-in e praia de Illetas. à noite, jantar e bares em La Lonja ou rooftop em Santa Catalina.",
      },
      {
        day: 10,
        title: "sábado, 24/07 — cala d'or",
        description:
          "manhã e tarde conhecendo as calas: Petita, Esmeralda, Serena, Gran… retorno no fim da tarde. à noite, balada em Palma.",
      },
      {
        day: 11,
        title: "domingo, 25/07 — serra de tramuntana ou praia",
        description:
          "dia inteiro com duas opções: passeio de trem até Sóller e Valldemossa (opcional, pago à parte), ou dia de praia em Cala Mondragó ou Es Trenc. à noite, jantar de despedida do grupo em Palma.",
      },
      {
        day: 12,
        title: "segunda, 26/07 — até a próxima",
        description:
          "manhã livre, com café da manhã com calma. à tarde, ida ao aeroporto pro voo de volta.",
      },
    ],
    accommodation: `Barcelona: 3 noites no Generator, em quarto privativo para 4 ou 6 pessoas. Ibiza: 4 noites no Amistat, em quarto privativo, com café da manhã. Mallorca: 3 noites no Nou Baleares, em quarto privativo. a noite do dia 18/07 é no ferry noturno pra Ibiza, em cabine de 4 camas.

ou similar. hospedagens, beach clubs e demais serviços podem ser substituídos por opções de categoria equivalente, mantendo quarto privativo e localização central. itinerário e horários podem sofrer ajustes por clima, disponibilidade ou mudanças das operadoras.`,
    forWhom: [
      {
        title: "quem quer o verão europeu de verdade",
        description:
          "3 destinos em 12 dias: Gaudí e tapas em Barcelona, beach clubs e pôr do sol em Ibiza, calas e águas turquesa em Mallorca.",
      },
      {
        title: "quem quer viajar sozinha, mas acompanhada",
        description:
          "grupo pequeno e só de mulheres, com 2 anfitriãs do começo ao fim — sem depender da agenda das amigas.",
      },
      {
        title: "quem quer um roteiro resolvido",
        description:
          "hospedagem em quarto privativo, ferries, ingressos e roteiro dia a dia já organizados — é só chegar e aproveitar.",
      },
    ],
    faqs: [
      {
        question: "o que significa vaga early bird?",
        answer:
          "são as 5 primeiras vagas, por € 2.300 em vez de € 2.500. ela fica garantida pra quem pagar o sinal de € 100 primeiro, depois que o pagamento for confirmado.",
      },
      {
        question: "como garanto minha vaga?",
        answer:
          "1. pague o sinal de € 100 pra reservar; 2. a Gio confirma sua vaga; 3. pague 30% até 15/03/2027, 40% até 16/05/2027 e o restante até 16/06/2027.",
      },
      {
        question: "quais são as formas de pagamento?",
        answer:
          "cartão de crédito (via Stripe), transferência Wise ou Revolut. dá pra dividir como for melhor pra você, desde que siga o cronograma: sinal na reserva, 30% até 15/03, 40% até 16/05 e o restante até 16/06/2027.",
      },
      {
        question: "e se eu precisar cancelar? o sinal é devolvido?",
        answer:
          "até 15 dias após a compra, você recebe 100% de volta (CDC), sinal incluso. depois disso, o sinal de € 100 não é mais devolvido, e o reembolso segue a tabela: 70% do valor pago até 16/03/2027, 50% de 17/03 a 15/04, 25% de 16/04 a 15/06 e 0% a partir de 16/06, salvo se a vaga for revendida.",
      },
      {
        question: "os ferries estão inclusos?",
        answer:
          "sim! os dois entram no pacote: o ferry noturno de Barcelona pra Ibiza, em cabine de 4 camas, e o ferry de Ibiza pra Palma. os horários dependem da confirmação da companhia.",
      },
      {
        question: "preciso ter experiência de viagem?",
        answer:
          "não! as anfitriãs acompanham o grupo durante toda a viagem e ensinam o passo a passo do transporte público em cada cidade.",
      },
      {
        question: "posso ir sozinha?",
        answer:
          "pode, e é bem essa a ideia: o grupo é pequeno e só de mulheres, com 8 viajantes e 2 anfitriãs.",
      },
      {
        question: "como funcionam os quartos?",
        answer:
          "sempre em quarto privativo: Generator em Barcelona (quarto para 4 ou 6), Amistat em Ibiza, com café da manhã, e Nou Baleares em Mallorca, ou similares. a noite entre Barcelona e Ibiza é no ferry, em cabine de 4 camas.",
      },
      {
        question: "a Julia e a Gio acompanham essa viagem?",
        answer:
          "sim! a Gio e a Julia acompanham as meninas em cada etapa da viagem — tirando o tempo livre, porque até as anfitriãs sabem a hora de deixar cada uma curtir no próprio ritmo, né? quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "atacama-uyuni-jan-2027",
    title: "Atacama + Salar de Uyuni",
    destination: "Atacama, Chile + Salar de Uyuni, Bolívia",
    cardImage: "/images/trips/atacama-uyuni-jan-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/atacama-uyuni-jan-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/atacama-uyuni-jan-2027/hero/hero-1.jpg",
      "/images/trips/atacama-uyuni-jan-2027/hero/hero-2.jpg",
    ],
    dates: "22 a 30 de janeiro de 2027",
    dateForSort: "2027-01-22",
    dateForSortEnd: "2027-01-30",
    duration: "9 dias",
    priceDisplay: "R$ 7.350",
    priceValue: 7350,
    national: false,
    priceInstallments: "5% de desconto no pix · parcelamento em até 10x sem juros no crédito",
    agency: "Giovana Gentil",
    urgentBadge: "esgotado",
    soldOut: true,
    tagline:
      "9 dias entre o deserto mais árido do mundo e o maior espelho do céu",
    description:
      "9 dias entre o Chile e a Bolívia. a viagem começa no Atacama, entre vales coloridos, gêiseres, lagunas e céu estrelado. depois, cruza a fronteira em 4x4 pelo altiplano boliviano até o Salar de Uyuni. quando as condições colaboram, a água transforma o salar num espelho gigante do céu. grupo de 12 meninas, com 8 vagas abertas.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem Atacama + Uyuni (22 a 30 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "cartão de crédito"],
    included: [
      "traslado Calama–San Pedro, ida e volta",
      "5 noites em San Pedro com café da manhã",
      "3 noites na expedição boliviana com café da manhã e jantar",
      "passeios privativos no Atacama com guia, ingressos e traslados",
      "almoço no Salar do Atacama",
      "tour astronômico",
      "Geysers del Tatio com café da manhã",
      "expedição 4x4 privativa de 4 dias e 3 noites com ingressos, almoços e jantares",
      "transfer privado até a fronteira em Hito Cajón",
    ],
    notIncluded: [
      "voos internacionais e domésticos",
      "refeições não mencionadas (no Atacama, estime US$ 20 por refeição)",
      "seguro viagem (obrigatório) e eSIM (obrigatório)",
      "taxa de fronteira Chile–Bolívia (cerca de US$ 7)",
      "gastos pessoais e extras",
    ],
    itinerary: [
      {
        day: 1,
        title: "sexta, 22/jan — bem-vinda ao atacama",
        description:
          "transfer privado de Calama ao hotel em San Pedro, dia livre para caminhar, descansar e começar a aclimatação a 2.440 m.",
      },
      {
        day: 2,
        title: "sábado, 23/jan — arco íris e valle de la luna",
        description:
          "Yerbas Buenas, Valle del Arco Iris, Rio Salado e pôr do sol com picnic no Valle de la Luna.",
      },
      {
        day: 3,
        title: "domingo, 24/jan — salar e céu estrelado",
        description:
          "Salar do Atacama, Laguna Chaxa e Toconao, com almoço. à noite, tour astronômico com telescópios.",
      },
      {
        day: 4,
        title: "segunda, 25/jan — geysers e lagunas",
        description:
          "saída cedo para os Geysers del Tatio, café da manhã e, depois, Laguna Cejar, Ojos del Salar e Tebinquiche.",
      },
      {
        day: 5,
        title: "terça, 26/jan — rumo à bolívia",
        description:
          "fronteira em Hito Cajón, troca para 4x4 privado, Laguna Verde, Laguna Colorada e chegada a Villamar.",
      },
      {
        day: 6,
        title: "quarta, 27/jan — travessia do altiplano",
        description:
          "Lagunas Qatal e Negra, fauna andina, San Cristóbal, vale das rochas, Colchani, hotel de sal e passeio noturno no salar.",
      },
      {
        day: 7,
        title: "quinta, 28/jan — a magia de uyuni",
        description:
          "cemitério de trens e expedição de jipe pelo Salar de Uyuni, com o efeito espelho condicionado ao clima.",
      },
      {
        day: 8,
        title: "sexta, 29/jan — retorno ao atacama",
        description:
          "retorno cedo, imigração na Bolívia e no Chile e tarde livre em San Pedro.",
      },
      {
        day: 9,
        title: "sábado, 30/jan — fim do roteiro",
        description:
          "café da manhã e traslado privado ao aeroporto de Calama.",
      },
    ],
    accommodation:
      "5 noites em San Pedro de Atacama e 3 noites durante a expedição boliviana, em Villamar e Uyuni (incluindo uma noite em hotel de sal, em Colchani).",
    forWhom: [
      {
        title: "quem quer dois desertos em uma viagem",
        description:
          "do deserto mais árido do mundo ao maior espelho do céu: vales coloridos, gêiseres, lagunas com flamingos e o Salar de Uyuni.",
      },
      {
        title: "quem quer aventura com estrutura",
        description:
          "travessia em 4x4 privativo pelo altiplano boliviano, com hospedagens, refeições e ingressos já organizados.",
      },
      {
        title: "quem quer viajar acompanhada",
        description:
          "grupo pequeno e só de mulheres, com a anfitriã do começo ao fim — sem depender da agenda das amigas.",
      },
    ],
    faqs: [
      {
        question: "o efeito espelho é garantido?",
        answer:
          "não. o efeito depende das chuvas e das condições do salar.",
      },
      {
        question: "como lidar com a altitude?",
        answer:
          "a rota passa por áreas próximas de 5.000 m. hidrate-se, respeite o ritmo da aclimatação e converse com seu médico antes da viagem.",
      },
      {
        question: "preciso de seguro?",
        answer:
          "sim. seguro viagem e eSIM são obrigatórios. a Gio ajuda na contratação; no Holafly, use o cupom giovanagentil.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "R$ 7.350 por pessoa. 5% de desconto no pix; cartão em até 10x sem juros; no pix parcelado, a última parcela deve anteceder o embarque.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "até 23/11/2026: 100% do saldo; de 24/11 a 23/12/2026: 85%; de 24/12/2026 a 07/01/2027: 70%; a partir de 08/01/2027: sem devolução. você pode indicar outra pessoa para ocupar sua vaga, sem custo adicional. os valores retidos cobrem compromissos já assumidos com hospedagens, ingressos e transportes.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "atacama-uyuni-mar-2027",
    title: "Atacama + Salar de Uyuni",
    destination: "Atacama, Chile + Salar de Uyuni, Bolívia",
    cardImage: "/images/trips/atacama-uyuni-mar-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/atacama-uyuni-mar-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/atacama-uyuni-mar-2027/hero/hero-1.jpg",
      "/images/trips/atacama-uyuni-mar-2027/hero/hero-2.jpg",
    ],
    dates: "10 a 18 de março de 2027",
    dateForSort: "2027-03-10",
    dateForSortEnd: "2027-03-18",
    duration: "9 dias",
    priceDisplay: "R$ 7.600",
    priceValue: 7600,
    national: false,
    priceInstallments: "5% de desconto no pix · cartão em até 10x sem juros · pix parcelado, com a última parcela antes do embarque · boleto em até 3x (dez, jan e fev)",
    agency: "Giovana Gentil",
    tagline:
      "9 dias entre o deserto mais árido do mundo e o maior espelho do céu",
    description:
      "9 dias entre o Chile e a Bolívia. a viagem começa no Atacama, entre vales coloridos, gêiseres, lagunas e céu estrelado. depois, cruza a fronteira em 4x4 pelo altiplano boliviano até o Salar de Uyuni. quando as condições colaboram, a água transforma o salar num espelho gigante do céu. grupo de 12 meninas.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem Atacama + Uyuni (10 a 18 de março de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "traslado Calama–San Pedro, ida e volta",
      "5 noites em San Pedro com café da manhã",
      "3 noites na expedição boliviana com café da manhã e jantar",
      "passeios privativos no Atacama com guia, ingressos e traslados",
      "almoço no Salar do Atacama",
      "tour astronômico",
      "Geysers del Tatio com café da manhã",
      "expedição 4x4 privativa de 4 dias e 3 noites com ingressos, almoços e jantares",
      "transfer privado até a fronteira em Hito Cajón",
    ],
    notIncluded: [
      "voos internacionais e domésticos",
      "refeições não mencionadas (no Atacama, estime US$ 20 por refeição)",
      "seguro viagem (obrigatório) e eSIM (obrigatório)",
      "taxa de fronteira Chile–Bolívia (cerca de US$ 7)",
      "gastos pessoais e extras",
    ],
    itinerary: [
      {
        day: 1,
        title: "quarta, 10/mar — bem-vinda ao atacama",
        description:
          "transfer privado de Calama ao hotel em San Pedro, dia livre para caminhar, descansar e começar a aclimatação a 2.440 m.",
      },
      {
        day: 2,
        title: "quinta, 11/mar — arco íris e valle de la luna",
        description:
          "Yerbas Buenas, Valle del Arco Iris, Rio Salado e pôr do sol com picnic no Valle de la Luna.",
      },
      {
        day: 3,
        title: "sexta, 12/mar — salar e céu estrelado",
        description:
          "Salar do Atacama, Laguna Chaxa e Toconao, com almoço. à noite, tour astronômico com telescópios.",
      },
      {
        day: 4,
        title: "sábado, 13/mar — geysers e lagunas",
        description:
          "saída cedo para os Geysers del Tatio, café da manhã e, depois, Laguna Cejar, Ojos del Salar e Tebinquiche.",
      },
      {
        day: 5,
        title: "domingo, 14/mar — rumo à bolívia",
        description:
          "fronteira em Hito Cajón, troca para 4x4 privado, Laguna Verde, Laguna Colorada e chegada a Villamar.",
      },
      {
        day: 6,
        title: "segunda, 15/mar — travessia do altiplano",
        description:
          "Lagunas Qatal e Negra, fauna andina, San Cristóbal, vale das rochas, Colchani, hotel de sal e passeio noturno no salar.",
      },
      {
        day: 7,
        title: "terça, 16/mar — a magia de uyuni",
        description:
          "cemitério de trens e expedição de jipe pelo Salar de Uyuni, com o efeito espelho condicionado ao clima.",
      },
      {
        day: 8,
        title: "quarta, 17/mar — retorno ao atacama",
        description:
          "retorno cedo, imigração na Bolívia e no Chile e tarde livre em San Pedro.",
      },
      {
        day: 9,
        title: "quinta, 18/mar — fim do roteiro",
        description:
          "café da manhã e traslado privado ao aeroporto de Calama.",
      },
    ],
    accommodation:
      "5 noites em San Pedro de Atacama e 3 noites durante a expedição boliviana, em Villamar e Uyuni (incluindo uma noite em hotel de sal, em Colchani).",
    forWhom: [
      {
        title: "quem quer dois desertos em uma viagem",
        description:
          "do deserto mais árido do mundo ao maior espelho do céu: vales coloridos, gêiseres, lagunas com flamingos e o Salar de Uyuni.",
      },
      {
        title: "quem quer aventura com estrutura",
        description:
          "travessia em 4x4 privativo pelo altiplano boliviano, com hospedagens, refeições e ingressos já organizados.",
      },
      {
        title: "quem quer viajar acompanhada",
        description:
          "grupo pequeno e só de mulheres, com a anfitriã do começo ao fim — sem depender da agenda das amigas.",
      },
    ],
    faqs: [
      {
        question: "o efeito espelho é garantido?",
        answer:
          "não. o efeito depende das chuvas e das condições do salar.",
      },
      {
        question: "como lidar com a altitude?",
        answer:
          "a rota passa por áreas próximas de 5.000 m. hidrate-se, respeite o ritmo da aclimatação e converse com seu médico antes da viagem.",
      },
      {
        question: "preciso de seguro?",
        answer:
          "sim. seguro viagem e eSIM são obrigatórios. a Gio ajuda na contratação; no Holafly, use o cupom giovanagentil.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "R$ 7.600 por pessoa. aceitamos pix, boleto ou cartão. o boleto precisa estar quitado até fevereiro (mês anterior à viagem), então dá pra parcelar em até 3x: dezembro, janeiro e fevereiro. 5% de desconto no pix; cartão de crédito em até 10x sem juros; no pix parcelado, a última parcela deve anteceder o embarque.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "até 09/01/2027: 100% do saldo; de 10/01 a 08/02/2027: 85%; de 09/02 a 23/02/2027: 70%; a partir de 24/02/2027: sem devolução. você pode indicar outra pessoa para ocupar sua vaga, sem custo adicional. os valores retidos cobrem compromissos já assumidos com hospedagens, ingressos e transportes.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "dolomitas-2027",
    title: "Dolomitas",
    destination: "Cortina d'Ampezzo, Itália",
    cardImage: "/images/trips/dolomitas-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/dolomitas-2027/hero/hero-1.jpg",
    heroImages: ["/images/trips/dolomitas-2027/hero/hero-1.jpg"],
    dates: "01 a 08 de agosto de 2027",
    dateForSort: "2027-08-01",
    dateForSortEnd: "2027-08-08",
    duration: "8 dias · 7 noites",
    priceDisplay: "€ 2.500",
    priceValue: 14906,
    national: false,
    priceInstallments:
      "sinal de € 100 · 30% até 01/04/2027, 40% até 02/06/2027 e o restante até 03/07/2027",
    agency: "Giovana Gentil",
    urgentBadge: "5 vagas",
    tagline:
      "7 noites em Cortina d'Ampezzo, com 6 trilhas guiadas pelas montanhas mais bonitas da Itália",
    description:
      "uma semana de verão nas Dolomitas, com base em Cortina d'Ampezzo e 6 trilhas guiadas por uma guia local de montanha: Tre Cime di Lavaredo, Lago di Sorapis, Cinque Torri, Rifugio Lagazuoi, Croda da Lago e Sennes com o Lago di Braies. de dia, trilha. à noite, um lugar diferente pra jantar. grupo pequeno, só de mulheres.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem às Dolomitas (01 a 08 de agosto de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["cartão de crédito", "Wise/Revolut"],
    included: [
      "7 noites em hotel 3 estrelas em Cortina d'Ampezzo, com café da manhã",
      "quartos duplos ou twin para 2 pessoas",
      "6 trilhas guiadas com guia local de montanha",
      "shuttle privativo até o início de cada trilha",
      "transfer privativo aeroporto de Veneza ↔ Cortina d'Ampezzo, ida e volta",
      "acompanhamento da Gio durante toda a viagem",
    ],
    notIncluded: [
      "passagens aéreas",
      "almoço nos dias de trilha (lanche de trilha por sua conta)",
      "jantares",
      "seguro viagem (obrigatório) e eSIM (obrigatório)",
      "gastos pessoais",
    ],
    itinerary: [
      {
        day: 1,
        title: "domingo, 01/08 — chegada em veneza e subida pra cortina",
        description:
          "desembarque no aeroporto Marco Polo, em Veneza, e transfer privativo do grupo até Cortina d'Ampezzo. check-in no hotel e primeiro jantar juntas.",
      },
      {
        day: 2,
        title: "segunda, 02/08 — Tre Cime di Lavaredo",
        description:
          "shuttle privativo até o início da trilha e dia guiado em volta das três torres de pedra mais famosas das Dolomitas. nível: fácil a moderada. circuito de ~10 km com ~400 m de subida, sem técnica, mas rende um dia cheio por causa das paradas. à noite, jantar em Cortina.",
      },
      {
        day: 3,
        title: "terça, 03/08 — Lago di Sorapis",
        description:
          "trilha guiada até o Lago di Sorapis, de água azul-turquesa no meio das montanhas, com shuttle privativo até o ponto de partida. nível: moderada. ~12 km ida e volta, ~700 m de desnível, e o trecho final tem passagens expostas com cabos. é o ponto de atenção pra quem tem medo de altura ou se o chão estiver molhado. à noite, jantar num lugar novo.",
      },
      {
        day: 4,
        title: "quarta, 04/08 — Cinque Torri",
        description:
          "trilha guiada pelas Cinque Torri, as cinco torres de rocha perto de Cortina, com shuttle privativo até o começo do percurso. nível: fácil. curta, pouco desnível, dá pra usar teleférico. bom dia de respiro. à noite, jantar.",
      },
      {
        day: 5,
        title: "quinta, 05/08 — Rifugio Lagazuoi",
        description:
          "dia de trilha guiada até o Rifugio Lagazuoi, com shuttle privativo até o ponto de partida. nível: moderada. o desafio é a descida íngreme pelos túneis da guerra (precisa de lanterna de cabeça). à noite, jantar em Cortina.",
      },
      {
        day: 6,
        title: "sexta, 06/08 — Croda da Lago",
        description:
          "trilha guiada na região da Croda da Lago, com shuttle privativo até o início do caminho. nível: moderada. ~12 km, ~800 m de subida, terreno mais pedregoso. à noite, jantar num lugar diferente.",
      },
      {
        day: 7,
        title: "sábado, 07/08 — Sennes e Lago di Braies",
        description:
          "última trilha guiada: o planalto de Sennes e o Lago di Braies, com shuttle privativo até o ponto de partida. nível: moderada, e provavelmente o dia mais longo (15 km ou mais, dependendo do traçado). à noite, jantar de despedida do grupo.",
      },
      {
        day: 8,
        title: "domingo, 08/08 — até a próxima",
        description:
          "café da manhã, check-out e transfer privativo de volta ao aeroporto Marco Polo, em Veneza.",
      },
    ],
    accommodation:
      "hotel 3 estrelas em Cortina d'Ampezzo, com café da manhã, em quartos duplos ou twin para 2 pessoas. 7 noites, de 01/08 a 08/08/2027.",
    forWhom: [
      {
        title: "quem ama montanha e trilha",
        description:
          "6 trilhas guiadas pelas Dolomitas: Tre Cime di Lavaredo, Lago di Sorapis, Cinque Torri, Rifugio Lagazuoi, Croda da Lago e Lago di Braies.",
      },
      {
        title: "quem quer base fixa",
        description:
          "7 noites no mesmo hotel em Cortina d'Ampezzo, com shuttle privativo até cada trilha — sem trocar de mala todo dia.",
      },
      {
        title: "quem quer viajar acompanhada",
        description:
          "grupo pequeno e só de mulheres, com a anfitriã do começo ao fim — sem depender da agenda das amigas.",
      },
    ],
    faqs: [
      {
        question: "como garanto minha vaga?",
        answer:
          "1. pague o sinal de € 100 pra reservar; 2. a Gio confirma sua vaga; 3. pague 30% até 01/04/2027, 40% até 02/06/2027 e o restante até 03/07/2027.",
      },
      {
        question: "quais são as formas de pagamento?",
        answer:
          "cartão de crédito (via Stripe), transferência Wise ou Revolut. dá pra dividir como for melhor pra você, desde que siga o cronograma: sinal na reserva, 30% até 01/04, 40% até 02/06 e o restante até 03/07/2027. os valores em reais são uma estimativa pela cotação do dia; o valor final é calculado na data do pagamento.",
      },
      {
        question: "e se eu precisar cancelar? o sinal é devolvido?",
        answer:
          "até 15 dias após a compra, você recebe 100% de volta (CDC), sinal incluso. depois disso, o sinal de € 100 não é mais devolvido, e o reembolso segue a tabela: 70% do valor pago até 02/04/2027, 50% de 03/04 a 02/05, 25% de 03/05 a 02/07 e 0% a partir de 03/07, salvo se a vaga for revendida.",
      },
      {
        question: "quais trilhas a gente faz?",
        answer:
          "são 6 trilhas guiadas por uma guia local de montanha: Tre Cime di Lavaredo, Lago di Sorapis, Cinque Torri, Rifugio Lagazuoi, Croda da Lago e Sennes com o Lago di Braies. um shuttle privativo leva o grupo até o início de cada uma.",
      },
      {
        question: "como é o nível das trilhas?",
        answer:
          "vão de fácil a moderada, nenhuma exige técnica de escalada. Cinque Torri: fácil, curta, pouco desnível, dá pra usar teleférico (bom dia de respiro). Tre Cime di Lavaredo: fácil a moderada, circuito de ~10 km com ~400 m de subida, dia cheio por causa das paradas. Rifugio Lagazuoi: moderada, o desafio é a descida íngreme pelos túneis da guerra (leve lanterna de cabeça). Lago di Sorapis: moderada, ~12 km ida e volta, ~700 m de desnível e trecho final com passagens expostas com cabos — atenção pra quem tem medo de altura ou com chão molhado. Croda da Lago: moderada, ~12 km, ~800 m de subida, terreno mais pedregoso. Sennes + Lago di Braies: moderada e provavelmente o dia mais longo (15 km ou mais, dependendo do traçado).",
      },
      {
        question: "o almoço está incluso?",
        answer:
          "não. nos dias de trilha, cada uma leva o próprio lanche na mochila. o café da manhã do hotel está incluso.",
      },
      {
        question: "e os jantares?",
        answer:
          "não estão inclusos. a ideia é jantar num lugar diferente a cada noite: pizza, comida local, prato típico…",
      },
      {
        question: "como chego até cortina?",
        answer:
          "você voa até o aeroporto Marco Polo, em Veneza, no dia 01/08/2027. de lá, o transfer privativo leva o grupo até Cortina, e no dia 08/08 traz de volta pro aeroporto.",
      },
      {
        question: "como funcionam os quartos?",
        answer:
          "o hotel é 3 estrelas, em Cortina d'Ampezzo, com café da manhã, e os quartos são duplos ou twin, para 2 pessoas.",
      },
      {
        question: "posso ir sozinha?",
        answer:
          "pode, e é bem essa a ideia: o grupo é pequeno e só de mulheres.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "sailing-ilha-grande-paraty",
    title: "Sailing Trip: Ilha Grande & Paraty",
    destination: "Ilha Grande e Paraty, Rio de Janeiro",
    cardImage: "/images/trips/sailing-ilha-grande-paraty/hero/hero-1.jpg",
    heroImage: "/images/trips/sailing-ilha-grande-paraty/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/sailing-ilha-grande-paraty/hero/hero-1.jpg",
      "/images/trips/sailing-ilha-grande-paraty/hero/hero-2.jpg",
      "/images/trips/sailing-ilha-grande-paraty/hero/hero-3.jpg",
      "/images/trips/sailing-ilha-grande-paraty/hero/hero-4.jpg",
    ],
    dates: "15 a 17 de janeiro de 2027",
    dateForSort: "2027-01-15",
    dateForSortEnd: "2027-01-17",
    duration: "3 dias · 2 noites",
    priceDisplay: "R$ 4.800",
    priceValue: 4800,
    national: true,
    priceInstallments:
      "pagamento somente via Pix — 30% (R$ 1.440) na reserva, 20% até 25/11/2026, 25% até 10/12/2026 e 25% até 05/01/2027",
    agency: "",
    urgentBadge: "6 vagas",
    tagline:
      "3 dias velejando pela Costa Verde, com lagoas cristalinas, praias escondidas e noites dormindo no mar",
    description:
      "3 dias velejando pela Costa Verde a bordo de um catamarã à vela Lagoon 440, com skipper. lagoas cristalinas, praias escondidas, snorkel, pôr do sol no deck e noites dormindo no mar. só 6 vagas.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a Sailing Trip Ilha Grande & Paraty (15 a 17 de janeiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["Pix"],
    included: [
      "transfer Rio ↔ Paraty, ida e volta",
      "2 noites a bordo do catamarã Lagoon 440, em cabine dupla compartilhada",
      "skipper durante toda a viagem",
      "combustível do barco",
      "2 cafés da manhã a bordo",
      "2 almoços a bordo",
      "snacks e água durante toda a viagem",
      "roteiro pelas lagoas e praias da Ilha Grande e de Paraty",
      "2 hosts (Julia Paraizo e Isabella Salla) acompanhando o grupo do início ao fim",
    ],
    notIncluded: [
      "jantares (vamos jantar juntas nos lugares onde paramos à noite)",
      "bebidas alcoólicas",
      "seguro viagem",
    ],
    itinerary: [
      {
        day: 1,
        title: "sexta, 15/jan — rio → paraty → ilha grande",
        description:
          "saída do Rio às 6h pela Costa Verde, com uma parada no caminho. embarque em Paraty às 11h e almoço a bordo. velejada até a Ilha Grande, Lagoa Verde, snorkel e banho de mar. pôr do sol no deck, jantar em terra na Vila do Abraão e primeira noite no mar.",
      },
      {
        day: 2,
        title: "sábado, 16/jan — ilha grande → paraty",
        description:
          "café da manhã a bordo e Lagoa Azul. praias e enseadas escondidas, almoço a bordo. velejada de volta pela Costa Verde, com pôr do sol velejando. jantar no centro histórico de Paraty e última noite a bordo.",
      },
      {
        day: 3,
        title: "domingo, 17/jan — paraty → rio",
        description:
          "café da manhã a bordo e banho de mar matinal nas ilhas de Paraty. desembarque às 11h e volta pro Rio, com chegada prevista por volta das 16h30.",
      },
    ],
    accommodation:
      "o barco: catamarã à vela Lagoon 440, com skipper durante toda a viagem. são 2 noites a bordo, em cabine dupla compartilhada. o catamarã tem salão com cozinha equipada, banheiros, redes no trampolim e deck amplo pra curtir o pôr do sol no mar.",
    accommodationImages: [
      "/images/trips/sailing-ilha-grande-paraty/barco/1.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/2.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/3.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/4.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/5.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/6.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/7.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/8.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/9.jpg",
      "/images/trips/sailing-ilha-grande-paraty/barco/10.jpg",
    ],
    forWhom: [
      {
        title: "quem quer o mar de verdade",
        description:
          "3 dias velejando pela Costa Verde: lagoas cristalinas, praias escondidas, snorkel, pôr do sol no deck e noites dormindo no mar.",
      },
      {
        title: "quem quer tudo resolvido",
        description:
          "transfer, catamarã com skipper, refeições a bordo e roteiro prontos — é só chegar no ponto de encontro no Rio.",
      },
      {
        title: "quem quer um grupo pequeno",
        description:
          "só 6 vagas, num catamarã à vela Lagoon 440, com 2 hosts, eu e a Isabella Salla, acompanhando do começo ao fim.",
      },
    ],
    faqs: [
      {
        question: "como funciona o pagamento?",
        answer:
          "R$ 4.800 por pessoa, pagamento somente via Pix: 30% (R$ 1.440) na reserva pra garantir a vaga; 20% (R$ 960) até 25/11/2026; 25% (R$ 1.200) até 10/12/2026; e 25% (R$ 1.200) até 05/01/2027.",
      },
      {
        question: "como funcionam a saída, o embarque e o desembarque?",
        answer:
          "ida (15/01): a van sai do Rio às 6h e segue pela Costa Verde, com uma parada no caminho. a chegada em Paraty é por volta das 10h30, e o embarque no catamarã é às 11h. volta (17/01): o desembarque em Paraty é às 11h, a van sai em seguida e chega no Rio por volta das 16h30. o ponto de encontro no Rio será confirmado para o grupo antes da viagem.",
      },
      {
        question: "os jantares estão inclusos?",
        answer:
          "não. a gente janta junto nos lugares onde para à noite: na Vila do Abraão, na sexta, e no centro histórico de Paraty, no sábado.",
      },
      {
        question: "como são as cabines?",
        answer:
          "são 2 noites a bordo do catamarã Lagoon 440, em cabine dupla compartilhada.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "sim! eu e a Isabella Salla somos as hosts e acompanhamos o grupo do início ao fim, em todas as etapas da viagem — tirando o tempo livre, claro :) e estaremos sempre disponíveis pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
      {
        question: "tem seguro viagem?",
        answer:
          "o seguro viagem não está incluso.",
      },
    ],
  },
  {
    slug: "costa-rica-santa-teresa-2027",
    title: "Costa Rica",
    destination: "Santa Teresa, Costa Rica",
    cardImage: "/images/trips/costa-rica-santa-teresa-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/costa-rica-santa-teresa-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-1.jpg",
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-2.jpg",
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-3.jpg",
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-4.jpg",
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-5.jpg",
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-6.jpg",
      "/images/trips/costa-rica-santa-teresa-2027/hero/hero-7.jpg",
    ],
    dates: "17 a 23 de fevereiro de 2027",
    dateForSort: "2027-02-17",
    dateForSortEnd: "2027-02-23",
    duration: "7 dias · 6 noites",
    priceDisplay: "USD 1.500",
    priceValue: 8250,
    national: false,
    priceInstallments:
      "lote 1: USD 1.500 (5 vagas) · lote 2: USD 1.600 (4 vagas) — sinal de 50% (USD 750 ou USD 800) até 30/11/2026 e o restante na chegada ao hostel",
    agency: "Julia Paraizo × Isabella Salla",
    urgentBadge: "13 vagas",
    tagline:
      "surf, yoga, ATV e a Ilha Tortuga em Santa Teresa, com 6 noites num dorm privativo só pro grupo",
    description:
      "7 dias em Santa Teresa, na Costa Rica, com a Julia e a Isa Salla: 2 aulas de surf pra iniciantes, yoga, quadriciclo por 24h, tour de barco até a Ilha Tortuga com almoço e pôr do sol na praia todos os dias. hospedagem num dorm privativo só pro grupo, no Hostel La Posada, com café da manhã e jantar todas as noites. são só 13 vagas.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem à Costa Rica (17 a 23 de fevereiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["cartão de crédito", "cartão de débito", "conta bancária"],
    included: [
      "6 noites em dorm privativo só do grupo, no Hostel La Posada (até 5 por quarto)",
      "café da manhã todos os dias",
      "jantar todas as noites (6 jantares)",
      "2 aulas de surf + 1 aula de yoga",
      "tour Ilha Tortuga com almoço",
      "ATVs por 24h (1 pra cada 2 meninas)",
      "tote bag de boas-vindas",
      "host acompanhando o grupo",
    ],
    notIncluded: [
      "passagens aéreas",
      "transfer aeroporto ↔ hostel (USD 130 total, ida e volta)",
      "almoços (exceto no dia da Ilha Tortuga)",
      "atividades extras",
      "seguro viagem",
    ],
    itinerary: [
      {
        day: 1,
        title: "quarta, 17/fev — chegada",
        description:
          "check-in às 14h no Hostel La Posada. tarde livre pra se acomodar e conhecer o grupo, primeiro pôr do sol na praia e jantar de boas-vindas no hostel.",
      },
      {
        day: 2,
        title: "quinta, 18/fev — primeira aula de surf",
        description:
          "café da manhã no hostel e aula de surf pra iniciantes, no horário da maré (confirmado na véspera). tarde livre pra praia, cafés e pôr do sol. jantar no hostel com o grupo. dica: não precisa ter experiência — leve lycra ou camiseta UV e protetor solar resistente à água.",
      },
      {
        day: 3,
        title: "sexta, 19/fev — yoga & dia leve",
        description:
          "café da manhã no hostel e aula de yoga às 8h30 ou às 16h. dia livre pra explorar a vila, os cafés e as lojinhas, pôr do sol na praia e jantar no hostel com o grupo. dica: leve roupa confortável pro yoga e aproveite pra descansar o corpo depois do surf.",
      },
      {
        day: 4,
        title: "sábado, 20/fev — dia de ATV",
        description:
          "às 9h, retirada dos 5 quadriciclos (1 pra cada 2 meninas), que ficam com o grupo por 24h. sugestão: Cachoeira de Montezuma, um dos passeios mais bonitos da região. jantar no hostel com o grupo. importante: quem for dirigir precisa levar a CNH válida, além de tênis ou papete e roupa de banho pra cachoeira.",
      },
      {
        day: 5,
        title: "domingo, 21/fev — surf",
        description:
          "segunda aula de surf, no horário da maré. tarde livre e jantar no hostel.",
      },
      {
        day: 6,
        title: "segunda, 22/fev — ilha tortuga",
        description:
          "7h45: tour de barco até a Ilha Tortuga, com almoço incluso (frango, peixe ou vegetariano). último jantar juntas.",
      },
      {
        day: 7,
        title: "terça, 23/fev — despedida",
        description:
          "café da manhã e check-out até as 11h. partida pra San José.",
      },
    ],
    accommodation:
      "6 noites no Hostel La Posada, em Santa Teresa, num dorm privativo só do grupo (até 5 por quarto), com café da manhã todos os dias e jantar todas as noites.",
    forWhom: [
      {
        title: "quem quer surfar sem precisar de experiência",
        description:
          "2 aulas de surf pra iniciantes, no horário da maré, com yoga e dia leve pra descansar o corpo.",
      },
      {
        title: "quem quer aventura e praia na mesma semana",
        description:
          "quadriciclo por 24h, Cachoeira de Montezuma, tour de barco até a Ilha Tortuga e pôr do sol na praia todos os dias.",
      },
      {
        title: "quem quer viajar acompanhada",
        description:
          "grupo de meninas, com 2 hosts (eu e a Isa Salla) do começo ao fim, num dorm privativo só pro grupo.",
      },
    ],
    faqs: [
      {
        question: "como funciona o pagamento?",
        answer:
          "a reserva é pelo link do lote disponível (WeTravel), com 50% de sinal no cartão de crédito, débito ou conta bancária (cartão brasileiro funciona). lote 1: USD 1.500 (5 vagas), com sinal de USD 750. lote 2: USD 1.600 (4 vagas), com sinal de USD 800 — ele abre quando as 5 primeiras vagas esgotarem. prazo do sinal: 30/11/2026. os outros 50% são pagos na chegada ao hostel. o sinal não é reembolsável, porque a hospedagem fica bloqueada só pro grupo em alta temporada.",
      },
      {
        question: "quando preciso chegar e como chego em Santa Teresa?",
        answer:
          "voo pra San José (SJO). chegue na terça (16/02) ou bem cedo na quarta: são ~5h até Santa Teresa, com ferry. o transfer em grupo está em cotação — estamos cotando uma van privada pra levar o grupo junto de San José até Santa Teresa.",
      },
      {
        question: "que documentos eu preciso?",
        answer:
          "passaporte com 6+ meses de validade (sem visto pra brasileiras), certificado de febre amarela (CIVP) com a vacina tomada 10+ dias antes do embarque (fale comigo se tiver dúvidas de como tirar o certificado), CNH se for dirigir o ATV, passagem de volta e seguro viagem.",
      },
      {
        question: "quanto levo de dinheiro extra?",
        answer:
          "além do saldo de 50% do pacote (pago na chegada), sugestão: almoços ~USD 75–125, transfer ~USD 130 e lanches e drinks ~USD 60–100. o dólar é aceito em quase todo lugar, e eu sugiro baixar o app Wise para conversões.",
      },
      {
        question: "preciso ter experiência de surf?",
        answer:
          "não! as aulas são pra iniciantes, no horário da maré. leve lycra ou camiseta UV e protetor solar resistente à água.",
      },
      {
        question: "como funciona o ATV?",
        answer:
          "são 5 quadriciclos, 1 pra cada 2 meninas, retirados às 9h e que ficam com o grupo por 24h. quem for dirigir precisa levar a CNH válida. a sugestão de passeio é a Cachoeira de Montezuma — leve tênis ou papete e roupa de banho.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "sim! eu e a Isa Salla somos as hosts e acompanhamos o grupo do início ao fim, em todas as etapas da viagem — tirando o tempo livre, claro :) e estaremos sempre disponíveis pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    slug: "monte-roraima-2027",
    title: "Monte Roraima",
    destination: "Monte Roraima, Venezuela · Brasil · Guiana",
    cardImage: "/images/trips/monte-roraima-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/monte-roraima-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/monte-roraima-2027/hero/hero-1.jpg",
      "/images/trips/monte-roraima-2027/hero/hero-2.jpg",
    ],
    dates: "25 de janeiro a 2 de fevereiro de 2027",
    dateForSort: "2027-01-25",
    dateForSortEnd: "2027-02-02",
    duration: "10 dias",
    priceDisplay: "R$ 7.750",
    priceValue: 7750,
    national: false,
    priceInstallments:
      "por pessoa, conforme o tamanho do grupo: até 4 pessoas R$ 9.180 · até 5 pessoas R$ 8.300 · 6 ou mais R$ 7.750 — 50% via Pix na reserva e o restante em dinheiro ou no cartão, em até 6x sem juros",
    agency: "Trilha Eco Aventura",
    urgentBadge: "pacote misto",
    tagline:
      "pacote misto: trekking de 7 dias até o topo do Monte Roraima, um tepui com mais de 2 bilhões de anos",
    description:
      "atenção: esse é um pacote misto, aberto a mulheres e homens. 10 dias de expedição ao Monte Roraima, na tríplice fronteira entre Venezuela, Brasil e Guiana: 7 dias de trekking por savana, rios e cachoeiras até o topo do tepui, com 3 noites acampados lá em cima, entre plantas carnívoras, animais endêmicos e formações rochosas moldadas pelo vento e pela água. com guias nativos certificados e um guia brasileiro em todos os dias, em parceria com a Trilha Eco Aventura. a Julia acompanha o grupo junto com os guias.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a expedição ao Monte Roraima (25 de janeiro a 2 de fevereiro de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix (50% na reserva)", "dinheiro (restante)", "cartão de crédito em até 6x sem juros (restante)"],
    included: [
      "2 noites em apartamento duplo com café da manhã em Boa Vista-RR (a 1ª no início e a 2ª no fim da expedição)",
      "traslado Boa Vista-RR ↔ Santa Elena (Venezuela), ida e volta",
      "trâmite na imigração para entrada na Venezuela",
      "1 noite com café da manhã em apto. duplo/casal em Santa Elena de Uairén (Pousada Vila Apoipo)",
      "traslado em 4x4 Santa Elena ↔ aldeia de Paraitepuy, ida e volta",
      "carregador para mochila pessoal (até 5 kg por pessoa)",
      "taxa de entrada no Parque Nacional Canaima",
      "trekking de 7 dias no Monte Roraima (3 noites no topo e 3 noites na savana)",
      "7 cafés da manhã, 7 almoços e 6 jantares durante o trekking",
      "guias certificados e nativos, com vasto conhecimento da flora e da fauna",
      "guia brasileiro em todos os dias do roteiro",
      "carregadores para barracas e alimentos",
      "barraca compartilhada (2 pessoas)",
      "cozinheiros e banheiros ecológicos",
      "briefing pré-expedição e assessoria para compra de passagens aéreas e logística",
      "suporte da equipe durante o roteiro, via WhatsApp e presencial (guia)",
      "rastreador satelital (emergências) e rádio para comunicação",
      "kit de primeiros socorros",
      "seguro viagem",
    ],
    notIncluded: [
      "passagem aérea e taxas de embarque",
      "equipamentos pessoais (mochila, saco de dormir, isolante etc.)",
      "despesas extras e bebidas não especificadas",
      "taxas de fronteira e documentação pessoal",
      "almoço e jantar no dia do deslocamento de Boa Vista a Santa Elena",
      "jantar na chegada em Boa Vista",
      "qualquer outro item não mencionado como incluso",
    ],
    itinerary: [
      {
        day: 1,
        title: "dia 1 — chegada em boa vista (madrugada do dia 25 para 26)",
        description:
          "a chegada em Boa Vista precisa ser na madrugada do dia 25 para o dia 26. ao desembarcar, a equipe espera na hospedagem. após o check-in, tempo livre pra descansar ou explorar a cidade. pernoite em Boa Vista.",
      },
      {
        day: 2,
        title: "dia 2 — boa vista → pacaraima → santa elena de uairén (venezuela)",
        description:
          "manhã tranquila, sem pressa. após o café, uma breve reunião de alinhamento com o grupo, com orientações e checagem de equipamentos. após o almoço (não incluso), às 13h, seguimos rumo à fronteira Brasil–Venezuela: cerca de 3 horas de viagem até a imigração, e mais alguns minutos até a hospedagem em Santa Elena de Uairén, porta de entrada do Monte Roraima. hospedagem: Pousada Vila Apoipo, em quarto duplo ou casal. café da manhã incluso.",
      },
      {
        day: 3,
        title: "dia 3 — santa elena → paraitepuy → acampamento rio tek",
        description:
          "saída às 8h em veículos 4x4, por cerca de 3 horas, até a comunidade indígena de Paraitepuy, ponto inicial da trilha. lanche (no lugar do almoço), registro de entrada no parque (taxa de preservação ambiental de R$ 50 por pessoa) e começo da caminhada de cerca de 14 km, por campos dourados e pequenos riachos, com o Roraima e o Kukenan no horizonte. pouco ganho de elevação, então não é tão cansativo. acampamento Rio Tek, onde tomamos banho no rio (leve sabonete e shampoo biodegradável). café da manhã, almoço e jantar.",
      },
      {
        day: 4,
        title: "dia 4 — acampamento rio tek → acampamento base",
        description:
          "depois do café, travessia dos rios Tek e Kukenan (use meias nas travessias, escorrega menos). a trilha é mais puxada que a do dia anterior, com ascensão de 1.050 m a 1.870 m de altitude, e vistas imponentes do Kukenan e do Roraima, com plantas endêmicas. almoço e jantar no acampamento base, onde o banho é bem geladinho. caminhada total: 12 km.",
      },
      {
        day: 5,
        title: "dia 5 — acampamento base → topo do monte roraima → acampamento sucre",
        description:
          "dia de conquista, pra muitos o mais lindo e desafiador. são cerca de 6 km, com desnível de 1.870 m a 2.700 m, em 5 a 6 horas de trilha, por trechos íngremes e úmidos, passando pelo Passo das Lágrimas. a chegada ao topo é surreal: um imenso platô de pedras esculpidas, jardins de bromélias e rios cristalinos. no “hotel” (as cavernas do topo), as barracas já estão montadas e o almoço pronto. café da manhã, almoço e jantar.",
      },
      {
        day: 6,
        title: "dia 6 — acampamento sucre → la ventana → jacuzzis naturais",
        description:
          "café da manhã junto do nascer do sol nas alturas. exploramos o cume do tepui, entre formações que lembram esculturas, e visitamos La Ventana, um mirante natural de onde se vê o Kukenan sobre o mar de nuvens. depois, banho nas Jacuzzis Naturais, piscinas de água cristalina que refletem o céu. caminhada total: 12 km.",
      },
      {
        day: 7,
        title: "dia 7 — tríplice fronteira → vale dos cristais → el fosso",
        description:
          "saída bem cedo pra um dia intenso: 24 km entre subidas e descidas no topo. primeiro, a Tríplice Fronteira, que une Venezuela, Guiana e Brasil. depois, o Vale dos Cristais, com tempo pra contemplação e fotos, almoço e volta passando pelo El Fosso, uma cachoeira incrível. retorno ao acampamento pra banho, jantar e a última noite no topo.",
      },
      {
        day: 8,
        title: "dia 8 — topo do monte roraima → acampamento base → acampamento rio tek",
        description:
          "dia de se despedir da montanha, após 3 noites no topo. descida logo cedo, com muito cuidado, até o acampamento base pro almoço e um breve descanso, e depois até o acampamento Rio Tek, pra última noite na Gran Sabana, com mergulho no rio. cerca de 16 km de trilha.",
      },
      {
        day: 9,
        title: "dia 9 — acampamento rio tek → paraitepuy → santa elena → boa vista",
        description:
          "acordamos cedo pra ver o nascer do sol no Rio Tek e, depois do café, fazemos a última trilha de volta a Paraitepuy (cerca de 14 km). o 4x4 espera pro almoço, e seguimos até a fronteira em Santa Elena (2 horas) e depois até Boa Vista (mais de 3 horas). pernoite no Barruda Hotel, em Boa Vista, com banho quente e descanso merecido.",
      },
      {
        day: 10,
        title: "dia 10 — despedida",
        description:
          "café da manhã e despedida de Boa Vista. os voos de volta saem na madrugada do dia 03/02, já que a expedição termina no dia 02 e voltamos direto pra Boa Vista.",
      },
    ],
    accommodation:
      "3 noites em hospedagem (2 em Boa Vista e 1 em Santa Elena de Uairén, na Pousada Vila Apoipo) e 6 noites de acampamento: Rio Tek, acampamento base e 3 noites no topo do Monte Roraima, em barraca compartilhada por 2 pessoas, com cozinheiros e banheiros ecológicos.",
    forWhom: [
      {
        title: "quem quer o maior desafio de trekking do brasil e arredores",
        description:
          "7 dias de trekking até o topo do Monte Roraima, um tepui com mais de 2 bilhões de anos, entre plantas carnívoras, animais endêmicos e formações rochosas moldadas pelo vento e pela água.",
      },
      {
        title: "quem quer viajar em grupo misto",
        description:
          "esse é um pacote misto: aberto a mulheres e homens, com a mesma expedição e a mesma estrutura pra todo mundo.",
      },
      {
        title: "quem topa acampar e caminhar de verdade",
        description:
          "são 7 dias de trilha, com dias de até 24 km, noites de barraca (até 5 °C no topo) e banho de rio. é uma expedição física, então vale ter certeza de que está preparada(o).",
      },
    ],
    faqs: [
      {
        question: "a viagem é só para mulheres?",
        answer:
          "não — esse é um pacote misto, aberto a mulheres e homens.",
      },
      {
        question: "quanto custa?",
        answer:
          "os valores são por pessoa e dependem do tamanho do grupo: até 4 pessoas, R$ 9.180; até 5 pessoas, R$ 8.300; 6 pessoas ou mais, R$ 7.750.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "50% do valor via Pix, pra confirmar a vaga. o restante pode ser pago em dinheiro ou no cartão de crédito, em até 6x sem juros.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "o cancelamento deve ser solicitado com no mínimo 30 dias de antecedência do início dos serviços. depois desse prazo, é cobrada uma taxa retentiva de 50% do valor total contratado. reembolsos são feitos com a dedução das taxas de transferência bancária. em caso de não comparecimento (no-show), a cobrança é de 100% dos serviços contratados, sem direito a reembolso.",
      },
      {
        question: "quem acompanha o grupo?",
        answer:
          "eu (Julia) e os guias da Trilha Eco Aventura: guias certificados e nativos, com vasto conhecimento da flora e da fauna da região, e um guia brasileiro em todos os dias do roteiro.",
      },
      {
        question: "quando preciso chegar e quando posso voltar?",
        answer:
          "a chegada em Boa Vista precisa ser na madrugada do dia 25 para o dia 26, porque no dia 26, às 13h, a gente sai rumo a Santa Elena. a expedição termina no dia 02/02, voltamos direto pra Boa Vista, e os voos de volta saem na madrugada do dia 03. a gente chega e sai por Boa Vista.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "sim! eu acompanho o grupo junto com os guias da Trilha Eco Aventura, do início ao fim da expedição — e estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem 💛",
      },
      {
        question: "o que levar?",
        answer:
          "poncho impermeável leve e capa de chuva pra mochila, isolante térmico, saco de dormir resistente a baixas temperaturas (~5 °C), lanterna e pilhas extras, roupas leves pra sete dias (nada de jeans: prefira tecido sintético, que seca mais rápido), agasalhos e mais de quatro pares de meias grossas, roupa de banho e toalha de microfibra, bota de montanha ou tênis esportivo e sandália de trekking, chapéu ou boné, óculos de sol, protetor solar, repelente, pastilhas pra purificar a água, itens de higiene (sabão biodegradável), garrafa de pelo menos 1 litro, câmera com baterias extras e snacks (castanhas, granola, barras e chocolate). o peso total da mochila não deve passar de 10 a 12 kg.",
      },
      {
        question: "o roteiro pode mudar?",
        answer:
          "sim. os passeios dependem da condição climática e da programação de datas, então todos podem sofrer alterações.",
      },
      {
        question: "tem carregador de mochila?",
        answer:
          "sim, há carregador pra mochila pessoal (até 5 kg por pessoa) e carregadores pras barracas e alimentos.",
      },
    ],
  },
  {
    slug: "itacare-marco-2027",
    title: "Itacaré",
    destination: "Itacaré, Bahia",
    cardImage: "/images/trips/itacare-marco-2027/hero/hero-1.jpg",
    heroImage: "/images/trips/itacare-marco-2027/hero/hero-1.jpg",
    heroImages: [
      "/images/trips/itacare-marco-2027/hero/hero-1.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-2.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-3.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-4.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-5.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-6.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-7.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-8.jpg",
      "/images/trips/itacare-marco-2027/hero/hero-9.jpg",
    ],
    dates: "11 a 15 de março de 2027",
    dateForSort: "2027-03-11",
    dateForSortEnd: "2027-03-15",
    duration: "5 dias",
    priceDisplay: "R$ 2.800",
    priceValue: 2800,
    national: true,
    priceInstallments:
      "no cartão, em até 6x (com juros) · no pix ou boleto, dá pra dividir, contanto que esteja tudo quitado até 09/02/2027",
    agency: "Giovana Gentil x Numaré Brand",
    urgentBadge: "10 vagas",
    tagline:
      "5 dias de surf, sol e centrinho no sul da Bahia, de novo com a Numaré",
    description:
      "Itacaré de novo, e de novo com a Numaré. são duas aulas de surf, praias que valem cada degrau da trilha, uma tarde de piscina e drinks e o centrinho toda noite, porque ninguém resiste. a Malice, fundadora da Numaré, vai com a gente e cada uma recebe o kit da marca logo na chegada. 12 meninas, 10 vagas.",
    whatsappMessage:
      "Oi Julia! Acabei de ler o material sobre a viagem a Itacaré (11 a 15 de março de 2027) e quero garantir minha vaga :)",
    paymentMethods: ["pix", "boleto", "cartão de crédito"],
    included: [
      "hospedagem na casa com piscina",
      "café da manhã diário",
      "transfer entre Ilhéus e Itacaré, ida e volta",
      "kit Numaré",
      "2 aulas de surf (Engenhoca e Resende)",
    ],
    notIncluded: [
      "passagem aérea",
      "almoços e jantares",
      "deslocamentos internos em Itacaré",
      "bebidas e despesas pessoais",
      "tudo o que não estiver nas inclusões",
    ],
    itinerary: [
      {
        day: 1,
        title: "quinta, 11/mar — chegada em itacaré",
        description:
          "encontro no aeroporto de Ilhéus e ida pra casa. entrega dos kits Numaré e, à noite, primeiro rolê no centrinho pra conhecer o grupo.",
      },
      {
        day: 2,
        title: "sexta, 12/mar — engenhoca e aula de surf",
        description:
          "dia na praia da Engenhoca com aula de surf. à noite, centrinho.",
      },
      {
        day: 3,
        title: "sábado, 13/mar — praia do resende e aula de surf",
        description:
          "segunda aula de surf, agora na praia do Resende. à noite, centrinho.",
      },
      {
        day: 4,
        title: "domingo, 14/mar — prainha, piscina e drinks",
        description:
          "manhã na Prainha, tarde de piscina e drinks e, claro, centrinho à noite.",
      },
      {
        day: 5,
        title: "segunda, 15/mar — partida",
        description:
          "hora de arrumar a mala (e as saudades). seguimos até o aeroporto de Ilhéus conforme os voos.",
      },
    ],
    accommodation:
      "casa a 450 m do centrinho, com 3 camas queen e 6 camas de solteiro, 5 banheiros, cozinha equipada e piscina. a divisão dos quartos é decidida em grupo na chegada.",
    forWhom: [
      {
        title: "quem quer surf, sol e centrinho",
        description:
          "5 dias no sul da Bahia: 2 aulas de surf, praias que valem cada degrau da trilha, uma tarde de piscina e drinks e o centrinho toda noite.",
      },
      {
        title: "quem quer viajar com a Numaré",
        description:
          "a viagem é mais uma vez em parceria com a Numaré: cada participante recebe o kit da marca na chegada, e a Malice, fundadora da marca, vai com a gente.",
      },
      {
        title: "quem quer um grupo pequeno",
        description:
          "12 meninas numa casa com piscina, a 450 m do centrinho, com a Gio acompanhando do começo ao fim.",
      },
    ],
    faqs: [
      {
        question: "como funciona a chegada?",
        answer:
          "a ida até Ilhéus é por conta de cada uma: chegue até as 12h do dia 11/03. a Gio recebe o grupo no aeroporto e a gente segue junto pra Itacaré.",
      },
      {
        question: "como será a configuração das camas?",
        answer:
          "a casa tem 3 camas queen e 6 camas de solteiro, com 5 banheiros. a divisão é decidida em grupo na chegada, de forma tranquila.",
      },
      {
        question: "como a Numaré entra na viagem?",
        answer:
          "a viagem é mais uma vez em parceria com a Numaré. cada participante recebe o kit da marca na chegada e a Malice, fundadora da Numaré, vai com a gente.",
      },
      {
        question: "preciso participar da aula de surf?",
        answer:
          "não. avise a Gio ou a Malice com antecedência e aproveite a praia durante a aula.",
      },
      {
        question: "como compro meu voo?",
        answer:
          "a passagem fica por sua conta: confira os horários de ida e volta na parte de voos desta página antes de comprar (ida: chegando em Ilhéus até as 12h do dia 11/03; volta: saindo de Ilhéus a partir das 15h do dia 15/03). e você não precisa caçar sozinha: a gente tem uma pessoa exclusivamente pra te ajudar com isso, que encontra os voos com o melhor custo-benefício e em preços especiais. é só pedir pra Gio.",
      },
      {
        question: "como funciona o pagamento?",
        answer:
          "R$ 2.800 por pessoa. no cartão, em até 6x (com juros). no pix ou boleto, dá pra dividir, contanto que esteja tudo quitado até 09/02/2027, 30 dias antes da viagem.",
      },
      {
        question: "qual a política de cancelamento?",
        answer:
          "até 15 dias após a compra: 100% de reembolso (CDC). até 11/11/2026 (mais de 120 dias): 70% do valor pago. de 12/11 a 11/12/2026 (119 a 90 dias): 50%. de 12/12/2026 a 09/02/2027 (89 a 30 dias): 25%. a partir de 10/02/2027 (menos de 30 dias): 0%, salvo se a vaga for revendida. em caso de cancelamento, você pode indicar outra pessoa pra ocupar sua vaga, sem custo adicional. os valores retidos cobrem compromissos já assumidos com hospedagens, ingressos e transportes.",
      },
      {
        question: "quanto devo reservar de gastos extras?",
        answer:
          "reserve entre R$ 300 e R$ 500 para almoços, jantares, bebidas, deslocamentos internos e gastos pessoais ao longo da viagem, conforme o seu estilo. o café da manhã está incluso todos os dias.",
      },
      {
        question: "a Julia estará presente nessa viagem?",
        answer:
          "nessa edição eu não estarei presencialmente, mas vocês estarão em ótimas mãos: a Giovana Gentil, minha sócia, acompanha o grupo em todas as expedições, do começo ao fim, junto com a Malice, fundadora da Numaré. eu já fiz essa viagem pessoalmente e escolhi essa agência a dedo, então pode confiar que está tudo pensado nos mínimos detalhes. e claro, estarei sempre disponível pra qualquer dúvida que surgir, antes ou durante a viagem. quiser conhecer a Gi, é só dar uma olhada no Instagram dela: @giovanagentil.travel 💛",
      },
      {
        question: "a viagem é só para mulheres?",
        answer:
          "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres.",
      },
    ],
  },
  {
    "slug": "san-blas-panama-2027",
    "title": "San Blas, Panamá",
    "destination": "San Blas (Guna Yala), Panamá",
    "cardImage": "/images/trips/san-blas-panama-2027/hero/hero-1.jpg",
    "heroImage": "/images/trips/san-blas-panama-2027/hero/hero-1.jpg",
    "heroImages": [
      "/images/trips/san-blas-panama-2027/hero/hero-1.jpg",
      "/images/trips/san-blas-panama-2027/hero/hero-2.jpg",
      "/images/trips/san-blas-panama-2027/hero/hero-3.jpg",
      "/images/trips/san-blas-panama-2027/hero/hero-4.jpg",
      "/images/trips/san-blas-panama-2027/hero/hero-5.jpg",
      "/images/trips/san-blas-panama-2027/hero/hero-6.jpg"
    ],
    "dates": "13 a 16 de fevereiro de 2027",
    "dateForSort": "2027-02-13",
    "dateForSortEnd": "2027-02-16",
    "duration": "4 dias · 3 noites",
    "priceDisplay": "R$ 8.700",
    "priceValue": 8700,
    "national": false,
    "priceInstallments": "via Pix: sinal de R$ 600 + 3 parcelas de R$ 2.700",
    "agency": "",
    "urgentBadge": "6 vagas",
    "tagline": "3 dias de ilha em ilha no arquipélago de San Blas, morando num veleiro e acordando numa ilha diferente",
    "description": "girls trip a bordo do veleiro Shakira, no arquipélago de San Blas (Guna Yala), no Panamá: água cristalina, snorkel, kayak, sunset no deck e nenhuma mala pra desfazer. 3 noites a bordo, saída e chegada em Panama City. são só 6 vagas.",
    "whatsappMessage": "Oi Julia! Acabei de ler o material sobre a viagem a San Blas, Panamá (13 a 16 de fevereiro de 2027) e quero garantir minha vaga :)",
    "paymentMethods": [
      "Pix"
    ],
    "included": [
      "3 noites a bordo do veleiro Shakira, em cabine compartilhada",
      "3 refeições por dia, água, chá e café",
      "equipamento de snorkel, kayak ou linha de pesca (depende do barco)",
      "dinghy com motor para as visitas às ilhas",
      "transfer Panama City ⇄ San Blas (jipe + lancha), ida e volta",
      "taxa de entrada Guna Yala (US$ 20)",
      "2 hosts (Julia Paraizo e Grazi Azevedo) acompanhando o grupo"
    ],
    "notIncluded": [
      "passagens aéreas até Panama City",
      "hospedagem em Panama City (a saída é de madrugada, então vale dormir lá na noite anterior)",
      "bebidas alcoólicas, snacks e mixers (leve de Panama City)",
      "dieta especial: US$ 25 por pessoa (vegana, vegetariana, pescetariana ou sem glúten)",
      "gorjeta para a tripulação (opcional)",
      "seguro viagem (obrigatório)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "sábado, 13/fev — panama city → san blas",
        "description": "saída de Panama City entre 5h e 6h da manhã, de jipe 4x4 + lancha (cerca de 4h). embarque, conhecer o capitão e a tripulação, primeira ilha, primeiro mergulho e pôr do sol no deck."
      },
      {
        "day": 2,
        "title": "domingo, 14/fev — ilha em ilha",
        "description": "você visita um grupo diferente de ilhas por dia. não dá pra garantir a rota exata, porque depende do clima e de outros barcos, mas você vai passar por algumas destas: Lemon Cays, Chichime, Banedup, Cambombia, Green Island, Ogopsibudup, Ogopukib, Nuinudup e Gaigirgordup."
      },
      {
        "day": 3,
        "title": "segunda, 15/fev — mais ilhas",
        "description": "mais um dia em outro grupo de ilhas: snorkel, kayak, vôlei na areia ou só relaxar na areia ou no barco."
      },
      {
        "day": 4,
        "title": "terça, 16/fev — volta pra panama city",
        "description": "último café da manhã a bordo e volta pra Panama City, com chegada por volta das 12h."
      }
    ],
    "accommodation": "o barco: Shakira, um monohull (ketch) de 56 pés, pra até 8 passageiros. são 1 cabine dupla privativa com banheiro ensuite + 2 cabines triplas (cada uma com cama de casal + beliche de solteiro), 2 banheiros compartilhados, Starlink a bordo, kayak e equipamento de snorkel e de pesca.",
    "accommodationImages": [
      "/images/trips/san-blas-panama-2027/barco/1.jpg",
      "/images/trips/san-blas-panama-2027/barco/2.jpg",
      "/images/trips/san-blas-panama-2027/barco/3.jpg",
      "/images/trips/san-blas-panama-2027/barco/4.jpg",
      "/images/trips/san-blas-panama-2027/barco/5.jpg",
      "/images/trips/san-blas-panama-2027/barco/6.jpg",
      "/images/trips/san-blas-panama-2027/barco/7.jpg",
      "/images/trips/san-blas-panama-2027/barco/8.jpg"
    ],
    "forWhom": [],
    "faqs": [
      {
        "question": "como funciona o pagamento?",
        "answer": "R$ 8.700 por pessoa, via Pix.\n(equivale a US$ 1.500, já com os custos de conversão)\n\n1. sinal na reserva: R$ 600 (não reembolsável)\n2. até 15/12/2026: R$ 2.700\n3. até 15/01/2027: R$ 2.700\n4. até 05/02/2027: R$ 2.700\n\npra reservar, me envie uma cópia do passaporte e pague o sinal. a vaga só está confirmada com os dois."
      },
      {
        "question": "como funciona a saída e a chegada?",
        "answer": "a saída e a chegada são em Panama City. o transfer sai de madrugada, entre 5h e 6h, de jipe 4x4 + lancha (cerca de 4h), e a volta chega por volta das 12h do último dia. como a saída é muito cedo, vale dormir em Panama City na noite anterior."
      },
      {
        "question": "tem limite de bagagem?",
        "answer": "sim, 15 kg por pessoa no transfer."
      },
      {
        "question": "preciso levar dinheiro?",
        "answer": "sim. não há caixa eletrônico nem casa de câmbio em San Blas, então leve algum dinheiro em dólar, em notas pequenas, pra gastos extras (bebidas, gorjeta, lembranças)."
      },
      {
        "question": "a Julia estará presente nessa viagem?",
        "answer": "sim! eu e a Grazi Azevedo (@graziaazevedoo) somos as hosts e acompanhamos o grupo do início ao fim, em todas as etapas da viagem — tirando o tempo livre, claro :) e estaremos sempre disponíveis pra qualquer dúvida que surgir, antes ou durante a viagem 💛"
      },
      {
        "question": "a viagem é só para mulheres?",
        "answer": "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres."
      },
      {
        "question": "tem seguro viagem?",
        "answer": "o seguro viagem é obrigatório e não está incluso."
      }
    ]
  },
  {
    "slug": "kite-trip-prea-2027",
    "title": "Kite Trip Preá",
    "destination": "Praia do Preá, Ceará",
    "cardImage": "/images/trips/kite-trip-prea-2027/hero/hero-1.jpg",
    "heroImage": "/images/trips/kite-trip-prea-2027/hero/hero-1.jpg",
    "heroImages": [
      "/images/trips/kite-trip-prea-2027/hero/hero-1.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-2.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-3.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-4.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-5.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-6.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-7.jpg",
      "/images/trips/kite-trip-prea-2027/hero/hero-8.jpg"
    ],
    "dates": "10 a 15 de junho de 2027",
    "dateForSort": "2027-06-10",
    "dateForSortEnd": "2027-06-15",
    "duration": "6 dias · 5 noites",
    "priceDisplay": "R$ 8.000",
    "priceValue": 8000,
    "national": true,
    "priceInstallments": "no cartão, em até 6x sem juros · no pix à vista, até 5% de desconto",
    "agency": "",
    "urgentBadge": "7 vagas",
    "tagline": "aprenda kitesurf no paraíso do Ceará, com aulas todas as tardes e bangalô pé na areia",
    "description": "5 noites na Praia do Preá, a 12 km de Jericoacoara, com aulas de kitesurf todas as tardes, bangalô pé na areia de frente pro mar e um grupo só de meninas. a viagem é pra quem sempre quis aprender kite e quer fazer isso do jeito certo: aulas semi-particulares, hospedagem de charme e tudo organizado do começo ao fim. não precisa ter experiência nenhuma. são só 7 vagas.",
    "whatsappMessage": "Oi Julia! Acabei de ler o material sobre a Kite Trip Preá (10 a 15 de junho de 2027) e quero garantir minha vaga :)",
    "paymentMethods": [
      "cartão de crédito",
      "pix"
    ],
    "included": [
      "5 noites no bangalô Praia do Rancho do Peixe, de frente pro mar, em quarto quádruplo",
      "café da manhã todos os dias",
      "4 almoços no restaurante do Rancho do Peixe",
      "jantar de boas-vindas na pizzaria do Rancho (com 1 bebida não alcoólica)",
      "jantar de encerramento na Vila Kalango (com 1 bebida não alcoólica)",
      "4 aulas de kitesurf de 2 horas, semi-particulares, com equipamento",
      "transfer em grupo aeroporto de Jericoacoara ⇄ Preá, ida e volta",
      "taxas de serviço e ISS",
      "host acompanhando o grupo durante toda a viagem"
    ],
    "notIncluded": [
      "passagem aérea",
      "jantares das noites livres",
      "bebidas além das inclusas",
      "passeios e atividades extras",
      "seguro viagem",
      "gastos pessoais"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "quinta, 10/jun — chegada",
        "description": "chegada no aeroporto de Jericoacoara, transfer em grupo e check-in no Rancho do Peixe. jantar de boas-vindas na pizzaria do Rancho."
      },
      {
        "day": 2,
        "title": "sexta, 11/jun — aula de kite 1",
        "description": "café da manhã, almoço no Rancho do Peixe e a primeira aula de kite à tarde. noite livre."
      },
      {
        "day": 3,
        "title": "sábado, 12/jun — aula de kite 2",
        "description": "café da manhã, almoço no Rancho do Peixe e a segunda aula de kite à tarde. noite livre."
      },
      {
        "day": 4,
        "title": "domingo, 13/jun — aula de kite 3",
        "description": "café da manhã, almoço no Rancho do Peixe e a terceira aula de kite à tarde. noite livre."
      },
      {
        "day": 5,
        "title": "segunda, 14/jun — aula de kite 4",
        "description": "café da manhã, almoço no Rancho do Peixe e a quarta aula de kite à tarde. à noite, jantar de encerramento na Vila Kalango."
      },
      {
        "day": 6,
        "title": "terça, 15/jun — volta",
        "description": "café da manhã e check-out. tempo livre e transfer em grupo para o aeroporto."
      }
    ],
    "accommodation": "o Rancho do Peixe é uma pousada pé na areia na Praia do Preá, numa área quase deserta da costa, dentro de uma fazenda de coqueiros. são só 26 bangalôs feitos com madeira de reflorestamento e telhado de palha de carnaúba, com piscina de 25 metros, deck na praia com bar e pizzaria, e spa. a gente fica no bangalô Praia, na beira da areia e de frente pro mar, num deck suspenso: dá pra dormir ouvindo as ondas e acordar com o sol nascendo. são 80 m² pra até 4 pessoas, com 1 cama king + 2 camas de solteiro, frigobar, ventilador de teto, ducha quente, Wi-Fi e deck privativo de frente pro mar. sem TV, pra desconectar de verdade. café da manhã todos os dias.",
    "accommodationImages": [
      "/images/trips/kite-trip-prea-2027/pousada/1.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/2.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/3.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/4.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/5.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/6.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/7.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/8.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/9.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/10.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/11.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/12.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/13.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/14.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/15.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/16.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/17.jpg",
      "/images/trips/kite-trip-prea-2027/pousada/18.jpg"
    ],
    "forWhom": [],
    "faqs": [
      {
        "question": "como são as aulas de kitesurf?",
        "answer": "são 4 aulas de 2 horas (8 horas no total), uma por tarde, com a escola especializada que funciona dentro do próprio Rancho. as aulas são semi-particulares: 1 instrutor para cada 2 alunas, o que faz você evoluir bem mais rápido que em aula de grupo. o equipamento (kite, prancha, trapézio e colete) está incluso, e a escola fica no Rancho, é só descer pra areia. a gente começa do zero: segurança e controle do kite na areia, depois body drag na água e as primeiras tentativas em cima da prancha."
      },
      {
        "question": "preciso saber kitesurf?",
        "answer": "não. as aulas são pra iniciantes e começam do zero."
      },
      {
        "question": "posso ir sozinha?",
        "answer": "pode, a maioria vai. você divide o bangalô com outras meninas do grupo e eu fico com vocês durante toda a viagem."
      },
      {
        "question": "como funciona o quarto?",
        "answer": "são 4 meninas por bangalô, com 1 cama king e 2 de solteiro. a divisão é combinada antes da viagem."
      },
      {
        "question": "e se não tiver vento?",
        "answer": "junho é o começo da temporada de vento no Ceará. se alguma aula não puder acontecer, ela é remarcada dentro da viagem."
      },
      {
        "question": "preciso estar em forma?",
        "answer": "não precisa ser atleta, mas ajuda ter uma condição física básica e se sentir à vontade no mar."
      },
      {
        "question": "como chego lá e quais os horários do transfer?",
        "answer": "o aeroporto é o de Jericoacoara (JJD), em Cruz (CE), a mais ou menos 1 hora do Rancho. tem voo saindo de São Paulo, Rio e outras capitais, direto ou com conexão.\n\no transfer em grupo sai em horário fixo:\n- ida: voo chegando em JJD até 14h do dia 10/06\n- volta: voo saindo de JJD depois das 14h do dia 15/06\n\nantes de comprar a passagem, fala comigo pra confirmar os horários. quem chegar ou sair fora desses horários paga o próprio transfer, e eu ajudo a organizar. quem não usar o transfer do grupo não tem desconto no pacote."
      },
      {
        "question": "o que fazer nas noites livres?",
        "answer": "dá pra jantar no Rancho, ver o pôr do sol na praia ou ir até Jeri, que fica a uns 25 minutos."
      },
      {
        "question": "como funciona o pagamento e o cancelamento?",
        "answer": "R$ 8.000 por pessoa, em quarto quádruplo.\n\n- cartão: em até 6x sem juros\n- pix à vista: até 5% de desconto\n\ncancelamento sem multa até 45 dias antes do check-in (até 26/04/2027).\n\npra garantir sua vaga, me chama no direct do @juliaparaizo.travel ou no WhatsApp."
      },
      {
        "question": "o que levar?",
        "answer": "- roupa de banho e protetor solar\n- roupa leve e uma blusa pro vento\n- seguro viagem\n- dinheiro pros extras e noites livres"
      },
      {
        "question": "a viagem é só para mulheres?",
        "answer": "sim, todas as experiências da Julia Paraizo são exclusivas para mulheres."
      },
      {
        "question": "tem seguro viagem?",
        "answer": "o seguro viagem é obrigatório e não está incluso."
      }
    ]
  },
  {
    "slug": "carnaval-corumbau-2027",
    "title": "Carnaval em Corumbau",
    "destination": "Corumbau, Bahia",
    "cardImage": "/images/trips/carnaval-corumbau-2027/hero/hero-1.jpg",
    "heroImage": "/images/trips/carnaval-corumbau-2027/hero/hero-1.jpg",
    "heroImages": [
      "/images/trips/carnaval-corumbau-2027/hero/hero-1.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-2.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-3.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-4.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-5.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-6.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-7.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-8.jpg",
      "/images/trips/carnaval-corumbau-2027/hero/hero-9.jpg"
    ],
    "dates": "5 a 10 de fevereiro de 2027",
    "dateForSort": "2027-02-05",
    "dateForSortEnd": "2027-02-10",
    "duration": "6 dias · 5 noites",
    "priceDisplay": "R$ 6.000",
    "priceValue": 6000,
    "national": true,
    "priceInstallments": "via Pix, sem parcelamento: 50% na reserva e 50% até o check-in",
    "agency": "",
    "urgentBadge": "8 vagas",
    "holiday": true,
    "tagline": "girls trip de carnaval no paraíso escondido da Bahia, numa pousada boutique a poucos metros da praia",
    "description": "cinco noites numa pousada boutique, mergulho nos recifes, Caraíva, aldeia indígena e praias desertas. um carnaval sem multidão, com tudo organizado pra você só aproveitar.\n\nCorumbau é uma vila de pescadores no sul da Bahia, entre Caraíva e Cumuruxatiba. tem mar calmo, recifes de corais e uma ponta de areia que entra no oceano. quase não tem trânsito, não tem prédio e não tem bloco lotado. você chega em Porto Seguro e a gente cuida do resto, da lancha até Corumbau ao último passeio.\n\npra quem é: mulheres que querem descansar no carnaval sem abrir mão de aventura, quem quer conhecer gente nova ou vai viajar sozinha e prefere ir em grupo. são só 8 vagas, com Julia e Grazi Azevedo (@graziaazevedoo) como hosts.",
    "whatsappMessage": "Oi Julia! Acabei de ler o material sobre o Carnaval em Corumbau (5 a 10 de fevereiro de 2027) e quero garantir minha vaga :)",
    "paymentMethods": [
      "Pix"
    ],
    "included": [
      "5 noites na Villa Itohã, em casa privativa com quarto compartilhado",
      "café da manhã todos os dias",
      "lancha Porto Seguro → Corumbau → Porto Seguro (ida e volta)",
      "recepção com drink de boas-vindas",
      "passeio de barco aos recifes com snorkel",
      "travessia do Rio Corumbau, buggy e taxa de entrada na Reserva Indígena Porto do Boi",
      "passeio a Caraíva",
      "transfer, travessia de lancha do Rio Cahy e passeio na Barra do Cahy",
      "transfers de ida e volta pra Ponta do Corumbau nos dias 1 e 5",
      "acompanhamento das hosts (Julia e Grazi) durante toda a viagem"
    ],
    "notIncluded": [
      "passagem aérea ou transporte até Porto Seguro",
      "almoços e jantares, inclusive o jantar de confraternização",
      "bebidas e gastos pessoais",
      "seguro viagem (recomendado)",
      "qualquer item que não esteja na lista de inclusos"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "sexta, 5/fev — chegada e boas-vindas",
        "description": "encontro em Porto Seguro e travessia de lancha até Corumbau, com vista do litoral pelo mar. recepção especial na Villa Itohã com drink de boas-vindas, caminhada pela praia e pôr do sol na Ponta do Corumbau (transfer incluso). à noite, jantar de confraternização com gastronomia baiana (consumo por conta de cada uma)."
      },
      {
        "day": 2,
        "title": "sábado, 6/fev — mergulho nos recifes",
        "description": "passeio de barco até os recifes de corais, snorkel pra ver peixes e vida marinha de pertinho e paradas pra banho e contemplação. almoço com frutos do mar (por conta de cada uma) e tarde livre na Ponta do Corumbau. o passeio depende da maré, do vento e das condições do mar; se precisar, a gente troca o dia."
      },
      {
        "day": 3,
        "title": "domingo, 7/fev — aldeia indígena e Caraíva",
        "description": "travessia do Rio Corumbau e passeio de buggy até a Aldeia Indígena Porto do Boi, com entrada na reserva inclusa. chegada em Caraíva: ruas de areia, lojinhas e o charme da vila. almoço regional (por conta de cada uma), banho de rio e praia, final de tarde em Caraíva e retorno à Villa Itohã."
      },
      {
        "day": 4,
        "title": "segunda, 8/fev — Barra do Cahy",
        "description": "transfer até a região do Cahy e travessia do rio de lancha. passeio de buggy ou quadriciclo por praias mais reservadas e visita à Barra do Cahy, conforme as condições de acesso. almoço por conta de cada uma e retorno à Villa Itohã."
      },
      {
        "day": 5,
        "title": "terça, 9/fev — dia de praia",
        "description": "dia livre na Ponta do Corumbau, com transfer de ida e volta incluso. última noite juntas na pousada."
      },
      {
        "day": 6,
        "title": "quarta, 10/fev — retorno",
        "description": "café da manhã, despedida e lancha de volta pra Porto Seguro."
      }
    ],
    "accommodation": "a gente fica na Villa Itohã (@villaitoha), uma pousada boutique no centrinho de Corumbau, a poucos metros da praia. o grupo tem uma casa privativa só pra nós, com 2 suítes e 1 quarto (quartos compartilhados entre as meninas do grupo) e área privativa com churrasqueira. na área comum da pousada tem piscina, pergolado e espaços de descanso. o café da manhã especial é servido todos os dias, e a pousada tem gerador próprio de energia, então não tem susto com falta de luz.",
    "accommodationImages": [
      "/images/trips/carnaval-corumbau-2027/pousada/1.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/2.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/3.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/4.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/5.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/6.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/7.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/8.jpg",
      "/images/trips/carnaval-corumbau-2027/pousada/9.jpg"
    ],
    "forWhom": [],
    "faqs": [
      {
        "question": "como funciona o pagamento?",
        "answer": "R$ 6.000 por pessoa, só via Pix.\n\n- 50% na reserva, pra garantir a vaga\n- 50% até o check-in\n\ncada participante assina um contrato individual. a gente manda o contrato e os dados do Pix, e a vaga fica garantida assim que o sinal de 50% for pago."
      },
      {
        "question": "dá pra parcelar?",
        "answer": "não. o pagamento é só por Pix: 50% pra garantir a vaga e 50% até o check-in."
      },
      {
        "question": "posso ir sozinha?",
        "answer": "pode, e a maioria das meninas vai assim! o grupo é pequeno justamente pra todo mundo se conhecer."
      },
      {
        "question": "vou dividir quarto?",
        "answer": "vai. a casa tem 2 suítes e 1 quarto pras 8 meninas, então os quartos são compartilhados. se quiser dividir com uma amiga, avisa na reserva."
      },
      {
        "question": "como chego em Porto Seguro?",
        "answer": "a passagem até Porto Seguro é por sua conta. antes de comprar, alinha o horário com a gente pra encaixar na lancha do grupo."
      },
      {
        "question": "preciso levar dinheiro pras refeições?",
        "answer": "o café da manhã está incluso. almoços, jantares e bebidas ficam por sua conta."
      },
      {
        "question": "e se o tempo não ajudar?",
        "answer": "os passeios de mar dependem da maré e do vento. se precisar, a gente reorganiza a ordem dos dias."
      },
      {
        "question": "Corumbau tem festa de carnaval?",
        "answer": "não é um carnaval de bloco. a ideia é curtir o feriado com mar, natureza e o grupo, longe da multidão."
      },
      {
        "question": "quem vai com a gente?",
        "answer": "a viagem é guiada por Julia e Grazi, que vão com o grupo do primeiro ao último dia. elas cuidam da logística, dos horários e de qualquer imprevisto, pra você só aproveitar."
      },
      {
        "question": "a viagem é só para mulheres?",
        "answer": "sim, a viagem é só para mulheres."
      }
    ]
  }
];

export const tripsSorted = trips
  .filter((t) => !t.hidden)
  .sort((a, b) => a.dateForSort.localeCompare(b.dateForSort));
