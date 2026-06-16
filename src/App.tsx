import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import ExploreView from "./components/ExploreView";
import AssistantView from "./components/AssistantView";
import SalonsView from "./components/SalonsView";
import { Salon, Booking } from "./types";
import { Sparkles, Calendar, Trash2, X, Star } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'assistant' | 'salons'>('explore');
  const [salons, setSalons] = useState<Salon[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  
  // Booking modal state
  const [bookingSalon, setBookingSalon] = useState<Salon | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  // User personal bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);
  useEffect(() => {
      const savedBookings = localStorage.getItem("glowai_bookings");

      if (savedBookings) {
        try {
          setBookings(JSON.parse(savedBookings));
        } catch (err) {
          console.error("Failed loading bookings", err);
        }
      }
    }, []);

    useEffect(() => {
      localStorage.setItem(
        "glowai_bookings",
        JSON.stringify(bookings)
      );
    }, [bookings]);
  const [showBookingsDrawer, setShowBookingsDrawer] = useState(false);
  
  // Custom toast notification system
  interface Notification {
    id: string;
    message: string;
    type: 'success' | 'info';
  }
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Fetch salons list from server API
  useEffect(() => {
    const fetchSalons = async () => {
      try {
        const res = await fetch("/api/salons");
        if (res.ok) {
          const data = await res.json();
          if (data.salons && data.salons.length > 0) {
            setSalons(data.salons);
            return;
          }
        }
        throw new Error("Unable to parse API salons, loading client-side defaults.");
      } catch (err) {
        console.warn("Express backend salons API failed. Gracefully loading static mock backups.");
        // Static layout backup list matching server definitions in case of compile boundary delay
        const fallbackSalons: Salon[] = [
          {
            id: "aura-luxury",
            name: "Aura Luxury Spa & Salon",
            location: "Indiranagar",
            address: "Indiranagar, 12th Main",
            distance: "1.2 km",
            rating: 4.9,
            reviewsCount: 184,
            priceRange: "$$$",
            priceLevel: 3,
            services: ["Hair Styling", "Skincare", "Bridal", "Spa"],
            tags: ["Keratin Treatment", "Balayage", "Facials", "Haircut"],
            badge: "Bridal Expert",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFoZr8G5aTqiD-4kFdfVk5eoNSxsaMY3N8xyVg6kpkH9w1dAsBHI-1qo9lHc0n6ITjVOxuMOHjyCSbfjGx-5hB7z0Y_uNrwAfGhR9cc2Ipgr5kH-t-c0RM-LAZnPGoTImWFSYNyFjNmSEIFWAoYKdgqYlZd0ibhjPHtVk13gSL-fB9DFuOK1DB4idipEys54jh7Gel4E0HYPps-ZzfM5f5xYSHUFr3gpfZqaSJBOqNYCR5TPHHehf39WbPSPkMrT5msbywG23sVGM",
            description: "A luxury modern salon in Indiranagar featuring high-end minimalist furniture, warm ambient lighting, and rose gold accents."
          },
          {
            id: "vogue-studio",
            name: "Vogue Studio Indiranagar",
            location: "Indiranagar",
            address: "Indiranagar, 12th Main",
            distance: "1.5 km",
            rating: 4.9,
            reviewsCount: 95,
            priceRange: "$$",
            priceLevel: 2,
            services: ["Hair Styling", "Skincare", "Grooming"],
            tags: ["Haircut", "Styling", "Coloring"],
            badge: "",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_8tD1xe76fA5LsFR3VLMZl0j9AYmDUY_G1i_5bi27Oq7YFAKgP9-QJQvSnXiZ6OCV7loW3KB0vkrS_nTk98ongwzBzen1kP2_ySjzXuEFIHC7OAsXQCmDM5ucYMV9h-kpmlGgSIF1k_hU9-toZsJVH8IBzdd5VcZjATHrC9iVwmEk6NQ9P-ZeOveubzVMDcWMj7c6exKpB1nFPZP5ExOtVC35MqsMTaSP8kYxERiObUYLwEBmpDsRczNQ9qsmV2ZsnNrWcp2hWRQ",
            description: "Modern high-end salon interior in Indiranagar featuring sleek styling stations and large circular mirrors."
          },
          {
            id: "vogue-koramangala",
            name: "Vogue Studio Koramangala",
            location: "Koramangala",
            address: "Koramangala, 5th Block",
            distance: "3.5 km",
            rating: 4.7,
            reviewsCount: 142,
            priceRange: "$$",
            priceLevel: 2,
            services: ["Hair Styling", "Skincare", "Grooming"],
            tags: ["Men's Grooming", "Styling", "Haircut", "Facial"],
            badge: "",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxNB1tKj-8T_yvkzr9EPiKCu3sgO3cCT46p7soOxB6sBILsqxIEXo5R_sIdn9h3tFMFr3jPJW8mGzsPzcm9p7fz2nWDGQDiPmvc1CwX9pBtHEuW7rLvp7uCGMRwPX5VfToGFYzwsazpMCHAxzganMSehMdirAKqvnrXYw77RtwI3PfVWNiTMffmnco2GvOhdRam1Qrxh3iPM0C4eigulVRBK9Pjv_Lpy2WoPn0zhA0RbGVmA61YB_TnnUxEQXerKFgLUN0bl7CKlI",
            description: "An ultra-modern, minimalist hair studio in Koramangala featuring sleek white marble surfaces and primary purple LED accent lighting."
          }
        ];
        setSalons(fallbackSalons);
      }
    };
    fetchSalons();
  }, []);

  const addNotification = (message: string, type: 'success' | 'info') => {
    const id = "toast-" + Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(x => x.id !== id));
    }, 4500);
  };

  const handleTriggerBooking = (salon: Salon) => {
    setBookingSalon(salon);
    setIsBookingOpen(true);
  };

  const handleAddBooking = (booking: Booking) => {
    setBookings(prev => [...prev, booking]);
    setIsBookingOpen(false);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
    addNotification("Appointment cancelled successfully. Secured fee credits restored.", "info");
  };

  return (
    <div className="relative min-h-screen bg-[#f9f9ff] text-[#141b2b] flex flex-col justify-between">
      
      {/* 1. Global Navigation Bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onOpenBookingHistory={() => setShowBookingsDrawer(true)}
        hasActiveBookings={bookings.length > 0}
      />

      {/* 2. Page Content Routing views */}
      <div className="flex-1 pb-16">
        {activeTab === 'explore' && (
          <ExploreView 
            salons={salons}
            onTriggerBooking={handleTriggerBooking}
            setActiveTab={setActiveTab}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantView 
            salons={salons}
            onTriggerBooking={handleTriggerBooking}
            onNotify={addNotification}
          />
        )}

        {activeTab === 'salons' && (
          <SalonsView 
            salons={salons}
            onTriggerBooking={handleTriggerBooking}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setActiveTab={setActiveTab}
          />
        )}
      </div>

      {/* 3. Global Footer */}
      <Footer 
        onNotify={addNotification} 
        setActiveTab={setActiveTab} 
      />

      {/* 4. Multi-Step Booking Modal */}
      {bookingSalon && (
        <BookingModal 
          salon={bookingSalon}
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          onAddBooking={handleAddBooking}
          onNotify={addNotification}
        />
      )}

      {/* 5. Booking History Overlay Drawer */}
      {showBookingsDrawer && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            className="absolute inset-0 bg-[#141b2b]/40 backdrop-blur-xs cursor-pointer"
            onClick={() => setShowBookingsDrawer(false)}
          />
          <div className="absolute top-0 right-0 max-w-md w-full h-full bg-[#ffffff] shadow-2xl p-6 flex flex-col justify-between border-l border-[#cbc3d7]/30 z-10 transition-transform duration-300">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-[#cbc3d7]/15">
                <span className="font-display font-extrabold text-sm text-[#141b2b] uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-primary" />
                  Secured Bookings
                </span>
                <button 
                  onClick={() => setShowBookingsDrawer(false)}
                  className="p-1.5 hover:bg-[#f1f3ff] text-[#494454] rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1 scrollbar-none">
                  {bookings.map((b) => (
                    <div 
                      key={b.id}
                      className="bg-[#f9f9ff] border border-[#cbc3d7]/35 rounded-2xl p-4.5 space-y-3 shadow-xs text-left"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="text-xs font-black text-[#141b2b]">{b.salonName}</h4>
                          <p className="text-[10px] text-primary font-bold mt-0.5">{b.service}</p>
                        </div>
                        <span className="font-mono text-[9px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-md">
                          {b.id}
                        </span>
                      </div>

                      <hr className="border-[#cbc3d7]/15" />

                      <div className="grid grid-cols-2 gap-2 text-[10px] text-[#494454]">
                        <div>
                          <span className="block opacity-65 font-semibold uppercase text-[8px]">Expert</span>
                          <span className="font-bold text-[#141b2b]">{b.professional}</span>
                        </div>
                        <div>
                          <span className="block opacity-65 font-semibold uppercase text-[8px]">Schedule</span>
                          <span className="font-bold text-[#141b2b]">{b.date} @ {b.timeSlot}</span>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <div className="text-[9px] text-emerald-600 font-bold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                          CONFIRMED PRIORITY
                        </div>
                        
                        <button
                          onClick={() => handleCancelBooking(b.id)}
                          className="text-[#b4136d] hover:bg-[#ffd9e4]/35 p-1.5 rounded-lg transition-colors cursor-pointer"
                          title="Cancel priority booking"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-[#494454] space-y-3">
                  <span className="p-3.5 rounded-full bg-[#f1f3ff] text-primary/40 inline-block">
                    <Calendar className="w-6 h-6" />
                  </span>
                  <p className="font-bold text-[#141b2b]">No Active Sessions Booked</p>
                  <p className="max-w-[240px] mx-auto text-[10px] text-[#494454]/60 lead-relaxed">
                    Once you schedule an appointment with a stylist, it will display here with reservation numbers.
                  </p>
                  <button
                    onClick={() => {
                      setShowBookingsDrawer(false);
                      setActiveTab('salons');
                    }}
                    className="bg-primary text-white text-[10px] font-bold px-5 py-2 rounded-full cursor-pointer"
                  >
                    Explore Bangalore Salons
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-[#cbc3d7]/15 pt-4 text-center">
              <button
                onClick={() => setShowBookingsDrawer(false)}
                className="w-full bg-[#f1f3ff] hover:bg-primary hover:text-white text-primary text-xs font-bold py-3 rounded-xl transition-all cursor-pointer"
              >
                Close Booking History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Client Overlay Toast notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full">
        {notifications.map((notif) => (
          <div 
            key={notif.id}
            className={`shadow-lg border rounded-2xl p-4 flex gap-2 items-center text-left text-xs bg-white/95 backdrop-blur-md animate-in slide-in-from-bottom-5 duration-300 ${
              notif.type === 'success' 
                ? "border-emerald-500/30 ring-2 ring-emerald-500/5" 
                : "border-primary/20 ring-2 ring-primary/5"
            }`}
          >
            <div className="w-2 h-2 shrink-0 rounded-full bg-primary" />
            <p className="text-[#141b2b] font-medium leading-relaxed">{notif.message}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
