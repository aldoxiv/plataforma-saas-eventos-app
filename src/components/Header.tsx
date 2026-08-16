import React from 'react';
import { TabType, EventData, EventThemeType } from '../types';
import { AVAILABLE_THEMES } from '../data/mockData';
import { AudioAmbience } from './AudioAmbience';
import { Heart, Calendar, ShieldCheck, Sparkles, User, Bell, Palette } from 'lucide-react';

interface HeaderProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  eventData: EventData;
  pendingRsvpCount: number;
  currentTheme?: EventThemeType;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  eventData,
  pendingRsvpCount,
  currentTheme = 'casamento_elegante'
}) => {
  const activeTheme = AVAILABLE_THEMES.find(t => t.id === currentTheme) || AVAILABLE_THEMES[0];

  return (
    <header 
      className="sticky top-0 z-40 backdrop-blur-md border-b transition-all duration-300"
      style={{
        backgroundColor: `${activeTheme.bgLight}E6`,
        borderColor: activeTheme.borderColor
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand & Monogram */}
          <div className="flex items-center gap-3">
            <div 
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full text-white flex items-center justify-center font-serif-luxury text-lg sm:text-xl font-bold shadow-sm border transition-colors duration-300"
              style={{
                backgroundColor: activeTheme.primaryColor,
                borderColor: `${activeTheme.accentColor}60`
              }}
            >
              ME
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold text-[#8C7A65]">
                  Mega Eventos
                </span>
                <span 
                  className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold border transition-colors duration-300"
                  style={{
                    backgroundColor: activeTheme.badgeBg,
                    color: activeTheme.badgeText,
                    borderColor: activeTheme.borderColor
                  }}
                >
                  {activeTheme.name}
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-serif-luxury font-medium text-[#1A1A1A] tracking-tight truncate max-w-[180px] sm:max-w-xs">
                {eventData.coupleName}
              </h1>
            </div>
          </div>

          {/* Desktop Nav Pills */}
          <nav 
            className="hidden md:flex items-center gap-1.5 p-1 rounded-full border transition-colors duration-300"
            style={{
              backgroundColor: activeTheme.surfaceColor,
              borderColor: activeTheme.borderColor
            }}
          >
            <button
              id="nav-tab-client-desktop"
              onClick={() => onSelectTab('client')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                currentTab === 'client'
                  ? 'shadow-sm'
                  : 'hover:opacity-80'
              }`}
              style={
                currentTab === 'client'
                  ? { backgroundColor: activeTheme.primaryColor, color: '#FAF7F2' }
                  : { color: activeTheme.textSecondary }
              }
            >
              <Heart 
                className="w-3.5 h-3.5" 
                style={{ color: currentTab === 'client' ? activeTheme.accentColor : undefined }}
              />
              <span>Dashboard do Cliente</span>
            </button>

            <button
              id="nav-tab-rsvp-desktop"
              onClick={() => onSelectTab('rsvp')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                currentTab === 'rsvp'
                  ? 'shadow-sm'
                  : 'hover:opacity-80'
              }`}
              style={
                currentTab === 'rsvp'
                  ? { backgroundColor: activeTheme.primaryColor, color: '#FAF7F2' }
                  : { color: activeTheme.textSecondary }
              }
            >
              <Sparkles 
                className="w-3.5 h-3.5" 
                style={{ color: currentTab === 'rsvp' ? activeTheme.accentColor : undefined }}
              />
              <span>Mídia e RSVP</span>
            </button>

            <button
              id="nav-tab-admin-desktop"
              onClick={() => onSelectTab('admin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 relative cursor-pointer ${
                currentTab === 'admin'
                  ? 'shadow-sm'
                  : 'hover:opacity-80'
              }`}
              style={
                currentTab === 'admin'
                  ? { backgroundColor: activeTheme.primaryColor, color: '#FAF7F2' }
                  : { color: activeTheme.textSecondary }
              }
            >
              <ShieldCheck 
                className="w-3.5 h-3.5" 
                style={{ color: currentTab === 'admin' ? activeTheme.accentColor : undefined }}
              />
              <span>Painel Administrativo</span>
              {pendingRsvpCount > 0 && (
                <span 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: activeTheme.accentColor }}
                />
              )}
            </button>

            <button
              id="nav-tab-about-desktop"
              onClick={() => onSelectTab('about')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                currentTab === 'about'
                  ? 'shadow-sm'
                  : 'hover:opacity-80'
              }`}
              style={
                currentTab === 'about'
                  ? { backgroundColor: activeTheme.primaryColor, color: '#FAF7F2' }
                  : { color: activeTheme.textSecondary }
              }
            >
              <Palette 
                className="w-3.5 h-3.5" 
                style={{ color: currentTab === 'about' ? activeTheme.accentColor : undefined }}
              />
              <span>Sobre o Portal (About)</span>
            </button>
          </nav>

          {/* Right Utilities: Ambient Sound + Date Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            <AudioAmbience />

            <div 
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors duration-300"
              style={{
                backgroundColor: activeTheme.surfaceColor,
                borderColor: activeTheme.borderColor,
                color: activeTheme.textSecondary
              }}
            >
              <Calendar 
                className="w-3.5 h-3.5" 
                style={{ color: activeTheme.accentColor }}
              />
              <span>{eventData.date || '24 Out 2026'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

