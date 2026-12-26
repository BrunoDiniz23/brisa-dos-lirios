export const LIRIOS_BRAND = {
  name: "Brisa dos Lírios",
  tagline: "Moda praia autoral & beleza do olhar",
  founder: "Letícia",
  instagramUrl: "https://www.instagram.com/brisalirio/",
  instagramHandle: "@brisalirio",
  whatsappNumber: "5585984033425",
  whatsappDisplay: "+55 85 98403-3425",
  city: "Fortaleza, CE",
  hours: "Terça a sábado · 09h às 18h",
  freeShippingThresholdCents: 28000,
  standardShippingCents: 1800,
} as const;

export type LiriosCategory = "biquinis" | "saidas" | "kits";
export type LiriosSize = "P" | "M" | "G" | "GG";
export type LiriosImageKey =
  | "perola"
  | "rosa"
  | "salvia"
  | "areia"
  | "pareo"
  | "kit"
  | "hero"
  | "lookbook"
  | "banner"
  | "brows"
  | "lashes"
  | "ritual";

export type LiriosProduct = {
  id: string;
  slug: string;
  name: string;
  category: LiriosCategory;
  categoryLabel: string;
  priceCents: number;
  summary: string;
  details: string;
  careNotes: string[];
  fabric: string;
  sizes: LiriosSize[];
  toneLabel: string;
  imageKey: LiriosImageKey;
  galleryKeys: LiriosImageKey[];
  availabilityNote: string;
  featured?: boolean;
};

export const LIRIOS_SIZES: LiriosSize[] = ["P", "M", "G", "GG"];

export const SIZE_GUIDE: Array<{
  size: LiriosSize;
  bust: string;
  waist: string;
  hip: string;
  ref: string;
}> = [
  { size: "P", bust: "80–86 cm", waist: "62–68 cm", hip: "88–94 cm", ref: "36 / 38" },
  { size: "M", bust: "87–93 cm", waist: "69–75 cm", hip: "95–101 cm", ref: "38 / 40" },
  { size: "G", bust: "94–100 cm", waist: "76–82 cm", hip: "102–108 cm", ref: "42 / 44" },
  { size: "GG", bust: "101–108 cm", waist: "83–90 cm", hip: "109–116 cm", ref: "44 / 46" },
];

export const LIRIOS_PRODUCTS: LiriosProduct[] = [
  {
    id: "biquini-lirio-perola",
    slug: "conjunto-lirio-perola",
    name: "Conjunto Lírio Pérola",
    category: "biquinis",
    categoryLabel: "Biquíni canelado",
    priceCents: 18900,
    summary: "Cortininha estruturado com argolas douradas champanhe e amarração fina.",
    details:
      "Modelagem atemporal com forro duplo macio que não marca e alças reguláveis para marquinha natural. Costura embutida pensada para abraçar o corpo com leveza dentro e fora do mar.",
    careNotes: [
      "Lavar à mão com água fria e sabão neutro logo após o mar ou piscina.",
      "Secar sempre à sombra sobre superfície plana.",
      "Evitar torcer ou deixar de molho para preservar a elasticidade e as argolas.",
    ],
    fabric: "Malha canelada com proteção UV50+",
    sizes: ["P", "M", "G", "GG"],
    toneLabel: "Pérola",
    imageKey: "perola",
    galleryKeys: ["perola", "hero", "kit"],
    availabilityNote: "Pronta entrega",
    featured: true,
  },
  {
    id: "biquini-brisa-rosa",
    slug: "conjunto-brisa-rosa-antigo",
    name: "Conjunto Brisa Rosa Antigo",
    category: "biquinis",
    categoryLabel: "Biquíni texturizado",
    priceCents: 21500,
    summary: "Top faixa crinkle de sustentação suave e calcinha de cintura média.",
    details:
      "Textura crinkle delicada que valoriza o tom de pele ao pôr do sol. O top oferece firmeza confortável sem apertar, combinando com a hot pant de laterais suaves.",
    careNotes: [
      "Enxaguar delicadamente em água fria após o uso.",
      "Secar naturalmente longe do sol direto.",
      "Guardar no saquinho de algodão orgânico longe de superfícies ásperas.",
    ],
    fabric: "Poliamida crinkle respirável UV50+",
    sizes: ["P", "M", "G", "GG"],
    toneLabel: "Rosa antigo",
    imageKey: "rosa",
    galleryKeys: ["rosa", "kit", "hero"],
    availabilityNote: "Edição limitada",
    featured: true,
  },
  {
    id: "biquini-folha-salvia",
    slug: "conjunto-folha-salvia",
    name: "Conjunto Folha Sálvia",
    category: "biquinis",
    categoryLabel: "Biquíni romântico",
    priceCents: 19800,
    summary: "Acabamento ondulado leve e laços delicados nas laterais em verde sálvia.",
    details:
      "Inspirado na calma das folhas de lírio, o conjunto une secagem rápida, toque acetinado e um tom suave que foge do óbvio na praia.",
    careNotes: [
      "Lavar apenas com sabão neutro sem alvejantes.",
      "Evitar contato direto com protetor solar em excesso na parte clara do forro.",
      "Secar à sombra para manter o tom sálvia vibrante.",
    ],
    fabric: "Microfibra acetinada UV50+",
    sizes: ["P", "M", "G", "GG"],
    toneLabel: "Sálvia",
    imageKey: "salvia",
    galleryKeys: ["salvia", "lookbook", "pareo"],
    availabilityNote: "Pronta entrega",
    featured: true,
  },
  {
    id: "biquini-duna-areia",
    slug: "conjunto-duna-areia",
    name: "Conjunto Duna Areia",
    category: "biquinis",
    categoryLabel: "Biquíni drapeado",
    priceCents: 20500,
    summary: "Cortininha drapeado champanhe-areia com ponteiras em madrepérola.",
    details:
      "Os franzidos sutis criam volume delicado e caimento sofisticado, finalizados à mão com contas naturais de madrepérola nas extremidades dos laços.",
    careNotes: [
      "Lavar à mão delicadamente para proteger as ponteiras de madrepérola.",
      "Não usar máquina de lavar ou secadora.",
      "Armazenar sem dobrar o bojo macio.",
    ],
    fabric: "Poliamida fluity com toque gelado",
    sizes: ["P", "M", "G", "GG"],
    toneLabel: "Areia",
    imageKey: "areia",
    galleryKeys: ["areia", "pareo", "kit"],
    availabilityNote: "Nova peça",
    featured: true,
  },
  {
    id: "saida-pareo-mare",
    slug: "saida-pareo-mare-serena",
    name: "Saída Pareô Maré Serena",
    category: "saidas",
    categoryLabel: "Saída em linho leve",
    priceCents: 14900,
    summary: "Tecido fluido e translúcido com barra desfiada sutil para amarrações.",
    details:
      "Acompanha todos os conjuntos da coleção do banho de mar ao café da tarde. Permite amarração na cintura, vestido curto ou lenço de ombros.",
    careNotes: [
      "Lavar em ciclo delicado ou à mão com água fria.",
      "Passar a vapor se desejar efeito ainda mais liso.",
      "Secar estendido à sombra.",
    ],
    fabric: "Viscose leve com toque de linho",
    sizes: ["P", "M", "G"],
    toneLabel: "Off-white",
    imageKey: "pareo",
    galleryKeys: ["pareo", "lookbook", "hero"],
    availabilityNote: "Tamanho amplo",
    featured: true,
  },
  {
    id: "kit-verao-algodao",
    slug: "kit-presente-perola-algodao",
    name: "Kit Lírio Pérola & Algodão",
    category: "kits",
    categoryLabel: "Kit presenteável",
    priceCents: 29900,
    summary: "Conjunto Lírio Pérola + Saída Pareô + saquinho em algodão e fita de seda.",
    details:
      "Nossa curadoria completa em embalagem especial de algodão cru com fita rosa-pó e frete grátis para Fortaleza. Perfeito para viagens de sol ou presente.",
    careNotes: [
      "Reutilize o saquinho de algodão cru para guardar seus biquínis na mala.",
      "Siga os cuidados de lavagem individual de cada peça.",
    ],
    fabric: "Canelado UV50+ & linho-viscose",
    sizes: ["P", "M", "G", "GG"],
    toneLabel: "Pérola + Off-white",
    imageKey: "kit",
    galleryKeys: ["kit", "perola", "pareo"],
    availabilityNote: "Entrega grátis",
    featured: true,
  },
];

export type StudioServiceCategory = "sobrancelhas" | "cilios";

export type StudioService = {
  id: string;
  name: string;
  category: StudioServiceCategory;
  categoryLabel: string;
  durationMin: number;
  priceCents: number;
  description: string;
  highlights: string[];
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "srv-design-personalizado",
    name: "Design Personalizado",
    category: "sobrancelhas",
    categoryLabel: "Sobrancelhas",
    durationMin: 40,
    priceCents: 5500,
    description:
      "Mapeamento facial suave respeitando o desenho natural dos fios e a simetria do seu rosto.",
    highlights: ["Análise visagista", "Acabamento leve", "Finalização calmante"],
  },
  {
    id: "srv-design-henna",
    name: "Design com Henna",
    category: "sobrancelhas",
    categoryLabel: "Sobrancelhas",
    durationMin: 55,
    priceCents: 7500,
    description:
      "Preenchimento delicado em efeito ombré para realçar falhas sem pesar a expressão.",
    highlights: ["Tom sob medida", "Efeito natural", "Duração de até 12 dias"],
  },
  {
    id: "srv-brow-lamination",
    name: "Brow Lamination",
    category: "sobrancelhas",
    categoryLabel: "Sobrancelhas",
    durationMin: 60,
    priceCents: 12000,
    description:
      "Alinhamento nutritivo que traz volume, maciez e efeito penteado por até seis semanas.",
    highlights: ["Nutrição com sérum", "Fios alinhados", "Ideal para o verão"],
  },
  {
    id: "srv-lash-lifting",
    name: "Lash Lifting",
    category: "cilios",
    categoryLabel: "Cílios",
    durationMin: 60,
    priceCents: 13500,
    description:
      "Curvatura e hidratação dos cílios naturais com olhar descansado mesmo sem rímel.",
    highlights: ["Sem manutenção pesada", "Pode entrar no mar", "Duração de 6 a 8 semanas"],
  },
  {
    id: "srv-extensao-fio",
    name: "Extensão Fio a Fio",
    category: "cilios",
    categoryLabel: "Cílios",
    durationMin: 120,
    priceCents: 17000,
    description:
      "Aplicação delicada de um fio ultrafino por cílio natural para alongamento elegante.",
    highlights: ["Efeito rímel natural", "Conforto extremo", "Isolamento preciso"],
  },
  {
    id: "srv-volume-brasileiro",
    name: "Volume Brasileiro",
    category: "cilios",
    categoryLabel: "Cílios",
    durationMin: 130,
    priceCents: 19000,
    description:
      "Fios em formato Y de textura macia que entregam preenchimento marcante e leve.",
    highlights: ["Olhar definido", "Ótima retenção", "Leveza nos olhos"],
  },
  {
    id: "srv-manutencao-cilios",
    name: "Manutenção de Cílios",
    category: "cilios",
    categoryLabel: "Cílios",
    durationMin: 80,
    priceCents: 11000,
    description:
      "Reposição de fios e higienização completa indicada entre 15 e 21 dias após a aplicação.",
    highlights: ["Higienização suave", "Reposição completa", "Acabamento renovado"],
  },
];

export const STUDIO_TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "13:30",
  "14:30",
  "15:30",
  "16:30",
  "17:30",
] as const;

export const LOOKBOOK_ITEMS: Array<{
  id: string;
  imageKey: LiriosImageKey;
  title: string;
  caption: string;
}> = [
  {
    id: "look-1",
    imageKey: "lookbook",
    title: "Manhã de brisa",
    caption: "Sálvia, linho e silêncio antes do mar.",
  },
  {
    id: "look-2",
    imageKey: "areia",
    title: "Detalhes em madrepérola",
    caption: "Ponteiras naturais e toque drapeado.",
  },
  {
    id: "look-3",
    imageKey: "ritual",
    title: "Ritual das sobrancelhas",
    caption: "Precisão delicada em ambiente iluminado.",
  },
  {
    id: "look-4",
    imageKey: "kit",
    title: "Embalagem em algodão",
    caption: "Pensado para viajar na sua mala de verão.",
  },
];

export function formatBRL(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h${String(rest).padStart(2, "0")}`;
}

export function formatDatePt(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export function buildLiriosOrderWhatsAppUrl(payload: {
  customerName: string;
  phone: string;
  cep: string;
  items: Array<{ name: string; size: LiriosSize; quantity: number; priceCents: number }>;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
}): string {
  const lines = [
    "Olá! Acabei de enviar um pedido pela loja *Brisa dos Lírios*.",
    "",
    `Cliente: ${payload.customerName}`,
    `WhatsApp: ${payload.phone}`,
    `CEP: ${payload.cep}`,
    "",
    "Peças:",
    ...payload.items.map(
      (i) => `• ${i.quantity}x ${i.name} (Tam. ${i.size}) — ${formatBRL(i.priceCents * i.quantity)}`,
    ),
    "",
    `Subtotal: ${formatBRL(payload.subtotalCents)}`,
    payload.shippingCents === 0
      ? "Entrega: Grátis em Fortaleza"
      : `Entrega: ${formatBRL(payload.shippingCents)}`,
    `Total: ${formatBRL(payload.totalCents)}`,
  ];
  return `https://wa.me/${LIRIOS_BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildLiriosBookingWhatsAppUrl(payload: {
  serviceName: string;
  priceCents: number;
  durationMin: number;
  date: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  notes?: string;
}): string {
  const lines = [
    "Olá, Letícia! Gostaria de confirmar meu horário no *Estúdio Brisa dos Lírios*.",
    "",
    `Serviço: ${payload.serviceName} (${formatDuration(payload.durationMin)})`,
    `Valor: ${formatBRL(payload.priceCents)}`,
    `Data: ${formatDatePt(payload.date)} às ${payload.timeSlot}`,
    `Cliente: ${payload.customerName}`,
    `WhatsApp: ${payload.phone}`,
    ...(payload.notes?.trim() ? [`Observações: ${payload.notes.trim()}`] : []),
  ];
  return `https://wa.me/${LIRIOS_BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
