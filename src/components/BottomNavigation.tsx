import React from 'react';
import { TabType } from '../types';
import { Heart, Sparkles, ShieldCheck, Palette } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavigationProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  pendingRsvpCount: number;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentTab,
  onSelectTab,
  pendingRsvpCount
}) => {
  const tabs = [
    {
      id: 'client' as TabType,
      label: 'Noivos',
      sublabel: 'Dashboard',
      icon: Heart,
    },
    {
      id: 'rsvp' as TabType,
      label: 'Convidados',
      sublabel: 'Mídia & RSVP',
      icon: Sparkles,
    },
    {
      id: 'admin' as TabType,
      label: 'Cerimonial',
      sublabel: 'Painel Mega',
      icon: ShieldCheck,
      badge: pendingRsvpCount > 0 ? `${pendingRsvpCount}` : undefined
    },
    {
      id: 'about' as TabType,
      label: 'Sobre',
      sublabel: 'Escopo Mega',
      icon: Palette,
    }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-lg border-t border-[#E8DFD1] px-2 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <nav className="flex items-center justify-around max-w-md mx-auto relative">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              id={`nav-bottom-${tab.id}`}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2 rounded-2xl transition-all duration-300 w-20 cursor-pointer ${
                isActive ? 'text-[#1A1A1A]' : 'text-[#8A847C] hover:text-[#4A4641]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-active-pill"
                  className="absolute inset-0 bg-[#F2EADB] rounded-2xl -z-10 border border-[#E0D3BE]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110 text-[#8C6D37]' : 'scale-100'
                  }`}
                />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-2 bg-[#B89151] text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full min-w-[14px] text-center shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>

              <span className={`text-[10px] mt-1 font-medium tracking-tight ${
                isActive ? 'font-semibold text-[#2C2A29]' : ''
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
