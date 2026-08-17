export const barData = {
  name: "Bola 8 Snooker Bar",

  // Substituir pelo número real de WhatsApp (apenas números, com DDD e código do país)
  // Exemplo: "5517999999999"
  whatsapp: "XXXX-XXXX",
  whatsappLink: "https://wa.me/?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Bola%208.",

  address: {
    street: "Av. Raymundo Marques",
    city: "Pirangi",
    state: "SP",
    reference: "Ao lado do Açougue Boi na Brasa",
  },

  // Substituir pela URL real do Google Maps
  mapsUrl: "https://www.google.com/maps/search/Av.+Raymundo+Marques+Pirangi+SP",

  instagram: {
    handle: "@bola8snooker.bar",
    url: "https://www.instagram.com/bola8snooker.bar/",
  },

  schedule: {
    segunda: "Fechado",
    terca: "XX:XX — XX:XX",
    quarta: "XX:XX — XX:XX",
    quinta: "XX:XX — XX:XX",
    sexta: "XX:XX — XX:XX",
    sabado: "XX:XX — XX:XX",
    domingo: "XX:XX — XX:XX",
  },

  poolTables: 4,
  poolSystem: "Por ficha",

  menu: {
    bebidas: [
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
    ],
    porcoes: [
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
    ],
    lanches: [
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
      {
        name: "Produto",
        description: "Descrição do produto",
        price: "R$ XX,XX",
        image: null,
      },
    ],
  },

  gallery: [
    { src: "/images/gallery-1.jpg", alt: "Mesa de sinuca do Bola 8" },
    { src: "/images/gallery-2.jpg", alt: "Bar e bebidas do Bola 8" },
    { src: "/images/gallery-3.jpg", alt: "Detalhe da mesa de sinuca" },
    { src: "/images/gallery-4.jpg", alt: "Ambiente do Bola 8" },
    { src: "/images/gallery-5.jpg", alt: "Porções e bebidas" },
  ],
};

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string | null;
};
