import { Product, Category } from "./types";

export const categories: Category[] = [
  {
    id: "1",
    name: "CREATINA PREMIUM",
    image: "https://lojashopifyagesolutios.vercel.app/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0617%2F2311%2F5591%2Ffiles%2Fcategoria-produto_1.png%3Fv%3D1766156750&w=1200&q=75",
    slug: "creatina"
  },
  {
    id: "2",
    name: "COLÁGENO",
    image: "https://lojashopifyagesolutios.vercel.app/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0617%2F2311%2F5591%2Ffiles%2Fcategoria-produto.png%3Fv%3D1766156750&w=1200&q=75",
    slug: "colageno"
  },
  {
    id: "3",
    name: "CELULI BURN",
    image: "https://lojashopifyagesolutios.vercel.app/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0617%2F2311%2F5591%2Ffiles%2Fcategoria-produto_3.png%3Fv%3D1766164219&w=1200&q=75",
    slug: "celluli"
  },
  {
    id: "4",
    name: "COENZIMA Q10",
    image: "https://lojashopifyagesolutios.vercel.app/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0617%2F2311%2F5591%2Ffiles%2Fvitamianas.png%3Fv%3D1766163701&w=1200&q=75",
    slug: "coenzima"
  },
  {
    id: "5",
    name: "KITS PROMOCIONAIS",
    image: "https://lojashopifyagesolutios.vercel.app/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0617%2F2311%2F5591%2Ffiles%2Fimagem-categoria-todos-produtos.jpg%3Fv%3D1766444776&w=1200&q=75",
    slug: "kits-promocionais"
  },
  {
    id: "6",
    name: "ÔMEGA 3",
    image: "https://lojashopifyagesolutios.vercel.app/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0617%2F2311%2F5591%2Ffiles%2Fcategoria-produto_2.png%3Fv%3D1766156750&w=1200&q=75",
    slug: "omega-3"
  }
];

export const collagenProductDetail = {
  id: "col-detail-1",
  name: "Colágeno com Ácido Hialurônico",
  tagline: "Renove sua pele com o Colágeno mais eficaz do Brasil!",
  description: "TENHA UMA PELE MAIS JOVEM, SEM RUGAS E SEM LINHA DE EXPRESSÃO! RENOVE SUA PELE COM O COLÁGENO MAIS EFICAZ DO BRASIL!",
  price: 89.90,
  originalPrice: 119.90,
  installments: "ou 12x sem juros de R$ 7,49",
  images: [
    "https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-img-sessao-galeria-unit-2.jpg?v=1768836388",
    "https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-img-sessao-galeria-unit-4.png?v=1768836388",
    "https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-img-sessao-galeria-unit-7.jpg?v=1768836388",
    "https://renovabe.com.br/cdn/shop/files/galeria-colageno-verisol-cramberry-03.jpg?v=1768422188"
  ],
  flavors: ["Cranberry", "Limão"],
  benefits: [
    {
      title: "Ácido hialurônico 50mg",
      description: "Contribui para a elasticidade e resistência da pele, para a saúde das unhas e cabelos e é responsável por constituir as fibras que sustentam os tecidos do corpo - como ossos, muscles, tendões e articulações."
    },
    {
      title: "PROTEINA 10g",
      description: "Proteínas são componentes essenciais para as células e estão presentes em quase todas as funções fisiológicas do nosso corpo. As proteínas são capazes de regenerar tecidos, além de desempenhar um papel muito importante no sistema imunológico."
    },
    {
      title: "Vitamina B6, C e E",
      description: "É um antioxidante forte e eficaz que beneficia a luminosidade da pele, deixando-a mais viçosa, bonita e com aparência saudável."
    },
    {
      title: "Zinco",
      description: "O zinco atua como um antioxidante fundamental para o sistema de defesa da pele; protege as células produtoras de colágeno e as gorduras da pele."
    }
  ],
  usage: "Você vai precisar de apenas 1 Scoop por dia! O consumo é indicado sempre após a refeição. Podendo ser após seu café da manhã ou após o almoço.",
  faq: [
    {
      question: "Em quanto tempo começa a aparecer os resultados?",
      answer: "A maioria dos estudos demonstram que os resultados são visíveis a partir de 8 semanas, mas começam a ser notados a partir de 4 semanas. Resultados podem variar de organismo para organismo."
    },
    {
      question: "Como devo tomar?",
      answer: "Dissolva 1 scoop em 200ml de água ou sua bebida preferida."
    },
    {
      question: "Qual o prazo de entrega?",
      answer: "O prazo varia de acordo com sua região, mas geralmente entre 5 a 10 dias úteis."
    },
    {
      question: "Contém alguma contradindicação?",
      answer: "Gestantes, lactantes e crianças devem consultar um médico antes do consumo."
    },
    {
      question: "Os ingredientes são naturais?",
      answer: "Sim, utilizamos ingredientes de alta qualidade e pureza."
    }
  ],
  relatedProducts: [
    {
      id: "rel-1",
      name: "Celluli Burn 3 Potes",
      price: 69.90,
      originalPrice: 299.90,
      image: "https://renovabe.com.br/cdn/shop/files/categoria-produto_3.png?v=1766164219",
      slug: "celluli-burn-3-potes",
      rating: 4.9
    },
    {
      id: "rel-2",
      name: "Coenzima Q10 6 Potes",
      price: 179.90,
      originalPrice: 659.90,
      image: "https://renovabe.com.br/cdn/shop/files/categoria-produto_4.png?v=1766164219",
      slug: "coenzima-q10-6-potes",
      rating: 4.9
    },
    {
      id: "rel-3",
      name: "Colágeno Verisol",
      price: 39.90,
      originalPrice: 99.90,
      image: "https://renovabe.com.br/cdn/shop/files/Colageno-Verisol-Cranberry-Kit-1-Pote_995d3aab-112e-4376-bf95-22e8f14267e7.jpg?v=1770400546",
      slug: "colageno-verisol-detail",
      rating: 4.9
    }
  ]
};

export const bestSellers: Product[] = [
  {
    id: "p1",
    name: "Colágeno com Ácido Hialurônico",
    description: "Tratamento anti-idade para pele mais jovem. Contém Ácido Hialurônico (50mg), Proteína (10g), Vitaminas B6, C, E e Zinco.",
    price: 89.90,
    originalPrice: 119.90,
    image: "https://renovabe.com.br/cdn/shop/files/Colageno-Verisol-Cranberry-Kit-1-Pote_995d3aab-112e-4376-bf95-22e8f14267e7.jpg?v=1770400546",
    slug: "colageno-acido-hialuronico",
    rating: 4.9,
    discountBadge: "25% OFF",
    installments: "ou 12x sem juros de R$ 7,49"
  },
  {
    id: "p2",
    name: "Creatina 100% pura 300g",
    description: "Aumento de força, explosão muscular e recuperação acelerada. 100% pura monohidratada.",
    price: 79.90,
    originalPrice: 119.90,
    image: "https://cdn.shopify.com/s/files/1/0617/2311/5591/files/creatina-morning-shot-abacaxi-img-sessao-galeria-unit-1.jpg?v=1766444409",
    slug: "creatina-100-pura",
    rating: 4.9,
    discountBadge: "33% OFF",
    installments: "ou 12x sem juros de R$ 6,66"
  },
  {
    id: "p3",
    name: "Coenzima Q10",
    description: "Potente ação antioxidante, controle do colesterol e energia celular.",
    price: 49.90,
    originalPrice: 62.38,
    image: "https://renovabe.com.br/cdn/shop/files/vitamianas.png?v=1766163701",
    slug: "coenzima-q10",
    rating: 4.9,
    discountBadge: "20% OFF",
    installments: "ou 12x sem juros de R$ 4,16"
  },
  {
    id: "p4",
    name: "Celluli Burn 100% Natural",
    description: "60 cápsulas de 500 mg/cada.",
    price: 39.90,
    originalPrice: 49.88,
    image: "https://renovabe.com.br/cdn/shop/files/categoria-produto_3.png?v=1766164219",
    slug: "celluli-burn",
    rating: 4.9,
    discountBadge: "20% OFF",
    installments: "ou 12x sem juros de R$ 3,32"
  }
];

export const collagenProducts: Product[] = [
  {
    id: "c1",
    name: "Colágeno com Ácido Hialurônico 2 Potes",
    price: 239.90,
    image: "https://renovabe.com.br/cdn/shop/files/Colageno-Verisol-Cranberry-Kit-3-Potes_fc63f36a-956f-4a4f-ba39-e32ea776e0ee.jpg?v=1770400611",
    slug: "colageno-hialuronico-2-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 19,99"
  },
  {
    id: "c2",
    name: "Colágeno Verisol 3 Potes",
    price: 299.90,
    image: "https://renovabe.com.br/cdn/shop/files/galeria-colageno-verisol-cramberry-04.jpg?v=1774379160",
    slug: "colageno-verisol-3-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 24,99"
  },
  {
    id: "c3",
    name: "Colágeno Verisol 2 Potes",
    price: 199.90,
    image: "https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-img-sessao-galeria-unit-2.jpg?v=1768836388",
    slug: "colageno-verisol-2-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 16,66"
  }
];

export const collagenCategoryProducts: Product[] = [
  {
    id: "col-1",
    name: "Colágeno Verisol 3 Potes",
    price: 299.90,
    image: "https://renovabe.com.br/cdn/shop/files/galeria-colageno-verisol-cramberry-04.jpg?v=1774379160",
    slug: "colageno-verisol-3-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 24,99"
  },
  {
    id: "col-2",
    name: "Colágeno com Ácido Hialurônico 2 Potes",
    price: 239.90,
    image: "https://renovabe.com.br/cdn/shop/files/Colageno-Verisol-Cranberry-Kit-3-Potes_fc63f36a-956f-4a4f-ba39-e32ea776e0ee.jpg?v=1770400611",
    slug: "colageno-hialuronico-2-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 19,99"
  },
  {
    id: "col-3",
    name: "Colágeno Verisol 2 Potes",
    price: 199.90,
    image: "https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-img-sessao-galeria-unit-2.jpg?v=1768836388",
    slug: "colageno-verisol-2-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 16,66"
  },
  {
    id: "col-4",
    name: "Colágeno com Ácido Hialurônico 6 Potes",
    price: 719.90,
    image: "https://renovabe.com.br/cdn/shop/files/colageno-acido-hialuronico-kit-6-potes_grande.jpg?v=1696896614",
    slug: "colageno-hialuronico-6-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 59,99"
  },
  {
    id: "col-5",
    name: "Colágeno Verisol",
    price: 99.90,
    image: "https://renovabe.com.br/cdn/shop/files/Colageno-Verisol-Cranberry-Kit-1-Pote_995d3aab-112e-4376-bf95-22e8f14267e7.jpg?v=1770400546",
    slug: "colageno-verisol",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 8,33"
  },
  {
    id: "col-6",
    name: "Colágeno com Ácido Hialurônico 3 Potes",
    price: 359.90,
    image: "https://renovabe.com.br/cdn/shop/files/colageno-acido-hialuronico-kit-3-potes_grande.jpg?v=1696896614",
    slug: "colageno-hialuronico-3-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 29,99"
  },
  {
    id: "col-7",
    name: "Colágeno Verisol 6 Potes",
    price: 599.90,
    image: "https://renovabe.com.br/cdn/shop/files/colageno-verisol-cranberry-kit-6-potes_grande.jpg?v=1696896614",
    slug: "colageno-verisol-6-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 49,99"
  },
  {
    id: "col-8",
    name: "Colágeno com Ácido Hialurônico",
    price: 119.90,
    image: "https://renovabe.com.br/cdn/shop/files/colageno-acido-hialuronico-pote_grande.jpg?v=1696896614",
    slug: "colageno-acido-hialuronico-cat",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 9,99"
  }
];

export const celluliProducts: Product[] = [
  {
    id: "cb1",
    name: "1 Pote Celulli Burn 100% Natural",
    description: "60 cápsulas de 500 mg/cada",
    price: 39.90,
    originalPrice: 99.90,
    discountBadge: "60% OFF",
    image: "https://renovabe.com.br/cdn/shop/files/placeholder.jpg?v=1696896614",
    slug: "celulli-burn-1-pote",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 3,32"
  },
  {
    id: "cb2",
    name: "2 Potes Celulli Burn 100% Natural",
    description: "120 cápsulas de 500 mg/cada",
    price: 55.90,
    originalPrice: 199.90,
    discountBadge: "74% OFF",
    image: "https://renovabe.com.br/cdn/shop/files/placeholder.jpg?v=1696896614",
    slug: "celulli-burn-2-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 4,66"
  },
  {
    id: "cb3",
    name: "3 Potes Celulli Burn 100% Natural",
    description: "180 cápsulas de 500 mg/cada",
    price: 69.90,
    originalPrice: 299.90,
    discountBadge: "77% OFF",
    image: "https://renovabe.com.br/cdn/shop/files/placeholder.jpg?v=1696896614",
    slug: "celulli-burn-3-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 5,83"
  }
];

export const coenzimaProducts: Product[] = [
  {
    id: "co1",
    name: "Coenzima Q10",
    price: 109.90,
    image: "https://renovabe.com.br/cdn/shop/files/vitamianas.png?v=1766163701",
    slug: "coenzima-q10-single",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 9,16"
  },
  {
    id: "co2",
    name: "Coenzima Q10 2 Potes",
    price: 219.90,
    image: "https://renovabe.com.br/cdn/shop/files/vitamianas.png?v=1766163701",
    slug: "coenzima-q10-2-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 18,32"
  },
  {
    id: "co3",
    name: "Coenzima Q10 3 Potes",
    price: 329.90,
    image: "https://renovabe.com.br/cdn/shop/files/vitamianas.png?v=1766163701",
    slug: "coenzima-q10-3-potes",
    rating: 4.9,
    installments: "ou 12x sem juros de R$ 27,49"
  }
];

export const drugstoreLogos = [
  "https://renovabe.com.br/cdn/shop/files/logo-drogaria-pacheco.png?v=1752696154",
  "https://renovabe.com.br/cdn/shop/files/logo-drogaria-paguemenos_c8db6c0e-0912-4bec-b7ac-40d987bbac42.png?v=1752698180",
  "https://renovabe.com.br/cdn/shop/files/logo-drogaria-raia.png?v=1752696154",
  "https://renovabe.com.br/cdn/shop/files/logo-drogaria-redepharma_9fb52404-0b0d-48fb-8ba7-93a67b8cc569.png?v=1752698355",
  "https://renovabe.com.br/cdn/shop/files/logo-drogaria-sao-paulo.png?v=1752696154"
];
