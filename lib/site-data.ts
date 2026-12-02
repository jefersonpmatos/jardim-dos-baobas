export type ContactKind = "maps" | "whatsapp" | "instagram"

export interface ContactItem {
  id: ContactKind
  href: string
  label: string
}

export interface NavSection {
  title: string
  targetId: `#${string}`
}

export type RoutineIconName = "sun" | "stars" | "carrot"

export interface RoutineItem {
  icon: RoutineIconName
  title: string
  text: string
}

export interface ScheduleSlot {
  label: string
  time: string
}

export type StructureIconName = "users" | "home"

export interface StructureItem {
  icon: StructureIconName
  title: string
  text: string
}

export interface SchoolPhoto {
  src: string
  alt: string
  caption: string
}

export interface TeamMember {
  name: string
  role: string
  image: string
}

export interface TestimonialItem {
  name: string
  role: string
  quote: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface CtaLink {
  label: string
  href: string
  variant: "primary" | "secondary"
}

export const SCHOOL_INFO = {
  name: "Jardim dos Baobás",
  city: "Campina Grande",
  state: "PB",
  mapsQuery: "Rua Riachuelo 954, Liberdade, Campina Grande, PB",
  whatsappUrl:
    "https://wa.me/5583999601477?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20o%20Jardim%20dos%20Baob%C3%A1s",
  instagramUrl: "https://instagram.com/jardimdosbaobas",
  logoSrc: "/logo.png",
  treeLogoSrc: "/logo-arvore.png",
  heroImageSrc: "/criancas.jpg",
  tagline: "Educação para a vida toda.",
  developer: {
    prefix: "Desenvolvido com ❤️ por",
    name: "Jeferson Matos",
    handle: "jefersonpmatos",
    href: "https://github.com/jefersonpmatos",
  },
} as const

export const CONTACTS: ContactItem[] = [
  {
    id: "maps",
    href: `https://maps.google.com/?q=${encodeURIComponent(SCHOOL_INFO.mapsQuery)}`,
    label: `Rua Riachuelo 954, Liberdade · ${SCHOOL_INFO.city} - ${SCHOOL_INFO.state}`,
  },
  {
    id: "whatsapp",
    href: SCHOOL_INFO.whatsappUrl,
    label: "(83) 99960-1477",
  },
  {
    id: "instagram",
    href: SCHOOL_INFO.instagramUrl,
    label: "@jardimdosbaobas",
  },
]

export const SITE_SECTIONS: NavSection[] = [
  { title: "Início", targetId: "#inicio" },
  { title: "A Escola", targetId: "#a-escola" },
  { title: "Rotina", targetId: "#rotina" },
  { title: "Estrutura", targetId: "#estrutura" },
  { title: "Equipe", targetId: "#equipe" },
  { title: "FAQ", targetId: "#faq" },
]

export const HERO_DATA = {
  imageSrc: SCHOOL_INFO.heroImageSrc,
  imageAlt: "Crianças do Jardim dos Baobás brincando",
  badge: "Educação infantil de 19 meses a 5 anos",
  titleLine1: "Onde a infância floresce",
  titleLine2: " livre e criativa!",
  description:
    "O Jardim Baobás é um espaço de aprendizagem e desenvolvimento para crianças de 19 meses a 5 anos, que busca promover o crescimento integral das crianças, respeitando suas individualidades e potencialidades.",
  ctaLabel: "Agendar uma visita",
  ctaTarget: SCHOOL_INFO.whatsappUrl,
}

export const MANIFESTO_DATA = {
  logoSrc: SCHOOL_INFO.treeLogoSrc,
  logoAlt: "Logo da Escola",
  title: "A Escola e a Pedagogia Waldorf",
  subtitle: "Tempo para crescer com calma",
  paragraphs: [
    "Localizado em Campina Grande, o Jardim dos Baobás é um espaço dedicado ao cuidado e ao desenvolvimento integral da infância. Guiados pela Pedagogia Waldorf, acolhemos cada criança por inteiro — respeitando seu ritmo, suas emoções e sua forma única de descobrir o mundo.",
    "Assim como o baobá cria raízes profundas antes de crescer com força, preparamos a base para que cada fase seja vivida sem pressa, cultivando o pensar claro, o sentir verdadeiro e a vontade de agir no mundo.",
  ],
  ctaLabel: "Conhecer a pedagogia Waldorf",
  ctaTarget: SCHOOL_INFO.whatsappUrl,
}

export const ROUTINE_DATA = {
  title: "Nossa Rotina Diária",
  subtitle:
    "Um ritmo saudável que alterna expansão na natureza, recolhimento criativo e cuidado com o corpo.",
  items: [
    {
      icon: "sun",
      title: "Expirar",
      text: "O brincar livre aproxima as crianças da natureza, estimulando a descoberta, o movimento e o cuidado com a terra. Elas exploram o mundo com liberdade, curiosidade e autonomia.",
    },
    {
      icon: "stars",
      title: "Inspirar",
      text: "Momentos de foco, calma e presença. Envolvem rodas de música, contação de histórias, almoço tranquilo e trabalhos manuais como pintura em aquarela, costura e preparo artesanal de pão.",
    },
    {
      icon: "carrot",
      title: "Alimentação Orgânica",
      text: "Nutrição feita com respeito e afeto. Os lanches e o almoço são preparados diariamente na própria cozinha da escola, priorizando ingredientes frescos, orgânicos e integrais.",
    },
  ] satisfies RoutineItem[],
}

export const STRUCTURE_DATA = {
  title: "Acolhimento e Estrutura",
  subtitle:
    "Um espaço pensado para oferecer segurança, autonomia e atenção individualizada.",
  schedulesTitle: "Horários Flexíveis",
  schedules: [
    { label: "Manhã", time: "8h às 12h" },
    { label: "Manhã Estendida", time: "8h às 14h" },
    { label: "Integral", time: "8h às 17h" },
  ] satisfies ScheduleSlot[],
  highlights: [
    {
      icon: "users",
      title: "Turmas Reduzidas",
      text: "Máximo de 15 alunos por turma",
    },
    {
      icon: "home",
      title: "Espaço Sob Medida",
      text: "Mesas, pias, banheiros e chuveiros adaptado para as crianças, garantindo mais autonomia",
    },
  ] satisfies StructureItem[],
}

export const GALLERY_DATA = {
  title: "O Dia a Dia na Escola",
  subtitle: "Um olhar sobre os espaços e momentos das crianças.",
  autoplayDelayMs: 3000,
  photos: [
    {
      src: "espaco-jardim.png",
      alt: "Espaço do jardim da escola com brinquedos e plantas",
      caption:
        "Espaço do jardim da escola, com terra, plantas e brinquedos que incentivam a exploração e o contato com a natureza",
    },
    {
      src: "espaco-jardim-2.png",
      alt: "Sala da turma do Jardim com brinquedos de madeira e cozinha adaptada a altura das crianças",
      caption:
        " Sala da turma do Jardim, com brinquedos de madeira e cozinha adaptada à altura das crianças, promovendo autonomia e aprendizado prático",
    },
    {
      src: "/trilha.jpeg",
      alt: "Trilha ecológica com as crianças",
      caption:
        "Trilha ecológia, explorando a natureza e aprendendo sobre o meio ambiente",
    },
    {
      src: "sao-joao-2.jpeg",
      alt: "Festa junina com as crianças",
      caption:
        "Festa junina, com comidas típicas, danças e brincadeiras tradicionais",
    },
    {
      src: "contar-historias.jpeg",
      alt: "Crianças sentadas em roda ouvindo uma história contada por um professor",
      caption:
        "Contação de histórias, estimulando a imaginação e o gosto pela leitura",
    },
    {
      src: "pao.png",
      alt: "Crianças preparando pão na cozinha da escola",
      caption:
        "Preparação de pão, promovendo habilidades práticas e trabalho em equipe",
    },
    {
      src: "primavera.png",
      alt: "Preparação de coroas de flores para a primavera",
      caption:
        "Preparação de coroas de flores para celebrar a chegada da primavera.",
    },
    {
      src: "pintura.png",
      alt: "Crianças pintando parede com tinta ecológica feita de terra e água",
      caption:
        "Pintura com tinta ecológica feita de terra e água, incentivando a expressão artística e a consciência ambiental",
    },
  ] satisfies SchoolPhoto[],
}

export const VIDEO_DATA = {
  title: "Nossa História e Propósito",
  subtitle:
    "Um vídeo de apresentação do Jardim dos Baobás e da pedagogia Waldorf.",
  posterSrc: SCHOOL_INFO.heroImageSrc,
  posterAlt: "Pedagogia Waldorf e a Infância - Podcast com Kelly Almeida",
  playAriaLabel: "Reproduzir vídeo de apresentação",
  embedUrl: "https://www.youtube.com/watch?v=bSiHqx0FxiE",
}

export const TEAM_DATA = {
  title: "Nossa Equipe",
  subtitle:
    "Educadores dedicados a acolher, guiar e caminhar junto com cada criança no dia a dia.",
  members: [
    {
      name: "Ana Cristina",
      role: "Diretora, Psicóloga Infantil e Fundadora",
      image: "/aninha.jpg",
    },
    {
      name: "Augusto",
      role: "Coordenador e Fundador",
      image: "/augusto.jpg",
    },
    {
      name: "Viviih Alves",
      role: "Professora do Maternal",
      image: "/vivi.jpg",
    },
    {
      name: "Samira Oliveira",
      role: "Professora do Jardim",
      image: "/samira.jpg",
    },
    {
      name: "Gabrielle Gomes",
      role: "Secrataria e Apoio Administrativo",
      image: "https://i.pravatar.cc/400?img=12",
    },
    {
      name: "Edileuza",
      role: "Cozinheira e Cuidadora",
      image: "https://i.pravatar.cc/400?img=14",
    },
    {
      name: "Gilmar",
      role: "Porteiro e Zelador",
      image: "https://i.pravatar.cc/400?img=14",
    },
  ] satisfies TeamMember[],
}

export const TESTIMONIALS_DATA = {
  title: "O que as famílias dizem",
  subtitle: "Quem vive o dia a dia da escola conta como é.",
  items: [
    {
      name: "Janayna Costa",
      role: "Mãe de Maria Lívia",
      quote:
        "Eu procurava uma escola assim há mais de 10 anos e encontrei na Jardim dos Baobás. A pedagogia Waldorf dá para a minha filha a liberdade de pisar no chão, subir em árvores... de viver o contato real com a natureza.",
    },
    {
      name: "Túlio Paz",
      role: "Pai de Cauã",
      quote:
        "Escolhemos a escola Jardim dos Baobás porque ela é uma escola que preza pela liberdade e autonomia da criança. Não é uma escola-empresa, é uma escola colaborativa em que os pais e professores fazem parte da dinâmica e construção da escola",
    },
    {
      name: "Jhessika Angell",
      role: "Mãe de Zaki",
      quote:
        "Na primeira infância, a criança precisa descobrir e não ser levada por uma lógica produtivista de aprender tudo rápido. Me encantou ver o quintal com flores e plantas, mexer na areia, brincar com madeira, fazer pão, plantar milho no São João — todas essas vivências reais do dia a dia.",
    },
  ] satisfies TestimonialItem[],
}

export const FAQ_DATA = {
  title: "Perguntas frequentes",
  subtitle: "Tire as dúvidas mais comuns antes de nos visitar.",
  items: [
    {
      q: "A escola é autorizada pelo MEC?",
      a: "Sim. Somos devidamente regulamentados e seguimos todas as diretrizes do MEC e da BNCC. Além disso, a Pedagogia Waldorf é uma abordagem com mais de 100 anos de história, consolidada em dezenas de países e reconhecida pela UNESCO (ONU) por sua excelência na formação humana.",
    },
    {
      q: "A partir de que idade vocês recebem?",
      a: "A partir de 19 meses até 5 anos (ou 6 anos completos a partir de 1º de abril, seguindo a data de corte do MEC para a Educação Infantil).",
    },
    {
      q: "As turmas são divididas por idade como Infantil 1, 2, 3, 4 e 5?",
      a: "Não. Temos apenas duas turmas: o Maternal (de 19 meses a 3 anos) e o Jardim (de 4 a 5 anos), sendo que a passagem entre os 3 e 4 anos é avaliada caso a caso, respeitando a maturidade de cada criança. Essa convivência entre idades próximas evita comparações rígidas e traz muitos benefícios: os menores aprendem por imitação, enquanto os maiores desenvolvem empatia, paciência e senso de cuidado.",
    },
    {
      q: "Como funciona a adaptação?",
      a: "Conversamos antes com pais e cuidadores para entender a rotina da criança e alinhar expectativas. Cada adaptação é feita aos poucos e de forma individual, no ritmo da criança, podendo durar algumas semanas.",
    },
    {
      q: "Qual o valor da mensalidade?",
      a: "O valor varia conforme o turno escolhido (meio período ou integral) e a faixa etária. Entre em contato conosco para receber a tabela atualizada e informações sobre políticas de bolsas ou descontos para irmãos.",
    },
    {
      q: "Como agendar uma visita?",
      a: "Pelo WhatsApp ou pelo botão de agendamento no topo do site.",
    },
  ] satisfies FaqItem[],
}

export const CTA_DATA = {
  title: "Venha nos conhecer",
  description:
    "Agende uma visita e venha sentir de perto o ritmo, o cuidado e a natureza da nossa escola.",
  actions: [
    {
      label: "Conversar no WhatsApp",
      href: SCHOOL_INFO.whatsappUrl,
      variant: "primary",
    },
    {
      label: "Seguir no Instagram",
      href: SCHOOL_INFO.instagramUrl,
      variant: "secondary",
    },
  ] satisfies CtaLink[],
}
