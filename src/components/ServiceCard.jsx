// src/components/ServiceCard.jsx
import { Check, Clock, IndianRupee } from "lucide-react";
import { formatPrice, formatDuration } from "../utils/services";

export default function ServiceCard({ service, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 group relative ${
        selected
          ? "border-blush-500 bg-blush-50 shadow-md shadow-blush-100"
          : "border-gray-100 bg-white hover:border-blush-200 hover:shadow-md hover:shadow-blush-50"
      }`}
    >
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-blush-500 flex items-center justify-center animate-scale-in">
          <Check size={13} className="text-white" strokeWidth={3} />
        </div>
      )}
      <div className="flex items-start gap-3">
        <span className="text-2xl leading-none mt-0.5">{service.icon}</span>
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm sm:text-base leading-tight ${selected ? "text-blush-700" : "text-charcoal"}`}>
            {service.name}
          </p>
          <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed line-clamp-2">
            {service.description}
          </p>
          <div className="flex items-center gap-3 mt-2.5">
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={11} />
              {formatDuration(service.duration)}
            </span>
            <span className={`text-sm font-bold ${selected ? "text-blush-600" : "text-sage-600"}`}>
              {formatPrice(service.price)}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
