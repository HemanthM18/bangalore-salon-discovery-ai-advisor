import React, { useState } from "react";
import { X, Calendar, Clock, Sparkles, Check, ChevronRight } from "lucide-react";
import { Salon, Booking } from "../types";

interface BookingModalProps {
  salon: Salon | null;
  isOpen: boolean;
  onClose: () => void;
  onAddBooking: (booking: Booking) => void;
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

const STYLISTS = [
  { name: "Ananya Iyer", role: "Master Hair Artist", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrNlpNhIt2nVBmED3QsCpcKhhgpjHGwduG-aruuWDUCt4qbsDV6ggD4KeKrXjY1303_e7KJ_Lle4gMCBi_QjiTXhWoRoCJ0g0a1SFdWMUkSCWWiXRaXb6rOzC45xNtCLYXAeyIyZdkGzBGWTQWSB1OGY8Ucv7xBfh6tKYdcC4MLYj1arcTpnqy_BXCpQU0fiqQlmDtNeOkFESwy-WXPGlH-mozgxG9vpRCnQFq9-w4823GFQXAAF6q9FmmM4zdMFdGOB6tXFuj8zk" },
  { name: "Vikram Malhotra", role: "Skin & Spa therapist", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkZPzp74TF8Evihwm9l2nGTfW9Dy_Gq4PgbC7fsRGQ4Go6T-DdFANkk-piHPmlaEjaQyS_NXPSgZH0IEPwuZ-GvV13-tSPNwLmiwB3qHK-IAlUk3KklxSICpFikPF_Qh1yeHCQGVGd_4zPXAtn8jBApIKhukHqsE_6h1bCBR46c1XayxODMj5WtaHYVEPdjO6_GzHf3Kf1R5unKNmHoCPHgU9SIwywPjJGGSyhjHx0z8HqUuf7FhzN54cKtLOzOUsz7bI3D1EovfI" },
  { name: "Sneha Rao", role: "Creative Director & Colorist", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoGe22FhRtEhu-hBeRvKOx3qrzPC17kTgVZIHisK-HwMA_s-d9IpkS23GnsDTpkBvIDmGVWnF6ilSQwz8Wn382dzosjFxgFd81dh7hYbiFht3CqSozoSL0Fgg7SWYTtw-Ws0qaWgYTNv7o0RbiqKdli8Gn1P_bd669IipQMdhPAH00LmlXwc7oYsDcIKVGSPfgmkiA36A-cnkC1JVviz1Xwu1yz7p8ogAlT82DyTv57HaAB6i8hw3sLhtneckK3TsgNpce3F0JW0Q" }
];

const TIME_SLOTS = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM"];

export default function BookingModal({ salon, isOpen, onClose, onAddBooking, onNotify }: BookingModalProps) {
  if (!isOpen || !salon) return null;

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(salon.tags[0] || salon.services[0]);
  const [selectedStylist, setSelectedStylist] = useState(STYLISTS[0]);
  const [selectedDate, setSelectedDate] = useState("Today, June 16");
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingCode, setBookingCode] = useState("");

  const datesList = [
    "Today, June 16",
    "Tomorrow, June 17",
    "Wednesday, June 18",
    "Thursday, June 19"
  ];

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBackStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      onNotify("Please enter your name and email to secure the session.", "info");
      return;
    }

    const code = "GW-" + Math.floor(100000 + Math.random() * 900000);
    const newBooking: Booking = {
      id: code,
      salonId: salon.id,
      salonName: salon.name,
      service: selectedService,
      professional: selectedStylist.name,
      date: selectedDate,
      timeSlot: selectedTime,
      customerName: name,
      customerEmail: email
    };

    onAddBooking(newBooking);
    setBookingCode(code);
    setIsSuccess(true);
    onNotify(`💖 Beautiful! Booking successfully verified using code: ${code}`, "success");
  };

  const handleResetAndClose = () => {
    setStep(1);
    setIsSuccess(false);
    setName("");
    setEmail("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Back drop overlay */}
      <div 
        onClick={handleResetAndClose}
        className="absolute inset-0 bg-[#141b2b]/40 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Main glass panel */}
      <div className="relative bg-[#ffffff]/95 border border-[#cbc3d7]/30 rounded-3xl w-full max-w-xl shadow-2xl p-6 md:p-8 transform transition-transform duration-300 z-10">
        
        {/* Head */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary/10 text-primary">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-lg text-[#141b2b]">
                {isSuccess ? "Session Secured!" : "Bespoke Concierge Selection"}
              </h3>
              <p className="text-xs text-[#494454]">
                {salon.name} • {salon.location}
              </p>
            </div>
          </div>
          <button 
            onClick={handleResetAndClose}
            className="p-2 hover:bg-[#f1f3ff] rounded-full text-[#494454] hover:text-[#141b2b] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          /* Confirmation State */
          <div className="flex flex-col items-center justify-center text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            
            <h4 className="font-display font-medium text-2xl text-[#141b2b] mb-1">
              Elegant Choice, {name}!
            </h4>
            <p className="text-[#494454] max-w-xs text-sm mb-6">
              Your appointment is fully secured. An elite stylist will await you at India's Silicon Valley boutique.
            </p>

            {/* Receipt Summary Card */}
            <div className="bg-[#f9f9ff] border border-[#cbc3d7]/30 rounded-2xl p-5 w-full text-left space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-xs text-[#494454]">Reservation Code</span>
                <span className="text-sm font-bold font-mono text-primary">{bookingCode}</span>
              </div>
              <hr className="border-[#cbc3d7]/20" />
              <div className="flex justify-between">
                <span className="text-xs text-[#494454]">Service Requested</span>
                <span className="text-sm font-semibold">{selectedService}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-[#494454]">Expert Stylist</span>
                <span className="text-sm font-semibold">{selectedStylist.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-[#494454]">Time & Date</span>
                <span className="text-sm font-semibold">{selectedDate} @ {selectedTime}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="bg-primary hover:bg-[#8455ef] text-white font-bold text-sm px-8 py-3.5 rounded-xl transition-all"
            >
              Fabulous, Thank You
            </button>
          </div>
        ) : (
          /* Steps flow */
          <div>
            {/* Progress indicators */}
            <div className="flex justify-between items-center mb-6 text-xs font-semibold text-[#494454]/60">
              <div className={`flex items-center gap-1 ${step >= 1 ? "text-primary font-bold" : ""}`}>
                <span>1. Service</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5" />
              <div className={`flex items-center gap-1 ${step >= 2 ? "text-primary font-bold" : ""}`}>
                <span>2. Expert & Time</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5" />
              <div className={`flex items-center gap-1 ${step >= 3 ? "text-primary font-bold" : ""}`}>
                <span>3. Guest Profile</span>
              </div>
            </div>

            {/* Step 1: Services selection */}
            {step === 1 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[#141b2b]">Select Elite Service</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[...salon.services, ...salon.tags].filter((val, idx, self) => self.indexOf(val) === idx).map((service, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedService(service)}
                      className={`p-3.5 rounded-xl text-left text-xs font-medium border transition-all ${
                        selectedService === service
                          ? "border-primary bg-primary/5 text-primary shadow-xs"
                          : "border-[#cbc3d7]/30 hover:border-primary/50 text-[#141b2b]"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleNextStep}
                    className="bg-primary hover:bg-[#8455ef] text-white text-xs font-bold px-6 py-3 rounded-lg flex items-center gap-2"
                  >
                    Select Stylist & Schedule
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Stylist and appointment date config */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-[#141b2b] mb-3">Choose Expert Stylist</h4>
                  <div className="flex flex-col gap-2.5">
                    {STYLISTS.map((stylist, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedStylist(stylist)}
                        className={`flex items-center gap-3 p-2.5 rounded-xl text-left border transition-all ${
                          selectedStylist.name === stylist.name
                            ? "border-primary bg-primary/5 shadow-xs"
                            : "border-[#cbc3d7]/30 hover:bg-[#f9f9ff]"
                        }`}
                      >
                        <img 
                          src={stylist.avatar} 
                          alt={stylist.name} 
                          className="w-10 h-10 rounded-full object-cover border border-[#cbc3d7]/20" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1">
                          <p className="text-xs font-bold text-[#141b2b]">{stylist.name}</p>
                          <p className="text-[10px] text-[#494454]">{stylist.role}</p>
                        </div>
                        {selectedStylist.name === stylist.name && (
                          <div className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                            ✓
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#141b2b] mb-2.5">Select Date</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {datesList.map((dateStr, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`py-2 rounded-lg text-[10px] font-semibold text-center border transition-all ${
                          selectedDate === dateStr
                            ? "border-primary bg-primary/10 text-primary font-bold"
                            : "border-[#cbc3d7]/30 hover:border-primary/30"
                        }`}
                      >
                        {dateStr.split(",")[0]}
                        <span className="block text-[8px] opacity-75">{dateStr.split(",")[1]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#141b2b] mb-2.5">Select Slot</h4>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {TIME_SLOTS.map((time, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-1.5 shrink-0 rounded-lg text-xs font-medium border transition-all ${
                          selectedTime === time
                            ? "border-primary bg-primary/10 text-primary font-semibold"
                            : "border-[#cbc3d7]/30 hover:border-primary/20 text-[#141b2b]"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <button
                    onClick={handleBackStep}
                    className="border border-[#cbc3d7]/50 text-[#494454] text-xs font-bold px-4 py-3 rounded-lg"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="bg-primary hover:bg-[#8455ef] text-white text-xs font-bold px-6 py-3 rounded-lg flex items-center gap-2"
                  >
                    Configure Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Guest Profile form */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="text-sm font-bold text-[#141b2b]">Confirm Contact Information</h4>
                
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-[#494454]">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya K."
                    className="w-full bg-[#f1f3ff] border border-transparent focus:border-primary/20 rounded-xl px-4 py-3 text-xs focus:ring-0 focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-[#494454]">Email Address*</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya.k@gmail.com"
                    className="w-full bg-[#f1f3ff] border border-transparent focus:border-primary/20 rounded-xl px-4 py-3 text-xs focus:ring-0 focus:outline-hidden"
                  />
                </div>

                {/* Micro guidelines */}
                <p className="text-[10px] text-[#494454]/60 leading-relaxed text-left">
                  * By finalizing, GlowAI automatically syncs your calendar and secures the premier guest slots with 100% priority matching. Standard updates will be sent via email.
                </p>

                <div className="flex justify-between items-center mt-6">
                  <button
                    type="button"
                    onClick={handleBackStep}
                    className="border border-[#cbc3d7]/50 text-[#494454] text-xs font-bold px-4 py-3 rounded-lg"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-secondary hover:bg-[#a01161] text-white font-bold text-xs px-8 py-3.5 rounded-xl shadow-md active:scale-95 transition-transform"
                  >
                    Secure This Appointment Now
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
