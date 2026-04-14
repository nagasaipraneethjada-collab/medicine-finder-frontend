import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { motion } from "motion/react";
import { Search, ArrowLeft, SlidersHorizontal, MapPin } from "lucide-react";
import { useCart } from "../CartContext";

const filters = ["All", "In Stock", "Nearby", "Low Price"];

export function SearchResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const q = searchParams.get("q") || "";
    setSearchQuery(q);
    if (q) fetchMedicines(q);
  }, [searchParams]);

  const fetchMedicines = async (query: string) => {
    setLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:5000/search?name=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      setMedicines(data);
    } catch {
      console.error("Search failed");
    }
    setLoading(false);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-6">
      <div className="sticky top-0 z-10 bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-4 px-6">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search medicines..."
              className="w-full bg-[#111827]/60 backdrop-blur-xl border-2 border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
          </div>
          <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
            <SlidersHorizontal className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <button key={filter} onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all active:scale-95 ${
                selectedFilter === filter
                  ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
              }`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 mt-4">
        {loading ? (
          <p className="text-gray-400 text-center py-10">Searching...</p>
        ) : medicines.length === 0 ? (
          <p className="text-gray-400 text-center py-10">No medicines found</p>
        ) : (
          <>
            <p className="text-sm text-gray-400 mb-4">{medicines.length} results found</p>
            <div className="space-y-3">
              {medicines.map((medicine: any, i) => (
                <motion.div key={medicine.medicine_id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }} whileHover={{ x: 4 }}
                  onClick={() => navigate(`/medicine/${medicine.medicine_id}`)}
                  className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1">{medicine.name}</h3>
                      <p className="text-sm text-gray-400">{medicine.generic_name}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      medicine.stock_qty > 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}>
                      {medicine.stock_qty > 0 ? "In Stock" : "Out of Stock"}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{medicine.pharmacy_name}</span>
                    <span>•</span>
                    <span>{medicine.pharmacy_address}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-emerald-400">₹{medicine.price}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addItem({ id: medicine.medicine_id, name: medicine.name, pharmacy: medicine.pharmacy_name, price: Number(medicine.price) });
                      }}
                      className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 px-6 py-2 rounded-xl text-sm font-semibold text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95">
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}