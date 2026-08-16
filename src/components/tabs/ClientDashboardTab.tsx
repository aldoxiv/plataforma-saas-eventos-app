import React, { useState, useEffect } from 'react';
import { EventData, ChecklistItem, TimelineItem, BudgetItem, CountdownTime, DecorationProject, AdditionalServiceItem, EventThemeType } from '../../types';
import { 
  INITIAL_DECORATION_PROJECT, 
  INITIAL_CONTRACTED_SERVICES, 
  INITIAL_ADDITIONAL_SERVICES,
  AVAILABLE_THEMES
} from '../../data/mockData';
import { 
  Heart, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Circle, 
  Plus, 
  DollarSign, 
  PhoneCall, 
  MessageSquare, 
  Sparkles, 
  MapPin, 
  AlertCircle,
  TrendingUp,
  ChevronRight,
  UserCheck,
  Award,
  Send,
  Share2,
  Copy,
  Check,
  Utensils,
  Smile,
  Volume2,
  PackagePlus,
  Layers,
  Palette,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ClientDashboardTabProps {
  eventData: EventData;
  checklist: ChecklistItem[];
  timeline: TimelineItem[];
  budget: BudgetItem[];
  onToggleChecklist: (id: string) => void;
  onAddChecklist: (item: Omit<ChecklistItem, 'id'>) => void;
  onToggleTimelineStatus: (id: string) => void;
  onToggleBudgetPaid: (id: string) => void;
  confirmedGuestsCount: number;
  currentTheme?: EventThemeType;
}

export const ClientDashboardTab: React.FC<ClientDashboardTabProps> = ({
  eventData,
  checklist,
  timeline,
  budget,
  onToggleChecklist,
  onAddChecklist,
  onToggleTimelineStatus,
  onToggleBudgetPaid,
  confirmedGuestsCount,
  currentTheme = 'casamento_elegante'
}) => {
  const activeTheme = AVAILABLE_THEMES.find(t => t.id === currentTheme) || AVAILABLE_THEMES[0];
  // Realtime countdown calculation
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({ days: 68, hours: 14, minutes: 22, seconds: 40 });
  const [selectedChecklistCategory, setSelectedChecklistCategory] = useState<string>('Todos');
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<ChecklistItem['category']>('Cerimônia');
  const [newTaskResponsible, setNewTaskResponsible] = useState('Mariana & Ricardo');
  const [newTaskDueDate, setNewTaskDueDate] = useState('2026-10-15');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [sentCerimonialMsg, setSentCerimonialMsg] = useState(false);
  const [cerimonialMsgText, setCerimonialMsgText] = useState('');

  // Official document states: Decoration Project, Additional Services, and Digital Invite
  const [decorationProject, setDecorationProject] = useState<DecorationProject>(INITIAL_DECORATION_PROJECT);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [requestedUpgrades, setRequestedUpgrades] = useState<string[]>([]);
  const [selectedDecorImg, setSelectedDecorImg] = useState<number>(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState<AdditionalServiceItem | null>(null);
  const [upgradeRequestedSuccess, setUpgradeRequestedSuccess] = useState(false);

  const handleApproveDecoration = () => {
    setDecorationProject(prev => ({
      ...prev,
      status: 'aprovado',
      approvedAt: new Date().toLocaleDateString('pt-BR')
    }));
  };

  const handleCopyInviteLink = () => {
    const inviteUrl = window.location.origin + '?convite=' + eventData.id;
    navigator.clipboard.writeText(inviteUrl);
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 3000);
  };

  const handleRequestUpgrade = (service: AdditionalServiceItem) => {
    if (!requestedUpgrades.includes(service.id)) {
      setRequestedUpgrades(prev => [...prev, service.id]);
    }
    setShowUpgradeModal(service);
    setUpgradeRequestedSuccess(true);
  };

  useEffect(() => {
    const targetDate = new Date(`${eventData.date}T${eventData.time}:00`).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [eventData.date, eventData.time]);

  // Statistics
  const completedTasks = checklist.filter(t => t.completed).length;
  const checklistPercent = Math.round((completedTasks / (checklist.length || 1)) * 100);
  
  const totalAllocatedBudget = budget.reduce((acc, item) => acc + item.allocatedAmount, 0);
  const totalPaidBudget = budget.reduce((acc, item) => acc + item.paidAmount, 0);
  const budgetPercent = Math.round((totalPaidBudget / (totalAllocatedBudget || 1)) * 100);

  const categories = ['Todos', 'Cerimônia', 'Recepção', 'Fornecedores', 'Trajes', 'Lua de Mel'];

  const filteredChecklist = selectedChecklistCategory === 'Todos'
    ? checklist
    : checklist.filter(t => t.category === selectedChecklistCategory);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    onAddChecklist({
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      responsible: newTaskResponsible,
      dueDate: newTaskDueDate,
      completed: false,
      priority: 'media'
    });

    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const handleSendCerimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cerimonialMsgText.trim()) return;
    setSentCerimonialMsg(true);
    setTimeout(() => {
      setSentCerimonialMsg(false);
      setContactModalOpen(false);
      setCerimonialMsgText('');
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      
      {/* 1. Hero Emocional com Contagem Regressiva */}
      <section 
        className="relative rounded-3xl overflow-hidden shadow-xl border text-[#FAF7F2]"
        style={{
          borderColor: activeTheme.borderColor,
          backgroundColor: activeTheme.primaryColor
        }}
      >
        {/* Background Image with theme gradient overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={eventData.coverImage}
            alt={eventData.coupleName}
            className="w-full h-full object-cover object-center opacity-40 scale-105 transition-transform duration-1000 ease-out"
            referrerPolicy="no-referrer"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, #141414, ${activeTheme.primaryColor}CC 40%, transparent)`
            }}
          />
        </div>

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
          
          <div 
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md border text-xs font-semibold shadow-sm"
            style={{
              backgroundColor: `${activeTheme.surfaceColor}35`,
              borderColor: `${activeTheme.borderColor}60`,
              color: activeTheme.accentColor
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: activeTheme.accentColor }} />
            <span>{eventData.eventType || activeTheme.category}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif-luxury font-medium tracking-tight text-[#FAF7F2] leading-tight drop-shadow-sm">
              {eventData.groomName ? (
                <>
                  {eventData.brideName} <br className="sm:hidden" />
                  <span style={{ color: activeTheme.accentColor }} className="font-light">&</span> {eventData.groomName}
                </>
              ) : (
                eventData.coupleName
              )}
            </h1>
            <p className="text-xs sm:text-sm font-light text-[#D4CBBF] max-w-lg mx-auto italic font-serif-luxury">
              {eventData.storyQuote || `“${activeTheme.tagline}”`}
            </p>
          </div>

          {/* Countdown Clock Grid */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-md pt-2">
            {[
              { label: 'Dias', val: timeLeft.days },
              { label: 'Horas', val: timeLeft.hours },
              { label: 'Minutos', val: timeLeft.minutes },
              { label: 'Segundos', val: timeLeft.seconds }
            ].map((item, idx) => (
              <div
                key={idx}
                className="backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border text-center shadow-inner flex flex-col items-center justify-center"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  borderColor: 'rgba(255, 255, 255, 0.2)'
                }}
              >
                <span className="text-xl sm:text-3xl font-serif-luxury font-bold text-[#FAF7F2] tabular-nums">
                  {String(item.val).padStart(2, '0')}
                </span>
                <span 
                  className="text-[9px] sm:text-[11px] uppercase tracking-wider font-semibold mt-0.5"
                  style={{ color: activeTheme.accentColor }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Quick info bar */}
          <div 
            className="flex flex-wrap items-center justify-center gap-4 text-xs pt-2 border-t w-full"
            style={{ 
              borderColor: 'rgba(255, 255, 255, 0.2)',
              color: '#F4EFE6'
            }}
          >
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5" style={{ color: activeTheme.accentColor }} />
              {eventData.date} • {eventData.time}
            </span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5" style={{ color: activeTheme.accentColor }} />
              {eventData.locationName}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Métricas Chave do Evento (KPIs Dinâmicos) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        
        {/* Card 1: RSVP Status */}
        <div 
          className="p-4 sm:p-5 rounded-2xl border shadow-xs relative overflow-hidden group transition-all"
          style={{
            backgroundColor: activeTheme.surfaceColor,
            borderColor: activeTheme.borderColor
          }}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider" style={{ color: activeTheme.textSecondary }}>
              RSVP Confirmados
            </span>
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center font-bold"
              style={{ backgroundColor: activeTheme.badgeBg, color: activeTheme.badgeText }}
            >
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-serif-luxury font-bold" style={{ color: activeTheme.textPrimary }}>
              {confirmedGuestsCount}
            </span>
            <span className="text-xs" style={{ color: activeTheme.textSecondary }}>
              / {eventData.totalInvited} convidados
            </span>
          </div>
          <div className="mt-3 w-full bg-black/5 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ 
                backgroundColor: activeTheme.accentColor,
                width: `${Math.min(100, Math.round((confirmedGuestsCount / eventData.totalInvited) * 100))}%` 
              }}
            />
          </div>
        </div>

        {/* Card 2: Checklist Progress */}
        <div 
          className="p-4 sm:p-5 rounded-2xl border shadow-xs relative overflow-hidden group transition-all"
          style={{
            backgroundColor: activeTheme.surfaceColor,
            borderColor: activeTheme.borderColor
          }}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider" style={{ color: activeTheme.textSecondary }}>
              Tarefas Concluídas
            </span>
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: activeTheme.badgeBg, color: activeTheme.badgeText }}
            >
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-serif-luxury font-bold" style={{ color: activeTheme.textPrimary }}>
              {checklistPercent}%
            </span>
            <span className="text-xs" style={{ color: activeTheme.textSecondary }}>
              ({completedTasks}/{checklist.length})
            </span>
          </div>
          <div className="mt-3 w-full bg-black/5 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ 
                backgroundColor: activeTheme.primaryColor,
                width: `${checklistPercent}%` 
              }}
            />
          </div>
        </div>

        {/* Card 3: Budget Executed */}
        <div 
          className="p-4 sm:p-5 rounded-2xl border shadow-xs relative overflow-hidden group transition-all"
          style={{
            backgroundColor: activeTheme.surfaceColor,
            borderColor: activeTheme.borderColor
          }}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider" style={{ color: activeTheme.textSecondary }}>
              Orçamento Quitado
            </span>
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: activeTheme.badgeBg, color: activeTheme.badgeText }}
            >
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-xl sm:text-2xl font-serif-luxury font-bold" style={{ color: activeTheme.textPrimary }}>
              R$ {(totalPaidBudget / 1000).toFixed(1)}k
            </span>
            <span className="text-[11px]" style={{ color: activeTheme.textSecondary }}>
              de R$ {(totalAllocatedBudget / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="mt-3 w-full bg-black/5 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ 
                backgroundColor: activeTheme.accentColor,
                width: `${budgetPercent}%` 
              }}
            />
          </div>
        </div>

        {/* Card 4: Cerimonial Hotline */}
        <div 
          className="p-4 sm:p-5 rounded-2xl border shadow-xs flex flex-col justify-between"
          style={{
            backgroundColor: activeTheme.surfaceColor,
            borderColor: activeTheme.borderColor
          }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider" style={{ color: activeTheme.badgeText }}>
                Assessoria VIP
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h4 className="text-sm font-serif-luxury font-semibold mt-1" style={{ color: activeTheme.textPrimary }}>
              Helena Vasconcellos
            </h4>
            <p className="text-[11px]" style={{ color: activeTheme.textSecondary }}>
              Mega Eventos Cerimonial
            </p>
          </div>
          <button
            onClick={() => setContactModalOpen(true)}
            className="mt-3 w-full py-2 px-3 rounded-xl text-xs font-medium transition-opacity hover:opacity-90 flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            style={{
              backgroundColor: activeTheme.primaryColor,
              color: '#FAF7F2'
            }}
          >
            <MessageSquare className="w-3.5 h-3.5" style={{ color: activeTheme.accentColor }} />
            <span>Falar com Cerimonial</span>
          </button>
        </div>
      </section>

      {/* 3. Grid Principal: Checklist dos Noivos & Cronograma do Dia D */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Coluna Esquerda: Checklist Interativo (7 cols) */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
                Planejamento & Etapas
              </span>
              <h3 className="text-xl font-serif-luxury font-semibold text-[#1A1A1A]">
                Checklist dos Noivos
              </h3>
            </div>
            <button
              onClick={() => setIsAddingTask(!isAddingTask)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3ECDF] hover:bg-[#E8DFC8] text-[#6E5025] text-xs font-medium border border-[#D6BE96] transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nova Tarefa</span>
            </button>
          </div>

          {/* Barra de Progresso Visual Dinâmica do Checklist */}
          <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8DFD1] shadow-xs space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-medium text-[#4A4641] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B89151]" />
                Progresso dos Preparativos
              </span>
              <span className="font-semibold text-[#7E5A33]">
                {completedTasks} de {checklist.length} concluídos ({checklistPercent}%)
              </span>
            </div>
            <div className="w-full bg-[#EFE9DD] rounded-full h-2.5 overflow-hidden p-0.5 border border-[#E5DCCB]/60">
              <motion.div
                className="bg-gradient-to-r from-[#B89151] via-[#D6BE96] to-[#7E5A33] h-full rounded-full"
                initial={false}
                animate={{ width: `${checklistPercent}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <p className="text-[11px] text-[#8C847A] italic">
              {checklistPercent === 100
                ? '✨ Parabéns! Todos os preparativos foram concluídos para o Grande Dia!'
                : `Faltam apenas ${checklist.length - completedTasks} tarefas para deixar tudo perfeito para o "Sim".`}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedChecklistCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedChecklistCategory === cat
                    ? 'bg-[#2C2A29] text-[#FAF7F2]'
                    : 'bg-[#F4EFE6] text-[#6B655D] hover:bg-[#EBE4D6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Add Task Quick Form */}
          <AnimatePresence>
            {isAddingTask && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleCreateTask}
                className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#D8CCA8] space-y-3"
              >
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4641]">Descrição da Tarefa:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Aprovar lembrancinhas de casamento"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] font-medium text-[#70685E]">Categoria:</label>
                    <select
                      value={newTaskCategory}
                      onChange={(e) => setNewTaskCategory(e.target.value as ChecklistItem['category'])}
                      className="w-full px-2 py-1.5 text-xs bg-white border border-[#D8CCA8] rounded-lg"
                    >
                      <option value="Cerimônia">Cerimônia</option>
                      <option value="Recepção">Recepção</option>
                      <option value="Fornecedores">Fornecedores</option>
                      <option value="Trajes">Trajes</option>
                      <option value="Lua de Mel">Lua de Mel</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[#70685E]">Responsável:</label>
                    <input
                      type="text"
                      value={newTaskResponsible}
                      onChange={(e) => setNewTaskResponsible(e.target.value)}
                      className="w-full px-2 py-1.5 text-xs bg-white border border-[#D8CCA8] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[#70685E]">Prazo:</label>
                    <input
                      type="date"
                      value={newTaskDueDate}
                      onChange={(e) => setNewTaskDueDate(e.target.value)}
                      className="w-full px-2 py-1.5 text-xs bg-white border border-[#D8CCA8] rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddingTask(false)}
                    className="px-3 py-1.5 text-xs text-[#70685E] hover:underline"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#2C2A29] text-[#FAF7F2] text-xs font-semibold rounded-lg hover:bg-[#3D3A38]"
                  >
                    Adicionar
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Checklist Task Items */}
          <div className="space-y-2.5">
            {filteredChecklist.map((task) => (
              <div
                key={task.id}
                onClick={() => onToggleChecklist(task.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                  task.completed
                    ? 'bg-[#F9F6F0]/60 border-[#E8DFD1] opacity-75'
                    : 'bg-[#FDFBF7] border-[#E8DFD1] hover:border-[#D6BE96] hover:shadow-xs'
                }`}
              >
                <div className="mt-0.5 text-[#8C6D37]">
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#C4B184]" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-xs sm:text-sm font-medium leading-snug ${
                    task.completed ? 'line-through text-[#8C847A]' : 'text-[#2C2A29]'
                  }`}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#F4EFE6] text-[#70685E] font-medium border border-[#E5DCCB]">
                      {task.category}
                    </span>
                    <span className="text-[10px] text-[#8C847A]">
                      Resp: {task.responsible}
                    </span>
                    <span className="text-[10px] text-[#8C847A]">
                      • Prazo: {task.dueDate.split('-').reverse().join('/')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Coluna Direita: Cronograma do Dia D (5 cols) */}
        <section className="lg:col-span-5 space-y-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
              Dia 24 de Outubro
            </span>
            <h3 className="text-xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Cronograma do Dia D
            </h3>
          </div>

          <div className="bg-[#FDFBF7] rounded-3xl p-5 border border-[#E8DFD1] shadow-xs space-y-4">
            <div className="space-y-4 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E8DFD1]">
              {timeline.map((item) => {
                const isDone = item.status === 'concluido';
                const isCurrent = item.status === 'em_andamento';

                return (
                  <div
                    key={item.id}
                    onClick={() => onToggleTimelineStatus(item.id)}
                    className="relative pl-8 group cursor-pointer"
                  >
                    {/* Node Dot */}
                    <div
                      className={`absolute left-1.5 top-1 w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600'
                          : isCurrent
                          ? 'bg-[#B89151] border-[#B89151] animate-pulse'
                          : 'bg-[#FDFBF7] border-[#C4B184]'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EBE4D5] hover:border-[#D6BE96] transition-all">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#8C6D37]">
                          {item.time}
                        </span>
                        <span className={`text-[9px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                          isDone
                            ? 'bg-emerald-100 text-emerald-800'
                            : isCurrent
                            ? 'bg-[#F3ECDF] text-[#7E5A33] border border-[#D6BE96]'
                            : 'bg-[#EFE9DD] text-[#70685E]'
                        }`}>
                          {isDone ? 'Realizado' : isCurrent ? 'Em Andamento' : 'Pendente'}
                        </span>
                      </div>

                      <h5 className="text-xs sm:text-sm font-semibold text-[#1A1A1A] mt-1">
                        {item.title}
                      </h5>
                      <p className="text-[11px] text-[#6B655D] mt-0.5 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-2 text-[10px] text-[#8C847A] flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-[#B89151]" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* 4. Gestão Financeira & Orçamento Resumido */}
      <section className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 border border-[#E8DFD1] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
              Controle de Investimentos
            </span>
            <h3 className="text-xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Orçamento dos Noivos
            </h3>
          </div>
          <div className="text-right">
            <span className="text-xs text-[#8C847A]">Total Investido:</span>
            <span className="text-base sm:text-lg font-serif-luxury font-bold text-[#1A1A1A] ml-2">
              R$ {totalAllocatedBudget.toLocaleString('pt-BR')},00
            </span>
          </div>
        </div>

        {/* Budget list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {budget.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1] flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C7A65]">
                    {item.category}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    item.isFullyPaid
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.isFullyPaid ? 'Quitado' : 'Parcela Pendente'}
                  </span>
                </div>
                <h5 className="text-xs sm:text-sm font-semibold text-[#1A1A1A] mt-1 line-clamp-1">
                  {item.supplierName}
                </h5>
              </div>

              <div className="pt-2 border-t border-[#E8DFD1] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8C847A] block">Valor Contratado</span>
                  <span className="text-xs font-bold text-[#2C2A29]">
                    R$ {item.allocatedAmount.toLocaleString('pt-BR')}
                  </span>
                </div>

                <button
                  onClick={() => onToggleBudgetPaid(item.id)}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-all ${
                    item.isFullyPaid
                      ? 'bg-[#E5DCCB] text-[#524E48] hover:bg-[#D6CCA8]'
                      : 'bg-[#2C2A29] text-[#FAF7F2] hover:bg-[#3D3A38]'
                  }`}
                >
                  {item.isFullyPaid ? 'Ver Detalhes' : 'Registrar Quitação'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FERRAMENTA DE CONVITE DIGITAL & COMPARTILHAMENTO (Requisito Oficial) */}
      <section className="bg-gradient-to-br from-[#FAF7F2] to-[#F3ECDF] rounded-3xl p-6 sm:p-8 border border-[#E0D3BE] shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAE2D4] text-[#7E5A33] text-[10px] font-bold uppercase tracking-wider mb-1">
              <Send className="w-3 h-3" />
              Ferramenta de Comunicação
            </div>
            <h3 className="text-xl font-serif-luxury font-bold text-[#1A1A1A]">
              Convite Digital & Acesso dos Convidados
            </h3>
            <p className="text-xs text-[#6B655D]">
              Envie o link exclusivo do evento para seus amigos e familiares confirmarem presença (RSVP) e enviarem músicas:
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyInviteLink}
              className="px-4 py-2 rounded-xl bg-white border border-[#D6BE96] text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF7F2] transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {copiedInvite ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#B89151]" />}
              <span>{copiedInvite ? 'Link Copiado!' : 'Copiar Link'}</span>
            </button>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Olá! Você é nosso convidado de honra para o evento de ${eventData.coupleName}. Acesse nosso portal exclusivo para confirmar presença e conferir todos os detalhes: ${window.location.origin}`)}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Enviar no WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Card Preview do Convite */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD1] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#1E1C1B] text-[#D6BE96] flex items-center justify-center font-serif-luxury text-xl font-bold shrink-0">
              ME
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#8C7A65]">Convite Oficial Ativo</span>
              <h4 className="text-sm sm:text-base font-serif-luxury font-bold text-[#1A1A1A]">{eventData.coupleName}</h4>
              <p className="text-xs text-[#70685E] flex items-center gap-1 mt-0.5">
                <Calendar className="w-3 h-3 text-[#B89151]" /> {eventData.date} às {eventData.time} • {eventData.locationName}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-[#8C7A65] block">Acesso com RSVP Inteligente</span>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Link Ativo & Conectado
            </span>
          </div>
        </div>
      </section>

      {/* 6. ÁREA DEDICADA À DECORAÇÃO COM APROVAÇÃO (Requisito Oficial) */}
      <section className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 border border-[#E8DFD1] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-[#B89151]" />
              Cenografia Exclusiva Mega Eventos
            </div>
            <h3 className="text-xl font-serif-luxury font-bold text-[#1A1A1A]">
              Projeto de Decoração & Cenografia 3D
            </h3>
            <p className="text-xs text-[#6B655D]">
              Acompanhe o andamento da decoração e aprove o projeto desenvolvido pela nossa equipe cenográfica:
            </p>
          </div>

          <div>
            {decorationProject.status === 'aprovado' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Projeto Aprovado pelos Anfitriões
              </span>
            ) : (
              <button
                onClick={handleApproveDecoration}
                className="px-5 py-2 rounded-xl bg-[#2C2A29] hover:bg-[#3D3A38] text-[#FAF7F2] text-xs font-bold transition-all flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D6BE96]" />
                <span>Aprovar Projeto de Decoração</span>
              </button>
            )}
          </div>
        </div>

        {/* Galeria de Fotos e Renders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-2xl overflow-hidden h-72 sm:h-96 relative border border-[#E8DFD1] shadow-inner">
              <img 
                src={decorationProject.render3dImages[selectedDecorImg]} 
                alt="Render 3D Decoração"
                className="w-full h-full object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-medium flex items-center gap-1.5">
                <Eye className="w-3 h-3 text-[#D6BE96]" />
                <span>Render Conceitual #{selectedDecorImg + 1}</span>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {decorationProject.render3dImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDecorImg(idx)}
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedDecorImg === idx ? 'border-[#8C6D37] scale-105 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Especificações & Paleta */}
          <div className="lg:col-span-4 bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C7A65]">
                {decorationProject.themeTitle}
              </h4>
              <p className="text-xs text-[#70685E]">
                Responsável: <strong>{decorationProject.designerName}</strong>
              </p>

              {/* Swatches */}
              <div>
                <span className="text-[10px] uppercase font-bold text-[#8C847A] block mb-1.5">
                  Paleta de Cores Homologada
                </span>
                <div className="flex gap-2">
                  {decorationProject.paletteHex.map((hex, i) => (
                    <div 
                      key={i} 
                      className="w-7 h-7 rounded-lg border border-black/10 shadow-xs"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>

              {/* Flores & Mobília */}
              <div className="space-y-2 pt-1 border-t border-[#E8DFD1]">
                <span className="text-[10px] uppercase font-bold text-[#8C847A] block">
                  Espécies Florais & Mobiliário Nobre
                </span>
                <ul className="text-xs text-[#524E48] space-y-1">
                  {decorationProject.flowerTypes.slice(0, 3).map((fl, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B89151]" />
                      {fl}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8DFD1]">
              <span className="text-[10px] font-semibold text-[#8C7A65] block">Feedback dos Noivos:</span>
              <p className="text-xs italic text-[#524E48] mt-0.5">
                "{decorationProject.clientFeedback}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BUFFET, BRINQUEDOS & OUTROS SERVIÇOS CONTRATADOS (Requisito Oficial) */}
      <section className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 border border-[#E8DFD1] shadow-xs space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-[10px] font-bold uppercase tracking-wider">
            <Utensils className="w-3 h-3 text-[#B89151]" />
            Transparência de Contrato
          </div>
          <h3 className="text-xl font-serif-luxury font-bold text-[#1A1A1A]">
            Buffet, Brinquedos & Serviços Inclusos
          </h3>
          <p className="text-xs text-[#6B655D]">
            Informações detalhadas de todos os itens operacionais já contratados para o evento:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Buffet Card */}
          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-3">
            <div className="flex items-center gap-2 text-[#7E5A33]">
              <Utensils className="w-4 h-4" />
              <h4 className="text-xs font-bold text-[#1A1A1A]">Gastronomia & Buffet 5 Tempos</h4>
            </div>
            <p className="text-xs font-semibold text-[#8C6D37]">{INITIAL_CONTRACTED_SERVICES.buffetMenu.title}</p>
            <ul className="text-xs text-[#6B655D] space-y-1.5">
              {INITIAL_CONTRACTED_SERVICES.buffetMenu.itemsIncluded.slice(0, 4).map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Brinquedos & Kids Card */}
          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-3">
            <div className="flex items-center gap-2 text-[#7E5A33]">
              <Smile className="w-4 h-4" />
              <h4 className="text-xs font-bold text-[#1A1A1A]">Espaço Kids & Brinquedos</h4>
            </div>
            <p className="text-xs font-semibold text-[#8C6D37]">Monitores Dedicados: {INITIAL_CONTRACTED_SERVICES.entertainmentAndKids.monitorsCount} profissionais</p>
            <ul className="text-xs text-[#6B655D] space-y-1.5">
              {INITIAL_CONTRACTED_SERVICES.entertainmentAndKids.attractions.map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 text-[10px] text-[#8C847A] border-t border-[#E8DFD1]">
              Horário: {INITIAL_CONTRACTED_SERVICES.entertainmentAndKids.hoursOfActivity}
            </div>
          </div>

          {/* Som & Luz Card */}
          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-3">
            <div className="flex items-center gap-2 text-[#7E5A33]">
              <Volume2 className="w-4 h-4" />
              <h4 className="text-xs font-bold text-[#1A1A1A]">Sonorização & Iluminação</h4>
            </div>
            <p className="text-xs font-semibold text-[#8C6D37]">{INITIAL_CONTRACTED_SERVICES.audioVisualAndLights.djOrBand}</p>
            <ul className="text-xs text-[#6B655D] space-y-1.5">
              {INITIAL_CONTRACTED_SERVICES.audioVisualAndLights.equipment.map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. SERVIÇOS ADICIONAIS DA MEGA EVENTOS (Requisito Oficial) */}
      <section className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 border border-[#E8DFD1] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-[10px] font-bold uppercase tracking-wider mb-1">
              <PackagePlus className="w-3 h-3 text-[#B89151]" />
              Catálogo VIP
            </div>
            <h3 className="text-xl font-serif-luxury font-bold text-[#1A1A1A]">
              Serviços Adicionais & Upgrades da Mega Eventos
            </h3>
            <p className="text-xs text-[#6B655D]">
              Eleve ainda mais a experiência dos seus convidados com nossos serviços opcionais exclusivos:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INITIAL_ADDITIONAL_SERVICES.map((srv) => {
            const isRequested = requestedUpgrades.includes(srv.id);
            return (
              <div 
                key={srv.id}
                className="bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#E8DFD1] hover:border-[#D6BE96] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 overflow-hidden relative">
                    <img 
                      src={srv.imageUrl} 
                      alt={srv.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all"
                      referrerPolicy="no-referrer"
                    />
                    {srv.highlightBadge && (
                      <span className="absolute top-2.5 right-2.5 bg-[#2C2A29]/90 backdrop-blur-md text-[#D6BE96] text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {srv.highlightBadge}
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[9px] uppercase font-bold text-[#8C7A65] block">{srv.category}</span>
                    <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">{srv.name}</h4>
                    <p className="text-[11px] text-[#6B655D] leading-relaxed">{srv.description}</p>
                  </div>
                </div>

                <div className="p-4 pt-0 flex items-center justify-between border-t border-[#E8DFD1]/60 mt-2">
                  <div>
                    <span className="text-[10px] text-[#8C847A] block">Valor Adicional</span>
                    <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                      R$ {srv.price.toLocaleString('pt-BR')},00
                    </span>
                  </div>

                  <button
                    onClick={() => handleRequestUpgrade(srv)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isRequested
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[#2C2A29] hover:bg-[#3D3A38] text-white'
                    }`}
                  >
                    {isRequested ? 'Solicitado' : 'Solicitar Upgrade'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upgrade Request Success Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full p-6 border border-[#E7D8BE] shadow-2xl relative space-y-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-serif-luxury font-bold text-[#1A1A1A]">
                Solicitação de Upgrade Registrada!
              </h4>
              <p className="text-xs text-[#6B655D]">
                Você selecionou <strong>{showUpgradeModal.name}</strong> (R$ {showUpgradeModal.price.toLocaleString('pt-BR')},00). Nossa equipe do cerimonial entrará em contato via WhatsApp para incluir no contrato.
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowUpgradeModal(null)}
                className="w-full py-2.5 rounded-xl bg-[#2C2A29] text-white text-xs font-bold hover:bg-[#3D3A38]"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cerimonial Contact Quick Modal */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full p-6 border border-[#E7D8BE] shadow-2xl relative space-y-4">
            <div className="flex items-center gap-3 border-b border-[#E8DFD1] pb-4">
              <div className="w-12 h-12 rounded-full bg-[#2C2A29] text-[#E7D8BE] flex items-center justify-center font-serif-luxury text-lg font-bold">
                HV
              </div>
              <div>
                <h4 className="text-sm font-serif-luxury font-bold text-[#1A1A1A]">
                  Helena Vasconcellos
                </h4>
                <p className="text-xs text-[#70685E]">
                  Head de Cerimonial • Mega Eventos Exclusive
                </p>
              </div>
            </div>

            {sentCerimonialMsg ? (
              <div className="py-6 text-center text-xs text-emerald-800 space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-semibold text-sm">Mensagem Enviada para Helena!</p>
                <p className="text-[#6B655D]">Sua assessora retornará em instantes via WhatsApp VIP.</p>
              </div>
            ) : (
              <form onSubmit={handleSendCerimonial} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#4A4641] mb-1">
                    Dúvida ou solicitação urgente dos Noivos:
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Ex: Helena, gostaríamos de ajustar o horário da entrada dos padrinhos..."
                    value={cerimonialMsgText}
                    onChange={(e) => setCerimonialMsgText(e.target.value)}
                    className="w-full p-3 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setContactModalOpen(false)}
                    className="w-1/2 py-2.5 px-3 rounded-xl bg-[#F4EFE6] text-xs font-medium text-[#70685E] hover:bg-[#EAE2D4]"
                  >
                    Fechar
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2.5 px-3 rounded-xl bg-[#2C2A29] text-xs font-semibold text-[#FAF7F2] hover:bg-[#3D3A38]"
                  >
                    Enviar Mensagem
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
