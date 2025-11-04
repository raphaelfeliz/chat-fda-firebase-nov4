import type { Product, ProductFacet, FAQ } from './types';

export const productCatalog: Product[] = [
  {
    "id": "J-COR-VIDRO-PERS-MOT-001",
    "name": "Janela de Correr (2 folhas) com Persiana Motorizada",
    "description": "Janela de Correr com 2 folhas, com persiana integrada e motorizada. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_2folhas_persiana-integrada_motorizada.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "2-folhas",
      "persiana": "sim-motorizada",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-de-correr-2-folhas-com-persiana-integrada-motorizada-30.php"
  },
  {
    "id": "J-COR-VIDRO-PERS-MAN-002",
    "name": "Janela de Correr (2 folhas) com Persiana Manual",
    "description": "Janela de Correr com 2 folhas, com persiana integrada e acionamento manual. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_2folhas_persiana_manual.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "2-folhas",
      "persiana": "sim-manual",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-de-correr-2-folhas-com-persiana-integrada-manual-18.php"
  },
  {
    "id": "J-COR-VIDRO-003",
    "name": "Janela de Correr (2 folhas)",
    "description": "Janela de Correr com 2 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_2folhas_manual.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-de-correr-2-folhas-com-vidro-temperado-6mm-6.php"
  },
  {
    "id": "J-COR-VIDRO-004",
    "name": "Janela de Correr (3 folhas)",
    "description": "Janela de Correr com 3 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_3folhas_manual.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "3-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-de-correr-3-folhas-com-vidro-temperado-6mm-37.php"
  },
  {
    "id": "J-COR-VIDRO-005",
    "name": "Janela de Correr (4 folhas)",
    "description": "Janela de Correr com 4 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_4folhas_manual.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "4-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-de-correr-4-folhas-com-vidro-temperado-6mm-14.php"
  },
  {
    "id": "J-COR-VIDRO-VEN-006",
    "name": "Janela de Correr (3 folhas) com Veneziana",
    "description": "Janela de Correr com 3 folhas. Feita de vidro e veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_2folhas_veneziana.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "3-folhas",
      "persiana": "nao",
      "material": "vidro-veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-veneziana-3-folhas-com-vidro-temperado-6mm--17.php"
  },
  {
    "id": "J-COR-VIDRO-VEN-007",
    "name": "Janela de Correr (6 folhas) com Veneziana",
    "description": "Janela de Correr com 6 folhas. Feita de vidro e veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_de_correr_6folhas_veneziana.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "janela-correr",
      "folhas": "6-folhas",
      "persiana": "nao",
      "material": "vidro-veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-de-correr-6-folhas-veneziana-veneziana-vidro.php"
  },
  {
    "id": "J-MAX-VIDRO-008",
    "name": "Janela Maxim-ar (1 folha)",
    "description": "Janela Maxim-ar com 1 folha. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_maximar_1modulo.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "maxim-ar",
      "folhas": "1-folha",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-maxim-ar-com-1-modulo-com-vidro-13.php"
  },
  {
    "id": "J-MAX-VIDRO-009",
    "name": "Janela Maxim-ar (2 folhas)",
    "description": "Janela Maxim-ar com 2 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_maximar_2modulos.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "maxim-ar",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-maxim-ar-2-modulos-com-vidro-9.php"
  },
  {
    "id": "J-MAX-VIDRO-010",
    "name": "Janela Maxim-ar (3 folhas)",
    "description": "Janela Maxim-ar com 3 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/janela_maximar_3modulos.webp"
    ],
    "attributes": {
      "categoria": "janela",
      "sistema": "maxim-ar",
      "folhas": "3-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/janelasa/janela-maxim-ar-com-3-modulos-simetricos-com-vidro-46.php"
  },
  {
    "id": "P-COR-VIDRO-PERS-MOT-011",
    "name": "Porta de Correr (2 folhas) com Persiana Motorizada",
    "description": "Porta de Correr com 2 folhas, com persiana integrada e motorizada. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_2folhas_persiana_integrada_motorizada.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "2-folhas",
      "persiana": "sim-motorizada",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-correr-2-folhas-com-persiana-integrada-motorizada-32.php"
  },
  {
    "id": "P-COR-VIDRO-PERS-MAN-012",
    "name": "Porta de Correr (2 folhas) com Persiana Manual",
    "description": "Porta de Correr com 2 folhas, com persiana integrada e acionamento manual. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_2folhas_persiana_integrada_manual.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "2-folhas",
      "persiana": "sim-manual",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-correr-2-folhas-com-persiana-integrada-manual-29.php"
  },
  {
    "id": "P-COR-VIDRO-013",
    "name": "Porta de Correr (2 folhas)",
    "description": "Porta de Correr com 2 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_2folhas_manual.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-correr-2-folhas-com-vidro-temperado-6mm--27.php"
  },
  {
    "id": "P-COR-VIDRO-014",
    "name": "Porta de Correr (3 folhas)",
    "description": "Porta de Correr com 3 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_3folhas_manual.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "3-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-correr-3-folhas-sequenciais-com-vidro-temperado-6mm--33.php"
  },
  {
    "id": "P-COR-VIDRO-015",
    "name": "Porta de Correr (4 folhas)",
    "description": "Porta de Correr com 4 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_4folhas_manual.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "4-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-correr-4-folhas-com-vidro-temperado-6mm-38.php"
  },
  {
    "id": "P-COR-VIDRO-VEN-016",
    "name": "Porta de Correr (3 folhas) com Veneziana",
    "description": "Porta de Correr com 3 folhas. Feita de vidro e veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_2folhas_veneziana.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "3-folhas",
      "persiana": "nao",
      "material": "vidro-veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-veneziana-de-correr-3-folhas-2-venezianas-e-1-com-vidro-temperado-6mm--31.php"
  },
  {
    "id": "P-COR-VIDRO-VEN-017",
    "name": "Porta de Correr (6 folhas) com Veneziana",
    "description": "Porta de Correr com 6 folhas. Feita de vidro e veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_correr_6folhas_veneziana.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "porta-correr",
      "folhas": "6-folhas",
      "persiana": "nao",
      "material": "vidro-veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-6-folhas-sendo-2-venezianas-cegas-2-venezianas-perfuradas-e-2-com-vidro-temperado-6mm--45.php"
  },
  {
    "id": "P-GIR-LAM-018",
    "name": "Porta de Giro (1 folha) de Lambris",
    "description": "Porta de Giro com 1 folha. Feita de lambri.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_1folha_lambris.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "1-folha",
      "persiana": "nao",
      "material": "lambri"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-1-folha-com-lambris-horizontais-34.php"
  },
  {
    "id": "P-GIR-LAM-019",
    "name": "Porta de Giro (2 folhas) de Lambris",
    "description": "Porta de Giro com 2 folhas. Feita de lambri.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_2folhas_lambris.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "lambri"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-2-folhas-em-lambris-horizontais-40.php"
  },
  {
    "id": "P-GIR-VEN-020",
    "name": "Porta de Giro (1 folha) com Veneziana",
    "description": "Porta de Giro com 1 folha. Feita de veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_1folha_veneziana.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "1-folha",
      "persiana": "nao",
      "material": "veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-1-folha-veneziana-8.php"
  },
  {
    "id": "P-GIR-VEN-021",
    "name": "Porta de Giro (2 folhas) com Veneziana",
    "description": "Porta de Giro com 2 folhas. Feita de veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_2folhas_veneziana.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-2-folhas-veneziana-20.php"
  },
  {
    "id": "P-GIR-VIDRO-022",
    "name": "Porta de Giro (1 folha) de Vidro",
    "description": "Porta de Giro com 1 folha. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_1folha_vidro.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "1-folha",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-1-folha-com-vidro-temperado-6mm-10.php"
  },
  {
    "id": "P-GIR-VIDRO-023",
    "name": "Porta de Giro (2 folhas) de Vidro",
    "description": "Porta de Giro com 2 folhas. Feita de vidro.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_2folhas_vidro.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "vidro"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-2-folhas-com-vidro-temperado-6mm-23.php"
  },
  {
    "id": "P-GIR-MVL-024",
    "name": "Porta de Giro (1 folha) Metade Lambris, Metade Vidro",
    "description": "Porta de Giro com 1 folha. Feita de vidro e lambri.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_1folha_metade_lambris.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "1-folha",
      "persiana": "nao",
      "material": "vidro-lambri"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-metade-lambris-horizontais-e-metade-com-vidro-temperado-6mm-1-folha-36.php"
  },
  {
    "id": "P-GIR-MVL-025",
    "name": "Porta de Giro (2 folhas) Metade Lambris, Metade Vidro",
    "description": "Porta de Giro com 2 folhas. Feita de vidro e lambri.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_2folhas_metade_lambris.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "vidro-lambri"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-2-folhas-metade-em-lambris-horizontais-e-metade-com-vidro-temperado-6mm--39.php"
  },
  {
    "id": "P-GIR-MVV-026",
    "name": "Porta de Giro (1 folha) Metade Veneziana, Metade Vidro",
    "description": "Porta de Giro com 1 folha. Feita de vidro e veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_1folha_metade_veneziana.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "1-folha",
      "persiana": "nao",
      "material": "vidro-veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-metade-veneziana-e-metade-vidro-temperado-6mm--11.php"
  },
  {
    "id": "P-GIR-MVV-027",
    "name": "Porta de Giro (2 folhas) Metade Veneziana, Metade Vidro",
    "description": "Porta de Giro com 2 folhas. Feita de vidro e veneziana.",
    "images": [
      "https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/porta_de_giro_2folhas_metade_veneziana.webp"
    ],
    "attributes": {
      "categoria": "porta",
      "sistema": "giro",
      "folhas": "2-folhas",
      "persiana": "nao",
      "material": "vidro-veneziana"
    },
    "whatsappUrl": "https://wa.me/5511999999999",
    "productUrl": "https://fabricadoaluminio.com.br/produto/portas/porta-de-giro-2-folhas-metade-veneziana-e-metade-com-vidro-temperado-6mm-22.php"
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
      { value: "giro", label: "De Giro", description: "Porta tradicional de abrir." }
    ]
  },
  {
    id: "folhas",
    attribute: "folhas",
    question: "Com quantas folhas (partes)?",
    options: [
      { value: "1-folha", label: "1 Folha", description: "Uma única parte." },
      { value: "2-folhas", label: "2 Folhas", description: "Duas partes, ideal para vãos menores." },
      { value: "3-folhas", label: "3 Folhas", description: "Três partes, permitindo 2/3 de abertura." },
      { value: "4-folhas", label: "4 Folhas", description: "Quatro partes, para vãos maiores." },
      { value: "6-folhas", label: "6 Folhas", description: "Seis partes, para vãos muito grandes." }
    ]
  },
  {
    id: "persiana",
    attribute: "persiana",
    question: "Deseja com persiana integrada?",
    options: [
      { value: "nao", label: "Não", description: "Produto apenas com vidro ou outro material." },
      { value: "sim-manual", label: "Sim, Manual", description: "Com persiana de enrolar blackout de acionamento manual." },
      { value: "sim-motorizada", label: "Sim, Motorizada", description: "Com persiana blackout acionada por controle remoto." }
    ]
  },
  {
    id: "material",
    attribute: "material",
    question: "Qual material de preenchimento?",
    options: [
        { value: "vidro", label: "Vidro", description: "Totalmente em vidro." },
        { value: "veneziana", label: "Veneziana", description: "Lâminas que permitem ventilação." },
        { value: "lambri", label: "Lambri", description: "Placas de alumínio horizontais, totalmente fechado." },
        { value: "vidro-veneziana", label: "Vidro e Veneziana", description: "Folhas de vidro e folhas de veneziana." },
        { value: "vidro-lambri", label: "Vidro e Lambri", description: "Metade vidro, metade lambri." }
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
