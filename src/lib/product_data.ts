import type { Product, ProductFacet, FAQ } from './types';

export const productCatalog: Product[] = [
  {
    id: "JCSL2",
    name: "Janela de Correr 2 Folhas (Linha Suprema)",
    description: "Uma janela de correr versátil e funcional, ideal para quartos e salas, oferecendo boa ventilação e luminosidade. Fabricada com alumínio de alta qualidade da linha Suprema.",
    images: ["/products/janela_correr_2_folhas.jpg", "/products/janela_correr_2_folhas_ambiente.jpg"],
    attributes: {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "2-folhas",
      "persiana": "nao",
      "grade": "sem-grade",
      "vidro": "liso-incolor"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/jcsl2"
  },
  {
    id: "JCSL4",
    name: "Janela de Correr 4 Folhas (Linha Suprema)",
    description: "Com quatro folhas móveis (duas fixas e duas móveis), esta janela permite uma abertura maior, maximizando a passagem de ar e a integração com áreas externas. Perfeita para salas de estar e varandas.",
    images: ["/products/janela_correr_4_folhas.jpg"],
    attributes: {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "4-folhas",
      "persiana": "nao",
      "grade": "sem-grade",
      "vidro": "liso-incolor"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/jcsl4"
  },
  {
    id: "JPIB3",
    name: "Janela Persiana Integrada Blackout 3 Folhas",
    description: "A solução completa para quartos. Combina uma janela de correr com uma persiana de enrolar embutida com efeito blackout, garantindo controle total da luminosidade e privacidade.",
    images: ["/products/janela_persiana_integrada.jpg"],
    attributes: {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "3-folhas",
      "persiana": "sim-manual",
      "grade": "sem-grade",
      "vidro": "liso-incolor"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/jpib3"
  },
  {
    id: "JPIM3",
    name: "Janela Persiana Integrada Motorizada 3 Folhas",
    description: "Máximo conforto e tecnologia. A persiana blackout é acionada por controle remoto, oferecendo praticidade e sofisticação para o seu quarto ou home cinema.",
    images: ["/products/janela_persiana_integrada_motorizada.jpg"],
    attributes: {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "3-folhas",
      "persiana": "sim-motorizada",
      "grade": "sem-grade",
      "vidro": "liso-incolor"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/jpim3"
  },
  {
    id: "JMA1",
    name: "Janela Maxim-Ar 1 Seção",
    description: "Ideal para banheiros, lavabos e cozinhas, a janela maxim-ar projeta a folha para fora, permitindo ventilação permanente mesmo em dias de chuva. Oferece segurança e privacidade.",
    images: ["/products/janela_maxim_ar.jpg"],
    attributes: {
      "categoria": "janela",
      "sistema": "maxim-ar",
      "folhas": "1-folha",
      "persiana": "nao",
      "grade": "sem-grade",
      "vidro": "mini-boreal"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/jma1"
  },
  {
    id: "PCSL3",
    name: "Porta de Correr 3 Folhas (Linha Suprema)",
    description: "Elegante e funcional, esta porta de correr é perfeita para acesso a varandas, jardins e áreas de serviço. Proporciona ampla abertura e excelente iluminação natural.",
    images: ["/products/porta_correr_3_folhas.jpg"],
    attributes: {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "3-folhas",
      "persiana": "nao",
      "grade": "sem-grade",
      "vidro": "liso-incolor"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/pcsl3"
  },
  {
    id: "PGL1",
    name: "Porta de Giro com Puxador (Linha 25)",
    description: "Uma porta de giro robusta e elegante, ideal para entradas sociais. O puxador em aço inox confere um design moderno e imponente. Abertura para um lado.",
    images: ["/products/porta_giro.jpg"],
    attributes: {
      "categoria": "porta",
      "sistema": "porta-giro",
      "folhas": "1-folha",
      "persiana": "nao",
      "grade": "sem-grade",
      "vidro": "nao-se-aplica"
    },
    whatsappUrl: "https://wa.me/5511999999999",
    productUrl: "https://www.fabricadoaluminio.com.br/produto/pgl1"
  }
];

export const facets: ProductFacet[] = [
  {
    id: "categoria",
    attribute: "categoria",
    question: "O que você procura?",
    options: [
      { value: "janela", label: "Janela", description: "Para quartos, salas, cozinhas e banheiros." },
      { value: "porta", label: "Porta", description: "Para entradas, salas, cozinhas e varandas." }
    ]
  },
  {
    id: "sistema",
    attribute: "sistema",
    question: "Qual sistema de abertura você prefere?",
    options: [
      { value: "janela-correr", label: "De Correr (Janela)", description: "Folhas que deslizam horizontalmente." },
      { value: "maxim-ar", label: "Maxim-Ar", description: "Abre para fora, ideal para banheiros." },
      { value: "porta-correr", label: "De Correr (Porta)", description: "Folhas que deslizam para acesso a áreas externas." },
      { value: "porta-giro", label: "De Giro", description: "Porta tradicional de abrir." }
    ]
  },
  {
    id: "folhas",
    attribute: "folhas",
    question: "Com quantas folhas (partes)?",
    options: [
      { value: "1-folha", label: "1 Folha", description: "Uma única parte, comum em portas de giro e maxim-ar." },
      { value: "2-folhas", label: "2 Folhas", description: "Duas partes, ideal para vãos menores." },
      { value: "3-folhas", label: "3 Folhas", description: "Duas partes móveis, permitindo 2/3 de abertura." },
      { value: "4-folhas", label: "4 Folhas", description: "Duas partes móveis centrais, para vãos maiores." }
    ]
  },
  {
    id: "persiana",
    attribute: "persiana",
    question: "Deseja com persiana integrada?",
    options: [
      { value: "nao", label: "Não", description: "Janela apenas com vidro." },
      { value: "sim-manual", label: "Sim, Manual", description: "Com persiana de enrolar blackout de acionamento manual." },
      { value: "sim-motorizada", label: "Sim, Motorizada", description: "Com persiana blackout acionada por controle remoto." }
    ]
  },
  {
    id: "vidro",
    attribute: "vidro",
    question: "Qual tipo de vidro?",
    options: [
        { value: "liso-incolor", label: "Liso Incolor", description: "Vidro transparente padrão." },
        { value: "mini-boreal", label: "Mini Boreal", description: "Vidro texturizado que oferece privacidade." },
        { value: "nao-se-aplica", label: "Não se aplica", description: "O produto não possui vidro." }
    ]
  }
];

export const faq: FAQ[] = [
    {
        q: "Quais são as formas de pagamento?",
        a: "Aceitamos diversas formas de pagamento, incluindo cartão de crédito em até 12x, boleto bancário, PIX e transferência. Entre em contato para condições especiais."
    },
    {
        q: "Vocês fazem instalação?",
        a: "Sim, oferecemos serviço completo de instalação com equipe especializada. O valor da instalação é calculado à parte, de acordo com o local e a complexidade do serviço."
    },
    {
        q: "Qual o prazo de entrega?",
        a: "O prazo de entrega varia de acordo com o produto e a sua localidade. Em média, nossos prazos são de 15 a 30 dias úteis. Você pode consultar o prazo exato ao negociar com um de nossos vendedores."
    },
    {
        q: "Os produtos têm garantia?",
        a: "Sim, todos os nossos produtos possuem garantia de 5 anos contra defeitos de fabricação no alumínio e 1 ano para vidros e acessórios."
    },
    {
        q: "Como faço para limpar minhas esquadrias de alumínio?",
        a: "A limpeza é simples. Utilize um pano macio ou esponja com água e sabão neutro. Evite produtos abrasivos, como palha de aço ou produtos químicos fortes, para não danificar o acabamento do alumínio."
    }
];
