import React from "react";
import { Sparkles, Compass, Scissors, LogIn, Menu, ShieldAlert } from "lucide-react";

interface HeaderProps {
  activeTab: 'explore' | 'assistant' | 'salons';
  setActiveTab: (tab: 'explore' | 'assistant' | 'salons') => void;
  onOpenBookingHistory: () => void;
  hasActiveBookings: boolean;
}

export default function Header({ activeTab, setActiveTab, onOpenBookingHistory, hasActiveBookings }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]/80 backdrop-blur-xl border-b border-[#cbc3d7]/20 shadow-xs">
      <div className="flex justify-between items-center px-6 md:px-16 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-12">
          <div 
            onClick={() => setActiveTab('explore')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="font-display text-2xl font-black text-primary tracking-tight transition-transform group-hover:scale-105">
              Glow<span className="ai-gradient-text bg-gradient-to-tr from-[#6b38d4] to-[#fd56a7]">AI</span>
            </span>
          </div>
          
          <nav className="hidden md:flex gap-8 items-center">
            <button
              onClick={() => setActiveTab('explore')}
              className={`font-sans text-sm font-semibold transition-colors relative py-1 ${
                activeTab === 'explore' 
                  ? 'text-primary' 
                  : 'text-[#494454] hover:text-[#6b38d4]'
              }`}
            >
              Explore
              {activeTab === 'explore' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className={`font-sans text-sm font-semibold transition-colors relative py-1 flex items-center gap-1.5 ${
                activeTab === 'assistant' 
                  ? 'text-primary' 
                  : 'text-[#494454] hover:text-[#6b38d4]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Assistant
              {activeTab === 'assistant' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('salons')}
              className={`font-sans text-sm font-semibold transition-colors relative py-1 flex items-center gap-1.5 ${
                activeTab === 'salons' 
                  ? 'text-primary' 
                  : 'text-[#494454] hover:text-[#6b38d4]'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              Salons
              {activeTab === 'salons' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
              )}
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {hasActiveBookings && (
            <button
              onClick={onOpenBookingHistory}
              className="hidden lg:flex items-center gap-1.5 bg-[#ffd9e4]/50 border border-[#fd56a7]/30 text-[#b4136d] px-3.5 py-1.5 rounded-full text-xs font-semibold hover:bg-[#ffd9e4] transition-all animate-pulse"
            >
              <span className="w-2 h-2 rounded-full bg-secondary inline-block"></span>
              Active Appointments
            </button>
          )}
          
          <button 
            onClick={onOpenBookingHistory}
            className="hidden md:block font-sans text-sm font-semibold text-[#494454] hover:text-[#6b38d4] transition-colors"
          >
            My Bookings
          </button>
          
          <button 
            onClick={() => setActiveTab('assistant')}
            className="bg-primary hover:bg-[#8455ef] text-[#ffffff] px-6 py-2.5 rounded-full font-sans text-sm font-bold shadow-xs active:scale-95 transition-transform"
          >
            Get Started
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#141b2b] hover:bg-[#f1f3ff] rounded-xl transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#cbc3d7]/10 bg-[#f9f9ff] py-4 px-6 flex flex-col gap-3 shadow-md animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => {
              setActiveTab('explore');
              setMobileMenuOpen(false);
            }}
            className={`text-left font-sans py-2 font-semibold ${activeTab === 'explore' ? 'text-primary' : 'text-[#494454]'}`}
          >
            Explore Options
          </button>
          <button
            onClick={() => {
              setActiveTab('assistant');
              setMobileMenuOpen(false);
            }}
            className={`text-left font-sans py-2 font-semibold flex items-center gap-2 ${activeTab === 'assistant' ? 'text-primary' : 'text-[#494454]'}`}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            AI Assistant Chat
          </button>
          <button
            onClick={() => {
              setActiveTab('salons');
              setMobileMenuOpen(false);
            }}
            className={`text-left font-sans py-2 font-semibold flex items-center gap-2 ${activeTab === 'salons' ? 'text-primary' : 'text-[#494454]'}`}
          >
            <Scissors className="w-4 h-4 text-primary" />
            Discover Salons
          </button>
          {hasActiveBookings && (
            <button
              onClick={() => {
                onOpenBookingHistory();
                setMobileMenuOpen(false);
              }}
              className="text-left font-sans py-2 font-semibold text-[#b4136d] flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
              View Active Bookings
            </button>
          )}
        </div>
      )}
    </header>
  );
}
