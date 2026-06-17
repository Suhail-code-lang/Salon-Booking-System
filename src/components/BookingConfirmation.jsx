// src/components/BookingConfirmation.jsx
import { useEffect, useState } from "react";
import { CheckCircle2, Calendar, Clock, Scissors, User, Phone, Sparkles } from "lucide-react";
import { format } from "date-fns";
import { formatPrice, formatDuration } from "../utils/services";

export default function BookingConfirmation({ booking, onNewBooking }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 50); }, []);

  return (
    <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      {/* Confetti-like header */}
      <div className="text-center mb-8">
        <div className="relative inline-flex">
          <div className="w-20 h-20 rounded-full bg-sage-50 flex items-center justify-center mb-4">
            <CheckCircle2 size={40} className="text-sage-500" strokeWidth={1.5} />
          </div>
          <Sparkles size={18} className="absolute -top-1 -right-1 text-blush-400 animate-pulse" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mb-2">
          You're all set!
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-sm mx-auto">
          Your appointment has been confirmed. We've noted all the details below.
        </p>
      </div>

      {/* Booking card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-blush-50 overflow-hidden max-w-md mx-auto">
        {/* Decorative top bar */}
        <div className="h-2 bg-gradient-to-r from-blush-400 via-blush-500 to-sage-400" />

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-blush-500 uppercase tracking-widest">Booking ID</span>
            <span className="text-xs text-gray-400 font-mono">#{booking.id?.slice(-8).toUpperCase()}</span>
          </div>
          <div className="border-b border-dashed border-gray-100 my-4" />

          <div className="space-y-4">
            <Row icon={<User size={15} />} label="Guest" value={booking.name} />
            <Row icon={<Phone size={15} />} label="Contact" value={booking.phone} />
            <Row icon={<Scissors size={15} />} label="Service" value={booking.serviceName} />
            <Row
              icon={<Calendar size={15} />}
              label="Date"
              value={format(new Date(booking.date + "T00:00:00"), "EEEE, d MMMM yyyy")}
            />
            <Row icon={<Clock size={15} />} label="Time" value={`${booking.time} · ${formatDuration(booking.serviceDuration)}`} />
          </div>

          <div className="mt-6 pt-5 border-t border-dashed border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-500 font-medium">Total</span>
            <span className="text-2xl font-bold text-charcoal font-display">{formatPrice(booking.servicePrice)}</span>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-sage-50 text-sage-700 text-xs leading-relaxed">
            💡 Please arrive 10 minutes early. Cancellations must be made at least 24 hours before your appointment.
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <button
          onClick={onNewBooking}
          className="px-8 py-3 rounded-2xl border-2 border-blush-200 text-blush-600 font-semibold text-sm hover:bg-blush-50 transition-colors"
        >
          Book another appointment
        </button>
      </div>
    </div>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-7 h-7 rounded-lg bg-blush-50 flex items-center justify-center text-blush-500 flex-shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 font-medium">{label}</p>
        <p className="text-sm font-semibold text-charcoal mt-0.5">{value}</p>
      </div>
    </div>
  );
}
