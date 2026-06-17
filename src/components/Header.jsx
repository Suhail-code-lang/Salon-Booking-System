// src/components/Header.jsx
import { Link, useLocation } from "react-router-dom";
import { Scissors } from "lucide-react";

export default function Header() {
  const location = useLocation();
  const isAdmin = location.pathname === "/admin";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-blush-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-blush-500 flex items-center justify-center group-hover:bg-blush-600 transition-colors">
            <Scissors size={16} className="text-white" strokeWidth={1.5} />
          </div>
          <span className="font-display font-bold text-xl text-charcoal tracking-tight">
            Lumière
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              !isAdmin ? "text-blush-600" : "text-gray-500 hover:text-charcoal"
            }`}
          >
            Book Appointment
          </Link>
          <Link
            to="/admin"
            className={`text-sm font-medium transition-colors ${
              isAdmin ? "text-blush-600" : "text-gray-500 hover:text-charcoal"
            }`}
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
