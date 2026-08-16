import { EventData, ChecklistItem, TimelineItem, BudgetItem, GuestRSVP, GuestMessage, GiftQuota, SupplierItem, VideoItem, MusicTrack, ThemeConfig, AdminClientOverview, AdditionalServiceItem, DecorationProject, ContractedServicesDetail } from '../types';

export const INITIAL_EVENT: EventData = {
  id: 'evt-01',
  coupleName: 'Mariana & Ricardo',
  brideName: 'Mariana Silveira',
  groomName: 'Ricardo Albuquerque',
  eventType: 'Casamento Clássico & Contemporâneo',
  date: '2026-10-24',
  time: '16:30',
  locationName: 'Villa Splendore - Jardins & Salão Nobre',
  locationAddress: 'Estrada Real das Hortênsias, 1.420 - Petrópolis, RJ',
  city: 'Petrópolis, RJ',
  targetBudget: 165000,
  spentBudget: 148500,
  totalInvited: 220,
  coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
  storyQuote: '“O amor não se vê com os olhos, mas com o coração. Nosso para sempre começa quando dissermos sim.”'
};

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    category: 'Recepção',
    title: 'Escolha do buffet e degustação do menu gastronômico',
    dueDate: '2026-09-15',
    completed: true,
    responsible: 'Mariana & Ricardo',
    priority: 'alta'
  },
  {
    id: 'chk-2',
    category: 'Recepção',
    title: 'Aprovação da decoração e projeto floral dos salões',
    dueDate: '2026-09-20',
    completed: true,
    responsible: 'Cerimonial Mega Eventos',
    priority: 'alta'
  },
  {
    id: 'chk-3',
    category: 'Cerimônia',
    title: 'Envio dos convites e acompanhamento de confirmações RSVP',
    dueDate: '2026-09-25',
    completed: true,
    responsible: 'Mariana & Ricardo',
    priority: 'alta'
  },
  {
    id: 'chk-4',
    category: 'Cerimônia',
    title: 'Definir votos matrimoniais e cortejo dos padrinhos',
    dueDate: '2026-10-02',
    completed: false,
    responsible: 'Mariana & Ricardo',
    priority: 'alta'
  },
  {
    id: 'chk-5',
    category: 'Cerimônia',
    title: 'Aprovar repertório do quarteto de cordas com o Maestro',
    dueDate: '2026-10-05',
    completed: true,
    responsible: 'Cerimonial Mega Eventos',
    priority: 'media'
  },
  {
    id: 'chk-6',
    category: 'Fornecedores',
    title: 'Briefing com equipe de foto e vídeo (ensaios pré-wedding aprovados)',
    dueDate: '2026-10-08',
    completed: false,
    responsible: 'Ricardo Albuquerque',
    priority: 'media'
  },
  {
    id: 'chk-7',
    category: 'Trajes',
    title: 'Prova final do vestido da noiva (Atelier) e terno do noivo',
    dueDate: '2026-10-12',
    completed: false,
    responsible: 'Mariana Silveira',
    priority: 'alta'
  },
  {
    id: 'chk-8',
    category: 'Lua de Mel',
    title: 'Reserva das passagens aéreas e hotel da Lua de Mel na Costa Amalfitana',
    dueDate: '2026-10-18',
    completed: false,
    responsible: 'Mariana & Ricardo',
    priority: 'baixa'
  }
];

export const INITIAL_TIMELINE: TimelineItem[] = [
  {
    id: 'tm-1',
    time: '08:00',
    title: 'Início da Montagem Floral & Estrutural',
    description: 'Chegada das equipes de cenografia, iluminação cênica e flores na Villa Splendore.',
    status: 'concluido',
    responsiblePerson: 'Equipe Mega Eventos / Florista Roberto',
    location: 'Jardins e Salão Principal'
  },
  {
    id: 'tm-2',
    time: '11:00',
    title: 'Making Of da Noiva & Madrinhas',
    description: 'Beauty da noiva, penteado, fotos com roupão personalizado e brinde com espumante.',
    status: 'em_andamento',
    responsiblePerson: 'Atelier Beauty VIP / Fotógrafo Lucas',
    location: 'Suíte Presidencial Villa Splendore'
  },
  {
    id: 'tm-3',
    time: '13:30',
    title: 'Making Of do Noivo & Padrinhos',
    description: 'Ajustes no fraque, fotos com padrinhos e whisky toast.',
    status: 'pendente',
    responsiblePerson: 'Equipe Fotografia / Gabriel',
    location: 'Chalé dos Noivos'
  },
  {
    id: 'tm-4',
    time: '16:00',
    title: 'Recepção dos Convidados & Welcome Drink',
    description: 'Música ambiente ao vivo (harpa), água aromatizada e espumante brut para os convidados.',
    status: 'pendente',
    responsiblePerson: 'Hostess Mega Eventos & Quarteto',
    location: 'Pérgola de Entrada'
  },
  {
    id: 'tm-5',
    time: '16:30',
    title: 'Cortejo da Cerimônia ao Pôr do Sol',
    description: 'Entrada de pais, padrinhos, daminhas, noivo e a triunfal marcha com a Noiva.',
    status: 'pendente',
    responsiblePerson: 'Celebrante & Cerimonialista Helena',
    location: 'Altar Panorâmico dos Jardins'
  },
  {
    id: 'tm-6',
    time: '17:45',
    title: 'Ensaio Fotográfico Oficial & Sunset Toast',
    description: 'Fotos protocolares com familiares, padrinhos e ensaio exclusivo dos noivos.',
    status: 'pendente',
    responsiblePerson: 'Lucas Pires Fotografia',
    location: 'Bosque de Ciprestes'
  },
  {
    id: 'tm-7',
    time: '19:00',
    title: 'Abertura do Salão & Banquete Gastronômico',
    description: 'Serviço empratado e ilhas de antepastos nobres.',
    status: 'pendente',
    responsiblePerson: 'Buffet Le Grand Gourmet',
    location: 'Salão Nobre Cristal'
  },
  {
    id: 'tm-8',
    time: '21:00',
    title: 'Corte do Bolo, Brinde & Primeira Dança',
    description: 'Cascata de espumante e valsa contemporânea do casal sob iluminação dourada.',
    status: 'pendente',
    responsiblePerson: 'DJ Rodrigo & Cerimonial',
    location: 'Pista Central'
  },
  {
    id: 'tm-9',
    time: '22:00',
    title: 'Abertura Oficial da Festa & Show Especial',
    description: 'Entrada da atração surpresa, open bar premium e entrega de havaianas douradas.',
    status: 'pendente',
    responsiblePerson: 'Mega Eventos Produções',
    location: 'Pista & Lounge'
  }
];

export const INITIAL_BUDGET: BudgetItem[] = [
  {
    id: 'bd-1',
    category: 'Espaço & Locação',
    supplierName: 'Villa Splendore Eventos',
    allocatedAmount: 38000,
    paidAmount: 38000,
    isFullyPaid: true,
    dueDate: '2026-05-10'
  },
  {
    id: 'bd-2',
    category: 'Buffet & Alta Gastronomia',
    supplierName: 'Le Grand Gourmet Buffet',
    allocatedAmount: 48000,
    paidAmount: 40000,
    isFullyPaid: false,
    dueDate: '2026-10-01'
  },
  {
    id: 'bd-3',
    category: 'Decoração & Cenografia',
    supplierName: 'Atelier Roberto Flores & Decor',
    allocatedAmount: 32000,
    paidAmount: 32000,
    isFullyPaid: true,
    dueDate: '2026-08-15'
  },
  {
    id: 'bd-4',
    category: 'Foto, Vídeo & Drone',
    supplierName: 'Lucas Pires Fine Art Film & Photo',
    allocatedAmount: 18500,
    paidAmount: 18500,
    isFullyPaid: true,
    dueDate: '2026-07-20'
  },
  {
    id: 'bd-5',
    category: 'Sonorização, DJ & Iluminação Cênica',
    supplierName: 'Audiotech Pro & DJ Rodrigo',
    allocatedAmount: 14000,
    paidAmount: 11000,
    isFullyPaid: false,
    dueDate: '2026-10-05'
  },
  {
    id: 'bd-6',
    category: 'Assessoria & Cerimonial',
    supplierName: 'Mega Eventos Exclusive',
    allocatedAmount: 14500,
    paidAmount: 9000,
    isFullyPaid: false,
    dueDate: '2026-10-15'
  }
];

export const INITIAL_GUESTS: GuestRSVP[] = [
  {
    id: 'gst-1',
    code: 'ME-0824',
    primaryName: 'Mariana Silva de Castro',
    email: 'mariana.castro@gmail.com',
    phone: '(21) 99872-3341',
    status: 'confirmado',
    adultsCount: 2,
    childrenCount: 0,
    companionNames: ['Carlos Eduardo Castro'],
    dietaryRestrictions: 'Vegetariana',
    messageToCouple: 'Que emoção presenciar esse momento mágico! Contando os segundos para brindar com vocês!',
    tableAssigned: 'Mesa 03 - Padrinhos & Família',
    confirmedAt: '2026-08-10 14:32',
    checkedIn: true,
    checkedInAt: '16:05'
  },
  {
    id: 'gst-2',
    code: 'ME-0912',
    primaryName: 'Rodrigo Albuquerque & Família',
    email: 'rodrigo.albuquerque@hotmail.com',
    phone: '(11) 98451-9922',
    status: 'confirmado',
    adultsCount: 2,
    childrenCount: 1,
    companionNames: ['Juliana Albuquerque', 'Theo Albuquerque (4 anos)'],
    dietaryRestrictions: 'Intolerância a Lactose (Juliana)',
    messageToCouple: 'Parabéns ao casal mais lindo do mundo! Deus abençoe essa nova fase com infinita luz.',
    tableAssigned: 'Mesa 07 - Amigos da Faculdade',
    confirmedAt: '2026-08-12 18:40',
    checkedIn: false
  },
  {
    id: 'gst-3',
    code: 'ME-0455',
    primaryName: 'Dra. Beatriz Fontana',
    email: 'beatriz.fontana@uol.com.br',
    phone: '(21) 97123-4567',
    status: 'confirmado',
    adultsCount: 1,
    childrenCount: 0,
    companionNames: [],
    dietaryRestrictions: 'Sem glúten (Celíaca)',
    messageToCouple: 'Isa e Gabriel, que orgulho ver vocês construírem essa linda família. Estarei lá firme!',
    tableAssigned: 'Mesa 04 - Família da Noiva',
    confirmedAt: '2026-08-14 09:15',
    checkedIn: false
  },
  {
    id: 'gst-4',
    code: 'ME-0310',
    primaryName: 'Leonardo Martins',
    email: 'leo.martins@empresa.com.br',
    phone: '(31) 99342-8811',
    status: 'recusado',
    adultsCount: 1,
    childrenCount: 0,
    companionNames: [],
    dietaryRestrictions: '',
    messageToCouple: 'Queridos amigos, estarei em uma viagem corporativa inadiável no Japão. Todo meu amor e energias positivas!',
    confirmedAt: '2026-08-08 11:20'
  },
  {
    id: 'gst-5',
    code: 'ME-0771',
    primaryName: 'Família Mendonça Dias',
    email: 'marcelo.mendonca@gmail.com',
    phone: '(21) 98877-6655',
    status: 'confirmado',
    adultsCount: 3,
    childrenCount: 0,
    companionNames: ['Renata Mendonça', 'Lucas Mendonça'],
    dietaryRestrictions: 'Nenhuma',
    messageToCouple: 'Nosso sobrinho vai casar! Viva o Gabriel e a Isabella!',
    tableAssigned: 'Mesa 02 - Família do Noivo',
    confirmedAt: '2026-08-15 17:02',
    checkedIn: true,
    checkedInAt: '15:55'
  },
  {
    id: 'gst-6',
    code: 'ME-0199',
    primaryName: 'Camila & Fernando Peixoto',
    email: 'camila.peixoto@outlook.com',
    phone: '(21) 97654-3210',
    status: 'pendente',
    adultsCount: 2,
    childrenCount: 0,
    companionNames: ['Fernando Peixoto'],
    dietaryRestrictions: '',
    messageToCouple: ''
  }
];

export const INITIAL_MESSAGES: GuestMessage[] = [
  {
    id: 'msg-1',
    authorName: 'Patrícia & Bruno',
    relation: 'Madrinha & Padrinho',
    message: 'Isa e Gabi, acompanhar essa história desde o primeiro café em Ipanema é uma das nossas maiores alegrias! Que a vida a dois seja leve, cheia de gargalhadas e cumplicidade.',
    likes: 24,
    userLiked: false,
    date: 'Ontem às 20:15',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'msg-2',
    authorName: 'Vovó Lourdes Vasconcellos',
    relation: 'Avó da Noiva',
    message: 'Minha netinha amada, que bênção ver você tão radiante. O Gabriel é um jovem de ouro. Que Nossa Senhora cubra de bênçãos o lar de vocês.',
    likes: 38,
    userLiked: true,
    date: '14 de Agosto às 15:30',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'msg-3',
    authorName: 'Thiago Valente',
    relation: 'Amigo de Infância do Noivo',
    message: 'Irmão, prepare o coração porque a festa vai ser histórica! Muito feliz por ver você encontrando a mulher da sua vida. Parabéns ao casal!',
    likes: 19,
    userLiked: false,
    date: '12 de Agosto às 19:44',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  }
];

export const INITIAL_QUOTAS: GiftQuota[] = [
  {
    id: 'q-1',
    title: 'Jantar à luz de velas na Costa Amalfitana',
    category: 'Lua de Mel',
    description: 'Uma noite inesquecível em um terraço com vista para o mar de Positano, com menu degustação e vinhos italianos.',
    targetAmount: 2200,
    currentAmount: 1800,
    suggestedValues: [150, 300, 500, 1000],
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'q-2',
    title: 'Passeio de Barco Privativo pela Gruta Azul em Capri',
    category: 'Experiência',
    description: 'Navegação ao redor da ilha de Capri, paradas para mergulho nas águas cristalinas e brinde com prosecco.',
    targetAmount: 3500,
    currentAmount: 2900,
    suggestedValues: [200, 400, 800, 1500],
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'q-3',
    title: 'Degustação de Brunello di Montalcino na Toscana',
    category: 'Lua de Mel',
    description: 'Tour por vinhedos históricos com almoço harmonizado entre os ciprestes toscanos.',
    targetAmount: 2800,
    currentAmount: 1400,
    suggestedValues: [150, 250, 500, 1000],
    imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'q-4',
    title: 'Dia de Spa dos Recém-Casados no Hotel Belmond',
    category: 'Experiência',
    description: 'Massagem relaxante a dois, banho de imersão com óleos essenciais e ritual revigorante pós-casamento.',
    targetAmount: 1900,
    currentAmount: 1900,
    suggestedValues: [100, 250, 500, 950],
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'q-5',
    title: 'Adega Climatizada para o Nosso Novo Lar',
    category: 'Casa Nova',
    description: 'Para guardarmos as melhores memórias e vinhos das nossas comemorações de aniversário.',
    targetAmount: 4200,
    currentAmount: 2600,
    suggestedValues: [250, 500, 1000, 2000],
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_SUPPLIERS: SupplierItem[] = [
  {
    id: 'sup-1',
    category: 'Espaço & Locação',
    name: 'Villa Splendore',
    contactPerson: 'Renata Bastos (Gerente)',
    phone: '(24) 2233-9000',
    totalValue: 38000,
    paidValue: 38000,
    contractStatus: 'assinado',
    operationalStatus: 'confirmado',
    arrivalSchedule: '07:00 (Abertura de portão)',
    notes: 'Check-in de gerador e climatizadores às 09:00.'
  },
  {
    id: 'sup-2',
    category: 'Gastronomia & Open Bar',
    name: 'Buffet Le Grand Gourmet',
    contactPerson: 'Chef Dominique e Marise',
    phone: '(21) 98112-4455',
    totalValue: 48000,
    paidValue: 40000,
    contractStatus: 'assinado',
    operationalStatus: 'em_montagem',
    arrivalSchedule: '10:00 (Chegada da brigada)',
    notes: 'Ilhas de frios prontas às 15:45. Cardápio especial vegano e sem glúten sinalizado.'
  },
  {
    id: 'sup-3',
    category: 'Flores & Cenografia',
    name: 'Atelier Roberto Flores',
    contactPerson: 'Roberto Vianna',
    phone: '(21) 99778-1234',
    totalValue: 32000,
    paidValue: 32000,
    contractStatus: 'assinado',
    operationalStatus: 'em_montagem',
    arrivalSchedule: '08:00 (Montagem da nave)',
    notes: 'Arco floral do altar principal deve estar finalizado até 14:30 para fotos.'
  },
  {
    id: 'sup-4',
    category: 'Foto & Filme Fine Art',
    name: 'Lucas Pires Fotografia',
    contactPerson: 'Lucas Pires',
    phone: '(21) 99123-9988',
    totalValue: 18500,
    paidValue: 18500,
    contractStatus: 'assinado',
    operationalStatus: 'confirmado',
    arrivalSchedule: '11:00 (Making of noiva)',
    notes: 'Equipe com 3 câmeras, 1 piloto de drone e 1 assistente de luz.'
  },
  {
    id: 'sup-5',
    category: 'Som, Iluminação & DJ',
    name: 'Audiotech Pro & DJ Rodrigo',
    contactPerson: 'Rodrigo Maia',
    phone: '(21) 98444-5566',
    totalValue: 14000,
    paidValue: 11000,
    contractStatus: 'assinado',
    operationalStatus: 'atencao',
    arrivalSchedule: '09:30 (Passagem de som)',
    notes: 'Aguardando confirmação do rider técnico do quarteto de cordas acústico.'
  },
  {
    id: 'sup-6',
    category: 'Doces Finos & Bolo',
    name: 'Patisserie Délices de France',
    contactPerson: 'Carla Silveira',
    phone: '(21) 97333-8899',
    totalValue: 8500,
    paidValue: 8500,
    contractStatus: 'assinado',
    operationalStatus: 'confirmado',
    arrivalSchedule: '12:30 (Entrega em van refrigerada)',
    notes: '1.200 doces finos e bolo de 5 andares com acabamento em folha de ouro.'
  }
];

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'Teaser Cinematográfico Pré-Wedding nos Vinhedos',
    category: 'Pré-Wedding',
    duration: '03:42',
    views: 412,
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    hostPlatform: 'Vimeo',
    storageOptimizationNote: 'Vimeo PRO 4K Player Integrado • 0% de Carga no Servidor Local',
    description: 'Ensaio poético gravado ao pôr do sol nos vinhedos da Serra Gaúcha, captando a cumplicidade e o carinho dos noivos.',
    publishedDate: '12 de Setembro de 2026'
  },
  {
    id: 'vid-2',
    title: 'Nossa História de Amor: Da Faculdade ao Altar',
    category: 'Depoimentos',
    duration: '06:15',
    views: 689,
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    hostPlatform: 'YouTube',
    storageOptimizationNote: 'YouTube 4K Unlisted • Streaming Ilimitado sem Custo Adicional',
    description: 'Mini documentário com fotos de infância, histórias divertidas contadas pelos padrinhos e os votos secretos dos noivos.',
    publishedDate: '28 de Setembro de 2026'
  },
  {
    id: 'vid-3',
    title: 'Cerimônia Matrimonial & Troca de Alianças (Transmissão 4K)',
    category: 'Cerimônia 4K',
    duration: '42:10',
    views: 1240,
    thumbnailUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    hostPlatform: 'Vimeo',
    storageOptimizationNote: 'Arquivo Master com Download em Alta Resolução e Transmissão Global',
    description: 'Registro completo da cerimônia na capela de cristal com o quarteto de cordas e a bênção dos pais.',
    publishedDate: 'Arquivo Pós-Festa Disponível'
  },
  {
    id: 'vid-4',
    title: 'Melhores Momentos da Pista & Dança dos Noivos',
    category: 'Melhores Momentos',
    duration: '04:50',
    views: 890,
    thumbnailUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    hostPlatform: 'YouTube',
    storageOptimizationNote: 'Aceleração CDN Global • Otimização de Armazenamento Inteligente',
    description: 'A energia contagiante da pista de dança, show de saxofone ao vivo e a celebração inesquecível.',
    publishedDate: 'Arquivo Pós-Festa Disponível'
  }
];

export const INITIAL_PLAYLIST: MusicTrack[] = [
  {
    id: 'mus-1',
    title: 'Perfect Duet',
    artist: 'Ed Sheeran & Beyoncé',
    album: 'Divide (Deluxe)',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80',
    duration: '4:19',
    suggestedBy: 'Mariana & Ricardo (Noivos)',
    moment: 'Valsa dos Noivos',
    genre: 'Romântico / Pop'
  },
  {
    id: 'mus-2',
    title: 'Stand by Me',
    artist: 'Ben E. King / Florence + The Machine',
    album: 'Acoustic Love Classics',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80',
    duration: '3:32',
    suggestedBy: 'Rodrigo Maia (Padrinho)',
    moment: 'Entrada dos Noivos',
    genre: 'Soul / R&B'
  },
  {
    id: 'mus-3',
    title: 'September',
    artist: 'Earth, Wind & Fire',
    album: 'The Best of Earth, Wind & Fire',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80',
    duration: '3:35',
    suggestedBy: 'Camila Alencar (Madrinha)',
    moment: 'Abertura da Pista',
    genre: 'Disco / Funk 70s'
  },
  {
    id: 'mus-4',
    title: 'Viva La Vida',
    artist: 'Coldplay',
    album: 'Viva la Vida or Death and All His Friends',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=80',
    duration: '4:02',
    suggestedBy: 'Lucas Vasconcellos (Irmão)',
    moment: 'Pista de Dança',
    genre: 'Indie Rock / Pop'
  },
  {
    id: 'mus-5',
    title: 'Can\'t Take My Eyes Off You',
    artist: 'Frankie Valli / Lauryn Hill',
    album: 'Timeless Hits',
    coverUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=300&q=80',
    duration: '3:45',
    suggestedBy: 'Dona Helena (Mãe da Noiva)',
    moment: 'Jantar Romântico',
    genre: 'Jazz / Bossa'
  },
  {
    id: 'mus-6',
    title: 'Don\'t Stop Me Now',
    artist: 'Queen',
    album: 'Jazz (Remastered)',
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=300&q=80',
    duration: '3:29',
    suggestedBy: 'Felipe & Bruna',
    moment: 'Pista de Dança',
    genre: 'Classic Rock'
  }
];

export const AVAILABLE_THEMES: ThemeConfig[] = [
  {
    id: 'casamento_elegante',
    name: 'Casamento / Elegante',
    category: 'Casamentos & Alta Noiva',
    tagline: 'Paleta nobre de ouro fosco acetinado, linho champagne e carvão real.',
    primaryColor: '#2C2A29',
    accentColor: '#D4AF37',
    secondaryColor: '#B89151',
    bgLight: '#FDFBF7',
    surfaceColor: '#FAF7F2',
    borderColor: '#E8DFD1',
    textPrimary: '#1A1A1A',
    textSecondary: '#6B655D',
    badgeBg: '#F3ECDF',
    badgeText: '#7E5A33',
    bannerGradient: 'from-[#2C2A29] via-[#1E1C1B] to-[#121110]',
    sampleEventName: 'Mariana & Ricardo • Casamento dos Sonhos',
    sampleCoupleOrCelebrant: 'Mariana & Ricardo',
    sampleType: 'Casamento Matrimonial',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'infantil_encantado',
    name: 'Infantil Encantado',
    category: 'Aniversários Infantis',
    tagline: 'Mundo dos sonhos com tons lavanda suave, rosa algodão-doce e pó de ouro mágico.',
    primaryColor: '#581C87',
    accentColor: '#EC4899',
    secondaryColor: '#F472B6',
    bgLight: '#FFF5F8',
    surfaceColor: '#FDF2F8',
    borderColor: '#FBCFE8',
    textPrimary: '#500724',
    textSecondary: '#9D174D',
    badgeBg: '#FCE7F3',
    badgeText: '#BE185D',
    bannerGradient: 'from-[#701A75] via-[#4A044E] to-[#2E1065]',
    sampleEventName: 'Jardim Encantado da Luísa • 1º Aninho',
    sampleCoupleOrCelebrant: 'Luísa & Família',
    sampleType: 'Festa Infantil Encantada',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'infantil_aventura',
    name: 'Infantil Aventura',
    category: 'Aniversários Infantis & Safari',
    tagline: 'Expedição safari com verde floresta, terracota explorador e tons de selva tropical.',
    primaryColor: '#14532D',
    accentColor: '#D97706',
    secondaryColor: '#16A34A',
    bgLight: '#F0FDF4',
    surfaceColor: '#DCFCE7',
    borderColor: '#BBF7D0',
    textPrimary: '#052E16',
    textSecondary: '#166534',
    badgeBg: '#FEF3C7',
    badgeText: '#92400E',
    bannerGradient: 'from-[#14532D] via-[#0F391E] to-[#062211]',
    sampleEventName: 'Expedição Safari dos Irmãos • Theo & Arthur (5 Anos)',
    sampleCoupleOrCelebrant: 'Theo & Arthur',
    sampleType: 'Aventura Safari Infantil',
    coverImage: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'teen_15anos',
    name: '15 Anos / Teen',
    category: 'Debutantes & Festas Teens',
    tagline: 'Vibe balada premium com neon ultravioleta, magenta elétrico e contrastes vibrantes.',
    primaryColor: '#3B0764',
    accentColor: '#D946EF',
    secondaryColor: '#8B5CF6',
    bgLight: '#FAF5FF',
    surfaceColor: '#F3E8FF',
    borderColor: '#E9D5FF',
    textPrimary: '#2E1065',
    textSecondary: '#6B21A8',
    badgeBg: '#F3E8FF',
    badgeText: '#7E22CE',
    bannerGradient: 'from-[#4C1D95] via-[#2E1065] to-[#17062B]',
    sampleEventName: 'Sofia Albuquerque • The Midnight Gala (15 Anos)',
    sampleCoupleOrCelebrant: 'Sofia Albuquerque',
    sampleType: 'Festa de Debutante 15 Anos',
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'adulto_comemoracao',
    name: 'Adulto / Comemoração',
    category: 'Bodas, 40/50 Anos & Corporativo',
    tagline: 'Sofisticação cosmopolita com azul marinho imperial, bronze acobreado e grafite.',
    primaryColor: '#0F172A',
    accentColor: '#EA580C',
    secondaryColor: '#C2410C',
    bgLight: '#F8FAFC',
    surfaceColor: '#F1F5F9',
    borderColor: '#CBD5E1',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    badgeBg: '#FFEDD5',
    badgeText: '#9A3412',
    bannerGradient: 'from-[#0F172A] via-[#1E293B] to-[#0A0F1D]',
    sampleEventName: 'Carlos & Renata • Bodas de Ouro & 40 Anos',
    sampleCoupleOrCelebrant: 'Carlos & Renata',
    sampleType: 'Comemoração Adulta & Bodas',
    coverImage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=80'
  }
];

export const ADMIN_MOCK_CLIENTS: AdminClientOverview[] = [
  {
    id: 'cli-01',
    clientName: 'Mariana & Ricardo',
    eventType: 'Casamento Matrimonial Luxo',
    themeId: 'casamento_elegante',
    eventDate: '24/10/2026',
    venue: 'Villa Splendore dos Vinhedos (Petrópolis/RJ)',
    totalTasks: 8,
    completedTasks: 6, // 75%
    confirmedGuests: 180,
    totalInvited: 220,
    budgetTotal: 185000,
    budgetPaid: 148000,
    cerimonialLead: 'Beatriz Vasconcelos',
    status: 'Fase Final'
  },
  {
    id: 'cli-02',
    clientName: 'Sofia Albuquerque',
    eventType: 'Festa de Debutante 15 Anos Glow',
    themeId: 'teen_15anos',
    eventDate: '14/11/2026',
    venue: 'Palace Hall Sunset Lounge (Barra da Tijuca/RJ)',
    totalTasks: 10,
    completedTasks: 9, // 90%
    confirmedGuests: 145,
    totalInvited: 160,
    budgetTotal: 120000,
    budgetPaid: 110000,
    cerimonialLead: 'Rodrigo Medeiros',
    status: 'Semana do Evento'
  },
  {
    id: 'cli-03',
    clientName: 'Theo & Arthur (Irmãos)',
    eventType: 'Aniversário 5 Anos Safari Aventura',
    themeId: 'infantil_aventura',
    eventDate: '05/12/2026',
    venue: 'Espaço Jardins da Colina (Niterói/RJ)',
    totalTasks: 8,
    completedTasks: 4, // 50%
    confirmedGuests: 62,
    totalInvited: 85,
    budgetTotal: 45000,
    budgetPaid: 28000,
    cerimonialLead: 'Juliana Paes (Kids Lead)',
    status: 'Em Planejamento'
  }
];

export const INITIAL_ADDITIONAL_SERVICES: AdditionalServiceItem[] = [
  {
    id: 'add-01',
    name: 'Iluminação Cênica & Cortina de Microleds',
    category: 'Cenografia & Decoração',
    description: 'Pontos focais com refletores warm gold, túnel de fadas e cortina infinita para mesa de doces.',
    price: 4500,
    highlightBadge: 'Mais Pedido',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    popular: true
  },
  {
    id: 'add-02',
    name: 'Bar de Coquetelaria Molecular & Gin Bar VIP',
    category: 'Gastronomia & Bar',
    description: 'Estação sensorial com 8 drinks autorais, defumação com canela, espumas cítricas e taças de cristal.',
    price: 6800,
    highlightBadge: 'Upgrade VIP',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    popular: true
  },
  {
    id: 'add-03',
    name: 'Espaço Kids Lúdico & Brinquedos com Monitores',
    category: 'Kids & Entretenimento',
    description: 'Área com cabanas teepee, oficinas de arte, inflável temático e 2 monitoras dedicadas até o fim da festa.',
    price: 3200,
    highlightBadge: 'Conforto Família',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80',
    popular: false
  },
  {
    id: 'add-04',
    name: 'Totem Fotográfico Instantâneo + Álbum Scrapbook',
    category: 'Áudio & Visual',
    description: 'Fotos ilimitadas reveladas na hora em moldura personalizada, com livro de assinaturas em couro.',
    price: 2900,
    highlightBadge: 'Lembrança Viva',
    imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80',
    popular: true
  },
  {
    id: 'add-05',
    name: 'Pista de Dança Paris & Robô de LED Gigante',
    category: 'Áudio & Visual',
    description: 'Pista vitrificada iluminada com entrada triunfal do robô de 2.8m com pistolas de CO2 e laser show.',
    price: 5200,
    highlightBadge: 'Efeito Uau',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
    popular: false
  }
];

export const INITIAL_DECORATION_PROJECT: DecorationProject = {
  id: 'dec-01',
  themeTitle: 'Jardim Imperial em Ouro Envelhecido & Champagne',
  designerName: 'Letícia Fontana (Cenografia Mega Eventos)',
  status: 'aguardando_aprovacao',
  render3dImages: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80'
  ],
  paletteHex: ['#2C2A29', '#D4AF37', '#B89151', '#FAF7F2', '#E8DFD1'],
  flowerTypes: ['Rosas Inglesas David Austin', 'Hortênsias Brancas', 'Eucalipto Prateado', 'Orquídeas Phalaenopsis'],
  furnitureList: ['Mesas Imperiais de Madeira Maciça', 'Cadeiras Dior Douradas', 'Lustres de Cristal Baccarat', 'Louças Banhadas a Ouro'],
  clientFeedback: 'Adoramos a proposta da mesa de doces! Gostaríamos de reforçar os arranjos aéreos na entrada da nave.'
};

export const INITIAL_CONTRACTED_SERVICES: ContractedServicesDetail = {
  buffetMenu: {
    title: 'Banquete Gastronômico Contemporâneo de 5 Tempos',
    style: 'Serviço Franco-Americano com Ilhas Gastronômicas Volantes',
    itemsIncluded: [
      'Welcome Drink com Tartar de Salmão e Blinis de Caviar',
      'Ilha de Queijos Nobres, Charcutaria Artesanal e Favo de Mel',
      'Jantar Principal: Medalhão de Filé Mignon ao Molho Trufado & Risoto de Parmesão',
      'Opção Vegana: Ravióli de Abóbora Cabotiá com Manteiga de Sálvia e Nozes Tostadas',
      'Sobremesa: Petit Gâteau de Doce de Leite Viçosa com Sorvete de Baunilha de Madagascar',
      'Mesa de Café da Manhã da Madrugada: Mini Churros, Toast de Avocado e Caldinho de Feijão'
    ],
    kidsOptions: ['Mini Burgers Artesanais', 'Nuggets Crocantes de Frango Orgânico', 'Batata Rústica Assada'],
    beverages: ['Vinho Tinto Cabernet Reserva', 'Espumante Brut Rosé', 'Chopp Artesanal', 'Sucos Naturais e Água Prata']
  },
  entertainmentAndKids: {
    attractions: ['DJ Residente Mega Eventos com Live Sax', 'Espaço Kids com Oficinas de Desenho', 'Espaço de Jogos Retrô'],
    monitorsCount: 3,
    hoursOfActivity: 'Das 17:00 às 03:00 (10 horas ininterruptas)'
  },
  audioVisualAndLights: {
    equipment: ['Sonorização Linear Array JBL', 'Grid de Iluminação Cênica DMX', 'Painel de LED P2.5 de 6x3m'],
    djOrBand: 'DJ Raphael Santoro & Banda Soul Groove'
  }
};


