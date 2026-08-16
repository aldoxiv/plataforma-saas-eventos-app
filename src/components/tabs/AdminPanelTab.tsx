import React, { useState } from 'react';
import { EventData, GuestRSVP, SupplierItem, BudgetItem, EventThemeType, AdminClientOverview } from '../../types';
import { AVAILABLE_THEMES, ADMIN_MOCK_CLIENTS } from '../../data/mockData';
import { 
  ShieldCheck, 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  Building2, 
  FileText, 
  Printer, 
  Search, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Phone, 
  Calendar, 
  Check, 
  Filter,
  Send,
  MessageCircle,
  Palette,
  Layers,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Sliders,
  CheckCircle,
  ExternalLink,
  Laptop,
  Flame,
  Crown,
  Heart,
  Compass,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelTabProps {
  eventData: EventData;
  guests: GuestRSVP[];
  suppliers: SupplierItem[];
  budget: BudgetItem[];
  currentTheme: EventThemeType;
  onSelectTheme: (theme: EventThemeType) => void;
  onSelectClient?: (clientId: string) => void;
  onToggleGuestCheckIn: (id: string) => void;
  onUpdateSupplierStatus: (id: string, status: SupplierItem['operationalStatus']) => void;
  onAddSupplier: (supplier: Omit<SupplierItem, 'id'>) => void;
  onOpenReportModal: () => void;
}

export const AdminPanelTab: React.FC<AdminPanelTabProps> = ({
  eventData,
  guests,
  suppliers,
  budget,
  currentTheme,
  onSelectTheme,
  onSelectClient,
  onToggleGuestCheckIn,
  onUpdateSupplierStatus,
  onAddSupplier,
  onOpenReportModal
}) => {
  // Navigation inside Corporate Dashboard
  const [adminSection, setAdminSection] = useState<'painel_controle' | 'seletor_temas' | 'portaria' | 'fornecedores'>('painel_controle');

  // Client Selection State
  const [selectedClientId, setSelectedClientId] = useState<string>('cli-01');
  const [themeSimulationSuccess, setThemeSimulationSuccess] = useState<string | null>(null);

  // Search & Filter for Guest Check-in Portaria
  const [searchTerm, setSearchTerm] = useState('');
  const [checkInFilter, setCheckInFilter] = useState<'todos' | 'presentes' | 'ausentes'>('todos');

  // New Supplier Form
  const [isAddingSupplier, setIsAddingSupplier] = useState(false);
  const [newSupName, setNewSupName] = useState('');
  const [newSupCategory, setNewSupCategory] = useState('Decoração & Cenografia');
  const [newSupContact, setNewSupContact] = useState('');
  const [newSupPhone, setNewSupPhone] = useState('');
  const [newSupValue, setNewSupValue] = useState('15000');
  const [newSupArrival, setNewSupArrival] = useState('10:00');

  // Active theme object
  const activeThemeConfig = AVAILABLE_THEMES.find(t => t.id === currentTheme) || AVAILABLE_THEMES[0];

  // Metrics for active event
  const confirmedGuests = guests.filter(g => g.status === 'confirmado');
  const declinedGuests = guests.filter(g => g.status === 'recusado');
  const pendingGuests = guests.filter(g => g.status === 'pendente');
  const totalCheckedIn = guests.filter(g => g.checkedIn).length;
  const totalPeopleConfirmed = confirmedGuests.reduce((acc, g) => acc + g.adultsCount + g.childrenCount, 0);
  const totalDietaryAlerts = confirmedGuests.filter(g => g.dietaryRestrictions.trim().length > 0).length;

  const filteredGuests = guests.filter(g => {
    const matchesSearch = g.primaryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (g.tableAssigned && g.tableAssigned.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;
    if (checkInFilter === 'presentes') return g.checkedIn;
    if (checkInFilter === 'ausentes') return !g.checkedIn && g.status === 'confirmado';
    return true;
  });

  const handleApplyTheme = (themeId: EventThemeType, themeName: string) => {
    onSelectTheme(themeId);
    setThemeSimulationSuccess(themeName);
    setTimeout(() => setThemeSimulationSuccess(null), 3000);
  };

  const handleSelectClientRow = (client: AdminClientOverview) => {
    setSelectedClientId(client.id);
    onSelectTheme(client.themeId);
    if (onSelectClient) {
      onSelectClient(client.id);
    }
    setThemeSimulationSuccess(`${client.clientName} (${client.eventType})`);
    setTimeout(() => setThemeSimulationSuccess(null), 3500);
  };

  const handleCreateSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSupName.trim()) return;

    onAddSupplier({
      name: newSupName.trim(),
      category: newSupCategory,
      contactPerson: newSupContact.trim() || 'Equipe Técnica',
      phone: newSupPhone.trim() || '(21) 99999-0000',
      totalValue: Number(newSupValue) || 10000,
      paidValue: Number(newSupValue) || 10000,
      contractStatus: 'assinado',
      operationalStatus: 'confirmado',
      arrivalSchedule: `${newSupArrival} (Programado)`,
      notes: 'Briefing técnico alinhado com cerimonial Mega Eventos.'
    });

    setNewSupName('');
    setNewSupContact('');
    setNewSupPhone('');
    setIsAddingSupplier(false);
  };

  return (
    <div className="space-y-6 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
      
      {/* 1. TOP CORPORATE HEADER: MEGA EVENTOS ENTERPRISE COMMAND CENTER */}
      <div className="bg-[#1E1C1B] rounded-3xl p-6 sm:p-7 text-[#FAF7F2] border border-[#3D3833] shadow-xl space-y-5">
        
        {/* Breadcrumb & Live System Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2E2A27] pb-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold tracking-wider text-[#D6BE96] uppercase">Mega Eventos Enterprise</span>
            <span className="text-gray-500">/</span>
            <span className="text-gray-300 font-medium">Painel Corporativo de Gestão Automatizada</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14532D]/40 text-emerald-400 border border-emerald-500/30 text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Sincronização Ativa • 3 Clientes Operando</span>
            </div>
            <button
              onClick={onOpenReportModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#D6BE96] hover:bg-[#C4A97D] text-[#1E1C1B] text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Gerar Relatório / Dossiê</span>
            </button>
          </div>
        </div>

        {/* Corporate Title & Quick Dropdown Selector */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold font-serif-luxury text-white flex items-center gap-2.5">
              <span>Central de Controle & Modelos Visuais</span>
              <span className="text-xs px-2.5 py-0.5 rounded-md font-sans font-semibold bg-[#2E2A27] text-[#D6BE96] border border-[#474039]">
                v4.0 Multi-Theme
              </span>
            </h2>
            <p className="text-xs text-gray-300 max-w-2xl leading-relaxed">
              Alterne instantaneamente entre os 5 modelos visuais para demonstrar a flexibilidade do design system sobre a mesma base funcional, acompanhando o progresso de tarefas e confirmações de presença.
            </p>
          </div>

          {/* Quick Dropdown: Seletor Automatizado de Temas */}
          <div className="bg-[#2B2724] p-3 rounded-2xl border border-[#474039] space-y-1.5 shrink-0 min-w-[280px]">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-[#D6BE96] flex items-center gap-1">
              <Palette className="w-3.5 h-3.5" />
              <span>Seletor de Modelo Visual Ativo:</span>
            </label>
            <div className="relative">
              <select
                value={currentTheme}
                onChange={(e) => {
                  const val = e.target.value as EventThemeType;
                  const tObj = AVAILABLE_THEMES.find(t => t.id === val);
                  handleApplyTheme(val, tObj?.name || val);
                }}
                className="w-full bg-[#181615] text-xs text-white font-semibold py-2 px-3 rounded-xl border border-[#524B43] focus:border-[#D6BE96] focus:outline-none cursor-pointer"
              >
                {AVAILABLE_THEMES.map(theme => (
                  <option key={theme.id} value={theme.id} className="bg-[#1E1C1B] text-white">
                    {theme.name} ({theme.category})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Feedback alert when theme or client is switched */}
        <AnimatePresence>
          {themeSimulationSuccess && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 px-4 py-2.5 rounded-xl text-xs flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>Tema e Variáveis de Cores Aplicadas com Sucesso:</strong> {themeSimulationSuccess}
                </span>
              </div>
              <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-mono">
                CSS Variables Updated
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. CORPORATE SUB-NAV TABS */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E8DFD1] pb-3 flex-wrap">
        <div className="inline-flex bg-[#F4EFE6] p-1 rounded-2xl border border-[#E5DCCB] gap-1 max-w-full overflow-x-auto">
          {[
            { id: 'painel_controle', label: '1. Painel de Controle (Clientes & RSVP)', icon: Layers },
            { id: 'seletor_temas', label: '2. Catálogo dos 5 Modelos Visuais', icon: Palette },
            { id: 'portaria', label: '3. Portaria VIP & Check-in', icon: UserCheck },
            { id: 'fornecedores', label: '4. Fornecedores & Cronograma', icon: Building2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = adminSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setAdminSection(tab.id as typeof adminSection)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2C2A29] text-[#FAF7F2] shadow-sm'
                    : 'text-[#6B655D] hover:text-[#1A1A1A] hover:bg-[#EAE2D4]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#D6BE96]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="text-xs text-[#8C7A65] flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#B89151]" />
          <span>Tema Ativo: <strong className="text-[#2C2A29]">{activeThemeConfig.name}</strong></span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: PAINEL DE CONTROLE - TABELA DE CLIENTES COM STATUS E RSVP */}
      {/* ========================================================================= */}
      {adminSection === 'painel_controle' && (
        <div className="space-y-6">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65] block">
                Mega Eventos • Carteira Ativa de Clientes
              </span>
              <h3 className="text-lg font-bold font-serif-luxury text-[#1A1A1A]">
                Monitoramento de Clientes & Confirmações de RSVP
              </h3>
              <p className="text-xs text-[#6B655D]">
                Acompanhe o status de preparação, taxa de conversão do RSVP e o modelo visual configurado para cada celebração.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs bg-[#F3ECDF] text-[#7E5A33] px-3 py-1 rounded-full font-semibold border border-[#E7D8BE]">
                3 Eventos em Execução
              </span>
            </div>
          </div>

          {/* Desktop Corporate Table */}
          <div className="bg-[#FDFBF7] rounded-3xl border border-[#E8DFD1] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F4EFE6] border-b border-[#E5DCCB] text-[11px] uppercase tracking-wider font-bold text-[#575047]">
                    <th className="py-3.5 px-4 sm:px-6">Cliente & Tipo de Evento</th>
                    <th className="py-3.5 px-4">Modelo Visual (Tema)</th>
                    <th className="py-3.5 px-4">Status dos Preparativos</th>
                    <th className="py-3.5 px-4">Confirmados via RSVP</th>
                    <th className="py-3.5 px-4">Orçamento</th>
                    <th className="py-3.5 px-4 sm:px-6 text-right">Ação / Simulação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC]">
                  {ADMIN_MOCK_CLIENTS.map((client) => {
                    const isSelected = selectedClientId === client.id;
                    const progressPercent = Math.round((client.completedTasks / client.totalTasks) * 100);
                    const rsvpPercent = Math.round((client.confirmedGuests / client.totalInvited) * 100);
                    const themeObj = AVAILABLE_THEMES.find(t => t.id === client.themeId) || AVAILABLE_THEMES[0];

                    return (
                      <tr 
                        key={client.id}
                        className={`transition-colors ${
                          isSelected ? 'bg-[#FAF5EA] font-medium' : 'hover:bg-[#FAF7F2]'
                        }`}
                      >
                        {/* Cliente e Data */}
                        <td className="py-4 px-4 sm:px-6">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs shadow-xs text-white shrink-0"
                              style={{ backgroundColor: themeObj.primaryColor }}
                            >
                              {client.clientName.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <h4 className="font-bold text-xs sm:text-sm text-[#1A1A1A]">
                                {client.clientName}
                              </h4>
                              <p className="text-[11px] text-[#6B655D]">{client.eventType}</p>
                              <div className="flex items-center gap-1.5 text-[10px] text-[#8C7A65] mt-0.5">
                                <Calendar className="w-3 h-3 text-[#B89151]" />
                                <span>{client.eventDate} • {client.venue}</span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Modelo Visual (Tema) */}
                        <td className="py-4 px-4">
                          <div className="space-y-1">
                            <span 
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border"
                              style={{ 
                                backgroundColor: themeObj.badgeBg, 
                                color: themeObj.badgeText,
                                borderColor: themeObj.borderColor 
                              }}
                            >
                              <span 
                                className="w-2 h-2 rounded-full" 
                                style={{ backgroundColor: themeObj.accentColor }}
                              />
                              <span>{themeObj.name}</span>
                            </span>
                            <p className="text-[10px] text-[#8C7A65] line-clamp-1">{themeObj.category}</p>
                          </div>
                        </td>

                        {/* Progresso das Tarefas */}
                        <td className="py-4 px-4">
                          <div className="space-y-1.5 min-w-[140px]">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="font-semibold text-[#2C2A29]">{progressPercent}% Concluído</span>
                              <span className="text-[#8C7A65]">({client.completedTasks}/{client.totalTasks} tarefas)</span>
                            </div>
                            <div className="w-full h-2 bg-[#EAE2D4] rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full transition-all duration-500"
                                style={{ 
                                  width: `${progressPercent}%`,
                                  backgroundColor: themeObj.accentColor || '#B89151'
                                }}
                              />
                            </div>
                            <span className="text-[10px] text-[#7E5A33] font-medium block">
                              Fase: {client.status}
                            </span>
                          </div>
                        </td>

                        {/* Confirmados RSVP */}
                        <td className="py-4 px-4">
                          <div className="space-y-1 min-w-[130px]">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-base font-bold font-serif-luxury text-[#1A1A1A]">
                                {client.confirmedGuests}
                              </span>
                              <span className="text-[11px] text-[#8C7A65]">
                                / {client.totalInvited} convidados
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-md">
                                {rsvpPercent}% RSVP Confirmado
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Orçamento */}
                        <td className="py-4 px-4">
                          <div className="text-[11px] space-y-0.5">
                            <span className="font-bold text-[#1A1A1A] block">
                              R$ {client.budgetTotal.toLocaleString('pt-BR')}
                            </span>
                            <span className="text-[10px] text-emerald-700 font-medium">
                              Pago: R$ {client.budgetPaid.toLocaleString('pt-BR')}
                            </span>
                          </div>
                        </td>

                        {/* Ações */}
                        <td className="py-4 px-4 sm:px-6 text-right">
                          <button
                            type="button"
                            onClick={() => handleSelectClientRow(client)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-xs ${
                              isSelected
                                ? 'bg-[#2C2A29] text-[#FAF7F2]'
                                : 'bg-[#F4EFE6] text-[#4A4641] hover:bg-[#2C2A29] hover:text-[#FAF7F2]'
                            }`}
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#D6BE96]" />
                            <span>{isSelected ? 'Tema Aplicado' : 'Carregar / Simular'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65]">Total de Convidados Gerenciados</span>
              <h4 className="text-2xl font-bold font-serif-luxury text-[#1A1A1A]">
                {ADMIN_MOCK_CLIENTS.reduce((acc, c) => acc + c.confirmedGuests, 0)} Pessoas
              </h4>
              <p className="text-xs text-emerald-700 font-medium">Sincronizados via formulários inteligentes de RSVP</p>
            </div>

            <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65]">Média de Progresso Geral</span>
              <h4 className="text-2xl font-bold font-serif-luxury text-[#1A1A1A]">71.6% Concluído</h4>
              <p className="text-xs text-[#6B655D]">Checklist de cerimonial executivo em dia</p>
            </div>

            <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65]">Volume Financeiro sob Gestão</span>
              <h4 className="text-2xl font-bold font-serif-luxury text-[#1A1A1A]">R$ 350.000,00</h4>
              <p className="text-xs text-[#6B655D]">Contratos 100% assinados e garantidos</p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 2: SELETOR AUTOMATIZADO DOS 5 MODELOS VISUAIS & SIMULAÇÃO */}
      {/* ========================================================================= */}
      {adminSection === 'seletor_temas' && (
        <div className="space-y-6">
          
          {/* Explanatory Banner */}
          <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-[11px] font-bold border border-[#E7D8BE]">
              <Palette className="w-3.5 h-3.5 text-[#B89151]" />
              Arquitetura Multi-Tema da Mega Eventos
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif-luxury text-[#1A1A1A]">
              5 Modelos Visuais de Alta Conversão
            </h3>
            <p className="text-xs text-[#6B655D] max-w-3xl leading-relaxed">
              Clique em qualquer modelo abaixo para disparar o <strong>Mecanismo de Simulação em Tempo Real</strong>. As variáveis de cores CSS, cartões, fontes e elementos visuais do protótipo inteiro se adaptarão imediatamente para comprovar a versatilidade da plataforma em múltiplos nichos de celebração.
            </p>
          </div>

          {/* Grid of the 5 Visual Themes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AVAILABLE_THEMES.map((theme) => {
              const isCurrent = currentTheme === theme.id;

              return (
                <div
                  key={theme.id}
                  className={`bg-[#FDFBF7] rounded-3xl overflow-hidden border transition-all flex flex-col justify-between hover:shadow-md ${
                    isCurrent
                      ? 'border-2 border-[#1E1C1B] shadow-md bg-[#FAF6EE] ring-2 ring-[#D6BE96]/40'
                      : 'border-[#E8DFD1] hover:border-[#D6BE96]'
                  }`}
                >
                  <div>
                    {/* Theme Cover & Category */}
                    <div className="relative h-40 overflow-hidden bg-black">
                      <img
                        src={theme.coverImage}
                        alt={theme.name}
                        className="w-full h-full object-cover opacity-85"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/70 text-white backdrop-blur-md border border-white/20">
                          {theme.category}
                        </span>
                      </div>

                      {isCurrent && (
                        <div className="absolute top-3 right-3 bg-emerald-500 text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-md">
                          <Check className="w-3 h-3" />
                          <span>Ativo</span>
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3 right-3">
                        <h4 className="text-base font-bold font-serif-luxury text-white">
                          {theme.name}
                        </h4>
                      </div>
                    </div>

                    {/* Theme Info & Palette Swatches */}
                    <div className="p-5 space-y-3.5">
                      <p className="text-xs text-[#575047] leading-relaxed">
                        {theme.tagline}
                      </p>

                      {/* Color Swatches */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] uppercase font-bold text-[#8C7A65] block">
                          Paleta Cromática do Modelo:
                        </span>
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-6 h-6 rounded-lg border border-black/10 shadow-xs"
                            style={{ backgroundColor: theme.primaryColor }}
                            title={`Primária: ${theme.primaryColor}`}
                          />
                          <div 
                            className="w-6 h-6 rounded-lg border border-black/10 shadow-xs"
                            style={{ backgroundColor: theme.accentColor }}
                            title={`Destaque / Acento: ${theme.accentColor}`}
                          />
                          <div 
                            className="w-6 h-6 rounded-lg border border-black/10 shadow-xs"
                            style={{ backgroundColor: theme.secondaryColor }}
                            title={`Secundária: ${theme.secondaryColor}`}
                          />
                          <div 
                            className="w-6 h-6 rounded-lg border border-black/10 shadow-xs"
                            style={{ backgroundColor: theme.bgLight }}
                            title={`Fundo: ${theme.bgLight}`}
                          />
                          <div 
                            className="w-6 h-6 rounded-lg border border-black/10 shadow-xs"
                            style={{ backgroundColor: theme.surfaceColor }}
                            title={`Superfície: ${theme.surfaceColor}`}
                          />
                        </div>
                      </div>

                      {/* Sample Event Suggestion */}
                      <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#EBE4D5] text-[11px] space-y-0.5">
                        <span className="text-[#8C7A65] block text-[10px]">Exemplo de Aplicação:</span>
                        <strong className="text-[#2C2A29] block line-clamp-1">{theme.sampleEventName}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Activation Button */}
                  <div className="p-5 pt-0">
                    <button
                      type="button"
                      onClick={() => handleApplyTheme(theme.id, theme.name)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                        isCurrent
                          ? 'bg-[#1E1C1B] text-[#FAF7F2]'
                          : 'bg-[#F4EFE6] text-[#2C2A29] hover:bg-[#1E1C1B] hover:text-[#FAF7F2]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D6BE96]" />
                      <span>{isCurrent ? 'Tema Ativo no Protótipo' : 'Simular Este Modelo'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Design System Preview Component */}
          <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#8C6D37]" />
                <span>Demonstração ao Vivo do Design System (Tema: {activeThemeConfig.name})</span>
              </h4>
              <span className="text-xs text-[#8C7A65]">CSS Variables Injetadas em Tempo Real</span>
            </div>

            <div 
              className="p-6 rounded-2xl border transition-all space-y-4"
              style={{
                backgroundColor: activeThemeConfig.bgLight,
                borderColor: activeThemeConfig.borderColor,
                color: activeThemeConfig.textPrimary
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span 
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-1 border"
                    style={{
                      backgroundColor: activeThemeConfig.badgeBg,
                      color: activeThemeConfig.badgeText,
                      borderColor: activeThemeConfig.borderColor
                    }}
                  >
                    Exemplo de Badge Temático • {activeThemeConfig.category}
                  </span>
                  <h3 className="text-xl font-bold font-serif-luxury">{activeThemeConfig.sampleEventName}</h3>
                </div>

                <div className="flex gap-2">
                  <button
                    style={{
                      backgroundColor: activeThemeConfig.primaryColor,
                      color: '#FAF7F2'
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                  >
                    Botão Primário
                  </button>
                  <button
                    style={{
                      backgroundColor: activeThemeConfig.accentColor,
                      color: '#1E1C1B'
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                  >
                    Acento Especial
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 3: PORTARIA VIP & CHECK-IN EM TEMPO REAL */}
      {/* ========================================================================= */}
      {adminSection === 'portaria' && (
        <div className="space-y-5">
          {/* Header & Controls */}
          <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold font-serif-luxury text-[#1A1A1A] flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#8C6D37]" />
                <span>Portaria VIP & Validação de Entrada (Check-in)</span>
              </h3>
              <p className="text-xs text-[#6B655D]">
                Controle em tempo real de titulares e convidados que já chegaram à recepção.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 bg-[#F3ECDF] text-[#7E5A33] rounded-xl text-xs font-bold border border-[#E7D8BE]">
                {totalCheckedIn} de {confirmedGuests.length} presentes
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C847A]" />
              <input
                type="text"
                placeholder="Buscar por nome do convidado, mesa ou código VIP (ex: ME-7482)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#D8CCA8] rounded-xl text-xs focus:outline-none focus:border-[#8C6D37]"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-[#F4EFE6] p-1 rounded-xl border border-[#E5DCCB] shrink-0">
              {(['todos', 'presentes', 'ausentes'] as const).map((filterType) => (
                <button
                  key={filterType}
                  type="button"
                  onClick={() => setCheckInFilter(filterType)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                    checkInFilter === filterType
                      ? 'bg-[#2C2A29] text-[#FAF7F2] shadow-xs'
                      : 'text-[#6B655D] hover:text-[#1A1A1A]'
                  }`}
                >
                  {filterType}
                </button>
              ))}
            </div>
          </div>

          {/* Guests Check-in Table */}
          <div className="bg-[#FDFBF7] rounded-2xl border border-[#E8DFD1] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F4EFE6] border-b border-[#E5DCCB] text-[11px] uppercase tracking-wider font-bold text-[#575047]">
                    <th className="py-3 px-4">Código VIP</th>
                    <th className="py-3 px-4">Nome do Titular</th>
                    <th className="py-3 px-4">Mesa Atribuída</th>
                    <th className="py-3 px-4">Acompanhantes</th>
                    <th className="py-3 px-4">Restrições / Notas</th>
                    <th className="py-3 px-4 text-center">Status de Entrada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC]">
                  {filteredGuests.map((guest) => (
                    <tr key={guest.id} className="hover:bg-[#FAF7F2] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-[#8C6D37]">
                        {guest.code}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#1A1A1A]">
                        {guest.primaryName}
                      </td>
                      <td className="py-3 px-4 text-[#6B655D]">
                        {guest.tableAssigned || 'Recepção VIP'}
                      </td>
                      <td className="py-3 px-4 text-[#6B655D]">
                        {guest.adultsCount + guest.childrenCount} pessoa(s)
                      </td>
                      <td className="py-3 px-4">
                        {guest.dietaryRestrictions ? (
                          <span className="text-amber-800 font-semibold bg-amber-50 px-2 py-0.5 rounded-md text-[10px] border border-amber-200">
                            {guest.dietaryRestrictions}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-[10px]">Nenhuma</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleGuestCheckIn(guest.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                            guest.checkedIn
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-[#F4EFE6] text-[#6B655D] hover:bg-[#2C2A29] hover:text-[#FAF7F2]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{guest.checkedIn ? `Presente (${guest.checkedInAt || '19:15'})` : 'Registrar Entrada'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: GESTÃO DE FORNECEDORES E CRONOGRAMA */}
      {/* ========================================================================= */}
      {adminSection === 'fornecedores' && (
        <div className="space-y-5">
          <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div>
              <h3 className="text-base sm:text-lg font-bold font-serif-luxury text-[#1A1A1A] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#8C6D37]" />
                <span>Gestão de Fornecedores & Briefing Operacional</span>
              </h3>
              <p className="text-xs text-[#6B655D]">
                Supervisão de horários de montagem, contatos de emergência e status de execução.
              </p>
            </div>

            <button
              onClick={() => setIsAddingSupplier(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2C2A29] text-[#FAF7F2] text-xs font-bold hover:bg-[#3D3A38] transition-all cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5 text-[#D6BE96]" />
              <span>Novo Fornecedor</span>
            </button>
          </div>

          {/* New Supplier Form Modal */}
          {isAddingSupplier && (
            <form onSubmit={handleCreateSupplier} className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#D8CCA8] space-y-3">
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">Cadastrar Novo Contrato / Fornecedor</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Nome da Empresa (ex: Iluminação Sunset)"
                  value={newSupName}
                  onChange={(e) => setNewSupName(e.target.value)}
                  className="px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl"
                />
                <input
                  type="text"
                  placeholder="Responsável Técnico"
                  value={newSupContact}
                  onChange={(e) => setNewSupContact(e.target.value)}
                  className="px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl"
                />
                <input
                  type="text"
                  placeholder="Telefone"
                  value={newSupPhone}
                  onChange={(e) => setNewSupPhone(e.target.value)}
                  className="px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingSupplier(false)}
                  className="px-3 py-1.5 rounded-xl text-xs text-[#6B655D] hover:bg-[#EAE2D4]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#2C2A29] text-[#FAF7F2]"
                >
                  Salvar Fornecedor
                </button>
              </div>
            </form>
          )}

          {/* Suppliers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suppliers.map((sup) => (
              <div key={sup.id} className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] space-y-3 shadow-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65] block">{sup.category}</span>
                    <h4 className="text-sm font-bold text-[#1A1A1A]">{sup.name}</h4>
                    <p className="text-xs text-[#6B655D] flex items-center gap-1.5 mt-0.5">
                      <Phone className="w-3 h-3 text-[#B89151]" />
                      <span>{sup.contactPerson} • {sup.phone}</span>
                    </p>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                    {sup.operationalStatus}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-[#EFE8DC]">
                  <span className="text-[#8C7A65]">Chegada: <strong className="text-[#2C2A29]">{sup.arrivalSchedule}</strong></span>
                  <span className="font-bold text-[#1A1A1A]">R$ {sup.totalValue.toLocaleString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
