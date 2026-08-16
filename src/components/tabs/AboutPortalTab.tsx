import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  Smartphone, 
  CheckCircle2, 
  Layers, 
  Palette, 
  Video, 
  Music, 
  Send, 
  Users, 
  Utensils, 
  MessageCircle, 
  PackagePlus, 
  ShieldCheck, 
  Archive, 
  Code, 
  Cpu, 
  Clock, 
  DollarSign, 
  Zap, 
  ChevronRight, 
  ExternalLink,
  Flame,
  Award,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { AVAILABLE_THEMES } from '../../data/mockData';
import { EventThemeType, TabType } from '../../types';

interface AboutPortalTabProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectTheme: (theme: EventThemeType) => void;
  currentTheme: EventThemeType;
}

export const AboutPortalTab: React.FC<AboutPortalTabProps> = ({
  onNavigateTab,
  onSelectTheme,
  currentTheme
}) => {
  const [activeSection, setActiveSection] = useState<'visao_geral' | 'funcionalidades' | 'arquitetura' | 'pos_evento'>('visao_geral');

  const activeThemeConfig = AVAILABLE_THEMES.find(t => t.id === currentTheme) || AVAILABLE_THEMES[0];

  const featuresList = [
    {
      id: 1,
      title: '1. Login Exclusivo por Cliente & Evento',
      icon: ShieldCheck,
      category: 'Segurança & Acesso',
      desc: 'Autenticação segura e individualizada por celebração, garantindo privacidade absoluta dos dados, orçamentos e lista de convidados.'
    },
    {
      id: 2,
      title: '2. Página Personalizada e Temática',
      icon: Palette,
      category: 'Identidade Visual',
      desc: 'Cabeçalho customizado com nomes dos anfitriões/celebrantes, data, horário, local e fotos da cenografia em alta definição.'
    },
    {
      id: 3,
      title: '3. Contagem Regressiva em Tempo Real',
      icon: Clock,
      category: 'Experiência & Engajamento',
      desc: 'Relógio dinâmico (dias, horas, minutos e segundos) até o grande momento, criando antecipação emocional para noivos e convidados.'
    },
    {
      id: 4,
      title: '4. Checklist & Acompanhamento dos Preparativos',
      icon: CheckCircle2,
      category: 'Gestão de Tarefas',
      desc: 'Acompanhamento etapa por etapa com categorias (Cerimônia, Recepção, Fornecedores, Trajes), datas-limite e responsáveis.'
    },
    {
      id: 5,
      title: '5. Área de Decoração com Aprovação',
      icon: Sparkles,
      category: 'Cenografia',
      desc: 'Galeria de fotos 3D/renders, paleta de cores e fluxo de aprovação de projeto cenográfico pelo cliente com feedback direto.'
    },
    {
      id: 6,
      title: '6. Playlist Musical (Spotify / YouTube)',
      icon: Music,
      category: 'Atmosfera Sonora',
      desc: 'Sugestão colaborativa de músicas para pista de dança e momentos-chave (entrada, valsa, jantar) com player integrado.'
    },
    {
      id: 7,
      title: '7. Ferramenta de Convite Digital',
      icon: Send,
      category: 'Comunicação',
      desc: 'Geração de convite virtual responsivo com link exclusivo, integração para envio via WhatsApp e compartilhamento rápido.'
    },
    {
      id: 8,
      title: '8. Sistema de Confirmação de Presença (RSVP)',
      icon: Users,
      category: 'Gestão de Convidados',
      desc: 'Formulário inteligente com contagem de adultos/crianças, restrições alimentares, recados e dashboard em tempo real.'
    },
    {
      id: 9,
      title: '9. Buffet, Brinquedos & Serviços Contratados',
      icon: Utensils,
      category: 'Operacional',
      desc: 'Detalhamento transparente do cardápio gastronômico de 5 tempos, espaço kids com monitores, sonorização e atrações.'
    },
    {
      id: 10,
      title: '10. Contato Direto via WhatsApp VIP',
      icon: MessageCircle,
      category: 'Atendimento',
      desc: 'Canal prioritário com a assessora de cerimonial da Mega Eventos para alinhamentos urgentes e esclarecimento de dúvidas.'
    },
    {
      id: 11,
      title: '11. Oferta de Serviços Adicionais (Upgrades)',
      icon: PackagePlus,
      category: 'Vendas & Upsell',
      desc: 'Catálogo de upgrades exclusivos da Mega Eventos: Iluminação cênica, bar de drinks molecular, totem de fotos e robô de LED.'
    },
    {
      id: 12,
      title: '12. Canal de Vídeos com Hospedagem Inteligente',
      icon: Video,
      category: 'Mídia & Otimização',
      desc: 'Canal particular de vídeos (boas-vindas, bastidores, montagem e melhores momentos) via YouTube/Vimeo para otimizar custos de cloud.'
    },
    {
      id: 13,
      title: '13. 5 Modelos Visuais de Alta Conversão',
      icon: Layers,
      category: 'Multi-Tema',
      desc: 'Infantil Encantado, Infantil Aventura, 15 Anos/Teen, Casamento/Elegante e Adulto/Comemoração sobre a mesma arquitetura flexível.'
    },
    {
      id: 14,
      title: '14. Painel Administrativo Intuitivo Multi-Cliente',
      icon: Building2,
      category: 'Gestão Mega Eventos',
      desc: 'Central corporativa para cadastro, monitoramento de prazos, RSVP consolidado e gestão de fornecedores em lote.'
    }
  ];

  const techStack = [
    { name: 'React.js & TypeScript', desc: 'Interface moderna, componentizada e fortemente tipada', icon: Code },
    { name: 'Tailwind CSS & Motion', desc: 'Design System adaptável aos 5 temas com animações fluidas', icon: Palette },
    { name: 'PWA / Mobile-First', desc: 'Instalação como app nativo no iOS/Android e cache offline', icon: Smartphone },
    { name: 'YouTube / Vimeo Embeds', desc: 'Armazenamento de vídeo com custo zero de infraestrutura', icon: Video },
    { name: 'Node.js & REST APIs', desc: 'Backend escalável para sincronização de RSVP e notificações', icon: Cpu },
    { name: 'Cloud Database / MySQL', desc: 'Persistência segura de tarefas, convidados e orçamentos', icon: Layers }
  ];

  return (
    <div className="space-y-8 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
      
      {/* 1. HERO INSTITUCIONAL: MEGA EVENTOS */}
      <div 
        className="rounded-3xl p-7 sm:p-10 text-white relative overflow-hidden border shadow-xl transition-all duration-500"
        style={{
          backgroundColor: '#1E1C1B',
          borderColor: '#3D3833'
        }}
      >
        <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#D6BE96]/10 blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Building2 className="w-64 h-64 text-white" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2]/10 border border-white/20 text-[#D6BE96] text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Documento Oficial de Especificação • Mega Eventos</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold font-serif-luxury tracking-tight leading-tight">
            Plataforma Digital para Gestão & Experiência de Eventos
          </h1>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light">
            Solução desenvolvida para a <strong>Mega Eventos</strong> com foco no relacionamento com clientes após o fechamento de um contrato. Oferecemos uma experiência exclusiva e personalizada desde a fase de preparação até o pós-festa, com foco total em dispositivos móveis e um design moderno, elegante, emocional e simples de usar.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigateTab('client')}
              className="px-5 py-2.5 rounded-xl bg-[#D6BE96] hover:bg-[#C4A97D] text-[#1E1C1B] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>Ver Dashboard do Cliente</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigateTab('admin')}
              className="px-5 py-2.5 rounded-xl bg-[#2E2A27] hover:bg-[#3D3833] text-[#FAF7F2] text-xs font-semibold border border-[#474039] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#D6BE96]" />
              <span>Acessar Painel Corporativo Mega Eventos</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. SUB-NAV OFICIAL */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E8DFD1] pb-3 flex-wrap">
        <div className="inline-flex bg-[#F4EFE6] p-1 rounded-2xl border border-[#E5DCCB] gap-1 max-w-full overflow-x-auto">
          {[
            { id: 'visao_geral', label: '1. Missão & Pilares', icon: Building2 },
            { id: 'funcionalidades', label: '2. As 14 Funcionalidades', icon: CheckCircle2 },
            { id: 'arquitetura', label: '3. Arquitetura & MVP', icon: Cpu },
            { id: 'pos_evento', label: '4. Arquivo Pós-Festa', icon: Archive }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as typeof activeSection)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2C2A29] text-[#FAF7F2] shadow-xs'
                    : 'text-[#6B655D] hover:text-[#1A1A1A] hover:bg-[#EAE2D4]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#D6BE96]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="text-xs text-[#8C7A65] font-medium flex items-center gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-[#B89151]" />
          <span>App • PWA • Web App Responsivo</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: VISÃO GERAL & PILARES DO PROJETO */}
      {/* ========================================================================= */}
      {activeSection === 'visao_geral' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-[#F3ECDF] text-[#7E5A33] flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif-luxury text-[#1A1A1A]">Foco Mobile-First</h3>
              <p className="text-xs text-[#6B655D] leading-relaxed">
                Desenvolvido prioritariamente para navegação em smartphones. Acesso rápido através de PWA com ícone na tela inicial do cliente e convidados.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-[#F3ECDF] text-[#7E5A33] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif-luxury text-[#1A1A1A]">Design Emocional & Elegante</h3>
              <p className="text-xs text-[#6B655D] leading-relaxed">
                Estética visual sofisticada que conecta os anfitriões ao sonho da celebração, com contagem regressiva, ambientação sonora e fotos da decoração.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-[#F3ECDF] text-[#7E5A33] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif-luxury text-[#1A1A1A]">Gestão Automatizada</h3>
              <p className="text-xs text-[#6B655D] leading-relaxed">
                Painel central para a equipe da Mega Eventos gerenciar múltiplos eventos simultaneamente, atualizando checklists, orçamentos e aprovações.
              </p>
            </div>
          </div>

          {/* Os 5 Modelos Visuais de Escopo */}
          <div className="bg-[#FDFBF7] p-7 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65]">
                Requisito Oficial de Escopo
              </span>
              <h3 className="text-xl font-bold font-serif-luxury text-[#1A1A1A]">
                5 Modelos Visuais Distintos sobre a Mesma Base Funcional
              </h3>
              <p className="text-xs text-[#6B655D]">
                A estrutura funcional de dados e regras de negócio é rigorosamente idêntica para todos os modelos, alterando apenas fotos, paleta de cores, tipografia e conteúdo temático:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-1">
              {AVAILABLE_THEMES.map((theme) => {
                const isSelected = currentTheme === theme.id;
                return (
                  <div
                    key={theme.id}
                    onClick={() => onSelectTheme(theme.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? 'border-2 border-[#1E1C1B] bg-[#FAF5EA] shadow-sm'
                        : 'border-[#E8DFD1] bg-[#FAF7F2] hover:border-[#D6BE96]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div 
                        className="w-full h-16 rounded-xl overflow-hidden relative"
                      >
                        <img 
                          src={theme.coverImage} 
                          alt={theme.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 bg-emerald-600 text-white rounded-full p-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#1A1A1A]">{theme.name}</h4>
                        <p className="text-[10px] text-[#7E5A33] font-medium">{theme.category}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`w-full py-1.5 rounded-lg text-[10px] font-bold ${
                        isSelected ? 'bg-[#2C2A29] text-white' : 'bg-[#EAE2D4] text-[#4A4641]'
                      }`}
                    >
                      {isSelected ? 'Ativo' : 'Simular'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 2: MATRIZ COMPLETA DAS 14 FUNCIONALIDADES OFICIAIS */}
      {/* ========================================================================= */}
      {activeSection === 'funcionalidades' && (
        <div className="space-y-6">
          <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65]">
              Matriz de Requisitos Funcionais
            </span>
            <h3 className="text-xl font-bold font-serif-luxury text-[#1A1A1A]">
              14 Funcionalidades Oficiais do Documento de Escopo
            </h3>
            <p className="text-xs text-[#6B655D]">
              Cada item do documento original da Mega Eventos foi integralmente arquitetado no protótipo funcional:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuresList.map((item) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.id}
                  className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#E8DFD1] hover:border-[#D6BE96] transition-all flex items-start gap-3.5 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#F3ECDF] text-[#7E5A33] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-md bg-[#EAE2D4] text-[#524E48]">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[#1A1A1A]">{item.title}</h4>
                    <p className="text-xs text-[#6B655D] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 3: ARQUITETURA TÉCNICA, STACK & PROPOSTA DE MVP */}
      {/* ========================================================================= */}
      {activeSection === 'arquitetura' && (
        <div className="space-y-6">
          
          {/* Tech Stack Cards */}
          <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A65]">
                Stack Tecnológica & Engenharia
              </span>
              <h3 className="text-xl font-bold font-serif-luxury text-[#1A1A1A]">
                Tecnologias Recomendadas para Máxima Escalabilidade
              </h3>
              <p className="text-xs text-[#6B655D]">
                Alinhamento com as habilidades solicitadas no briefing: <em>JavaScript, HTML5, CSS3, React.js, Node.js, PHP/MySQL APIs, Responsive Design e PWA</em>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {techStack.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                    <div className="flex items-center gap-2 text-[#7E5A33]">
                      <Icon className="w-4 h-4" />
                      <h4 className="text-xs font-bold text-[#1A1A1A]">{tech.name}</h4>
                    </div>
                    <p className="text-[11px] text-[#6B655D] leading-relaxed">{tech.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Estratégia de Custos de Vídeo & Armazenamento */}
          <div className="bg-[#1E1C1B] text-white p-7 rounded-3xl border border-[#3D3833] space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-[#D6BE96]">
              <Video className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Otimização Estratégica de Custos</span>
            </div>
            <h3 className="text-xl font-bold font-serif-luxury text-white">
              Arquitetura de Vídeos via YouTube Unlisted / Vimeo Pro
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed max-w-3xl">
              Conforme estipulado no documento de escopo, para evitar custos elevados de largura de banda e armazenamento em nuvem própria (AWS S3 / Google Cloud Storage), a plataforma integra embeds diretos de vídeos não-listados com player customizado sem anúncios, garantindo resolução 4K sem sobrecarregar a infraestrutura do cliente.
            </p>
          </div>

          {/* Roteiro do MVP */}
          <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">
              Estrutura de Lançamento por Fases (Roadmap de MVP)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                  Fase 1 • MVP Core (Semanas 1-3)
                </span>
                <h5 className="text-xs font-bold text-[#1A1A1A]">Experiência do Cliente & RSVP</h5>
                <p className="text-[11px] text-[#6B655D]">
                  Login exclusivo, contagem regressiva, checklist interativo, RSVP com formulário e player musical.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                <span className="text-[10px] font-bold uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                  Fase 2 • Gestão Mega (Semanas 4-6)
                </span>
                <h5 className="text-xs font-bold text-[#1A1A1A]">Painel Multi-Cliente & Decoração</h5>
                <p className="text-[11px] text-[#6B655D]">
                  Painel corporativo com portaria de check-in, aprovação de cenografia 3D e catálogo de serviços adicionais.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                <span className="text-[10px] font-bold uppercase text-purple-800 bg-purple-100 px-2 py-0.5 rounded-md">
                  Fase 3 • Pós-Evento (Semanas 7-8)
                </span>
                <h5 className="text-xs font-bold text-[#1A1A1A]">Arquivo Digital & Mídia</h5>
                <p className="text-[11px] text-[#6B655D]">
                  Conversão automática em portal de memórias pós-festa, download de fotos em alta resolução e canal de vídeo.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: ARQUIVO DIGITAL DE LEMBRANÇAS PÓS-EVENTO */}
      {/* ========================================================================= */}
      {activeSection === 'pos_evento' && (
        <div className="space-y-6">
          <div className="bg-[#FDFBF7] p-7 rounded-3xl border border-[#E8DFD1] shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-xs font-bold border border-[#E7D8BE]">
              <Archive className="w-3.5 h-3.5 text-[#B89151]" />
              Transição Automática Pós-Festa
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif-luxury text-[#1A1A1A]">
              Transformação do Portal em Arquivo Digital de Lembranças
            </h3>
            <p className="text-xs text-[#6B655D] leading-relaxed max-w-3xl">
              Após a realização do evento, o portal desativa o formulário de confirmação e checklist, transformando-se automaticamente em uma galeria viva de recordações. Os convidados e anfitriões podem revisitar a celebração por anos com:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                <h5 className="text-xs font-bold text-[#1A1A1A] flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#B89151]" />
                  Álbum Oficial de Fotos
                </h5>
                <p className="text-[11px] text-[#6B655D]">
                  Fotos profissionais de alta resolução organizadas por momentos da festa com download em lote.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                <h5 className="text-xs font-bold text-[#1A1A1A] flex items-center gap-2">
                  <Video className="w-3.5 h-3.5 text-[#B89151]" />
                  Teaser & Melhores Momentos
                </h5>
                <p className="text-[11px] text-[#6B655D]">
                  Canal de vídeo com a versão cinematográfica da celebração e os depoimentos mais emocionantes.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EBE4D5] space-y-2">
                <h5 className="text-xs font-bold text-[#1A1A1A] flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5 text-[#B89151]" />
                  Mural Eterno de Homenagens
                </h5>
                <p className="text-[11px] text-[#6B655D]">
                  Todas as mensagens e votos de carinho deixados pelos convidados preservados para sempre.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
