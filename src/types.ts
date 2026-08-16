export type TabType = 'client' | 'rsvp' | 'admin' | 'about';

export interface AdditionalServiceItem {
  id: string;
  name: string;
  category: 'Cenografia & Decoração' | 'Gastronomia & Bar' | 'Kids & Entretenimento' | 'Áudio & Visual';
  description: string;
  price: number;
  highlightBadge?: string;
  imageUrl: string;
  popular: boolean;
}

export interface DecorationProject {
  id: string;
  themeTitle: string;
  designerName: string;
  status: 'aprovado' | 'em_revisao' | 'aguardando_aprovacao';
  approvedAt?: string;
  render3dImages: string[];
  paletteHex: string[];
  flowerTypes: string[];
  furnitureList: string[];
  clientFeedback?: string;
}

export interface ContractedServicesDetail {
  buffetMenu: {
    title: string;
    style: string;
    itemsIncluded: string[];
    kidsOptions: string[];
    beverages: string[];
  };
  entertainmentAndKids: {
    attractions: string[];
    monitorsCount: number;
    hoursOfActivity: string;
  };
  audioVisualAndLights: {
    equipment: string[];
    djOrBand: string;
  };
}

export type EventThemeType =
  | 'casamento_elegante'
  | 'infantil_encantado'
  | 'infantil_aventura'
  | 'teen_15anos'
  | 'adulto_comemoracao';

export interface ThemeConfig {
  id: EventThemeType;
  name: string;
  category: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  secondaryColor: string;
  bgLight: string;
  surfaceColor: string;
  borderColor: string;
  textPrimary: string;
  textSecondary: string;
  badgeBg: string;
  badgeText: string;
  bannerGradient: string;
  sampleEventName: string;
  sampleCoupleOrCelebrant: string;
  sampleType: string;
  coverImage: string;
}

export interface AdminClientOverview {
  id: string;
  clientName: string;
  eventType: string;
  themeId: EventThemeType;
  eventDate: string;
  venue: string;
  totalTasks: number;
  completedTasks: number;
  confirmedGuests: number;
  totalInvited: number;
  budgetTotal: number;
  budgetPaid: number;
  cerimonialLead: string;
  status: 'Em Planejamento' | 'Fase Final' | 'Semana do Evento' | 'Concluído';
}

export interface EventData {
  id: string;
  coupleName: string;
  groomName: string;
  brideName: string;
  eventType: string;
  date: string;
  time: string;
  locationName: string;
  locationAddress: string;
  city: string;
  targetBudget: number;
  spentBudget: number;
  totalInvited: number;
  coverImage: string;
  storyQuote: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface ChecklistItem {
  id: string;
  category: 'Cerimônia' | 'Recepção' | 'Fornecedores' | 'Trajes' | 'Lua de Mel';
  title: string;
  dueDate: string;
  completed: boolean;
  responsible: string;
  priority: 'alta' | 'media' | 'baixa';
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  status: 'concluido' | 'em_andamento' | 'pendente';
  responsiblePerson: string;
  location: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  supplierName: string;
  allocatedAmount: number;
  paidAmount: number;
  isFullyPaid: boolean;
  dueDate: string;
}

export interface GuestRSVP {
  id: string;
  code: string;
  primaryName: string;
  email: string;
  phone: string;
  status: 'confirmado' | 'recusado' | 'pendente';
  adultsCount: number;
  childrenCount: number;
  companionNames: string[];
  dietaryRestrictions: string;
  messageToCouple: string;
  tableAssigned?: string;
  confirmedAt?: string;
  checkedIn?: boolean;
  checkedInAt?: string;
}

export interface GuestMessage {
  id: string;
  authorName: string;
  relation: string; // Ex: 'Padrinho do Noivo', 'Prima da Noiva', 'Amiga de Infância'
  message: string;
  likes: number;
  userLiked?: boolean;
  date: string;
  avatarUrl?: string;
}

export interface GiftQuota {
  id: string;
  title: string;
  category: 'Lua de Mel' | 'Casa Nova' | 'Experiência';
  description: string;
  targetAmount: number;
  currentAmount: number;
  suggestedValues: number[];
  imageUrl: string;
}

export interface SupplierItem {
  id: string;
  category: string;
  name: string;
  contactPerson: string;
  phone: string;
  totalValue: number;
  paidValue: number;
  contractStatus: 'assinado' | 'em_revisao' | 'pendente';
  operationalStatus: 'confirmado' | 'em_montagem' | 'concluido' | 'atencao';
  arrivalSchedule: string;
  notes: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'Pré-Wedding' | 'Cerimônia 4K' | 'Votos Emocionantes' | 'Melhores Momentos' | 'Depoimentos';
  duration: string;
  views: number;
  thumbnailUrl: string;
  videoUrl: string;
  hostPlatform: 'YouTube' | 'Vimeo';
  storageOptimizationNote: string;
  description: string;
  publishedDate: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: string;
  suggestedBy: string;
  moment: 'Pista de Dança' | 'Entrada dos Noivos' | 'Jantar Romântico' | 'Valsa dos Noivos' | 'Abertura da Pista';
  genre: string;
}
