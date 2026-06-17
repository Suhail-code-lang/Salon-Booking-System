// src/components/StepIndicator.jsx
import { Check } from "lucide-react";

export default function StepIndicator({ steps, current }) {
  return (
    <div className="flex items-center gap-0 mb-8 sm:mb-10">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        const last = i === steps.length - 1;

        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                  ${done ? "bg-blush-500 text-white" : active ? "bg-blush-500 text-white ring-4 ring-blush-100" : "bg-gray-100 text-gray-400"}
                `}
              >
                {done ? <Check size={14} strokeWidth={3} /> : i + 1}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${active ? "text-blush-600" : done ? "text-gray-600" : "text-gray-300"}`}>
                {step}
              </span>
            </div>
            {!last && (
              <div className={`flex-1 h-px mx-2 mb-4 transition-all duration-500 ${done ? "bg-blush-400" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
