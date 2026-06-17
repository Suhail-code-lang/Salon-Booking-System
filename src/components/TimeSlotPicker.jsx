// src/components/TimeSlotPicker.jsx
import { useEffect, useState } from "react";
import { Clock, Loader2 } from "lucide-react";
import { TIME_SLOTS } from "../utils/services";
import { useBookings } from "../hooks/useBookings";
import { format } from "date-fns";

export default function TimeSlotPicker({ date, service, selected, onSelect }) {
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const { getBookedSlots } = useBookings();

  useEffect(() => {
    if (!date) return;
    setLoading(true);
    const dateStr = format(date, "yyyy-MM-dd");
    getBookedSlots(dateStr).then((slots) => {
      setBookedSlots(slots);
      setLoading(false);
    });
  }, [date]);

  // Calculate how many 30-min slots the service needs
  const slotsNeeded = service ? Math.ceil(service.duration / 30) : 1;

  const isBlocked = (slot) => {
    const idx = TIME_SLOTS.indexOf(slot);
    for (let i = 0; i < slotsNeeded; i++) {
      const checkSlot = TIME_SLOTS[idx + i];
      if (!checkSlot || bookedSlots.includes(checkSlot)) return true;
    }
    return false;
  };

  const getBlockedSlotsForBooking = (slot) => {
    const idx = TIME_SLOTS.indexOf(slot);
    return TIME_SLOTS.slice(idx, idx + slotsNeeded);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 gap-2 text-gray-400">
        <Loader2 size={18} className="animate-spin" />
        <span className="text-sm">Checking availability…</span>
      </div>
    );
  }

  const morningSlots = TIME_SLOTS.filter((t) => parseInt(t) < 12);
  const afternoonSlots = TIME_SLOTS.filter((t) => parseInt(t) >= 12 && parseInt(t) < 15);
  const eveningSlots = TIME_SLOTS.filter((t) => parseInt(t) >= 15);

  const SlotGroup = ({ label, slots }) => (
    <div className="mb-4">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">{label}</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map((slot) => {
          const blocked = isBlocked(slot);
          const isSelected = selected === slot;
          return (
            <button
              key={slot}
              disabled={blocked}
              onClick={() => onSelect(slot, getBlockedSlotsForBooking(slot))}
              className={`
                py-2.5 px-2 rounded-xl text-sm font-medium transition-all duration-150 text-center
                ${blocked ? "bg-gray-50 text-gray-300 cursor-not-allowed line-through" : "hover:border-blush-300 hover:bg-blush-50 cursor-pointer border border-gray-100"}
                ${isSelected ? "bg-blush-500 text-white border-blush-500 shadow-md shadow-blush-100 scale-105" : ""}
                ${!blocked && !isSelected ? "text-gray-700 bg-white" : ""}
              `}
            >
              {slot}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Clock size={15} className="text-blush-500" />
        <span className="text-sm text-gray-500">
          {service ? `Service takes ${service.duration} min · ${slotsNeeded} slot${slotsNeeded > 1 ? "s" : ""} blocked on booking` : "Select a time"}
        </span>
      </div>
      <SlotGroup label="Morning" slots={morningSlots} />
      <SlotGroup label="Afternoon" slots={afternoonSlots} />
      <SlotGroup label="Evening" slots={eveningSlots} />
    </div>
  );
}
