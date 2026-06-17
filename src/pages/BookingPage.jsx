// src/pages/BookingPage.jsx
import { useState } from "react";
import { format } from "date-fns";
import { ChevronRight, ChevronLeft, User, Phone, MessageSquare, Loader2 } from "lucide-react";

import StepIndicator from "../components/StepIndicator";
import ServiceCard from "../components/ServiceCard";
import Calendar from "../components/Calendar";
import TimeSlotPicker from "../components/TimeSlotPicker";
import BookingConfirmation from "../components/BookingConfirmation";

import { SERVICES, CATEGORIES, formatPrice, formatDuration } from "../utils/services";
import { useBookings } from "../hooks/useBookings";

const STEPS = ["Service", "Date & Time", "Details", "Confirm"];

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [blockedSlots, setBlockedSlots] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", notes: "" });
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const { createBooking, loading } = useBookings();

  const filteredServices =
    category === "All" ? SERVICES : SERVICES.filter((s) => s.category === category);

  const canNext = () => {
    if (step === 0) return !!selectedService;
    if (step === 1) return selectedDate && selectedTime;
    if (step === 2) return form.name.trim() && form.phone.trim().length >= 10;
    return true;
  };

  const handleSubmit = async () => {
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    const result = await createBooking({
      name: form.name.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      serviceDuration: selectedService.duration,
      date: dateStr,
      time: selectedTime,
      blockedSlots,
    });

    if (result.success) {
      setConfirmedBooking({
        id: result.id,
        name: form.name,
        phone: form.phone,
        serviceName: selectedService.name,
        servicePrice: selectedService.price,
        serviceDuration: selectedService.duration,
        date: dateStr,
        time: selectedTime,
      });
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  const handleNewBooking = () => {
    setStep(0);
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setForm({ name: "", phone: "", notes: "" });
    setConfirmedBooking(null);
  };

  if (confirmedBooking) {
    return (
      <div className="min-h-screen bg-cream pt-24 pb-16 px-4">
        <div className="max-w-xl mx-auto">
          <BookingConfirmation booking={confirmedBooking} onNewBooking={handleNewBooking} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20 pb-16">
      {/* Hero */}
      <div className="bg-white border-b border-blush-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <p className="text-blush-500 text-xs font-semibold uppercase tracking-widest mb-2">
            Lumière Salon & Spa
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
            Book your appointment
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Reserve your spot in just a few steps.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <StepIndicator steps={STEPS} current={step} />

        {/* STEP 0 — Service */}
        {step === 0 && (
          <div className="animate-slide-up">
            <div className="flex gap-2 flex-wrap mb-5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    category === cat
                      ? "bg-blush-500 text-white shadow-sm"
                      : "bg-white text-gray-500 border border-gray-200 hover:border-blush-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredServices.map((s) => (
                <ServiceCard
                  key={s.id}
                  service={s}
                  selected={selectedService?.id === s.id}
                  onClick={() => setSelectedService(s)}
                />
              ))}
            </div>
          </div>
        )}

        {/* STEP 1 — Date & Time */}
        {step === 1 && (
          <div className="animate-slide-up grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <h3 className="text-sm font-semibold text-charcoal mb-3">Pick a date</h3>
              <Calendar selected={selectedDate} onSelect={(d) => { setSelectedDate(d); setSelectedTime(null); }} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-charcoal mb-3">
                {selectedDate ? `Available times — ${format(selectedDate, "EEE, d MMM")}` : "Select a date first"}
              </h3>
              {selectedDate ? (
                <TimeSlotPicker
                  date={selectedDate}
                  service={selectedService}
                  selected={selectedTime}
                  onSelect={(time, slots) => { setSelectedTime(time); setBlockedSlots(slots); }}
                />
              ) : (
                <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-300 text-sm">
                  Choose a date to see available slots
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2 — Details */}
        {step === 2 && (
          <div className="animate-slide-up max-w-md mx-auto">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-display font-semibold text-lg text-charcoal mb-5">Your details</h3>
              <div className="space-y-4">
                <Field
                  label="Full name"
                  icon={<User size={14} />}
                  type="text"
                  placeholder="Priya Sharma"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                />
                <Field
                  label="Phone number"
                  icon={<Phone size={14} />}
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1.5 flex items-center gap-1.5">
                    <MessageSquare size={12} /> Notes (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Any preferences or allergies we should know about…"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm text-charcoal placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blush-200 focus:border-blush-400 resize-none transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 — Confirm summary */}
        {step === 3 && (
          <div className="animate-slide-up max-w-md mx-auto">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-blush-400 to-sage-400" />
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="font-display font-semibold text-lg text-charcoal">Review & Confirm</h3>
                <SummaryRow label="Service" value={selectedService?.name} sub={`${formatDuration(selectedService?.duration)} · ${formatPrice(selectedService?.price)}`} />
                <SummaryRow label="Date" value={format(selectedDate, "EEEE, d MMMM yyyy")} />
                <SummaryRow label="Time" value={selectedTime} />
                <SummaryRow label="Name" value={form.name} />
                <SummaryRow label="Phone" value={form.phone} />
                {form.notes && <SummaryRow label="Notes" value={form.notes} />}
                <div className="pt-4 border-t border-dashed border-gray-100 flex justify-between items-center">
                  <span className="text-sm text-gray-500 font-medium">Total</span>
                  <span className="text-2xl font-bold font-display text-charcoal">{formatPrice(selectedService?.price)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-gray-500 hover:text-charcoal hover:bg-white transition-all disabled:opacity-0 disabled:pointer-events-none"
          >
            <ChevronLeft size={16} /> Back
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canNext()}
              className="flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-bold bg-blush-500 text-white hover:bg-blush-600 transition-all shadow-lg shadow-blush-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
            >
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-bold bg-blush-500 text-white hover:bg-blush-600 transition-all shadow-lg shadow-blush-200 disabled:opacity-60"
            >
              {loading ? (
                <><Loader2 size={15} className="animate-spin" /> Booking…</>
              ) : (
                <>Confirm Booking ✓</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon, type, placeholder, value, onChange }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 mb-1.5 flex items-center gap-1.5">
        {icon} {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm text-charcoal placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blush-200 focus:border-blush-400 transition-all"
      />
    </div>
  );
}

function SummaryRow({ label, value, sub }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide mt-0.5 min-w-[60px]">{label}</span>
      <div className="text-right">
        <p className="text-sm font-semibold text-charcoal">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
