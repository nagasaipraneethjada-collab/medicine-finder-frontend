import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Search, MapPin, Star, Clock, ShoppingCart, User, Pill } from "lucide-react";
import { useState } from "react";
import { useCart } from "../CartContext";

const recentSearches = ["Paracetamol", "Aspirin", "Ibuprofen", "Vitamin D"];

const nearbyPharmacies = [
  { id: 1, name: "MedPlus Pharmacy", distance: "0.5 km", rating: 4.8, open: true },
  { id: 2, name: "Apollo Pharmacy", distance: "1.2 km", rating: 4.9, open: true },
  { id: 3, name: "Wellness Forever", distance: "2.1 km", rating: 4.7, open: false },
  { id: 4, name: "Netmeds Store", distance: "2.8 km", rating: 4.6, open: true },
];

const featuredMedicines = [
  { id: 1, name: "Paracetamol 500mg", pharmacy: "MedPlus", price: 15, inStock: true },
  { id: 2, name: "Aspirin 75mg", pharmacy: "Apollo", price: 25, inStock: true },
  { id: 3, name: "Vitamin D3", pharmacy: "Wellness", price: 120, inStock: false },
  { id: 4, name: "Ibuprofen 400mg", pharmacy: "MedPlus", price: 30, inStock: true },
  { id: 5, name: "Amoxicillin 500mg", pharmacy: "Netmeds", price: 180, inStock: true },
  { id: 6, name: "Cetirizine 10mg", pharmacy: "Apollo", price: 12, inStock: true },
];

export function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount, addItem } = useCart();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-20">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-8 px-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-2.5 rounded-xl">
              <Pill className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Medicine Finder</h1>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin className="w-3 h-3" />
                <span>Bangalore, Karnataka</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/cart")}
              className="relative p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
              <ShoppingCart className="w-5 h-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => navigate("/profile")}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
              <User className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search medicines, pharmacies..."
            className="w-full bg-[#111827]/60 backdrop-blur-xl border-2 border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-gray-500 focus:border-cyan-500/50 focus:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all outline-none"
          />
        </motion.div>

        <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
          {recentSearches.map((search, i) => (
            <button key={i} onClick={() => { setSearchQuery(search); navigate(`/search?q=${encodeURIComponent(search)}`); }}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-cyan-500/30 transition-all whitespace-nowrap active:scale-95">
              {search}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Nearby Pharmacies</h2>
          <button className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">View All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {nearbyPharmacies.map((pharmacy) => (
            <motion.div key={pharmacy.id} whileHover={{ y: -4 }}
              className="min-w-[280px] bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white mb-1">{pharmacy.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{pharmacy.distance}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg">
                  <Star className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                  <span className="text-sm text-emerald-500 font-semibold">{pharmacy.rating}</span>
                </div>
              </div>
              <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${pharmacy.open ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}>
                <Clock className="w-3.5 h-3.5" />
                <span className="text-sm font-medium">{pharmacy.open ? "Open Now" : "Closed"}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-6 mt-8">
        <h2 className="text-lg font-semibold text-white mb-4">Featured Medicines</h2>
        <div className="grid grid-cols-2 gap-4">
          {featuredMedicines.map((medicine, i) => (
            <motion.div key={medicine.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
              className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all cursor-pointer"
              onClick={() => navigate(`/medicine/${medicine.id}`)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1 text-sm leading-tight">{medicine.name}</h3>
                  <p className="text-xs text-gray-400">{medicine.pharmacy}</p>
                </div>
                <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_currentColor] ${medicine.inStock ? "bg-emerald-500" : "bg-red-500"}`} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-emerald-400">₹{medicine.price}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem({ id: medicine.id, name: medicine.name, pharmacy: medicine.pharmacy, price: medicine.price });
                  }}
                  className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 px-4 py-2 rounded-xl text-xs font-semibold text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95">
                  Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}