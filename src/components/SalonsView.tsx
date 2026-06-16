import React, { useState, useMemo } from "react";
import { Search, MapPin, Star, Sparkles, Filter, Check, ArrowRight, CornerDownRight, Heart } from "lucide-react";
import { Salon } from "../types";

interface SalonsViewProps {
  salons: Salon[];
  onTriggerBooking: (salon: Salon) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  setActiveTab: (tab: 'explore' | 'assistant' | 'salons') => void;
}

const LOCATIONS_LIST = ["Indiranagar", "Koramangala", "Whitefield"];
const PRICE_LEVELS = [
  { val: "$", label: "Budget-friendly" },
  { val: "$$", label: "Mid-range" },
  { val: "$$$", label: "Premium Elite" }
];
const SERVICES_FILTER_LIST = ["Hair Styling", "Skincare", "Bridal", "Spa", "Grooming"];

export default function SalonsView({ 
  salons, 
  onTriggerBooking, 
  selectedCategory, 
  setSelectedCategory,
  setActiveTab
}: SalonsViewProps) {
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filters state
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [ratingThreshold, setRatingThreshold] = useState<number>(0); // 0 = all, 4.5 = 4.5+, 4.8 = 4.8+
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    selectedCategory ? [selectedCategory] : []
  );
  
  // Selected Map Pin Salon ID for highlighted preview
  const [highlightedSalonId, setHighlightedSalonId] = useState<string>("aura-luxury");

  // Sync category if modified elsewhere
  React.useEffect(() => {
    if (selectedCategory) {
      setSelectedServices([selectedCategory]);
    }
  }, [selectedCategory]);

  const toggleLocation = (loc: string) => {
    setSelectedLocations(prev => 
      prev.includes(loc) ? prev.filter(x => x !== loc) : [...prev, loc]
    );
  };

  const togglePrice = (pr: string) => {
    setSelectedPrices(prev =>
      prev.includes(pr) ? prev.filter(x => x !== pr) : [...prev, pr]
    );
  };

  const toggleService = (srv: string) => {
    // Also update selected category state to keep synchronized
    setSelectedServices(prev => {
      const updated = prev.includes(srv) ? prev.filter(x => x !== srv) : [...prev, srv];
      if (updated.length > 0) {
        setSelectedCategory(updated[0]);
      } else {
        setSelectedCategory("");
      }
      return updated;
    });
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedLocations([]);
    setRatingThreshold(0);
    setSelectedPrices([]);
    setSelectedServices([]);
    setSelectedCategory("");
  };

  // Filter salons dynamically
  const filteredSalons = useMemo(() => {
    return salons.filter(salon => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = salon.name.toLowerCase().includes(query);
        const matchesDesc = salon.description.toLowerCase().includes(query);
        const matchesTags = salon.tags.some(t => t.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesTags) return false;
      }

      // 2. Locations
      if (selectedLocations.length > 0 && !selectedLocations.includes(salon.location)) {
        return false;
      }

      // 3. Ratings
      if (ratingThreshold > 0 && salon.rating < ratingThreshold) {
        return false;
      }

      // 4. Prices
      if (selectedPrices.length > 0 && !selectedPrices.includes(salon.priceRange)) {
        return false;
      }

      // 5. Services category
      if (selectedServices.length > 0) {
        const matchesService = salon.services.some(s => selectedServices.includes(s));
        if (!matchesService) return false;
      }

      return true;
    });
  }, [salons, searchQuery, selectedLocations, ratingThreshold, selectedPrices, selectedServices]);

  // Highlighted salon selector for Map preview context
  const activeMapHighlightSalon = useMemo(() => {
    return salons.find(s => s.id === highlightedSalonId) || salons[0];
  }, [salons, highlightedSalonId]);

  return (
    <div className="pt-24 px-6 md:px-16 max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-6 text-left">
      
      {/* 1. Left Sidebar: Interactive Filters (col span 3) */}
      <aside className="lg:col-span-3 bg-white border border-[#cbc3d7]/30 rounded-3xl p-5 space-y-6 h-fit shrink-0">
        <div className="flex justify-between items-center pb-2 border-b border-[#cbc3d7]/15">
          <span className="font-display font-bold text-xs text-[#141b2b] uppercase tracking-wider flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-primary" />
            Filters
          </span>
          <button 
            onClick={handleResetFilters}
            className="text-[10px] font-bold text-primary hover:text-secondary hover:underline transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>

        {/* Location category */}
        <div className="space-y-2.5 text-left">
          <h4 className="text-xs font-black text-[#141b2b] tracking-wider uppercase">Location Area</h4>
          <div className="flex flex-col gap-2">
            {LOCATIONS_LIST.map((loc) => {
              const checked = selectedLocations.includes(loc);
              return (
                <button
                  key={loc}
                  onClick={() => toggleLocation(loc)}
                  className="flex items-center gap-2.5 text-xs text-[#494454] hover:text-primary text-left transition-colors cursor-pointer"
                >
                  <div className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-colors ${
                    checked ? "border-primary bg-primary/10 text-primary" : "border-[#cbc3d7]/60"
                  }`}>
                    {checked && <Check className="w-3 h-3 stroke-[3px]" />}
                  </div>
                  <span className="font-semibold">{loc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rating threshold selector buttons */}
        <div className="space-y-2.5 text-left">
          <h4 className="text-xs font-black text-[#141b2b] tracking-wider uppercase">Rating Threshold</h4>
          <div className="flex gap-1.5">
            {[0, 4.5, 4.8].map((val) => (
              <button
                key={val}
                onClick={() => setRatingThreshold(val)}
                className={`flex-1 text-center py-2 rounded-lg text-[10px] font-extrabold border transition-all cursor-pointer ${
                  ratingThreshold === val 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-[#cbc3d7]/40 hover:border-primary/20 text-[#494454]"
                }`}
              >
                {val === 0 ? "All" : `${val} ⭐+`}
              </button>
            ))}
          </div>
        </div>

        {/* Price categories */}
        <div className="space-y-2.5 text-left">
          <h4 className="text-xs font-black text-[#141b2b] tracking-wider uppercase">Price Tier</h4>
          <div className="flex flex-col gap-2">
            {PRICE_LEVELS.map((pr) => {
              const checked = selectedPrices.includes(pr.val);
              return (
                <button
                  key={pr.val}
                  onClick={() => togglePrice(pr.val)}
                  className="flex items-center gap-2.5 text-xs text-[#494454] hover:text-primary text-left transition-colors cursor-pointer"
                >
                  <div className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-colors ${
                    checked ? "border-primary bg-primary/10 text-primary" : "border-[#cbc3d7]/60"
                  }`}>
                    {checked && <Check className="w-3 h-3 stroke-[3px]" />}
                  </div>
                  <div className="flex gap-1">
                    <span className="font-extrabold text-primary min-w-[24px]">{pr.val}</span>
                    <span className="opacity-75">({pr.label})</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Services checklists */}
        <div className="space-y-2.5 text-left">
          <h4 className="text-xs font-black text-[#141b2b] tracking-wider uppercase">Core Services</h4>
          <div className="flex flex-col gap-2">
            {SERVICES_FILTER_LIST.map((srv) => {
              const checked = selectedServices.includes(srv);
              return (
                <button
                  key={srv}
                  onClick={() => toggleService(srv)}
                  className="flex items-center gap-2.5 text-xs text-[#494454] hover:text-primary text-left transition-colors cursor-pointer"
                >
                  <div className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-colors ${
                    checked ? "border-primary bg-primary/10 text-primary" : "border-[#cbc3d7]/60"
                  }`}>
                    {checked && <Check className="w-3 h-3 stroke-[3px]" />}
                  </div>
                  <span className="font-semibold">{srv}</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* 2. Center Column: Search & Salon results (col span 6) */}
      <main className="lg:col-span-6 space-y-6">
        {/* Salon search input banner */}
        <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-4 flex items-center gap-3 shadow-xs">
          <Search className="w-4 h-4 text-primary shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hair stylists, facials, colors, or boutique names..."
            className="flex-1 text-xs bg-transparent focus:outline-hidden text-[#141b2b]"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="text-[10px] text-[#494454] hover:text-primary font-bold pr-2"
            >
              Clear
            </button>
          )}
        </div>

        {/* Dynamic purple promo banner */}
        <div className="bg-gradient-to-r from-[#6b38d4] to-[#fd56a7] rounded-3xl p-6 text-white tracking-wide shadow-md flex justify-between items-center relative overflow-hidden group">
          <div className="space-y-1.5 z-10 max-w-xs sm:max-w-md">
            <h3 className="font-display font-extrabold text-sm sm:text-base leading-tight">
              Let AI recommend the perfect boutique for your goals
            </h3>
            <p className="text-[10px] text-white/90">
              Complete a 30-second hair or skin styling consultation setup.
            </p>
            <button 
              onClick={() => setActiveTab('assistant')}
              className="mt-2 bg-white text-primary text-[10px] font-black px-4 py-2 rounded-full shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer block"
            >
              Start AI Consultation
            </button>
          </div>
          <Sparkles className="w-16 h-16 absolute right-4 opacity-15 rotate-12 group-hover:scale-110 transition-transform duration-500" />
        </div>

        {/* Filter results list */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-black text-[#494454] uppercase tracking-wider">
              {filteredSalons.length} results found
            </span>
          </div>

          <div className="space-y-4">
            {filteredSalons.length > 0 ? (
              filteredSalons.map((salon) => (
                <div 
                  key={salon.id}
                  onClick={() => setHighlightedSalonId(salon.id)}
                  className={`bg-white border rounded-2xl p-4 transition-all text-left flex flex-col sm:flex-row gap-4 relative group cursor-pointer ${
                    highlightedSalonId === salon.id 
                      ? "border-primary ring-2 ring-primary/10 shadow-md"
                      : "border-[#cbc3d7]/30 hover:border-primary/50 shadow-xs"
                  }`}
                >
                  <img
                    src={salon.image}
                    alt={salon.name}
                    className="w-full sm:w-36 h-36 rounded-xl object-cover shrink-0 border border-[#cbc3d7]/15"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-display font-extrabold text-sm sm:text-base text-[#141b2b] leading-tight group-hover:text-primary transition-colors">
                          {salon.name}
                        </h3>
                        {salon.badge && (
                          <span className="bg-[#ffd9e4] text-[#b4136d] text-[8px] font-black uppercase px-2 py-0.5 rounded-full shrink-0">
                            {salon.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-[#494454] text-[10px]">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{salon.address} ({salon.distance} away)</span>
                      </div>

                      <p className="text-[10px] text-[#494454] leading-relaxed line-clamp-2">
                        {salon.description}
                      </p>

                      <div className="flex flex-wrap gap-1 pt-1.5">
                        {salon.services.map((item, idx) => (
                          <span key={idx} className="bg-primary/5 text-primary text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-[#cbc3d7]/15 mt-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5 text-amber-500 font-bold text-xs">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{salon.rating}</span>
                        </div>
                        <span className="text-[9px] text-[#494454]/60">({salon.reviewsCount} reviews)</span>
                        <span className="text-[10px] font-black text-[#141b2b] pl-2">{salon.priceRange}</span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Avoid setting map highlight when booking
                          onTriggerBooking(salon);
                        }}
                        className="bg-primary hover:bg-[#8455ef] text-white text-[10px] font-extrabold px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                      >
                        Book slot
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              /* Beautiful empty state */
              <div className="bg-white border border-[#cbc3d7]/20 rounded-2xl p-10 text-center space-y-4">
                <Sparkles className="w-10 h-10 text-primary/30 mx-auto" />
                <h4 className="font-display font-bold text-base text-[#141b2b]">No Matching Boutiques</h4>
                <p className="text-xs text-[#494454] max-w-sm mx-auto">
                  We couldn't locate any salons aligned with your current filter settings. Try adjusting price tags or selecting "All" locations.
                </p>
                <button 
                  onClick={handleResetFilters}
                  className="bg-[#f0e6ff] text-primary hover:bg-primary hover:text-white px-5 py-2 rounded-full text-xs font-bold transition-all"
                >
                  Reset Filter Selection
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 3. Right Sidebar: Interactive Maps & upcoming predictions (col span 3) */}
      <aside className="lg:col-span-3 space-y-6">
        
        {/* Bangalore Simulated Interactive map canvas */}
        <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-5 space-y-4 shadow-xs overflow-hidden">
          <div className="flex justify-between items-center">
            <span className="font-display font-extrabold text-xs text-[#141b2b] uppercase tracking-wider">
              Boutique Locator
            </span>
            <span className="text-[9px] bg-emerald-100 text-[#0d9488] font-bold px-2 py-0.5 rounded-full">
              LIVE RADAR
            </span>
          </div>

          {/* Map box */}
          <div className="relative bg-[#ececf6] rounded-2xl h-44 border border-[#cbc3d7]/30 flex flex-col justify-between overflow-hidden shadow-inner group">
            
            {/* Grid coordinate system simulation */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-[0.12] pointer-events-none">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="border-r border-b border-[#cbc3d7]" />
              ))}
            </div>

            {/* Simulated street lines */}
            <div className="absolute h-1 w-full bg-white opacity-40 top-[25%] rotate-3 pointer-events-none"></div>
            <div className="absolute h-1 w-full bg-white opacity-40 top-[65%] -rotate-2 pointer-events-none"></div>
            <div className="absolute w-1 h-full bg-white opacity-40 left-[40%] rotate-12 pointer-events-none"></div>

            {/* Static city outlines */}
            <span className="absolute top-2 left-3 text-[7px] text-[#494454] font-black uppercase tracking-widest opacity-40">Indiranagar</span>
            <span className="absolute bottom-2 left-3 text-[7px] text-[#494454] font-black uppercase tracking-widest opacity-40">Koramangala</span>
            <span className="absolute top-12 right-2 text-[7px] text-[#494454] font-black uppercase tracking-widest opacity-40">Whitefield</span>

            {/* Map Pins */}
            {salons.slice(0, 5).map((sal, idx) => {
              // Custom fixed coordinates representing salons inside Bangalore map
              const coordinatePairs = [
                { top: '24%', left: '32%' }, // Aura Luxury - Indiranagar
                { top: '35%', left: '42%' }, // Vogue Indiranagar
                { top: '65%', left: '30%' }, // Vogue Koramangala
                { top: '78%', left: '24%' }, // Enigma Spa
                { top: '48%', left: '78%' }  // Bridal Bloom Whitefield
              ];
              const coords = coordinatePairs[idx] || { top: '50%', left: '50%' };
              const isSelected = highlightedSalonId === sal.id;

              return (
                <button
                  key={sal.id}
                  onClick={() => setHighlightedSalonId(sal.id)}
                  style={{ top: coords.top, left: coords.left }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                >
                  <div className="relative">
                    <MapPin className={`w-5.5 h-5.5 transition-all drop-shadow-md ${
                      isSelected 
                        ? "text-secondary scale-125 z-20" 
                        : "text-primary hover:text-secondary hover:scale-110"
                    }`} />
                    <span className="absolute top-[3px] left-[5px] text-[7px] text-white font-black leading-none">
                      {idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Interactive feedback card */}
            <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-md rounded-xl p-2 border border-white/40 shadow-md">
              <p className="text-[10px] font-extrabold text-[#141b2b] truncate">
                {activeMapHighlightSalon.name}
              </p>
              <p className="text-[8px] text-primary font-semibold mt-0.5 flex justify-between items-center">
                <span>{activeMapHighlightSalon.location} • {activeMapHighlightSalon.distance} away</span>
                <span className="text-[9px] font-black text-secondary">{activeMapHighlightSalon.rating} ⭐</span>
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic beauty trends predictions */}
        <div className="bg-white border border-[#cbc3d7]/30 rounded-3xl p-5 space-y-4 shadow-xs">
          <span className="font-display font-extrabold text-xs text-secondary uppercase tracking-widest block">
            AI Future Speculator
          </span>

          <div className="space-y-3">
            <div className="border-l-3 border-[#6b38d4] pl-3 space-y-1">
              <span className="text-[10px] uppercase font-black text-primary">High In Demand</span>
              <h4 className="text-xs font-bold text-[#141b2b]">Glass Hair Glazing Treatment</h4>
              <p className="text-[9px] text-[#494454] leading-relaxed">
                84% growth in bookings for hyper-reflective smoothing treatments this month. Available at Aura Luxury Spa.
              </p>
            </div>

            <div className="border-l-3 border-[#fd56a7] pl-3 space-y-1">
              <span className="text-[10px] uppercase font-black text-secondary">Aesthetic Spikes</span>
              <h4 className="text-xs font-bold text-[#141b2b]">Copper Balancing Balayage</h4>
              <p className="text-[9px] text-[#494454] leading-relaxed">
                Warm dimensional metallic undertones optimized for Bangalore's corporate tech crowd styling. Available at Vogue Studios.
              </p>
            </div>
          </div>
        </div>

      </aside>

    </div>
  );
}
