import React, { useState, useEffect } from 'react';
import { 
  TabType, 
  EventData, 
  ChecklistItem, 
  TimelineItem, 
  BudgetItem, 
  GuestRSVP, 
  GuestMessage, 
  GiftQuota, 
  SupplierItem, 
  VideoItem, 
  MusicTrack,
  EventThemeType
} from './types';
import { 
  INITIAL_EVENT, 
  INITIAL_CHECKLIST, 
  INITIAL_TIMELINE, 
  INITIAL_BUDGET, 
  INITIAL_GUESTS, 
  INITIAL_MESSAGES, 
  INITIAL_QUOTAS, 
  INITIAL_SUPPLIERS,
  INITIAL_VIDEOS,
  INITIAL_PLAYLIST,
  AVAILABLE_THEMES,
  ADMIN_MOCK_CLIENTS
} from './data/mockData';
import { Header } from './components/Header';
import { BottomNavigation } from './components/BottomNavigation';
import { ClientDashboardTab } from './components/tabs/ClientDashboardTab';
import { MediaRsvpTab } from './components/tabs/MediaRsvpTab';
import { AdminPanelTab } from './components/tabs/AdminPanelTab';
import { AboutPortalTab } from './components/tabs/AboutPortalTab';
import { PixModal } from './components/modals/PixModal';
import { RsvpSuccessModal } from './components/modals/RsvpSuccessModal';
import { PrintReportModal } from './components/modals/PrintReportModal';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // LocalStorage Keys
  const THEME_STORAGE_KEY = 'mega_eventos_theme';
  const EVENT_STORAGE_KEY = 'mega_eventos_event_data';

  // Navigation State
  const [currentTab, setCurrentTab] = useState<TabType>('client');

  // Theme State with LocalStorage persistence
  const [currentTheme, setCurrentTheme] = useState<EventThemeType>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && AVAILABLE_THEMES.some(t => t.id === savedTheme)) {
        return savedTheme as EventThemeType;
      }
    } catch (e) {
      console.warn('LocalStorage theme access error:', e);
    }
    return 'casamento_elegante';
  });

  // Core Mock States with LocalStorage synchronization
  const [eventData, setEventData] = useState<EventData>(() => {
    try {
      const savedEvent = localStorage.getItem(EVENT_STORAGE_KEY);
      if (savedEvent) {
        const parsed = JSON.parse(savedEvent);
        if (parsed && parsed.coupleName) {
          return parsed;
        }
      }
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) {
        const config = AVAILABLE_THEMES.find(t => t.id === savedTheme);
        if (config) {
          const parts = config.sampleCoupleOrCelebrant.split('&');
          return {
            ...INITIAL_EVENT,
            coverImage: config.coverImage,
            coupleName: config.sampleCoupleOrCelebrant,
            brideName: parts[0]?.trim() || config.sampleCoupleOrCelebrant,
            groomName: parts[1]?.trim() || '',
            eventType: config.sampleType,
            storyQuote: `“${config.tagline}”`
          };
        }
      }
    } catch (e) {
      console.warn('LocalStorage eventData error:', e);
    }
    return INITIAL_EVENT;
  });

  const [checklist, setChecklist] = useState<ChecklistItem[]>(INITIAL_CHECKLIST);
  const [timeline, setTimeline] = useState<TimelineItem[]>(INITIAL_TIMELINE);
  const [budget, setBudget] = useState<BudgetItem[]>(INITIAL_BUDGET);
  const [guests, setGuests] = useState<GuestRSVP[]>(INITIAL_GUESTS);
  const [messages, setMessages] = useState<GuestMessage[]>(INITIAL_MESSAGES);
  const [quotas, setQuotas] = useState<GiftQuota[]>(INITIAL_QUOTAS);
  const [suppliers, setSuppliers] = useState<SupplierItem[]>(INITIAL_SUPPLIERS);
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [playlist, setPlaylist] = useState<MusicTrack[]>(INITIAL_PLAYLIST);

  // Modals State
  const [activePixQuota, setActivePixQuota] = useState<GiftQuota | null>(null);
  const [rsvpSuccessData, setRsvpSuccessData] = useState<GuestRSVP | null>(null);
  const [isPrintReportOpen, setIsPrintReportOpen] = useState<boolean>(false);

  // Sync CSS Variables and Body Background with Current Theme
  useEffect(() => {
    const activeConfig = AVAILABLE_THEMES.find(t => t.id === currentTheme) || AVAILABLE_THEMES[0];
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', activeConfig.primaryColor);
    root.style.setProperty('--theme-accent', activeConfig.accentColor);
    root.style.setProperty('--theme-secondary', activeConfig.secondaryColor);
    root.style.setProperty('--theme-bg', activeConfig.bgLight);
    root.style.setProperty('--theme-surface', activeConfig.surfaceColor);
    root.style.setProperty('--theme-border', activeConfig.borderColor);
    root.style.setProperty('--theme-text-primary', activeConfig.textPrimary);
    root.style.setProperty('--theme-text-secondary', activeConfig.textSecondary);
    root.style.setProperty('--theme-badge-bg', activeConfig.badgeBg);
    root.style.setProperty('--theme-badge-text', activeConfig.badgeText);
    document.body.style.backgroundColor = activeConfig.bgLight;
  }, [currentTheme]);

  // Theme & Client Handlers with LocalStorage persistence
  const handleSelectTheme = (newTheme: EventThemeType) => {
    setCurrentTheme(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (e) {
      console.warn('Could not persist theme to localStorage:', e);
    }

    const themeConfig = AVAILABLE_THEMES.find(t => t.id === newTheme);
    if (themeConfig) {
      const parts = themeConfig.sampleCoupleOrCelebrant.split('&');
      const bride = parts[0]?.trim() || themeConfig.sampleCoupleOrCelebrant;
      const groom = parts[1]?.trim() || '';

      setEventData(prev => {
        const updated: EventData = {
          ...prev,
          coverImage: themeConfig.coverImage,
          coupleName: themeConfig.sampleCoupleOrCelebrant,
          brideName: bride,
          groomName: groom,
          eventType: themeConfig.sampleType,
          storyQuote: `“${themeConfig.tagline}”`
        };
        try {
          localStorage.setItem(EVENT_STORAGE_KEY, JSON.stringify(updated));
        } catch (e) {
          console.warn('Could not persist eventData to localStorage:', e);
        }
        return updated;
      });
    }
  };

  const handleSelectClient = (clientId: string) => {
    const client = ADMIN_MOCK_CLIENTS.find(c => c.id === clientId);
    if (!client) return;

    handleSelectTheme(client.themeId);

    const themeConfig = AVAILABLE_THEMES.find(t => t.id === client.themeId);
    const parts = client.clientName.split('&');
    const bride = parts[0]?.trim() || client.clientName;
    const groom = parts[1]?.trim() || '';

    let isoDate = client.eventDate;
    if (client.eventDate.includes('/')) {
      const [d, m, y] = client.eventDate.split('/');
      isoDate = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }

    setEventData(prev => {
      const updated: EventData = {
        ...prev,
        coupleName: client.clientName,
        brideName: bride,
        groomName: groom,
        eventType: client.eventType,
        date: isoDate,
        locationName: client.venue,
        coverImage: themeConfig ? themeConfig.coverImage : prev.coverImage,
        totalInvited: client.totalInvited,
        spentBudget: client.budgetPaid,
        targetBudget: client.budgetTotal,
        storyQuote: themeConfig ? `“${themeConfig.tagline}”` : prev.storyQuote
      };
      try {
        localStorage.setItem(EVENT_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not persist eventData to localStorage:', e);
      }
      return updated;
    });
  };

  // Handlers for Checklist
  const handleToggleChecklist = (id: string) => {
    setChecklist(prev =>
      prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item)
    );
  };

  const handleAddChecklist = (newItem: Omit<ChecklistItem, 'id'>) => {
    const item: ChecklistItem = {
      ...newItem,
      id: `chk-${Date.now()}`
    };
    setChecklist(prev => [item, ...prev]);
  };

  // Handlers for Timeline
  const handleToggleTimelineStatus = (id: string) => {
    setTimeline(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextStatus: TimelineItem['status'] =
          item.status === 'pendente' ? 'em_andamento' :
          item.status === 'em_andamento' ? 'concluido' : 'pendente';
        return { ...item, status: nextStatus };
      })
    );
  };

  // Handlers for Budget
  const handleToggleBudgetPaid = (id: string) => {
    setBudget(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextPaid = !item.isFullyPaid;
        return {
          ...item,
          isFullyPaid: nextPaid,
          paidAmount: nextPaid ? item.allocatedAmount : Math.round(item.allocatedAmount * 0.6)
        };
      })
    );
  };

  // Handlers for RSVP
  const handleSubmitRsvp = (newRsvp: Omit<GuestRSVP, 'id'>) => {
    const rsvp: GuestRSVP = {
      ...newRsvp,
      id: `gst-${Date.now()}`
    };
    setGuests(prev => [rsvp, ...prev]);
    setRsvpSuccessData(rsvp);
  };

  // Handlers for Guestbook Mural
  const handleLikeMessage = (id: string) => {
    setMessages(prev =>
      prev.map(msg => {
        if (msg.id !== id) return msg;
        const isLiked = !msg.userLiked;
        return {
          ...msg,
          userLiked: isLiked,
          likes: isLiked ? msg.likes + 1 : msg.likes - 1
        };
      })
    );
  };

  const handlePostMessage = (newMsg: Omit<GuestMessage, 'id' | 'likes' | 'userLiked' | 'date'>) => {
    const msg: GuestMessage = {
      ...newMsg,
      id: `msg-${Date.now()}`,
      likes: 1,
      userLiked: true,
      date: 'Agora mesmo'
    };
    setMessages(prev => [msg, ...prev]);
  };

  // Handlers for Music Playlist
  const handleAddMusicTrack = (newTrack: Omit<MusicTrack, 'id' | 'coverUrl' | 'duration'>) => {
    const sampleCovers = [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=80'
    ];
    const track: MusicTrack = {
      ...newTrack,
      id: `mus-${Date.now()}`,
      coverUrl: sampleCovers[Math.floor(Math.random() * sampleCovers.length)],
      duration: '3:30'
    };
    setPlaylist(prev => [track, ...prev]);
  };

  // Handlers for Gift Quota Donation via PIX
  const handleConfirmDonation = (quotaId: string, amount: number, donorName: string, donorMsg: string) => {
    setQuotas(prev =>
      prev.map(q => q.id === quotaId ? { ...q, currentAmount: q.currentAmount + amount } : q)
    );

    if (donorMsg.trim()) {
      handlePostMessage({
        authorName: donorName,
        relation: 'Presenteou uma Cota',
        message: `Presenteou a cota: ${donorMsg}`
      });
    }
  };

  // Handlers for Admin
  const handleToggleGuestCheckIn = (id: string) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setGuests(prev =>
      prev.map(g => {
        if (g.id !== id) return g;
        const willCheckIn = !g.checkedIn;
        return {
          ...g,
          checkedIn: willCheckIn,
          checkedInAt: willCheckIn ? now : undefined
        };
      })
    );
  };

  const handleUpdateSupplierStatus = (id: string, status: SupplierItem['operationalStatus']) => {
    setSuppliers(prev =>
      prev.map(s => s.id === id ? { ...s, operationalStatus: status } : s)
    );
  };

  const handleAddSupplier = (newSup: Omit<SupplierItem, 'id'>) => {
    const sup: SupplierItem = {
      ...newSup,
      id: `sup-${Date.now()}`
    };
    setSuppliers(prev => [...prev, sup]);
  };

  // Statistics calculation for badges
  const pendingRsvpCount = guests.filter(g => g.status === 'pendente').length;
  const confirmedGuestsCount = guests
    .filter(g => g.status === 'confirmado')
    .reduce((acc, g) => acc + g.adultsCount + g.childrenCount, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C2A29] flex flex-col font-sans selection:bg-[#E8DFC8]">
      
      {/* 1. Header with Monogram & Global Controls */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        eventData={eventData}
        pendingRsvpCount={pendingRsvpCount}
        currentTheme={currentTheme}
      />

      {/* 2. Main Tab View with Motion Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentTab === 'client' && (
            <motion.div
              key="tab-client"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <ClientDashboardTab
                eventData={eventData}
                checklist={checklist}
                timeline={timeline}
                budget={budget}
                onToggleChecklist={handleToggleChecklist}
                onAddChecklist={handleAddChecklist}
                onToggleTimelineStatus={handleToggleTimelineStatus}
                onToggleBudgetPaid={handleToggleBudgetPaid}
                confirmedGuestsCount={confirmedGuestsCount}
                currentTheme={currentTheme}
              />
            </motion.div>
          )}

          {currentTab === 'rsvp' && (
            <motion.div
              key="tab-rsvp"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <MediaRsvpTab
                eventData={eventData}
                guests={guests}
                messages={messages}
                quotas={quotas}
                videos={videos}
                playlist={playlist}
                onSubmitRsvp={handleSubmitRsvp}
                onLikeMessage={handleLikeMessage}
                onPostMessage={handlePostMessage}
                onAddMusicTrack={handleAddMusicTrack}
                onOpenPixModal={(quota) => setActivePixQuota(quota)}
              />
            </motion.div>
          )}

          {currentTab === 'admin' && (
            <motion.div
              key="tab-admin"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <AdminPanelTab
                eventData={eventData}
                guests={guests}
                suppliers={suppliers}
                budget={budget}
                currentTheme={currentTheme}
                onSelectTheme={handleSelectTheme}
                onSelectClient={handleSelectClient}
                onToggleGuestCheckIn={handleToggleGuestCheckIn}
                onUpdateSupplierStatus={handleUpdateSupplierStatus}
                onAddSupplier={handleAddSupplier}
                onOpenReportModal={() => setIsPrintReportOpen(true)}
              />
            </motion.div>
          )}

          {currentTab === 'about' && (
            <motion.div
              key="tab-about"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <AboutPortalTab
                currentTheme={currentTheme}
                onSelectTheme={handleSelectTheme}
                onNavigateTab={(tab) => setCurrentTab(tab)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Bottom Mobile App Bar */}
      <BottomNavigation
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        pendingRsvpCount={pendingRsvpCount}
      />

      {/* 4. Global Modals */}
      {/* PIX Donation Modal */}
      {activePixQuota && (
        <PixModal
          quota={activePixQuota}
          onClose={() => setActivePixQuota(null)}
          onConfirmDonation={handleConfirmDonation}
        />
      )}

      {/* RSVP Success & Ticket Modal */}
      {rsvpSuccessData && (
        <RsvpSuccessModal
          rsvp={rsvpSuccessData}
          eventData={eventData}
          onClose={() => setRsvpSuccessData(null)}
        />
      )}

      {/* Printable Cerimonial & Dossier Report */}
      {isPrintReportOpen && (
        <PrintReportModal
          eventData={eventData}
          guests={guests}
          suppliers={suppliers}
          onClose={() => setIsPrintReportOpen(false)}
        />
      )}
    </div>
  );
}
