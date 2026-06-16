import React from "react";
import { ArrowRight, Sparkles, Star, Calendar, ShieldCheck, Heart, UserRound, Scissors, Palette, Flower, Smile, User, MapPin } from "lucide-react";
import { Salon } from "../types";

interface ExploreViewProps {
  salons: Salon[];
  onTriggerBooking: (salon: Salon) => void;
  setActiveTab: (tab: 'explore' | 'assistant' | 'salons') => void;
  setSelectedCategory: (category: string) => void;
}

const CATEGORIES = [
  { name: "Haircut", icon: Scissors, code: "Hair Styling" },
  { name: "Hair Color", icon: Palette, code: "Hair Styling" },
  { name: "Bridal Makeup", icon: Sparkles, code: "Bridal" },
  { name: "Facial", icon: Smile, code: "Skincare" },
  { name: "Spa & Massage", icon: Flower, code: "Spa" },
  { name: "Grooming", icon: User, code: "Grooming" }
];

const TESTIMONIALS = [
  {
    name: "Ananya Iyer",
    role: "Tech Lead",
    location: "Koramangala",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrNlpNhIt2nVBmED3QsCpcKhhgpjHGwduG-aruuWDUCt4qbsDV6ggD4KeKrXjY1303_e7KJ_Lle4gMCBi_QjiTXhWoRoCJ0g0a1SFdWMUkSCWWiXRaXb6rOzC45xNtCLYXAeyIyZdkGzBGWTQWSB1OGY8Ucv7xBfh6tKYdcC4MLYj1arcTpnqy_BXCpQU0fiqQlmDtNeOkFESwy-WXPGlH-mozgxG9vpRCnQFq9-w4823GFQXAAF6q9FmmM4zdMFdGOB6tXFuj8zk",
    quote: "The AI beauty advisor analyzed my hair structure and recommended an incredibly precise Keratin session at Aura Luxury. Absolutely saved me hours of research!"
  },
  {
    name: "Vikram Malhotra",
    role: "Architect",
    location: "Indiranagar",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkZPzp74TF8Evihwm9l2nGTfW9Dy_Gq4PgbC7fsRGQ4Go6T-DdFANkk-piHPmlaEjaQyS_NXPSgZH0IEPwuZ-GvV13-tSPNwLmiwB3qHK-IAlUk3KklxSICpFikPF_Qh1yeHCQGVGd_4zPXAtn8jBApIKhukHqsE_6h1bCBR46c1XayxODMj5WtaHYVEPdjO6_GzHf3Kf1R5unKNmHoCPHgU9SIwywPjJGGSyhjHx0z8HqUuf7FhzN54cKtLOzOUsz7bI3D1EovfI",
    quote: "A premium, straightforward process. Booking at Vogue Studio took less than 30 seconds, and the service was completely custom-tailored.",
  },
  {
    name: "Sneha Rao",
    role: "Marketing Director",
    location: "Whitefield",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoGe22FhRtEhu-hBeRvKOx3qrzPC17kTgVZIHisK-HwMA_s-d9IpkS23GnsDTpkBvIDmGVWnF6ilSQwz8Wn382dzosjFxgFd81dh7hYbiFht3CqSozoSL0Fgg7SWYTtw-Ws0qaWgYTNv7o0RbiqKdli8Gn1P_bd669IipQMdhPAH00LmlXwc7oYsDcIKVGSPfgmkiA36A-cnkC1JVviz1Xwu1yz7p8ogAlT82DyTv57HaAB6i8hw3sLhtneckK3TsgNpce3F0JW0Q",
    quote: "Excellent discovery platform! Finding top-rated bridal makeovers in Whitefield was incredibly simple, and the ratings are very accurate."
  }
];

export default function ExploreView({ salons, onTriggerBooking, setActiveTab, setSelectedCategory }: ExploreViewProps) {
  
  const handleCategoryClick = (categoryCode: string) => {
    setSelectedCategory(categoryCode);
    setActiveTab('salons');
  };

  return (
    <div className="space-y-16 pt-24 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
      
      {/* Hero Banner Grid section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[500px]">
        {/* Left hand details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#f0e6ff] border border-[#6b38d4]/10 rounded-full px-4 py-1.5 text-xs text-primary font-semibold tracking-wider uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            Bangalore's Smartest Concierge
          </div>
          
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#141b2b] leading-tight">
            Find Your Perfect <br />
            <span className="ai-gradient-text">Beauty Experience</span> <br />
            in Bangalore
          </h1>
          
          <p className="text-sm sm:text-base text-[#494454] leading-relaxed max-w-xl">
            Discover top-rated salons, book appointments instantly, and get personalized beauty recommendations powered by AI. Effortless elegance starts here.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setActiveTab('salons')}
              className="bg-primary hover:bg-[#8455ef] text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all flex items-center gap-2 group active:scale-95"
            >
              Explore Salons
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            
            <button
              onClick={() => setActiveTab('assistant')}
              className="bg-white border-2 border-[#cbc3d7]/30 hover:border-primary text-[#141b2b] hover:text-primary px-8 py-3.5 rounded-full font-bold text-sm tracking-wide shadow-xs transition-all flex items-center gap-2 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              Try AI Assistant
            </button>
          </div>
        </div>

        {/* Right hand luxurious illustration assets */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[380px] h-[440px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600" 
              alt="Luxury Bengaluru Salon Boutique Design" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Visual gradient filter */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141b2b]/40 via-transparent to-transparent"></div>

            {/* Float glass card 1: Match Routine */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Skin & Hair Match</span>
                <span className="text-xs font-black text-secondary">80% Match</span>
              </div>
              <p className="text-xs font-bold text-[#141b2b]">Vogue Indiranagar Recommended Routine</p>
              <div className="w-full bg-[#f1f3ff] rounded-full h-1.5 overflow-hidden">
                <div className="bg-primary h-full w-[80%] rounded-full"></div>
              </div>
            </div>

            {/* Float glass tag 2: Reviews */}
            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-2.5 shadow-md flex items-center gap-2">
              <div className="flex -space-x-2">
                <span className="w-5 h-5 rounded-full bg-slate-300 border border-white text-[8px] flex items-center justify-center font-bold">AK</span>
                <span className="w-5 h-5 rounded-full bg-pink-300 border border-white text-[8px] flex items-center justify-center font-bold">SM</span>
              </div>
              <div className="text-left text-[9px] font-bold">
                <div className="flex items-center text-amber-500">
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <span className="ml-0.5 text-[#141b2b] text-[10px]">4.9</span>
                </div>
                <span className="text-[#494454] block leading-none">200+ Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Categories Circles Carousel */}
      <section className="space-y-6 text-left">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-[#141b2b]">Explore Categories</h2>
            <p className="text-xs text-[#494454] mt-1">Direct curated filters to fit your schedule</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <button
                key={index}
                onClick={() => handleCategoryClick(category.code)}
                className="bg-white hover:bg-primary/5 hover:border-primary/50 border border-[#cbc3d7]/30 rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer group shadow-xs hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-full bg-[#f1f3ff] group-hover:bg-primary/10 text-primary flex items-center justify-center transition-all">
                  <IconComponent className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-[#141b2b] group-hover:text-primary transition-colors">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Redefining Discovery Section (Bento grid style) */}
      <section className="space-y-6 text-left">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-[#141b2b]">Redefining Beauty Discovery</h2>
          <p className="text-xs text-[#494454] mt-1">A higher level of intelligent local styling</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: AI Advisor */}
          <div className="bg-gradient-to-b from-[#6b38d4] to-[#481ca3] text-white rounded-3xl p-6 flex flex-col justify-between min-h-[240px] shadow-lg relative overflow-hidden group">
            <div className="absolute right-[-20px] top-[-20px] opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Sparkles className="w-40 h-40" />
            </div>
            
            <div className="space-y-2">
              <span className="p-2.5 rounded-xl bg-white/10 text-white inline-block">
                <Sparkles className="w-5 h-5 text-white" />
              </span>
              <h3 className="font-display font-bold text-lg pt-2">AI Beauty Advisor</h3>
              <p className="text-xs text-white/80 leading-relaxed max-w-xs">
                Upload info and let our custom AI model analyze your features to suggest the perfect styles and services tailored specifically for you.
              </p>
            </div>

            <button 
              onClick={() => setActiveTab('assistant')}
              className="text-white hover:text-pink-200 text-xs font-extrabold flex items-center gap-1.5 pt-4 transition-colors group cursor-pointer"
            >
              Analyze Style now
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 2: Instant Booking */}
          <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-6 flex flex-col justify-between min-h-[240px] shadow-xs hover:shadow-md transition-all">
            <div className="space-y-2">
              <span className="p-2.5 rounded-xl bg-[#ffd9e4] text-[#b4136d] inline-block">
                <Calendar className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-lg text-[#141b2b] pt-2">Instant Booking</h3>
              <p className="text-xs text-[#494454] leading-relaxed">
                Real-time appointment availability and direct 3-click booking for any salon across Bangalore. Lock in calendar slots effortlessly.
              </p>
            </div>

            <button 
              onClick={() => setActiveTab('salons')}
              className="text-primary font-extrabold text-xs flex items-center gap-1.5 pt-4 group cursor-pointer"
            >
              Reserve a Slot
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 3: Verified Reviews */}
          <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-6 flex flex-col justify-between min-h-[240px] shadow-xs hover:shadow-md transition-all">
            <div className="space-y-2">
              <span className="p-2.5 rounded-xl bg-[#e6fffa] text-[#0d9488] inline-block">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-lg text-[#141b2b] pt-2">Verified Reviews</h3>
              <p className="text-xs text-[#494454] leading-relaxed">
                Authentic, trustworthy feedback from real Bengaluru clients to guarantee you only schedule treatments at matching standard boutiques.
              </p>
            </div>

            <button 
              onClick={() => setActiveTab('salons')}
              className="text-primary font-extrabold text-xs flex items-center gap-1.5 pt-4 group cursor-pointer"
            >
              Read Customer Stories
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Wide luxury spotlight photo */}
        <div className="relative rounded-3xl overflow-hidden min-h-[200px] flex items-center p-8 text-white shadow-md border border-[#cbc3d7]/20">
          <img 
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000" 
            alt="Bangalore luxury boutique background" 
            className="absolute inset-0 w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#141b2b]/65 backdrop-blur-[1px]"></div>
          
          <div className="relative z-10 max-w-xl space-y-2">
            <span className="text-[10px] bg-secondary text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider">Premium Salons</span>
            <h3 className="font-display font-bold text-xl pt-1"> Bangalore's Elite Collection</h3>
            <p className="text-xs text-white/90 leading-relaxed">
              Curated collection of Bangalore's top-tier luxury boutiques, spanning Indiranagar 100 Feet Road to Whitefield ITPL corridors. Enjoy world-class color corrections, professional facials, and deep therapeutic scalp spas.
            </p>
            <button 
              onClick={() => setActiveTab('salons')}
              className="text-xs font-bold text-pink-300 hover:text-white flex items-center gap-1.5 pt-2 transition-colors cursor-pointer"
            >
              Browse Indiranagar Boutiques
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Top Rated Salons section */}
      <section className="space-y-6 text-left">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-[#141b2b]">Top Rated in Bangalore</h2>
            <p className="text-xs text-[#494454] mt-1">Highly evaluated by real people close by</p>
          </div>
          <button 
            onClick={() => setActiveTab('salons')}
            className="text-xs font-bold text-primary hover:text-black flex items-center gap-1 transition-colors"
          >
            See All Salons
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {salons.slice(0, 3).map((salon) => (
            <div 
              key={salon.id}
              className="bg-white border border-[#cbc3d7]/30 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img 
                    src={salon.image} 
                    alt={salon.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                    referrerPolicy="no-referrer"
                  />
                  {salon.badge && (
                    <span className="absolute top-4 left-4 bg-secondary text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                      {salon.badge}
                    </span>
                  )}
                  <div className="absolute top-4 right-4 bg-[#ffffff]/90 backdrop-blur-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm text-[10px] font-bold text-primary">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{salon.rating}</span>
                  </div>
                </div>

                <div className="p-5 text-left space-y-1.5">
                  <h3 className="font-display font-bold text-base text-[#141b2b] leading-tight">
                    {salon.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[#494454] text-xs">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span>{salon.address}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {salon.tags.map((tag, idx) => (
                      <span key={idx} className="bg-[#f1f3ff] text-[#6b38d4] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onTriggerBooking(salon)}
                  className="w-full bg-primary hover:bg-[#8455ef] text-white text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Book Instant Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Quote Section */}
      <section className="bg-[#f0e6ff] rounded-[32px] p-8 md:p-12 text-left relative overflow-hidden border border-[#6b38d4]/10 shadow-xs">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#fd56a7]/10 rounded-full blur-2xl"></div>
        
        <div className="text-center md:text-left space-y-6">
          <div className="inline-flex gap-1.5 items-center bg-white/80 rounded-full px-4 py-1.5 text-xs text-primary font-bold shadow-xs">
            <Heart className="w-3.5 h-3.5 text-secondary inline-block fill-secondary" />
            Loved by Bangaloreans
          </div>

          <h2 className="font-display font-extrabold text-3xl text-[#141b2b] leading-snug">
            Real Experiences and Rave Reviews
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {TESTIMONIALS.map((t, index) => (
              <div key={index} className="bg-white rounded-2xl p-5 border border-primary/5 space-y-4 flex flex-col justify-between shadow-xs">
                <p className="text-xs text-[#494454] leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-9 h-9 rounded-full object-cover border border-[#cbc3d7]/30" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left leading-none">
                    <span className="font-bold text-xs text-[#141b2b] block">{t.name}</span>
                    <span className="text-[10px] text-[#494454] mt-0.5 block">{t.role}, {t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
