import React, { useState, useRef, useEffect } from "react";
import { Sparkles, History, Send, Mic, MapPin, Star, Plus, ShieldCheck, ChevronRight, User } from "lucide-react";
import { Salon, Message } from "../types";

interface AssistantViewProps {
  salons: Salon[];
  onTriggerBooking: (salon: Salon) => void;
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

const PRESET_PROMPTS = [
  { id: "bridal", text: "Recommend bridal makeup salons under ₹7000", subtitle: "Budget Bridal" },
  { id: "curly", text: "Best haircut for curly hair", subtitle: "Curly Specialist" },
  { id: "whitefield", text: "Salons near Whitefield", subtitle: "Location Search" },
  { id: "color", text: "Latest hair color trends 2024", subtitle: "Style Inspiration" }
];

const RIGHT_BAR_SUGGESTIONS = [
  {
    id: "elite-esthetics",
    name: "Elite Esthetics",
    rating: 4.9,
    location: "Koramangala",
    distance: "2.4 km",
    price: "₹5,500+",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDConvvyqWlJl4RpVwdqkOc0NrrQIZ1fs6I4r0h_odKnb7CoZB8mveR7DaIFOpweck9y8rC63rsrnMYxDoC2d812kaccBrg807zDwtwTmoonmunlV77iCx5D1hrNSzFVPj3i18x2XOE1O1TIgRLS6Slq3ARErhirmwbQOYhBObkWJm_2aa-9kxoxRZtOR6V8CPs9TIyTe0kiGBzKi7Rky0-_qqmkHmfGcN70Td7ruGCv4r_p_HAcr4BHImdKuynlfMKhRZxOBlalg"
  },
  {
    id: "the-bridal-studio",
    name: "The Bridal Studio",
    rating: 4.7,
    location: "Indiranagar",
    distance: "4.1 km",
    price: "₹6,800+",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmDmoa7NzqKlbBVAYZOY6rTj7rPERnu3P5VmKitLcwMrtAWSsa9dvyAGycNqqljtVJL7mzcz4dGb_nqDDGn_qHVbi1RyOn1LhrkbCIXnbtAiSLx7rUiOjrAI6XOv-CVCchRX_b6oAeHs8DWqMbJcguLBUStyTHcCKUbLGjrXgt2T1ArccLwjiHIanVsP4Ge0TmmtfdN51_-rm1DPRXqWkrDBFIbEORjD47RICceyfvhMZ4rW2FP5IP3EBVKsYYHNOnyT0TFW6z5a8"
  }
];

const HISTORIES = [
  { id: "hist-1", title: "Bridal Makeup Ideas", prompt: "Recommend bridal makeup salons under ₹7000" },
  { id: "hist-2", title: "Curly Hair Routine", prompt: "What is the best treatment or routine for curly hair?" },
  { id: "hist-3", title: "Skin Analysis 2024", prompt: "Can you recommend a skincare treatment for hydration?" },
  { id: "hist-4", title: "Nail Art Trends", prompt: "Where is the best nail art near Indiranagar?" }
];

export default function AssistantView({ salons, onTriggerBooking, onNotify }: AssistantViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "### ✨ Hello, I am GlowAI!\n\nWelcome to your bespoke beauty concierge system. Ask me about **hair styling**, **precision cuts**, **skincare facials**, or find the absolute best options in **Indiranagar**, **Koramangala**, or **Whitefield**.\n\nType your goals below or use one of my quick-start guidelines!",
      timestamp: "10:00 AM"
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [activeHistoryId, setActiveHistoryId] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: "user-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setUserInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Chat service returned an error status");
      }

      const data = await response.json();
      const assistantMsg: Message = {
        id: "ai-" + Date.now(),
        sender: "assistant",
        text: data.response || "I am currently offline, please check again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      onNotify("⚠️ AI model took a brief rest. Loading offline beauty advisors.", "info");
      
      // Fallback response generator inside the component
      setTimeout(() => {
        let fallbackText = "### ✨ GlowAI Advisor Offline Assistance\n\nI can recommend high-tier salons nearby. Try searching **Aura Luxury Spa** or **Vogue Studio** in Indiranagar/Koramangala. Let me know if you would like me to set up an appointment!";
        
        const assistantMsg: Message = {
          id: "ai-fallback-" + Date.now(),
          sender: "assistant",
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, assistantMsg]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePresetClick = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const handleHistoryClick = (historyItem: typeof HISTORIES[0]) => {
    setActiveHistoryId(historyItem.id);
    handleSendMessage(historyItem.prompt);
  };

  const renderFormattedMarkdown = (text: string) => {
    return text.split("\n\n").map((paragraph, index) => {
      // Check for headings
      if (paragraph.startsWith("### ")) {
        return <h3 key={index} className="font-display font-extrabold text-base text-primary/95 mt-4 mb-2">{paragraph.replace("### ", "")}</h3>;
      }
      if (paragraph.startsWith("## ")) {
        return <h2 key={index} className="font-display font-extrabold text-lg text-primary mt-4 mb-2">{paragraph.replace("## ", "")}</h2>;
      }
      if (paragraph.startsWith("# ")) {
        return <h1 key={index} className="font-display font-black text-xl text-primary mt-4 mb-2">{paragraph.replace("# ", "")}</h1>;
      }

      // Check for lists
      if (paragraph.startsWith("* ") || paragraph.startsWith("- ") || paragraph.match(/^\d+\./)) {
        const items = paragraph.split("\n").filter(Boolean);
        return (
          <ul key={index} className="list-disc pl-5 my-2 space-y-1 text-xs text-[#494454] leading-relaxed">
            {items.map((it, i) => {
              const cleaned = it.replace(/^[\*\-\d\.\s]+/, "");
              return (
                <li key={i} className="text-left">
                  {parseInlineFormatting(cleaned)}
                </li>
              );
            })}
          </ul>
        );
      }

      // Regular paragraph
      return (
        <p key={index} className="text-xs text-[#494454] leading-relaxed mb-2.5 text-left">
          {parseInlineFormatting(paragraph)}
        </p>
      );
    });
  };

  const parseInlineFormatting = (text: string) => {
    // Regex for bold text like **bold** or *bold*
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="font-bold text-[#141b2b]">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="pt-24 px-6 md:px-16 max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-6 min-h-[calc(100vh-100px)] text-left">
      
      {/* 1. Left Sidebar: History (col span 3) */}
      <aside className="lg:col-span-3 bg-white border border-[#cbc3d7]/30 rounded-3xl p-5 flex flex-col justify-between hidden lg:flex h-[600px]">
        <div>
          <div className="flex justify-between items-center mb-6">
            <span className="font-display font-bold text-sm text-[#141b2b] uppercase tracking-wider flex items-center gap-2">
              <History className="w-4 h-4 text-primary" />
              Chat History
            </span>
            <button 
              onClick={() => {
                setMessages([
                  {
                    id: "new-chat",
                    sender: "assistant",
                    text: "### ✨ Hello, I am GlowAI!\n\nI started a fresh beauty session for you. What would you like to discover today?",
                    timestamp: "Just Now"
                  }
                ]);
                setActiveHistoryId("");
              }}
              title="Create new session" 
              className="p-1.5 hover:bg-[#f1f3ff] text-primary rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            {HISTORIES.map((hist) => (
              <button
                key={hist.id}
                onClick={() => handleHistoryClick(hist)}
                className={`w-full text-left font-sans text-xs font-semibold px-4 py-3 rounded-xl transition-all ${
                  activeHistoryId === hist.id
                    ? "bg-[#f0e6ff] text-primary shadow-xs"
                    : "text-[#494454] hover:bg-[#f1f3ff] hover:text-[#141b2b]"
                }`}
              >
                {hist.title}
              </button>
            ))}
          </div>
        </div>

        {/* User Card */}
        <div className="border-t border-[#cbc3d7]/20 pt-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#f1f3ff] text-primary flex items-center justify-center font-bold text-xs border border-[#cbc3d7]/30">
            <User className="w-4 h-4" />
          </div>
          <div className="leading-none text-left">
            <span className="font-bold text-xs text-[#141b2b] block">
              Guest User
            </span>

            <span className="text-[9px] bg-primary/15 text-primary px-1.5 py-0.5 rounded-sm font-bold tracking-wide mt-1 inline-block">
              DEMO ACCESS
            </span>
          </div>
        </div>
      </aside>

      {/* 2. Center Column: Live Chat Panel (col span 6) */}
      <main className="lg:col-span-6 bg-white border border-[#cbc3d7]/30 rounded-3xl flex flex-col justify-between h-[600px] overflow-hidden shadow-xs relative">
        {/* Chat head */}
        <div className="px-5 py-4 border-b border-[#cbc3d7]/20 bg-[#f9f9ff] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6b38d4] to-[#fd56a7] p-0.5 animate-pulse">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-primary">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>
            <div>
              <span className="font-display font-extrabold text-sm text-[#141b2b] block">GlowAI Assistant</span>
              <span className="text-[9px] text-[#0d9488] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                ACTIVE CONCIERGE
              </span>
            </div>
          </div>
          <span className="text-[10px] bg-[#f0e6ff] text-primary px-3 py-1 rounded-full font-bold">Bangalore Center</span>
        </div>

        {/* Message logs */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4 scrollbar-none">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Avatar */}
              <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold ${
                msg.sender === "user" 
                  ? "bg-secondary text-white" 
                  : "bg-primary/10 text-primary"
              }`}>
                {msg.sender === "user" ? "U" : <Sparkles className="w-3 h-3" />}
              </div>

              {/* Box */}
              <div>
                <div className={`rounded-2xl px-4 py-3.5 border ${
                  msg.sender === "user"
                    ? "bg-[#6b38d4] text-white border-transparent rounded-tr-none shadow-xs"
                    : "bg-[#fcfcff] text-[#141b2b] border-[#cbc3d7]/30 rounded-tl-none shadow-xs"
                }`}>
                  {msg.sender === "user" ? (
                    <p className="text-xs text-white leading-relaxed text-left">{msg.text}</p>
                  ) : (
                    renderFormattedMarkdown(msg.text)
                  )}
                </div>
                <span className="text-[9px] text-[#494454]/60 mt-1 block px-1 text-left">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center animate-spin">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="bg-[#fcfcff] border border-[#cbc3d7]/30 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-2 text-primary font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                GlowAI is analyzing your beauty goals and matching top salons...
              </div>
            </div>
          )}

          {/* Quick Preset Prompts overlay in logs */}
          {messages.length === 1 && (
            <div className="grid grid-cols-2 gap-2 pt-6">
              {PRESET_PROMPTS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handlePresetClick(preset.text)}
                  className="bg-[#fcfcff] hover:bg-primary/5 hover:border-primary/40 border border-[#cbc3d7]/35 rounded-xl p-3.5 text-left transition-all group flex flex-col justify-between h-[82px] cursor-pointer"
                >
                  <span className="text-[8px] uppercase tracking-widest font-black text-[#fd56a7] block">{preset.subtitle}</span>
                  <span className="text-[10px] font-bold text-[#141b2b] leading-tight block group-hover:text-primary pt-1.5 truncate-2-lines">
                    {preset.text}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Client message box */}
        <div className="px-5 py-4 border-t border-[#cbc3d7]/15 bg-[#ffffff]">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(userInput);
            }}
            className="flex gap-2 items-center"
          >
            <button 
              type="button" 
              onClick={() => onNotify("🎤 Scalp analyzer and voice search is a premium feature.", "info")}
              className="p-3 bg-[#f1f3ff] hover:bg-[#e6e9ff] rounded-xl text-primary transition-colors cursor-pointer"
            >
              <Mic className="w-4 h-4" />
            </button>
            
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Tell me your beauty goals (e.g. skin routine Indiranagar)..."
              className="flex-1 bg-[#f1f3ff] border border-transparent focus:border-primary/25 rounded-xl px-4 py-3 text-xs focus:outline-hidden text-[#141b2b] placeholder:text-[#494454]/60"
            />

            <button
              type="submit"
              disabled={!userInput.trim() || isTyping}
              className="p-3.5 bg-primary hover:bg-[#8455ef] text-white rounded-xl transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center cursor-pointer shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </main>

      {/* 3. Right Sidebar: Live matched recommendations & chips (col span 3) */}
      <aside className="lg:col-span-3 space-y-6">
        
        {/* Dynamic matched recommendations card */}
        <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-5 space-y-4">
          <span className="font-display font-extrabold text-xs text-primary uppercase tracking-widest block">
            Top Recommendations
          </span>
          
          <div className="space-y-3">
            {RIGHT_BAR_SUGGESTIONS.map((sug) => {
              const matchedSalon = salons.find(s => s.id === sug.id);
              return (
                <div 
                  key={sug.id}
                  className="group bg-[#f9f9ff] border border-[#cbc3d7]/15 rounded-2xl p-2.5 hover:border-primary/30 transition-all text-left flex gap-3"
                >
                  <img 
                    src={sug.image} 
                    alt={sug.name} 
                    className="w-14 h-14 rounded-xl object-cover border border-[#cbc3d7]/20 shrink-0" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0 pr-1 flex flex-col justify-between py-0.5">
                    <div>
                      <span className="font-bold text-xs text-[#141b2b] block truncate">{sug.name}</span>
                      <div className="flex items-center gap-1.5 text-[9px] text-[#494454] mt-0.5">
                        <MapPin className="w-2.5 h-2.5 text-primary shrink-0" />
                        <span className="truncate">{sug.location} • {sug.distance}</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] font-black text-secondary">{sug.price}</span>
                      <button
                        onClick={() => {
                          if (matchedSalon) onTriggerBooking(matchedSalon);
                        }}
                        className="text-[9px] font-extrabold bg-primary hover:bg-[#8455ef] text-white px-2.5 py-1 rounded-md transition-colors"
                      >
                        Book slot
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hot Services chips */}
        <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-5 space-y-3.5">
          <span className="font-display font-extrabold text-xs text-secondary uppercase tracking-widest block">
            Trending Treatments
          </span>
          <div className="flex flex-wrap gap-1.5">
            {["Hair Spa", "Hydra Facial", "Nail Art", "Botox Hair", "Olaplex Mask", "Bridal Glow"].map((serviceStr, idx) => (
              <button
                key={idx}
                onClick={() => setUserInput(prev => prev ? `${prev} ${serviceStr}` : `Recommend salons for ${serviceStr}`)}
                className="bg-[#f1f3ff] hover:bg-primary/10 text-[#494454] hover:text-primary text-[10px] font-bold px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                + {serviceStr}
              </button>
            ))}
          </div>
        </div>

      </aside>

    </div>
  );
}
