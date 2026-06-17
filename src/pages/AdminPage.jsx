// src/pages/AdminPage.jsx
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar, Clock, User, Phone, Scissors, TrendingUp, Users, IndianRupee, RefreshCw } from "lucide-react";
import { useBookings } from "../hooks/useBookings";
import { formatPrice, formatDuration } from "../utils/services";

const STATUS_COLORS = {
  confirmed: { bg: "bg-sage-100", text: "text-sage-700", dot: "bg-sage-400" },
  pending: { bg: "bg-yellow-50", text: "text-yellow-700", dot: "bg-yellow-400" },
  cancelled: { bg: "bg-red-50", text: "text-red-500", dot: "bg-red-400" },
};

export default function AdminPage() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { subscribeToBookings } = useBookings();

  useEffect(() => {
    const unsub = subscribeToBookings(setBookings);
    return () => unsub();
  }, []);

  const today = format(new Date(), "yyyy-MM-dd");
  const todayBookings = bookings.filter((b) => b.date === today);
  const totalRevenue = bookings.filter(b => b.status === "confirmed").reduce((s, b) => s + (b.servicePrice || 0), 0);
  const uniqueClients = new Set(bookings.map((b) => b.phone)).size;

  const filtered = bookings.filter((b) => {
    if (filter === "today") return b.date === today;
    if (filter === "upcoming") return b.date >= today && b.status !== "cancelled";
    if (filter === "cancelled") return b.status === "cancelled";
    return true;
  }).filter((b) =>
    !search ||
    b.name?.toLowerCase().includes(search.toLowerCase()) ||
    b.phone?.includes(search) ||
    b.serviceName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-cream pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="py-8 sm:py-10 border-b border-blush-50">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-blush-500 text-xs font-semibold uppercase tracking-widest mb-1">Lumière</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">Dashboard</h1>
              <p className="text-gray-400 text-sm mt-1">{format(new Date(), "EEEE, d MMMM yyyy")}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 py-6">
          <StatCard icon={<Calendar size={18} />} label="Today" value={todayBookings.length} color="blush" />
          <StatCard icon={<Users size={18} />} label="Total Bookings" value={bookings.length} color="sage" />
          <StatCard icon={<User size={18} />} label="Clients" value={uniqueClients} color="blush" />
          <StatCard icon={<IndianRupee size={18} />} label="Revenue" value={formatPrice(totalRevenue)} color="sage" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex gap-2 flex-wrap">
            {["all", "today", "upcoming", "cancelled"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                  filter === f ? "bg-blush-500 text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-blush-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, service…"
            className="sm:ml-auto rounded-xl border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blush-200 focus:border-blush-400 transition-all w-full sm:w-64 bg-white"
          />
        </div>

        {/* Table — desktop */}
        <div className="hidden sm:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["Client", "Service", "Date", "Time", "Amount", "Status"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3.5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-sm text-gray-300 py-16">
                    No appointments found
                  </td>
                </tr>
              ) : (
                filtered.map((b) => {
                  const s = STATUS_COLORS[b.status] || STATUS_COLORS.confirmed;
                  return (
                    <tr key={b.id} className="border-b border-gray-50 hover:bg-blush-50/30 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-sm text-charcoal">{b.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{b.phone}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-charcoal">{b.serviceName}</p>
                        <p className="text-xs text-gray-400">{formatDuration(b.serviceDuration)}</p>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {b.date ? format(new Date(b.date + "T00:00:00"), "d MMM yyyy") : "—"}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600 font-medium">{b.time}</td>
                      <td className="px-5 py-4 text-sm font-bold text-charcoal">{formatPrice(b.servicePrice)}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Cards — mobile */}
        <div className="sm:hidden space-y-3">
          {filtered.length === 0 && (
            <div className="text-center text-sm text-gray-300 py-16">No appointments found</div>
          )}
          {filtered.map((b) => {
            const s = STATUS_COLORS[b.status] || STATUS_COLORS.confirmed;
            return (
              <div key={b.id} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-charcoal">{b.name}</p>
                    <p className="text-xs text-gray-400">{b.phone}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                    {b.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Scissors size={11} /> {b.serviceName}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} /> {b.date ? format(new Date(b.date + "T00:00:00"), "d MMM") : "—"}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {b.time}</span>
                  <span className="font-bold text-charcoal">{formatPrice(b.servicePrice)}</span>
                </div>
                {b.notes && <p className="text-xs text-gray-400 mt-2 italic border-t pt-2">"{b.notes}"</p>}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-gray-300 mt-6">
          {filtered.length} appointment{filtered.length !== 1 ? "s" : ""} shown · Updates in real-time
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  const colors = {
    blush: "bg-blush-50 text-blush-500",
    sage: "bg-sage-50 text-sage-600",
  };
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-2xl font-bold font-display text-charcoal">{value}</p>
      <p className="text-xs text-gray-400 font-medium mt-0.5">{label}</p>
    </div>
  );
}
