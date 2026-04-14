import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, User, Package, MapPin, CreditCard, Bell, HelpCircle, LogOut } from "lucide-react";
import { useAuth } from "../AuthContext";

const orderHistory = [
  { id: "ORD12345", date: "April 10, 2026", items: 3, total: 70, status: "Delivered" },
  { id: "ORD12344", date: "April 8, 2026", items: 2, total: 45, status: "Delivered" },
  { id: "ORD12343", date: "April 5, 2026", items: 1, total: 120, status: "Delivered" },
];

export function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-6">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-8 px-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/home")}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Profile</h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">{user ? user.name : "Guest"}</h2>
              <p className="text-sm text-gray-400">{user ? user.email : "Not logged in"}</p>
              <p className="text-sm text-gray-400">{user ? user.role : ""}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="px-6 space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3 px-1">ACCOUNT</h3>
          <div className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
            {[
              { icon: MapPin, label: "Saved Addresses", color: "text-cyan-400" },
              { icon: CreditCard, label: "Payment Methods", color: "text-emerald-400" },
              { icon: Bell, label: "Notifications", color: "text-purple-400" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i}
                  className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-all active:scale-[0.98] border-b border-white/10 last:border-b-0">
                  <div className="bg-white/5 p-2.5 rounded-xl">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <span className="text-white font-medium flex-1 text-left">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-sm font-semibold text-gray-400">ORDER HISTORY</h3>
            <button className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">View All</button>
          </div>

          <div className="space-y-3">
            {orderHistory.map((order, i) => (
              <motion.div key={order.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/order-tracking/${order.id}`)}
                className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white mb-1">{order.id}</p>
                    <p className="text-sm text-gray-400">{order.date}</p>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-lg text-xs font-medium">
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">{order.items} items</span>
                  <span className="text-white font-semibold">₹{order.total}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <button className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-all active:scale-[0.98]">
            <div className="bg-white/5 p-2.5 rounded-xl">
              <HelpCircle className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-white font-medium flex-1 text-left">Help & Support</span>
          </button>
        </div>

        <button onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-500/10 border border-red-500/20 text-red-400 py-4 rounded-2xl font-semibold hover:bg-red-500/20 transition-all active:scale-[0.98]">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}