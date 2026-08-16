import React, { useState, useRef, useEffect } from 'react';
import { EventData, GuestRSVP, GuestMessage, GiftQuota, VideoItem, MusicTrack } from '../../types';
import { 
  Sparkles, 
  Heart, 
  Send, 
  Check, 
  UserPlus, 
  Trash2, 
  Gift, 
  MapPin, 
  Calendar, 
  Clock, 
  Shirt, 
  Copy, 
  ExternalLink,
  MessageSquare,
  ThumbsUp,
  Search,
  CheckCircle2,
  UtensilsCrossed,
  Compass,
  Play,
  Pause,
  Video,
  Music,
  Plus,
  Tv,
  Film,
  HardDrive,
  Volume2,
  VolumeX,
  Maximize2,
  Share2,
  Disc,
  Radio,
  Sliders,
  CheckCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SuggestMusicModal } from '../modals/SuggestMusicModal';
import { motion, AnimatePresence } from 'motion/react';

interface MediaRsvpTabProps {
  eventData: EventData;
  guests: GuestRSVP[];
  messages: GuestMessage[];
  quotas: GiftQuota[];
  videos: VideoItem[];
  playlist: MusicTrack[];
  onSubmitRsvp: (rsvpData: Omit<GuestRSVP, 'id'>) => void;
  onLikeMessage: (id: string) => void;
  onPostMessage: (msg: Omit<GuestMessage, 'id' | 'likes' | 'userLiked' | 'date'>) => void;
  onAddMusicTrack: (track: Omit<MusicTrack, 'id' | 'coverUrl' | 'duration'>) => void;
  onOpenPixModal: (quota: GiftQuota) => void;
}

export const MediaRsvpTab: React.FC<MediaRsvpTabProps> = ({
  eventData,
  guests,
  messages,
  quotas,
  videos,
  playlist,
  onSubmitRsvp,
  onLikeMessage,
  onPostMessage,
  onAddMusicTrack,
  onOpenPixModal
}) => {
  // Navigation inside Guest portal
  const [activeSubSection, setActiveSubSection] = useState<'rsvp' | 'videos' | 'playlist' | 'mural' | 'presentes' | 'guia'>('rsvp');

  // RSVP Form State
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState<'confirmado' | 'recusado'>('confirmado');
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [companions, setCompanions] = useState<string[]>([]);
  const [dietary, setDietary] = useState<string>('');
  const [customDietary, setCustomDietary] = useState('');
  const [coupleMessage, setCoupleMessage] = useState('');

  // Local state for inline RSVP submission success display
  const [submittedRsvpData, setSubmittedRsvpData] = useState<GuestRSVP | null>(null);

  // Video Player State
  const [selectedVideo, setSelectedVideo] = useState<VideoItem>(videos[0] || null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Spotify Playlist State
  const [activeTrackId, setActiveTrackId] = useState<string | null>(playlist[0]?.id || null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicProgress, setMusicProgress] = useState(35); // in percentage
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Guestbook Form State
  const [muralAuthor, setMuralAuthor] = useState('');
  const [muralRelation, setMuralRelation] = useState('Amigo(a) dos Noivos');
  const [muralText, setMuralText] = useState('');
  const [muralPosted, setMuralPosted] = useState(false);

  // Address copy feedback
  const [addressCopied, setAddressCopied] = useState(false);
  const [videoLinkCopied, setVideoLinkCopied] = useState(false);

  const dietaryChips = [
    'Sem Restrição',
    'Vegetariano',
    'Vegano',
    'Celíaco (Sem Glúten)',
    'Intolerante a Lactose',
    'Alergia a Frutos do Mar',
    'Alergia a Nozes/Amendoim'
  ];

  // Companion Management
  const handleAddCompanion = () => {
    setCompanions([...companions, '']);
    setAdultsCount(prev => prev + 1);
  };

  const handleUpdateCompanion = (index: number, val: string) => {
    const updated = [...companions];
    updated[index] = val;
    setCompanions(updated);
  };

  const handleRemoveCompanion = (index: number) => {
    const updated = companions.filter((_, i) => i !== index);
    setCompanions(updated);
    setAdultsCount(prev => Math.max(1, prev - 1));
  };

  // RSVP Form Submit with In-Screen Success State
  const handleSubmitRsvpForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const randomCode = `ME-${Math.floor(1000 + Math.random() * 9000)}`;
    const finalDietary = dietary === 'Outro' 
      ? customDietary 
      : dietary === 'Sem Restrição' 
      ? '' 
      : [dietary, customDietary].filter(Boolean).join(', ');

    const newRsvp: GuestRSVP = {
      id: `gst-${Date.now()}`,
      code: randomCode,
      primaryName: guestName.trim(),
      email: guestEmail.trim() || 'convidado@megaeventos.com.br',
      phone: guestPhone.trim(),
      status: rsvpStatus,
      adultsCount: rsvpStatus === 'confirmado' ? adultsCount : 1,
      childrenCount: rsvpStatus === 'confirmado' ? childrenCount : 0,
      companionNames: rsvpStatus === 'confirmado' ? companions.filter(c => c.trim().length > 0) : [],
      dietaryRestrictions: finalDietary,
      messageToCouple: coupleMessage.trim(),
      confirmedAt: new Date().toLocaleString('pt-BR'),
      tableAssigned: 'Mesa 08 - Convidados Especiais'
    };

    if (rsvpStatus === 'confirmado') {
      try {
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#B89151', '#2C2A29', '#E8D8BE']
        });
      } catch {
        // safe
      }
    }

    // Call parent handler
    onSubmitRsvp(newRsvp);

    // Update local state to render in-screen success confirmation
    setSubmittedRsvpData(newRsvp);

    // If a sweet message was written, also push to mural automatically
    if (coupleMessage.trim()) {
      onPostMessage({
        authorName: guestName.trim(),
        relation: 'Convidado(a) Confirmado(a)',
        message: coupleMessage.trim()
      });
    }

    // Reset inputs
    setGuestName('');
    setGuestPhone('');
    setGuestEmail('');
    setCompanions([]);
    setCoupleMessage('');
    setCustomDietary('');
  };

  // Video play/pause handlers
  const handleToggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const handleSelectVideo = (video: VideoItem) => {
    setSelectedVideo(video);
    setIsVideoPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setTimeout(() => {
        videoRef.current?.play().catch(() => {});
      }, 100);
    }
  };

  const handleCopyVideoLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(selectedVideo.videoUrl);
      setVideoLinkCopied(true);
      setTimeout(() => setVideoLinkCopied(false), 2500);
    }
  };

  // Spotify simulated music playback with gentle web audio tone
  const playSynthesizedMelody = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.15);
        gain.gain.setValueAtTime(0.04, ctx.currentTime + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.15 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.15);
        osc.stop(ctx.currentTime + idx * 0.15 + 0.35);
      });
    } catch {
      // safe fallback
    }
  };

  const handleToggleMusic = (trackId: string) => {
    if (activeTrackId === trackId && isPlayingMusic) {
      setIsPlayingMusic(false);
    } else {
      setActiveTrackId(trackId);
      setIsPlayingMusic(true);
      playSynthesizedMelody();
    }
  };

  const activeTrack = playlist.find(t => t.id === activeTrackId) || playlist[0];

  // Guestbook Mural post handler
  const handlePostMural = (e: React.FormEvent) => {
    e.preventDefault();
    if (!muralAuthor.trim() || !muralText.trim()) return;

    onPostMessage({
      authorName: muralAuthor.trim(),
      relation: muralRelation,
      message: muralText.trim()
    });

    setMuralPosted(true);
    setMuralAuthor('');
    setMuralText('');
    setTimeout(() => setMuralPosted(false), 3000);
  };

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(eventData.locationAddress);
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2500);
  };

  return (
    <div className="space-y-8 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      
      {/* Sub-navigation Switcher for Guest & Media Experience */}
      <div className="flex justify-center">
        <div className="inline-flex bg-[#F4EFE6] p-1.5 rounded-full border border-[#E5DCCB] shadow-xs max-w-full overflow-x-auto scrollbar-none gap-1">
          {[
            { id: 'rsvp', label: 'RSVP / Presença', icon: CheckCircle2 },
            { id: 'videos', label: 'Canal de Vídeos (Arquivo 4K)', icon: Video },
            { id: 'playlist', label: 'Playlist Spotify', icon: Music },
            { id: 'mural', label: 'Mural de Votos', icon: MessageSquare },
            { id: 'presentes', label: 'Lista de Presentes', icon: Gift },
            { id: 'guia', label: 'Guia do Evento', icon: Compass }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeSubSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubSection(tab.id as typeof activeSubSection)}
                className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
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
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: FORMULÁRIO DE RSVP INTERATIVO COM SUCESSO EM TELA */}
      {/* ========================================================================= */}
      {activeSubSection === 'rsvp' && (
        <section className="max-w-2xl mx-auto bg-[#FDFBF7] rounded-3xl p-6 sm:p-9 border border-[#E8DFD1] shadow-md space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-[11px] font-semibold border border-[#E7D8BE]">
              <Sparkles className="w-3.5 h-3.5 text-[#B89151]" />
              Confirmação de Presença VIP
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Celebre Conosco
            </h2>
            <p className="text-xs text-[#6B655D] max-w-md mx-auto leading-relaxed">
              Por favor, confirme sua presença até o dia <strong>30 de Setembro de 2026</strong> para que possamos acomodá-lo com todo conforto e elegância.
            </p>
          </div>

          {/* SUCESSO EM TELA: Caso o usuário já tenha enviado ou acabou de submeter */}
          {submittedRsvpData ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#FAF7F2] rounded-2xl p-6 border-2 border-[#D6BE96] shadow-sm space-y-4 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#F3ECDF] text-[#8C6D37] flex items-center justify-center mx-auto border border-[#D6BE96]">
                <CheckCircle className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D37]">
                  Resposta Registrada com Sucesso!
                </span>
                <h3 className="text-xl font-serif-luxury font-bold text-[#1A1A1A]">
                  Obrigado, {submittedRsvpData.primaryName}!
                </h3>
                <p className="text-xs text-[#544E47]">
                  {submittedRsvpData.status === 'confirmado'
                    ? `Sua presença foi confirmada para ${submittedRsvpData.adultsCount + submittedRsvpData.childrenCount} pessoa(s). Mal podemos esperar para brindar juntos!`
                    : 'Recebemos sua mensagem. Sentiremos muito a sua falta nesse dia especial!'}
                </p>
              </div>

              {submittedRsvpData.status === 'confirmado' && (
                <div className="bg-white p-4 rounded-xl border border-[#E5DCCB] text-left text-xs space-y-2">
                  <div className="flex justify-between items-center border-b border-[#F0EAE1] pb-2">
                    <span className="text-[#8C847A]">Código do Passe VIP:</span>
                    <span className="font-mono font-bold text-[#2C2A29] px-2 py-0.5 bg-[#F3ECDF] rounded-md">
                      {submittedRsvpData.code}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[#F0EAE1] pb-2">
                    <span className="text-[#8C847A]">Titular:</span>
                    <span className="font-semibold text-[#2C2A29]">{submittedRsvpData.primaryName}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[#F0EAE1] pb-2">
                    <span className="text-[#8C847A]">Total de Acompanhantes:</span>
                    <span className="font-semibold text-[#2C2A29]">
                      {submittedRsvpData.adultsCount - 1} convidado(s) extra(s)
                    </span>
                  </div>
                  {submittedRsvpData.companionNames.length > 0 && (
                    <div className="pt-1">
                      <span className="text-[#8C847A] block mb-1">Nomes Registrados:</span>
                      <p className="text-[#2C2A29] font-medium italic">
                        {submittedRsvpData.companionNames.join(', ')}
                      </p>
                    </div>
                  )}
                  {submittedRsvpData.dietaryRestrictions && (
                    <div className="pt-1 border-t border-[#F0EAE1]">
                      <span className="text-[#8C847A] block">Restrições Alimentares:</span>
                      <span className="text-[#8C6D37] font-semibold">{submittedRsvpData.dietaryRestrictions}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmittedRsvpData(null)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#2C2A29] text-[#FAF7F2] text-xs font-semibold hover:bg-[#3D3A38] transition-all cursor-pointer"
                >
                  Enviar Outra Resposta / Atualizar
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmitRsvpForm} className="space-y-5">
              
              {/* Confirmação: Sim ou Não */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#4A4641]">
                  Confirmação de Presença: *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRsvpStatus('confirmado')}
                    className={`py-3 px-4 rounded-2xl text-xs font-semibold border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      rsvpStatus === 'confirmado'
                        ? 'bg-[#2C2A29] text-[#FAF7F2] border-[#2C2A29] shadow-sm'
                        : 'bg-[#FAF7F2] text-[#6B655D] border-[#E8DFD1] hover:bg-[#F2ECE0]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${rsvpStatus === 'confirmado' ? 'text-[#D6BE96]' : ''}`} />
                    <span>Sim, estarei presente!</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRsvpStatus('recusado')}
                    className={`py-3 px-4 rounded-2xl text-xs font-semibold border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      rsvpStatus === 'recusado'
                        ? 'bg-[#2C2A29] text-[#FAF7F2] border-[#2C2A29] shadow-sm'
                        : 'bg-[#FAF7F2] text-[#6B655D] border-[#E8DFD1] hover:bg-[#F2ECE0]'
                    }`}
                  >
                    <span>Infelizmente não poderei</span>
                  </button>
                </div>
              </div>

              {/* Informações Principais */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4641] mb-1">
                    Nome Completo: *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Dra. Mariana Silva de Castro"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#4A4641] mb-1">
                      Telefone / WhatsApp: *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(21) 99999-9999"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4A4641] mb-1">
                      E-mail (opcional):
                    </label>
                    <input
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                    />
                  </div>
                </div>
              </div>

              {/* Quantidade de Acompanhantes e Lista */}
              {rsvpStatus === 'confirmado' && (
                <div className="space-y-4 pt-3 border-t border-[#E8DFD1]">
                  
                  {/* Seletor de Quantidade de Acompanhantes */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-[#4A4641]">
                        Quantidade de Acompanhantes Extras:
                      </label>
                      <span className="text-xs font-bold text-[#8C6D37] px-2 py-0.5 bg-[#F3ECDF] rounded-md">
                        {adultsCount - 1} acompanhante(s)
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleAddCompanion}
                        className="text-xs text-[#8C6D37] hover:underline font-semibold flex items-center gap-1.5 py-1 cursor-pointer"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>+ Adicionar Nome de Acompanhante</span>
                      </button>
                    </div>

                    {companions.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {companions.map((comp, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <input
                              type="text"
                              placeholder={`Nome completo do acompanhante ${idx + 1}`}
                              value={comp}
                              onChange={(e) => handleUpdateCompanion(idx, e.target.value)}
                              className="flex-1 px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveCompanion(idx)}
                              className="p-2 text-[#8C847A] hover:text-red-600 rounded-lg hover:bg-[#F4EFE6] cursor-pointer"
                              title="Remover acompanhante"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Restrições Alimentares */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-semibold text-[#4A4641] flex items-center gap-1.5">
                      <UtensilsCrossed className="w-3.5 h-3.5 text-[#B89151]" />
                      <span>Restrições Alimentares ou Alergias (Menu do Chef):</span>
                    </label>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {dietaryChips.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => setDietary(chip)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            dietary === chip
                              ? 'bg-[#2C2A29] text-[#FAF7F2] border-[#2C2A29]'
                              : 'bg-[#FAF7F2] text-[#6B655D] border-[#E8DFD1] hover:bg-[#F2ECE0]'
                          }`}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    {dietary && dietary !== 'Sem Restrição' && (
                      <input
                        type="text"
                        placeholder="Detalhes adicionais (Ex: alergia severa a camarão ou intolerância a lactose)"
                        value={customDietary}
                        onChange={(e) => setCustomDietary(e.target.value)}
                        className="w-full mt-2 px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Mensagem para os Noivos */}
              <div>
                <label className="block text-xs font-semibold text-[#4A4641] mb-1">
                  Deixe uma mensagem especial para Mariana & Ricardo:
                </label>
                <textarea
                  rows={3}
                  placeholder="Escreva seus votos, carinho e votos de felicidade..."
                  value={coupleMessage}
                  onChange={(e) => setCoupleMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37] resize-none"
                />
              </div>

              {/* Botão de Envio */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#2C2A29] to-[#1A1A1A] text-[#FAF7F2] text-xs font-semibold tracking-wider uppercase hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D6BE96]" />
                <span>Confirmar Presença & Salvar</span>
              </button>
            </form>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 2: SEÇÃO DE VÍDEOS & ARQUIVO DIGITAL PÓS-FESTA (HTML5 PLAYERS) */}
      {/* ========================================================================= */}
      {activeSubSection === 'videos' && (
        <section className="space-y-8 max-w-5xl mx-auto">
          
          {/* Header da Seção de Vídeos */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3ECDF] text-[#7E5A33] text-[11px] font-semibold border border-[#E7D8BE]">
              <Film className="w-3.5 h-3.5 text-[#B89151]" />
              Arquivo Digital & Vídeos Exclusivos
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Canal de Cinema do Casamento
            </h2>
            <p className="text-xs text-[#6B655D] max-w-2xl mx-auto leading-relaxed">
              Assista aos teasers oficiais, cerimônia completa e melhores momentos com streaming 4K de alta performance hospedado externamente para otimizar custos de armazenamento.
            </p>
          </div>

          {/* Banner de Otimização de Custos de Armazenamento Cloud */}
          <div className="bg-gradient-to-r from-[#2C2A29] to-[#1A1A1A] text-[#FAF7F2] p-4 sm:p-5 rounded-3xl border border-[#444] shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#D6BE96]/20 text-[#D6BE96] flex items-center justify-center shrink-0 border border-[#D6BE96]/30">
                <HardDrive className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-white flex items-center gap-2">
                  <span>Infraestrutura Otimizada & Custo Zero de Storage Local</span>
                  <span className="px-2 py-0.5 text-[10px] bg-[#1DB954]/20 text-[#1DB954] font-semibold rounded-full border border-[#1DB954]/40">
                    Vimeo & YouTube PRO
                  </span>
                </h4>
                <p className="text-[11px] text-gray-300 leading-relaxed max-w-xl">
                  Ao utilizar streaming via players HTML5 conectados às CDNs do Vimeo e YouTube, os noivos economizam 100% dos custos de largura de banda e servidores de mídia, garantindo entrega 4K sem lentidão.
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="text-[11px] text-[#D6BE96] font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 4K Ultra HD
              </span>
            </div>
          </div>

          {/* Player Principal em Destaque (HTML5 puro customizado) */}
          {selectedVideo && (
            <div className="bg-[#1A1A1A] text-white rounded-3xl overflow-hidden border border-[#333] shadow-xl space-y-0">
              <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
                <video
                  ref={videoRef}
                  src={selectedVideo.videoUrl}
                  poster={selectedVideo.thumbnailUrl}
                  controls
                  muted={videoMuted}
                  onPlay={() => setIsVideoPlaying(true)}
                  onPause={() => setIsVideoPlaying(false)}
                  className="w-full h-full object-contain"
                />

                {/* Overlay badge when paused */}
                {!isVideoPlaying && (
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="bg-[#2C2A29]/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                      <Tv className="w-3.5 h-3.5 text-[#D6BE96]" />
                      <span>{selectedVideo.hostPlatform} 4K Cloud Stream</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Informações do Vídeo em Reprodução */}
              <div className="p-5 sm:p-6 bg-[#161616] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2A2A2A]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D6BE96]/20 text-[#D6BE96] border border-[#D6BE96]/30">
                      {selectedVideo.category}
                    </span>
                    <span className="text-xs text-gray-400">• Duração: {selectedVideo.duration}</span>
                    <span className="text-xs text-gray-400">• {selectedVideo.views} visualizações</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-serif-luxury text-white">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-xs text-gray-300 max-w-2xl leading-relaxed">
                    {selectedVideo.description}
                  </p>
                  <p className="text-[11px] text-[#A39B8F] italic">
                    {selectedVideo.storageOptimizationNote}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleCopyVideoLink}
                    className="px-3.5 py-2 bg-[#262626] hover:bg-[#333] text-xs font-semibold rounded-xl text-gray-200 hover:text-white transition-all flex items-center gap-1.5 border border-[#3E3E3E] cursor-pointer"
                  >
                    {videoLinkCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{videoLinkCopied ? 'Link Copiado!' : 'Compartilhar'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Grid de Vídeos do Evento */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wider flex items-center gap-2">
              <Film className="w-4 h-4 text-[#8C6D37]" />
              <span>Catálogo de Vídeos & Capítulos Disponíveis ({videos.length})</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
              {videos.map((vid) => {
                const isCurrent = selectedVideo?.id === vid.id;

                return (
                  <div
                    key={vid.id}
                    onClick={() => handleSelectVideo(vid)}
                    className={`bg-[#FDFBF7] rounded-2xl overflow-hidden border transition-all cursor-pointer group flex flex-col justify-between hover:shadow-md ${
                      isCurrent
                        ? 'border-2 border-[#8C6D37] shadow-sm bg-[#FAF6EE]'
                        : 'border-[#E8DFD1] hover:border-[#D6BE96]'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-video overflow-hidden bg-black">
                        <img
                          src={vid.thumbnailUrl}
                          alt={vid.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Play button overlay */}
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                            isCurrent
                              ? 'bg-[#D6BE96] text-[#2C2A29] scale-110'
                              : 'bg-white/90 text-[#2C2A29] group-hover:scale-110 shadow-lg'
                          }`}>
                            <Play className="w-5 h-5 ml-0.5 fill-current" />
                          </div>
                        </div>

                        {/* Top Tag */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="bg-[#2C2A29]/80 backdrop-blur-md text-[#FAF7F2] text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-white/15">
                            {vid.category}
                          </span>
                        </div>

                        {/* Duration pill */}
                        <div className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                          {vid.duration}
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A] group-hover:text-[#8C6D37] transition-colors line-clamp-1">
                          {vid.title}
                        </h4>
                        <p className="text-xs text-[#6B655D] line-clamp-2 leading-relaxed">
                          {vid.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex items-center justify-between text-[11px] text-[#8C7A65] border-t border-[#EFE8DC] mt-2 pt-2.5">
                      <span className="font-semibold">{vid.hostPlatform} Cloud CDN</span>
                      <span>{vid.publishedDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 3: PLAYLIST MUSICAL DO CASAMENTO (SPOTIFY THEMED) */}
      {/* ========================================================================= */}
      {activeSubSection === 'playlist' && (
        <section className="space-y-6 max-w-4xl mx-auto">
          
          {/* Header no estilo Spotify */}
          <div className="bg-gradient-to-b from-[#1E3A2F] via-[#121212] to-[#121212] rounded-3xl p-6 sm:p-8 text-white border border-[#282828] shadow-2xl space-y-6">
            
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5">
              {/* Album Cover Big */}
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-2xl shrink-0 border border-white/10 relative group">
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
                  alt="Trilha Sonora do Casamento"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Disc className="w-12 h-12 text-[#1DB954] opacity-90 animate-spin-slow" />
                </div>
              </div>

              {/* Playlist Details */}
              <div className="space-y-2 text-center sm:text-left flex-1">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#1DB954] flex items-center justify-center sm:justify-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
                  Playlist Oficial Spotify do Casamento
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif-luxury text-white">
                  Mariana & Ricardo: The Love Soundtrack
                </h2>
                <p className="text-xs text-gray-300 leading-relaxed max-w-xl">
                  Seleção musical para embalar a cerimônia, o jantar e ferver a pista de dança. Sugira as músicas que não podem faltar para o DJ tocar no grande dia!
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[11px] text-gray-400">
                  <span className="font-semibold text-white">Curadoria dos Noivos & Convidados</span>
                  <span>• {playlist.length} músicas selecionadas</span>
                  <span>• Aprox. 45 min de duração</span>
                </div>
              </div>
            </div>

            {/* Spotify Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2A2A2A]">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleToggleMusic(activeTrack.id)}
                  className="w-12 h-12 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-black flex items-center justify-center transition-transform hover:scale-105 shadow-lg shadow-[#1DB954]/30 cursor-pointer"
                >
                  {isPlayingMusic ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
                </button>

                <div>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{activeTrack.title}</h4>
                  <p className="text-[11px] text-gray-400">{activeTrack.artist}</p>
                </div>
              </div>

              {/* Botão Interativo: Sugerir Nova Música */}
              <button
                onClick={() => setIsSuggestModalOpen(true)}
                className="px-4 py-2.5 rounded-full bg-white hover:bg-gray-100 text-black text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 hover:scale-105 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Sugerir Nova Música</span>
              </button>
            </div>

            {/* Currently Playing Visualizer Bar */}
            {isPlayingMusic && (
              <div className="bg-[#181818] p-3.5 rounded-2xl border border-[#282828] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-end gap-1 h-5">
                    <span className="w-1 bg-[#1DB954] h-5 animate-pulse rounded-full" />
                    <span className="w-1 bg-[#1DB954] h-3 animate-bounce rounded-full" />
                    <span className="w-1 bg-[#1DB954] h-4 animate-pulse rounded-full" />
                    <span className="w-1 bg-[#1DB954] h-2 animate-bounce rounded-full" />
                  </div>
                  <span className="text-xs text-[#1DB954] font-semibold">
                    Tocando Prévia: &ldquo;{activeTrack.title}&rdquo; ({activeTrack.moment})
                  </span>
                </div>
                <span className="text-[11px] text-gray-400">Áudio Ativo</span>
              </div>
            )}

            {/* Tracklist Table */}
            <div className="space-y-1 pt-2">
              <div className="grid grid-cols-12 text-[11px] uppercase tracking-wider font-semibold text-gray-400 px-3 py-2 border-b border-[#282828]">
                <div className="col-span-1 text-center">#</div>
                <div className="col-span-6 sm:col-span-5">Título & Artista</div>
                <div className="hidden sm:block col-span-3">Momento</div>
                <div className="col-span-4 sm:col-span-2 text-right sm:text-left">Sugerido por</div>
                <div className="col-span-1 text-right hidden sm:block">Duração</div>
              </div>

              <div className="divide-y divide-[#222]">
                {playlist.map((track, idx) => {
                  const isTrackActive = activeTrackId === track.id;

                  return (
                    <div
                      key={track.id}
                      onClick={() => handleToggleMusic(track.id)}
                      className={`grid grid-cols-12 items-center px-3 py-2.5 rounded-xl transition-all cursor-pointer group ${
                        isTrackActive
                          ? 'bg-[#282828] text-white'
                          : 'hover:bg-[#1E1E1E] text-gray-300'
                      }`}
                    >
                      {/* # or Play button */}
                      <div className="col-span-1 text-center text-xs font-semibold text-gray-400 flex items-center justify-center">
                        {isTrackActive && isPlayingMusic ? (
                          <Volume2 className="w-4 h-4 text-[#1DB954] animate-pulse" />
                        ) : (
                          <span className="group-hover:hidden">{idx + 1}</span>
                        )}
                        <Play className="w-3.5 h-3.5 hidden group-hover:block text-white" />
                      </div>

                      {/* Title & Artist & Album Cover */}
                      <div className="col-span-6 sm:col-span-5 flex items-center gap-3 pr-2">
                        <img
                          src={track.coverUrl}
                          alt={track.title}
                          className="w-9 h-9 rounded-md object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="overflow-hidden">
                          <h4 className={`text-xs font-bold truncate ${isTrackActive ? 'text-[#1DB954]' : 'text-white'}`}>
                            {track.title}
                          </h4>
                          <p className="text-[11px] text-gray-400 truncate">{track.artist}</p>
                        </div>
                      </div>

                      {/* Moment Tag */}
                      <div className="hidden sm:block col-span-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#2A2A2A] text-[#D4AF37] border border-[#3E3E3E]">
                          {track.moment}
                        </span>
                      </div>

                      {/* Sugerido por */}
                      <div className="col-span-4 sm:col-span-2 text-right sm:text-left text-[11px] text-gray-400 truncate">
                        {track.suggestedBy}
                      </div>

                      {/* Duração */}
                      <div className="col-span-1 text-right text-xs text-gray-400 hidden sm:block font-mono">
                        {track.duration}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: MURAL DE RECADOS E VOTOS */}
      {/* ========================================================================= */}
      {activeSubSection === 'mural' && (
        <section className="space-y-8 max-w-4xl mx-auto">
          {/* Top heading */}
          <div className="text-center space-y-1">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
              Livro de Ouro & Memórias
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Mural de Votos dos Noivos
            </h2>
            <p className="text-xs text-[#6B655D]">
              Deixe sua mensagem de amor, bênção e celebração para marcar este novo capítulo.
            </p>
          </div>

          {/* New Message Box */}
          <div className="bg-[#FDFBF7] rounded-3xl p-5 sm:p-6 border border-[#E8DFD1] shadow-sm">
            <form onSubmit={handlePostMural} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#4A4641]">Seu Nome:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Tio Eduardo & Tia Márcia"
                    value={muralAuthor}
                    onChange={(e) => setMuralAuthor(e.target.value)}
                    className="w-full mt-1 px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#4A4641]">Grau de Proximidade:</label>
                  <select
                    value={muralRelation}
                    onChange={(e) => setMuralRelation(e.target.value)}
                    className="w-full mt-1 px-3 py-2 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37]"
                  >
                    <option value="Amigo(a) dos Noivos">Amigo(a) dos Noivos</option>
                    <option value="Padrinho / Madrinha">Padrinho / Madrinha</option>
                    <option value="Família da Noiva">Família da Noiva</option>
                    <option value="Família do Noivo">Família do Noivo</option>
                    <option value="Colega de Trabalho">Colega de Trabalho</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#4A4641]">Sua Mensagem:</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Compartilhe seus melhores votos de felicidade para a vida a dois..."
                  value={muralText}
                  onChange={(e) => setMuralText(e.target.value)}
                  className="w-full mt-1 p-3 text-xs bg-white border border-[#D8CCA8] rounded-xl focus:outline-none focus:border-[#8C6D37] resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                {muralPosted ? (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Mensagem publicada no mural!
                  </span>
                ) : <span />}

                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2C2A29] text-[#FAF7F2] text-xs font-semibold rounded-xl hover:bg-[#3D3A38] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#D6BE96]" />
                  <span>Publicar Voto</span>
                </button>
              </div>
            </form>
          </div>

          {/* Messages Feed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] flex flex-col justify-between space-y-4 hover:border-[#D6BE96] transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {msg.avatarUrl ? (
                        <img
                          src={msg.avatarUrl}
                          alt={msg.authorName}
                          className="w-8 h-8 rounded-full object-cover border border-[#D8CCA8]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#2C2A29] text-[#FAF7F2] flex items-center justify-center text-xs font-bold font-serif-luxury">
                          {msg.authorName.charAt(0)}
                        </div>
                      )}
                      <div>
                        <h4 className="text-xs font-bold text-[#1A1A1A]">{msg.authorName}</h4>
                        <span className="text-[10px] text-[#8C7A65] font-medium block">
                          {msg.relation}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#A39B8F]">{msg.date}</span>
                  </div>

                  <p className="text-xs text-[#4A4641] leading-relaxed italic font-serif-luxury text-[13px]">
                    &ldquo;{msg.message}&rdquo;
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E8DFD1] flex items-center justify-end">
                  <button
                    onClick={() => onLikeMessage(msg.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      msg.userLiked
                        ? 'bg-[#F2E8D5] text-[#8C6D37] border border-[#D4BA87]'
                        : 'bg-[#FFFFFF] text-[#70685E] border border-[#E5DCCB] hover:bg-[#F4EFE6]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${msg.userLiked ? 'fill-[#8C6D37] text-[#8C6D37]' : ''}`} />
                    <span>{msg.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 5: LISTA DE PRESENTES & COTAS */}
      {/* ========================================================================= */}
      {activeSubSection === 'presentes' && (
        <section className="space-y-8 max-w-5xl mx-auto">
          <div className="text-center space-y-1">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
              Cotas de Lua de Mel & Casa Nova
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Lista de Presentes Interativa
            </h2>
            <p className="text-xs text-[#6B655D] max-w-lg mx-auto">
              Como já temos nossa casinha montada, sua presença é o maior presente. Mas se desejar nos presentear, criamos cotas para nossa inesquecível Lua de Mel na Costa Amalfitana!
            </p>
          </div>

          {/* Quotas Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {quotas.map((quota) => {
              const percent = Math.min(100, Math.round((quota.currentAmount / quota.targetAmount) * 100));

              return (
                <div
                  key={quota.id}
                  className="bg-[#FDFBF7] rounded-3xl overflow-hidden border border-[#E8DFD1] shadow-xs flex flex-col justify-between hover:border-[#D6BE96] transition-all group"
                >
                  <div>
                    <div className="h-44 relative overflow-hidden">
                      <img
                        src={quota.imageUrl}
                        alt={quota.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 right-3 bg-[#2C2A29]/80 backdrop-blur-md text-[#FAF7F2] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                        {quota.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <h4 className="text-sm font-serif-luxury font-bold text-[#1A1A1A] line-clamp-1">
                        {quota.title}
                      </h4>
                      <p className="text-xs text-[#6B655D] line-clamp-2 leading-relaxed">
                        {quota.description}
                      </p>

                      {/* Progress bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-semibold text-[#8C6D37]">
                            R$ {quota.currentAmount.toLocaleString('pt-BR')} arrecadados
                          </span>
                          <span className="text-[#8C847A]">{percent}%</span>
                        </div>
                        <div className="w-full bg-[#EFE9DD] rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-[#B89151] h-1.5 rounded-full"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => onOpenPixModal(quota)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#2C2A29] text-[#FAF7F2] text-xs font-semibold hover:bg-[#3D3A38] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Gift className="w-3.5 h-3.5 text-[#D6BE96]" />
                      <span>Presentear com PIX</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 6: GUIA DO EVENTO & LOCALIZAÇÃO */}
      {/* ========================================================================= */}
      {activeSubSection === 'guia' && (
        <section className="space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-1">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C7A65]">
              Informações aos Convidados
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-semibold text-[#1A1A1A]">
              Guia do Casamento
            </h2>
            <p className="text-xs text-[#6B655D]">
              Tudo o que você precisa saber para desfrutar dessa experiência conosco.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Local & Horários */}
            <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#E8DFD1] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#F3ECDF] text-[#7E5A33] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-serif-luxury font-bold text-[#1A1A1A]">
                    Local & Recepção
                  </h4>
                  <p className="text-[11px] text-[#8C7A65]">Villa Splendore Petrópolis</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#544E47]">
                <p>
                  <strong>Endereço:</strong> {eventData.locationAddress}
                </p>
                <p>
                  <strong>Horário da Cerimônia:</strong> {eventData.time} (Sugerimos chegada com 30min de antecedência para desfrutar do Welcome Drink).
                </p>
                <p>
                  <strong>Estacionamento:</strong> Serviço de valet cortesia com manobristas na entrada principal.
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleCopyAddress}
                  className="flex-1 py-2 px-3 bg-[#FAF7F2] border border-[#D8CCA8] rounded-xl text-xs font-semibold text-[#4A4641] hover:bg-[#F2ECE0] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {addressCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{addressCopied ? 'Endereço Copiado!' : 'Copiar Endereço'}</span>
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventData.locationAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-[#2C2A29] rounded-xl text-xs font-semibold text-[#FAF7F2] hover:bg-[#3D3A38] flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#D6BE96]" />
                  <span>Abrir no GPS</span>
                </a>
              </div>
            </div>

            {/* Dress Code & Hospedagem */}
            <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E8DFD1] space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#E8DFD1] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#F3ECDF] text-[#7E5A33] flex items-center justify-center">
                  <Shirt className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-serif-luxury font-bold text-[#1A1A1A]">
                    Traje (Dress Code)
                  </h4>
                  <p className="text-[11px] text-[#8C7A65]">Passeio Completo / Clássico Elegante</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#544E47]">
                <p>
                  <strong>Para Elas:</strong> Vestidos longos ou midi sofisticados em tecidos nobres. Como parte do gramado é pavimentado, saltos bloco ou protetores de salto são muito bem-vindos.
                </p>
                <p>
                  <strong>Para Eles:</strong> Terno completo, camisa social e sapato. Gravata recomendada.
                </p>
                <p className="text-[#8C7A65] italic text-[11px]">
                  * Dica: Em Petrópolis o entardecer pode ser fresco; recomendamos levar um xale leve ou echarpe.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Suggest Music Modal */}
      {isSuggestModalOpen && (
        <SuggestMusicModal
          onClose={() => setIsSuggestModalOpen(false)}
          onSuggestMusic={onAddMusicTrack}
        />
      )}
    </div>
  );
};
