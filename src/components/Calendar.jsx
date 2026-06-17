// src/components/Calendar.jsx
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  isSameDay, isToday, isBefore, startOfDay, addMonths, subMonths, getDay
} from "date-fns";

export default function Calendar({ selected, onSelect }) {
  const [viewMonth, setViewMonth] = useState(new Date());

  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPad = getDay(monthStart); // 0=Sun
  const today = startOfDay(new Date());

  const isPast = (d) => isBefore(startOfDay(d), today);
  const isSunday = (d) => getDay(d) === 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setViewMonth(subMonths(viewMonth, 1))}
          disabled={viewMonth <= new Date()}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blush-50 text-gray-400 hover:text-blush-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={16} />
        </button>
        <h3 className="font-display font-semibold text-charcoal text-base">
          {format(viewMonth, "MMMM yyyy")}
        </h3>
        <button
          onClick={() => setViewMonth(addMonths(viewMonth, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blush-50 text-gray-400 hover:text-blush-600 transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {Array.from({ length: startPad }).map((_, i) => (
          <div key={`pad-${i}`} />
        ))}
        {days.map((day) => {
          const disabled = isPast(day) || isSunday(day);
          const sel = selected && isSameDay(day, selected);
          const todayDate = isToday(day);

          return (
            <button
              key={day.toISOString()}
              disabled={disabled}
              onClick={() => onSelect(day)}
              className={`
                aspect-square flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-150
                ${disabled ? "text-gray-200 cursor-not-allowed" : "hover:bg-blush-50 cursor-pointer"}
                ${sel ? "bg-blush-500 text-white hover:bg-blush-600 shadow-md shadow-blush-200" : ""}
                ${todayDate && !sel ? "text-blush-500 font-bold" : ""}
                ${!sel && !disabled && !todayDate ? "text-gray-700" : ""}
              `}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-gray-400 text-center mt-4 border-t border-gray-50 pt-3">
        Sundays closed · Book up to 60 days ahead
      </p>
    </div>
  );
}
