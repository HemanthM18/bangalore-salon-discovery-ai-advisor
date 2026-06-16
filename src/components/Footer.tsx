import React, { useState } from "react";
import { Mail, Share2, ArrowRight } from "lucide-react";

interface FooterProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
  setActiveTab: (tab: 'explore' | 'assistant' | 'salons') => void;
}

export default function Footer({ onNotify, setActiveTab }: FooterProps) {
  const [emailInput, setEmailInput] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onNotify(`✨ Beautiful! We've sent a luxury style catalog to: ${emailInput}`, 'success');
    setEmailInput("");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    onNotify("🔗 GlowAI URL copied to clipboard! Share the beauty concierge experience.", 'info');
  };

  return (
    <footer className="bg-[#ffffff] border-t border-[#cbc3d7]/30 w-full mt-16 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 md:px-16 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col gap-4">
          <span className="font-display text-xl font-bold text-primary block">
            Glow<span className="ai-gradient-text bg-gradient-to-tr from-[#6b38d4] to-[#fd56a7]">AI</span>
          </span>
          <p className="text-[#494454] leading-relaxed max-w-xs">
            The future of beauty discovery and smart schedules in India's Silicon Valley. Seamlessly coordinating luxury lifestyle bookings.
          </p>
        </div>

        <div>
          <h4 className="font-sans font-bold text-secondary mb-4 uppercase tracking-wider text-xs">Bespoke Services</h4>
          <div className="flex flex-col gap-2.5">
            <button onClick={() => setActiveTab('salons')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Hair Styling & Design</button>
            <button onClick={() => setActiveTab('salons')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Bridal Makeovers</button>
            <button onClick={() => setActiveTab('salons')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Skincare & Hydra Facials</button>
            <button onClick={() => setActiveTab('salons')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Executive Grooming</button>
          </div>
        </div>

        <div>
          <h4 className="font-sans font-bold text-secondary mb-4 uppercase tracking-wider text-xs">Our Directory</h4>
          <div className="flex flex-col gap-2.5">
            <button onClick={() => setActiveTab('explore')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Featured Studios</button>
            <button onClick={() => setActiveTab('assistant')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">AI Hair Advisor</button>
            <button onClick={() => setActiveTab('salons')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Indiranagar Boutiques</button>
            <button onClick={() => setActiveTab('salons')} className="text-left text-[#494454] hover:text-[#6b38d4] transition-colors">Koramangala Spas</button>
          </div>
        </div>

        <div>
          <h4 className="font-sans font-bold text-secondary mb-4 uppercase tracking-wider text-xs">Stay Inspired</h4>
          <div className="flex flex-col gap-3">
            <p className="text-xs text-[#494454]">Get premium beauty trends and slot openings directly to your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="style@newsletter.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 bg-[#f1f3ff] rounded-xl px-4 py-2 text-xs text-[#141b2b] border border-transparent focus:border-primary/20 focus:outline-hidden transition-all placeholder:text-[#494454]/60"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-[#8455ef] text-white p-2.5 rounded-xl transition-all active:scale-95 flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            <div className="flex gap-3 mt-1">
              <button 
                onClick={handleShare}
                className="w-8 h-8 rounded-full bg-[#f1f3ff] hover:bg-primary hover:text-white text-primary flex items-center justify-center transition-all cursor-pointer"
                title="Share concierge page"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => onNotify("📧 Inquiry line is live: help@glowai.beauty", "info")}
                className="w-8 h-8 rounded-full bg-[#f1f3ff] hover:bg-primary hover:text-white text-primary flex items-center justify-center transition-all cursor-pointer"
                title="Contact Help desk"
              >
                <Mail className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-6 border-t border-[#cbc3d7]/15 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#494454]/70">
        <p>© 2026 GlowAI Bangalore. Driven by authentic elegance and precision AI.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">Privacy Charter</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Hospitality</a>
        </div>
      </div>
    </footer>
  );
}
